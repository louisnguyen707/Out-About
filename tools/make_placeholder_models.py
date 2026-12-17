#!/usr/bin/env python3
"""Tạo model nhân vật THAY THẾ TẠM (dạng khối tròn đơn giản) cho game, ghi vào ../assets.

Định dạng .bin (đọc bởi hàm Eh trong src/characters/models.js):
  gzip( uint32 LE độ dài JSON | JSON {joints, meshes} | dữ liệu từng mesh )
  joints: [[tên, chỉ số khớp cha (-1 = gốc), x, y, z], ...]
  meshes: [{joint, indices, spans: [[tên màu, số đỉnh], ...]}, ...]
  Mỗi mesh: position (int16 /8192, delta, tách byte thấp/cao), normal (int8 /127, delta),
  aOpen (uint8 /255, delta), index (uint16 tách byte; 0 = đỉnh mới kế tiếp, k = lùi k).
Tên khớp phải khớp với tên mà code cử động (rig) trong JS dùng.

Chạy: python3 tools/make_placeholder_models.py
"""
import json
import math
import os
import struct
import zlib

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'assets')

# Kích thước ghi trong FILES của index.html (npm run build cập nhật lại theo file thật): màn hình tải đòi đúng số byte này,
# nên file được độn thêm (comment trong header gzip) cho bằng.
SIZES = {'child': 209075, 'corgi': 201106, 'reader': 201106}
NAMES = {
    'child': 'child.bin',
    'corgi': 'corgi.bin',
    'reader': 'reader.bin',
    'mochi': 'mochi.bin',
    'mushroom': 'mushroom.bin',
}


# ----------------------------------------------------------------- vector helpers
def add(a, b): return (a[0] + b[0], a[1] + b[1], a[2] + b[2])
def sub(a, b): return (a[0] - b[0], a[1] - b[1], a[2] - b[2])
def mul(a, s): return (a[0] * s, a[1] * s, a[2] * s)
def cross(a, b): return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
def norm(a):
    l = math.sqrt(a[0] ** 2 + a[1] ** 2 + a[2] ** 2) or 1
    return (a[0] / l, a[1] / l, a[2] / l)


def rotate(v, axis, angle):
    """Rodrigues: quay v quanh trục đơn vị axis."""
    axis = norm(axis)
    c, s = math.cos(angle), math.sin(angle)
    d = sum(v[i] * axis[i] for i in range(3))
    k = cross(axis, v)
    return tuple(v[i] * c + k[i] * s + axis[i] * d * (1 - c) for i in range(3))


# ------------------------------------------------------------------------ shapes
# Mỗi hình trả về (verts, normals, tris) với tam giác ngược chiều kim đồng hồ nhìn từ ngoài.
def ellipsoid(center, radii, w=12, h=8):
    rx, ry, rz = radii
    verts, normals, tris = [], [], []
    for iy in range(h + 1):
        th = math.pi * iy / h
        for ix in range(w + 1):
            ph = 2 * math.pi * ix / w
            ux, uy, uz = -math.cos(ph) * math.sin(th), math.cos(th), math.sin(ph) * math.sin(th)
            verts.append(add(center, (ux * rx, uy * ry, uz * rz)))
            normals.append(norm((ux / rx, uy / ry, uz / rz)))
    for iy in range(h):
        for ix in range(w):
            a = iy * (w + 1) + ix + 1
            b = iy * (w + 1) + ix
            c = (iy + 1) * (w + 1) + ix
            d = (iy + 1) * (w + 1) + ix + 1
            if iy != 0:
                tris.append((a, b, d))
            if iy != h - 1:
                tris.append((b, c, d))
    return verts, normals, tris


def panel(origin, u, v, depth):
    """Hộp có một góc ở origin, hai cạnh u, v và độ dày depth theo u×v."""
    if depth < 0:  # dày về phía ngược lại: đổi u, v để mặt vẫn quay ra ngoài
        u, v, depth = v, u, -depth
    n = mul(norm(cross(u, v)), depth)
    c = add(origin, mul(add(add(u, v), n), 0.5))
    hu, hv, hn = mul(u, 0.5), mul(v, 0.5), mul(n, 0.5)
    verts, normals, tris = [], [], []
    for axis, a, b in ((hn, hu, hv), (mul(hn, -1), hv, hu), (hu, hv, hn),
                       (mul(hu, -1), hn, hv), (hv, hn, hu), (mul(hv, -1), hu, hn)):
        f = add(c, axis)
        base = len(verts)
        for sa, sb in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
            verts.append(add(f, add(mul(a, sa), mul(b, sb))))
            normals.append(norm(axis))
        tris += [(base, base + 1, base + 2), (base, base + 2, base + 3)]
    return verts, normals, tris


def box(center, size):
    sx, sy, sz = size
    return panel(sub(center, (sx / 2, sy / 2, sz / 2)), (sx, 0, 0), (0, sy, 0), sz)


def ball(center, r):
    return ellipsoid(center, (r, r, r), 10, 7)


# ------------------------------------------------------------------------ models
class Model:
    def __init__(self):
        self.joints = []  # (name, parent, pos)
        self.index = {}
        self.parts = {}   # joint -> [(colour, shape)]

    def joint(self, name, parent, pos):
        self.index[name] = len(self.joints)
        self.joints.append((name, parent, pos))
        return self

    def part(self, joint, colour, shape):
        self.parts.setdefault(joint, []).append((colour, shape))
        return self


def biped(m, hip, thigh, shin, sole, colours, torso=0.17, head=0.11, arm=0.09):
    """Khung người chung cho hàm mh trong JS: Hips, Torso, Head, Eyes, Arm/Elbow/Leg/Knee/Foot L R."""
    pants, top, skin, shoe = colours['pants'], colours['top'], colours['skin'], colours['shoe']
    m.joint('Hips', None, (0, hip, 0))
    m.part('Hips', pants, ellipsoid((0, 0.005, 0), (0.08, 0.05, 0.065)))
    for side, s in (('L', 1), ('R', -1)):
        m.joint(f'Leg{side}', 'Hips', (s * 0.042, 0, 0))
        m.part(f'Leg{side}', pants, ellipsoid((0, -thigh / 2, 0), (0.033, thigh / 2 + 0.012, 0.033)))
        m.joint(f'Knee{side}', f'Leg{side}', (0, -thigh, 0))
        m.part(f'Knee{side}', pants, ellipsoid((0, -shin / 2, 0), (0.029, shin / 2 + 0.01, 0.029)))
        m.joint(f'Foot{side}', f'Knee{side}', (0, -shin, 0))
        bottom = sole
        m.part(f'Foot{side}', shoe, box((0, bottom + 0.022, 0.025), (0.055, 0.044, 0.105)))
    m.joint('Torso', 'Hips', (0, 0.03, 0))
    m.part('Torso', top, ellipsoid((0, torso * 0.42, 0), (0.092, torso * 0.52, 0.075)))
    m.joint('Head', 'Torso', (0, torso * 0.92, 0))
    m.part('Head', skin, ellipsoid((0, head * 0.95, 0), (head, head * 0.92, head * 0.92)))
    m.joint('Eyes', 'Head', (0, head * 0.9, head * 0.86))
    for s in (1, -1):
        m.part('Eyes', 'bead', ellipsoid((s * head * 0.36, 0, 0), (0.013, 0.019, 0.01), 8, 6))
    for side, s in (('L', 1), ('R', -1)):
        m.joint(f'Arm{side}', 'Torso', (s * 0.098, torso * 0.75, 0))
        m.part(f'Arm{side}', top, ellipsoid((0, -arm / 2, 0), (0.026, arm / 2 + 0.012, 0.026)))
        m.joint(f'Elbow{side}', f'Arm{side}', (0, -arm, 0))
        fist = (s * 0.029, -0.102, 0.052)  # dm trong JS: bàn tay so với khuỷu
        m.part(f'Elbow{side}', top, ball(mul(fist, 0.45), 0.024))
        m.part(f'Elbow{side}', skin, ball(fist, 0.026))
    return m


def capsule(p1, p2, r, w=12, h=6):
    """Viên nang trơn từ p1 tới p2, bán kính r (Gemini viết; đã sửa chỏm trên bị cộng độ dài hai lần)."""
    verts, normals, tris = [], [], []
    d = sub(p2, p1)
    length = math.sqrt(d[0] ** 2 + d[1] ** 2 + d[2] ** 2)
    if length < 1e-6:
        return ellipsoid(p1, (r, r, r), w, h)
    axis_y = mul(d, 1.0 / length)
    ax = (1, 0, 0) if abs(axis_y[0]) < 0.9 else (0, 1, 0)
    axis_x = norm(cross(ax, axis_y))
    axis_z = norm(cross(axis_y, axis_x))
    steps_cap = h // 2
    for j in range(h + 1):
        if j <= steps_cap:  # chỏm dưới, quanh p1
            phi = (j / steps_cap) * (math.pi / 2) - math.pi / 2
            cy, cr = math.sin(phi) * r, math.cos(phi) * r
        elif j >= h - steps_cap:  # chỏm trên, quanh p2 (= p1 + length)
            phi = ((j - (h - steps_cap)) / steps_cap) * (math.pi / 2)
            cy, cr = math.sin(phi) * r + length, math.cos(phi) * r
        else:  # thân trụ
            phi = 0.0
            cy, cr = (j - steps_cap) / (h - 2 * steps_cap) * length, r
        for i in range(w):
            theta = (i / w) * 2 * math.pi
            cos_t, sin_t = math.cos(theta), math.sin(theta)
            nx, ny, nz = cos_t * math.cos(phi), math.sin(phi), sin_t * math.cos(phi)
            pt = add(p1, add(mul(axis_x, cr * cos_t), add(mul(axis_y, cy), mul(axis_z, cr * sin_t))))
            verts.append(pt)
            normals.append(norm(add(mul(axis_x, nx), add(mul(axis_y, ny), mul(axis_z, nz)))))
    for j in range(h):
        for i in range(w):
            i1 = (i + 1) % w
            v00, v10 = j * w + i, j * w + i1
            v01, v11 = (j + 1) * w + i, (j + 1) * w + i1
            tris.append((v00, v10, v11))
            tris.append((v00, v11, v01))
    return verts, normals, tris


def child():
    """Cô bé váy bèo hồng-xanh, theo ảnh mẫu (Gemini viết)."""
    m = Model()

    # JOINTS (EXACT requirements adhered to strictly)
    m.joint("Hips", None, (0, 0.251, 0))
    m.joint("LegL", "Hips", (0.042, 0, 0))
    m.joint("KneeL", "LegL", (0, -0.0904, 0))
    m.joint("FootL", "KneeL", (0, -0.0869, 0))
    m.joint("LegR", "Hips", (-0.042, 0, 0))
    m.joint("KneeR", "LegR", (0, -0.0904, 0))
    m.joint("FootR", "KneeR", (0, -0.0869, 0))
    m.joint("Torso", "Hips", (0, 0.03, 0))
    m.joint("Head", "Torso", (0, 0.156, 0))
    m.joint("Eyes", "Head", (0, 0.102, 0.095))
    m.joint("Flicks", "Head", (0, 0.18, 0.052))
    m.joint("Cowlick", "Head", (0, 0.205, -0.02))
    m.joint("ArmL", "Torso", (0.098, 0.1275, 0))
    m.joint("ElbowL", "ArmL", (0, -0.09, 0))
    m.joint("ArmR", "Torso", (-0.098, 0.1275, 0))
    m.joint("ElbowR", "ArmR", (0, -0.09, 0))
    m.joint("Bag", "Torso", (-0.095, 0.06, 0.02))

    # --- HIPS ---
    # Frilled ruffled waist/bloomiers
    m.part("Hips", "cream", ellipsoid((0, 0.015, 0), (0.055, 0.025, 0.055), w=12, h=8))
    m.part("Hips", "bandana", ellipsoid((0, -0.01, 0), (0.062, 0.018, 0.062), w=12, h=6))
    # Layered skirt frills expanding downwards
    m.part("Hips", "bandana", ellipsoid((0, -0.025, 0), (0.075, 0.025, 0.075), w=14, h=8))
    m.part("Hips", "stripe", ellipsoid((0, -0.038, 0), (0.082, 0.015, 0.082), w=14, h=6))
    m.part("Hips", "cream", ellipsoid((0, -0.045, 0), (0.085, 0.012, 0.085), w=14, h=6))

    # --- LEGS (THIGHS & KNEES) ---
    for side, sign in [("L", 1), ("R", -1)]:
        leg_joint = f"Leg{side}"
        knee_joint = f"Knee{side}"
        foot_joint = f"Foot{side}"

        # Thigh: smooth skin with pink frill bands
        m.part(leg_joint, "skin", capsule((0, 0, 0), (0, -0.08, 0), 0.022, w=10, h=6))
        m.part(leg_joint, "pin", ellipsoid((0, -0.02, 0), (0.024, 0.007, 0.024), w=10, h=6))
        m.part(leg_joint, "cream", ellipsoid((0, -0.05, 0), (0.024, 0.006, 0.024), w=10, h=6))

        # Knee / Shin: White ruffled leg warmer cuffs
        m.part(knee_joint, "skin", capsule((0, 0, 0), (0, -0.07, 0), 0.019, w=10, h=6))
        # Ruffled leg warmers (white/cream bulky cuffs with pink bows)
        m.part(knee_joint, "cream", ellipsoid((0, -0.04, 0), (0.028, 0.025, 0.028), w=12, h=8))
        m.part(knee_joint, "cream", ellipsoid((0, -0.065, 0), (0.032, 0.02, 0.032), w=12, h=6))
        m.part(knee_joint, "pin", ball((sign * 0.022, -0.04, 0.015), 0.008))  # Bow
        m.part(knee_joint, "pin", ellipsoid((sign * 0.025, -0.04, 0.02), (0.009, 0.006, 0.006), w=8, h=6))

        # Foot: Chunky shoes (sole -0.0725 below Foot, z from -0.078 to 0.15)
        # Sole plate: box matching exact footprint
        m.part(foot_joint, "sole", box((0, -0.066, 0.036), (0.028, 0.013, 0.114)))
        m.part(foot_joint, "cream", box((0, -0.048, 0.036), (0.027, 0.022, 0.110)))
        # Shoe upper / toe box
        m.part(foot_joint, "pinB", ellipsoid((0, -0.035, 0.065), (0.026, 0.022, 0.045), w=10, h=8))
        m.part(foot_joint, "pinB", ellipsoid((0, -0.042, -0.015), (0.025, 0.022, 0.04), w=10, h=8))
        m.part(foot_joint, "pin", ellipsoid((0, -0.022, 0.045), (0.021, 0.007, 0.018), w=8, h=6))  # Strap/Bow
        m.part(foot_joint, "cream", ball((0, -0.018, 0.035), 0.006))

    # --- TORSO ---
    # Lower dress bodice and frilled apron
    m.part("Torso", "bandana", ellipsoid((0, 0.05, 0), (0.052, 0.042, 0.045), w=12, h=8))
    m.part("Torso", "cream", ellipsoid((0, 0.045, 0.015), (0.038, 0.035, 0.035), w=12, h=8))  # Apron center
    m.part("Torso", "stripe", ellipsoid((0, 0.045, 0.025), (0.025, 0.03, 0.012), w=10, h=6))
    m.part("Torso", "pin", ellipsoid((0, 0.095, 0.032), (0.016, 0.01, 0.01), w=8, h=6))  # Front pink bow
    m.part("Torso", "cream", ball((0, 0.082, 0.032), 0.006))
    m.part("Torso", "cream", ellipsoid((0, 0.125, 0), (0.042, 0.018, 0.04), w=12, h=6))  # Frilled collar

    # Crossbody strap for bag
    m.part("Torso", "pin", capsule((0.08, 0.11, 0.02), (-0.08, 0.04, 0.02), 0.005, w=8, h=6))

    # --- HEAD ---
    m.part("Head", "skin", ball((0, 0.095, 0.01), 0.088))  # Face base
    m.part("Head", "blush", ellipsoid((0.048, 0.075, 0.065), (0.018, 0.01, 0.012), w=8, h=6))  # Cheek L
    m.part("Head", "blush", ellipsoid((-0.048, 0.075, 0.065), (0.018, 0.01, 0.012), w=8, h=6))  # Cheek R
    m.part("Head", "mouth", ellipsoid((0, 0.055, 0.082), (0.012, 0.005, 0.004), w=8, h=6))  # Smiling mouth

    # Hair: Back hair, side tails, bonnet/headband
    # Back hair volume
    m.part("Head", "lock", ellipsoid((0, 0.09, -0.045), (0.092, 0.105, 0.072), w=14, h=10))
    # Long sweeping locks down back
    m.part("Head", "lock", ellipsoid((0, 0.02, -0.065), (0.078, 0.09, 0.065), w=12, h=8))
    m.part("Head", "lock", ellipsoid((0.05, -0.04, -0.05), (0.035, 0.075, 0.032), w=10, h=8))
    m.part("Head", "lock", ellipsoid((-0.05, -0.04, -0.05), (0.035, 0.075, 0.032), w=10, h=8))
    # Side framing hair locks
    m.part("Head", "lock", ellipsoid((0.072, 0.06, 0.035), (0.024, 0.065, 0.025), w=10, h=8))
    m.part("Head", "lock", ellipsoid((-0.072, 0.06, 0.035), (0.024, 0.065, 0.025), w=10, h=8))

    # Bonnet / Frilled Headband
    m.part("Head", "cream", ellipsoid((0, 0.165, -0.01), (0.075, 0.02, 0.055), w=14, h=6))  # Ruffled headband rim
    m.part("Head", "cream", ellipsoid((0, 0.155, 0.03), (0.065, 0.016, 0.025), w=12, h=6))
    m.part("Head", "pin", ball((0.075, 0.15, 0.025), 0.013))  # Left side bonnet bow
    m.part("Head", "pinB", ball((0.082, 0.145, 0.02), 0.009))
    m.part("Head", "pin", ball((-0.075, 0.15, 0.025), 0.013))  # Right side bonnet bow
    m.part("Head", "pinB", ball((-0.082, 0.145, 0.02), 0.009))

    # Tiny bunny hair accessory on side
    m.part("Head", "cream", ball((0.065, 0.13, 0.05), 0.009))
    m.part("Head", "pin", ball((0.063, 0.142, 0.048), 0.004))
    m.part("Head", "pin", ball((0.069, 0.142, 0.048), 0.004))

    # --- EYES ---
    # Large warm eyes under Eyes joint
    m.part("Eyes", "bead", ellipsoid((0.032, 0, 0.001), (0.015, 0.021, 0.006), w=10, h=8))
    m.part("Eyes", "glint", ball((0.035, 0.005, 0.006), 0.005))
    m.part("Eyes", "glint", ball((0.028, -0.006, 0.006), 0.003))

    m.part("Eyes", "bead", ellipsoid((-0.032, 0, 0.001), (0.015, 0.021, 0.006), w=10, h=8))
    m.part("Eyes", "glint", ball((-0.029, 0.005, 0.006), 0.005))
    m.part("Eyes", "glint", ball((-0.036, -0.006, 0.006), 0.003))

    # --- FLICKS (Bouncing Front Fringe) ---
    m.part("Flicks", "lock", ellipsoid((0, -0.01, 0.015), (0.045, 0.028, 0.028), w=12, h=6))
    m.part("Flicks", "lock", ellipsoid((0.032, -0.025, 0.015), (0.025, 0.024, 0.02), w=10, h=6))
    m.part("Flicks", "lock", ellipsoid((-0.032, -0.025, 0.015), (0.025, 0.024, 0.02), w=10, h=6))
    m.part("Flicks", "lock", ellipsoid((0, -0.035, 0.022), (0.016, 0.022, 0.014), w=8, h=6))

    # --- COWLICK (Top stray strand) ---
    m.part("Cowlick", "lock", ellipsoid((0.005, 0.02, 0.005), (0.008, 0.025, 0.008), w=8, h=6))
    m.part("Cowlick", "lock", ellipsoid((0.012, 0.035, 0.012), (0.005, 0.018, 0.005), w=8, h=6))

    # --- ARMS & ELBOWS ---
    # Left Arm: shoulder to elbow
    m.part("ArmL", "cream", capsule((0, 0, 0), (0, -0.08, 0), 0.022, w=10, h=6))  # Puffy sleeve
    m.part("ArmL", "bandana", ellipsoid((0, -0.02, 0), (0.025, 0.018, 0.025), w=10, h=6))  # Puffy shoulder ruffle
    m.part("ArmL", "pin", ellipsoid((0, -0.05, 0), (0.023, 0.006, 0.023), w=8, h=6))

    # Left Elbow & Hand (holding hanging bunny charm)
    m.part("ElbowL", "cream", capsule((0, 0, 0), (0, -0.07, 0), 0.018, w=10, h=6))
    m.part("ElbowL", "skin", ball((0.029, -0.102, 0.052), 0.014))  # Exact Hand position
    # Hanging bunny keychain/charm hanging from left hand
    m.part("ElbowL", "pin", capsule((0.029, -0.115, 0.052), (0.029, -0.135, 0.052), 0.003, w=6, h=4))
    m.part("ElbowL", "cream", ball((0.029, -0.145, 0.052), 0.011))  # Bunny body
    m.part("ElbowL", "cream", ball((0.029, -0.155, 0.052), 0.013))  # Bunny head
    m.part("ElbowL", "pin", ball((0.024, -0.165, 0.052), 0.004))  # Bunny ear L
    m.part("ElbowL", "pin", ball((0.034, -0.165, 0.052), 0.004))  # Bunny ear R

    # Right Arm: shoulder to elbow
    m.part("ArmR", "cream", capsule((0, 0, 0), (0, -0.08, 0), 0.022, w=10, h=6))  # Puffy sleeve
    m.part("ArmR", "bandana", ellipsoid((0, -0.02, 0), (0.025, 0.018, 0.025), w=10, h=6))  # Puffy shoulder ruffle
    m.part("ArmR", "pin", ellipsoid((0, -0.05, 0), (0.023, 0.006, 0.023), w=8, h=6))

    # Right Elbow & Hand (holding tiny raised bunny toy)
    m.part("ElbowR", "cream", capsule((0, 0, 0), (0, -0.07, 0), 0.018, w=10, h=6))
    m.part("ElbowR", "skin", ball((-0.029, -0.102, 0.052), 0.014))  # Exact Hand position
    # Raised toy bunny held in right hand
    m.part("ElbowR", "cream", ball((-0.029, -0.082, 0.055), 0.009))  # Tiny bunny head
    m.part("ElbowR", "pinB", ball((-0.029, -0.093, 0.055), 0.008))  # Tiny bunny body
    m.part("ElbowR", "pin", ball((-0.033, -0.074, 0.055), 0.003))  # Ear L
    m.part("ElbowR", "pin", ball((-0.025, -0.074, 0.055), 0.003))  # Ear R

    # --- BAG (Satchel hanging below joint) ---
    # Satchel pouch centered below (-0.095, 0.06, 0.02)
    m.part("Bag", "wicker", ellipsoid((0, -0.03, 0), (0.028, 0.024, 0.016), w=10, h=8))
    m.part("Bag", "pin", ellipsoid((0, -0.02, 0.012), (0.018, 0.007, 0.006), w=8, h=6))  # Bow on bag
    m.part("Bag", "cream", ball((0, -0.03, 0.012), 0.006))  # Face badge
    m.part("Bag", "bead", ball((0, -0.03, 0.016), 0.002))

    return m


def child_placeholder():
    """Bản tạm cũ (cậu bé áo hoodie), giữ lại để quay về nếu cần."""
    m = biped(Model(), 0.251, 0.0904, 0.0869, -0.0725,
              {'pants': 'trousers', 'top': 'hoodie', 'skin': 'skin', 'shoe': 'shoe'})
    m.part('Head', 'hair', ellipsoid((0, 0.13, -0.025), (0.115, 0.075, 0.1)))
    m.part('Head', 'blush', ellipsoid((0.065, 0.075, 0.085), (0.018, 0.01, 0.008), 8, 5))
    m.part('Head', 'blush', ellipsoid((-0.065, 0.075, 0.085), (0.018, 0.01, 0.008), 8, 5))
    m.joint('Flicks', 'Head', (0, 0.18, 0.05))
    m.part('Flicks', 'hair', ellipsoid((0, 0, 0.02), (0.07, 0.025, 0.035)))
    m.joint('Cowlick', 'Head', (0, 0.205, -0.02))
    m.part('Cowlick', 'hair', ellipsoid((0, 0.03, 0), (0.012, 0.035, 0.012), 8, 6))
    m.joint('Bag', 'Torso', (-0.095, 0.06, 0.02))
    m.part('Bag', 'leather', box((-0.015, -0.03, 0), (0.03, 0.07, 0.08)))
    return m


def corgi():
    m = biped(Model(), 0.197, 0.0711, 0.0754, -0.049,
              {'pants': 'fur', 'top': 'fur', 'skin': 'fur', 'shoe': 'cream'},
              torso=0.15, head=0.1, arm=0.07)
    m.part('Torso', 'cream', ellipsoid((0, 0.06, 0.035), (0.065, 0.06, 0.05)))
    m.part('Head', 'cream', ellipsoid((0, 0.06, 0.08), (0.055, 0.04, 0.045)))
    m.part('Head', 'nose', ball((0, 0.075, 0.125), 0.016))
    for side, s in (('L', 1), ('R', -1)):
        m.joint(f'Ear{side}', 'Head', (s * 0.06, 0.16, -0.01))
        m.part(f'Ear{side}', 'fur', ellipsoid((s * 0.01, 0.045, 0), (0.028, 0.055, 0.014), 8, 6))
        m.part(f'Ear{side}', 'inner', ellipsoid((s * 0.01, 0.04, 0.008), (0.016, 0.035, 0.008), 8, 6))
    m.joint('Tail', 'Hips', (0, 0.02, -0.07))
    m.part('Tail', 'cream', ball((0, 0, -0.02), 0.03))
    m.joint('Pack', 'Torso', (0, 0.09, -0.07))
    m.part('Pack', 'canvas', box((0, 0, -0.02), (0.1, 0.09, 0.05)))
    m.joint('Pinwheel', 'Pack', (0, 0.1, -0.02))
    m.part('Pinwheel', 'wood', box((0, -0.05, 0), (0.008, 0.1, 0.008)))
    for k, colour in enumerate(('pin', 'pinB', 'pin', 'pinB')):
        a = k * math.pi / 2
        d = (math.cos(a) * 0.03, math.sin(a) * 0.03, 0.005)
        m.part('Pinwheel', colour, box(d, (0.035, 0.035, 0.004)))
    return m


def mushroom():
    m = biped(Model(), 0.255, 0.0885, 0.099, -0.066,
              {'pants': 'denim', 'top': 'stalk', 'skin': 'stalk', 'shoe': 'boot'})
    m.joint('Hat', 'Head', (0, 0.15, 0))
    m.part('Hat', 'cap', ellipsoid((0, 0.04, 0), (0.17, 0.085, 0.165)))
    m.part('Hat', 'gill', ellipsoid((0, 0.0, 0), (0.15, 0.02, 0.145), 12, 4))
    for x, z in ((0.08, 0.1), (-0.09, 0.06), (0.02, -0.12), (-0.05, 0.13)):
        m.part('Hat', 'spot', ball((x, 0.085, z), 0.025))
    m.joint('Sprout', 'Hat', (0, 0.12, 0))
    m.part('Sprout', 'sprout', ellipsoid((0, 0.03, 0), (0.012, 0.035, 0.012), 8, 6))
    m.part('Sprout', 'sprout', ellipsoid((0.02, 0.06, 0), (0.025, 0.01, 0.015), 8, 5))
    for side, s in (('L', 1), ('R', -1)):
        m.joint(f'Ribbon{side}', 'Hat', (s * 0.11, 0.0, -0.11))
        m.part(f'Ribbon{side}', 'band', box((0, -0.04, 0), (0.025, 0.08, 0.006)))
    m.joint('Lamp', 'ElbowR', (-0.029, -0.102, 0.052))
    m.part('Lamp', 'brass', box((0, -0.03, 0), (0.008, 0.06, 0.008)))
    m.part('Lamp', 'glow', ball((0, -0.08, 0), 0.03))
    m.joint('Pack', 'Torso', (0, 0.08, -0.075))
    m.part('Pack', 'wicker', box((0, 0, -0.03), (0.11, 0.1, 0.06)))
    return m


def mochi():
    m = Model()
    m.joint('Player', None, (0, 0, 0))
    m.joint('Big', 'Player', (-0.17, 0, 0))
    m.part('Big', 'mochi', ellipsoid((0, 0.15, 0), (0.2, 0.15, 0.18), 16, 10))
    m.joint('EyesBig', 'Big', (0, 0.17, 0.165))
    for s in (1, -1):
        m.part('EyesBig', 'bead', ellipsoid((s * 0.06, 0, 0), (0.016, 0.022, 0.01), 8, 6))
    m.part('Big', 'blush', ellipsoid((0.1, 0.13, 0.15), (0.025, 0.012, 0.01), 8, 5))
    m.part('Big', 'blush', ellipsoid((-0.1, 0.13, 0.15), (0.025, 0.012, 0.01), 8, 5))
    m.joint('Small', 'Player', (0.2, 0, 0.06))
    m.part('Small', 'mochi', ellipsoid((0, 0.085, 0), (0.11, 0.085, 0.1), 14, 9))
    m.joint('EyesSmall', 'Small', (0, 0.095, 0.092))
    for s in (1, -1):
        m.part('EyesSmall', 'bead', ellipsoid((s * 0.035, 0, 0), (0.011, 0.015, 0.008), 8, 6))
    m.joint('Sprout', 'Small', (0, 0.165, 0))
    m.part('Sprout', 'sprout', ellipsoid((0, 0.025, 0), (0.01, 0.03, 0.01), 8, 6))
    m.part('Sprout', 'sprout', ellipsoid((0.02, 0.05, 0), (0.022, 0.009, 0.014), 8, 5))
    return m


def reader():
    m = Model()
    m.joint('Body', None, (0, 0, 0))
    m.part('Body', 'hoodie', ellipsoid((0, 0.2, 0), (0.12, 0.13, 0.1)))
    for s in (1, -1):  # chân xếp bằng phía trước
        m.part('Body', 'trousers', ellipsoid((s * 0.06, 0.05, 0.07), (0.05, 0.045, 0.1)))
    m.part('Body', 'shoe', box((-0.05, 0.03, 0.18), (0.05, 0.05, 0.07)))
    m.joint('FootL', 'Body', (0.05, 0.03, 0.16))
    m.part('FootL', 'shoe', box((0, 0, 0.02), (0.05, 0.05, 0.07)))
    m.joint('Head', 'Body', (0, 0.32, 0))
    m.part('Head', 'skin', ellipsoid((0, 0.1, 0), (0.11, 0.1, 0.1)))
    m.part('Head', 'hair', ellipsoid((0, 0.12, -0.03), (0.115, 0.085, 0.095)))
    m.part('Head', 'beanie', ellipsoid((0, 0.16, -0.01), (0.105, 0.06, 0.1)))
    m.part('Head', 'pom', ball((0, 0.23, -0.01), 0.03))
    m.joint('Eyes', 'Head', (0, 0.085, 0.095))
    for s in (1, -1):
        m.part('Eyes', 'bead', ellipsoid((s * 0.04, 0, 0), (0.013, 0.018, 0.01), 8, 6))
    for side, s in (('L', 1), ('R', -1)):  # tay trái tĩnh, tay phải có khớp cho JS cử động
        if side == 'R':
            m.joint('ArmR', 'Body', (-0.1, 0.26, 0.01))
            target = 'ArmR'
            off = (0, 0, 0)
        else:
            target = 'Body'
            off = (0.1, 0.26, 0.01)
        for k in range(1, 4):
            p = add(off, (-s * 0.02 * k, -0.035 * k, 0.04 * k))
            m.part(target, 'hoodie', ball(p, 0.028))
        m.part(target, 'skin', ball(add(off, (-s * 0.07, -0.13, 0.155)), 0.026))
    # Quyển sách: gáy sách theo trục mà JS lật trang quanh
    axis = (0, math.cos(0.62), -math.sin(0.62))
    spine = (0, 0.15, 0.2)
    height = mul(axis, 0.12)
    width = 0.085
    for angle in (0.3, math.pi - 0.3):
        m.part('Body', 'cover', panel(spine, rotate((width, 0, 0), axis, angle), height, -0.006))
        m.part('Body', 'paper', panel(spine, rotate((width * 0.95, 0, 0), axis, angle + (0.04 if angle < 1 else -0.04)), height, -0.008))
    m.joint('Page', 'Body', spine)
    m.part('Page', 'paper', panel((0, 0, 0), (width * 0.93, 0, 0), height, 0.002))
    return m


# ---------------------------------------------------------------------- encoding
def encode(m):
    joints = []
    for name, parent, pos in m.joints:
        joints.append([name, m.index[parent] if parent else -1, *[round(p, 5) for p in pos]])
    meshes, blobs = [], []
    for joint, parts in m.parts.items():
        P, N, spans, I = [], [], [], []
        for colour, (verts, normals, tris) in parts:
            remap = {}
            for t in tris:  # đỉnh được đánh số theo thứ tự xuất hiện đầu tiên
                for v in t:
                    if v not in remap:
                        remap[v] = len(P)
                        P.append(verts[v])
                        N.append(normals[v])
                    I.append(remap[v])
            spans.append([colour, len(remap)])
        n = len(P)
        assert n < 65536
        out = bytearray()
        for c in range(3):
            lo, hi, prev = bytearray(), bytearray(), 0
            for p in P:
                q = max(-32768, min(32767, round(p[c] * 8192)))
                d = (q - prev) & 0xFFFF
                prev = q
                lo.append(d & 255)
                hi.append(d >> 8)
            out += lo + hi
        for c in range(3):
            prev = 0
            for nv in N:
                q = max(-127, min(127, round(nv[c] * 127)))
                out.append((q - prev) & 255)
                prev = q
        out += bytes([255] + [0] * (n - 1))  # aOpen = 1 cho mọi đỉnh
        lo, hi, top = bytearray(), bytearray(), 0
        for idx in I:
            if idx == top:
                o = 0
                top += 1
            else:
                o = (top - idx) & 0xFFFF
                assert o != 0
            lo.append(o & 255)
            hi.append(o >> 8)
        out += lo + hi
        meshes.append({'joint': m.index[joint], 'indices': len(I), 'spans': spans})
        blobs.append(bytes(out))
    header = json.dumps({'joints': joints, 'meshes': meshes}, separators=(',', ':')).encode()
    return struct.pack('<I', len(header)) + header + b''.join(blobs)


def gzip_padded(raw, size=None):
    body = zlib.compressobj(9, zlib.DEFLATED, -15)
    deflated = body.compress(raw) + body.flush()
    trailer = struct.pack('<II', zlib.crc32(raw) & 0xFFFFFFFF, len(raw) & 0xFFFFFFFF)
    if size is None:
        return b'\x1f\x8b\x08\x00' + b'\0\0\0\0\x02\xff' + deflated + trailer
    fixed = 10 + 1 + len(deflated) + len(trailer)  # header + NUL kết thúc comment
    pad = size - fixed
    assert pad >= 0, f'model nén ({fixed} byte) lớn hơn {size}'
    comment = b'placeholder model ' + b'.' * max(0, pad - 18)
    comment = comment[:pad]
    head = b'\x1f\x8b\x08\x10' + b'\0\0\0\0\x02\xff'  # FLG 0x10 = có FCOMMENT
    out = head + comment + b'\0' + deflated + trailer
    assert len(out) == size
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    for key, build in (('child', child), ('corgi', corgi), ('reader', reader),
                       ('mochi', mochi), ('mushroom', mushroom)):
        raw = encode(build())
        data = gzip_padded(raw, SIZES.get(key))
        path = os.path.join(OUT, NAMES[key])
        with open(path, 'wb') as f:
            f.write(data)
        print(f'{NAMES[key]:28} {len(data):7} byte (dữ liệu {len(raw)} byte)')


if __name__ == '__main__':
    main()

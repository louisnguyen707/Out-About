# Prompt for Gemini: build characters from reference images

Each time you work on one character, send Gemini **3 things**:

1. The reference images of that character. Several angles are best: front, side, back.
2. The file `tools/make_placeholder_models.py`, attached or pasted.
3. The **MAIN PROMPT** block, followed by the block for that character.

Gemini returns new Python functions. Paste them into the script over the old functions, then run:

```bash
python3 tools/make_placeholder_models.py
```

Reload http://localhost:8000/a-day.html to see the result. To refine, take a screenshot of the game, send it back to Gemini, and use the **FEEDBACK PROMPT** block.

---

## MAIN PROMPT

```text
You are a technical 3D artist who models with code. I attach:
  (1) reference images of ONE character from my cozy pastel 3D web game,
  (2) the Python script make_placeholder_models.py, which builds the game's
      character models from primitive shapes and writes them in the game's
      own binary format.
Your job: rewrite ONLY the Python function for this character so the model
looks as close as possible to the reference images, while obeying the game's
hard contract below. You cannot see the result yourself, so be precise with
numbers and reason about the proportions you measure in the images.

=== HOW THE SCRIPT WORKS (API you may use) ===
- Coordinates are GAME coordinates: Y is up, the character FACES +Z, the
  character's LEFT side is +X. The ground is Y = 0. Units are tiny: a
  character is about 0.5-0.65 tall.
- m = Model()
- m.joint(name, parent_name_or_None, (x, y, z))
    Declares a joint. The position is RELATIVE TO THE PARENT joint. Joints
    have no rotation in the rest pose. Declare a parent before its children.
- m.part(joint_name, colour_name, shape)
    Attaches a rigid shape to a joint. The shape's coordinates are RELATIVE TO
    THAT JOINT. A part moves only with its joint.
- Shapes return (verts, normals, tris), triangles counter-clockwise seen
  from outside:
    ellipsoid(center, (rx, ry, rz), w=12, h=8)   smooth ellipsoid, w*h segments
    ball(center, r)                               small sphere
    box(center, (sx, sy, sz))                     axis-aligned box, flat faces
    panel(origin, u, v, depth)                    box from corner origin with edge
                                                  vectors u, v and thickness depth
                                                  along u x v (any orientation)
    rotate(vector, axis, angle)                   Rodrigues rotation helper
    add, sub, mul, cross, norm                    vector helpers on 3-tuples
- biped(m, hip, thigh, shin, sole, colours, torso, head, arm) builds a
  default skeleton + plain body. You may call it and add to it, or write the
  whole skeleton yourself. If you write it yourself, keep EXACTLY the same
  joint names, parents and the measurements marked EXACT below.
- You MAY add new shape helpers (e.g. capsule, cylinder, cone, torus,
  rounded_box, a shape transform/rotate helper). Each must return
  (verts, normals, tris) with smooth outward normals and counter-clockwise
  triangles seen from outside, use only the math module, and build every
  closed shape watertight.

=== HARD CONTRACT (breaking any of these breaks the game) ===
1. Joint names, parents and count: exactly as in the character block. Add no
   extra joints. Leave out none. Names are case-sensitive.
2. Measurements marked EXACT must be kept to the 4th decimal: the game
   computes the walk cycle and foot contact from them.
3. Colour names: use ONLY these (the game ignores any RGB, it looks up the
   name). Pick the nearest one for each colour you see in the image:
   skin #ffe2ca, blush #f9ab98, hair #86563f, lock #a36a48, bead #33262c,
   glint #ffffff, mouth #b25a50, tongue #f99a9a, teeth #fffdf6, lid #f6c3a8,
   iris #b87242, hoodie #aad8c0, hoodieDeep #8dc2a9, tee #fffaf0,
   jacket #f9c55f, jacketDeep #e8a94b, trousers #9aa1d4, denim #97b8de,
   denimLight #c3d8ee, navy #6584b4, shoe #f9b699, sneaker #f4987f,
   rubber #fff8ea, sole #f0dfc0, boot #9a6546, beanie #f0b4c2, pom #fff8f0,
   knit #f8ca5c, bandana #7cc0cb, leather #a56e48, canvas #8aa674,
   canvasDeep #6d8b5f, roll #f8ead0, stripe #ee9f88, rope #e2c596,
   fur #f3a35c, cream #fff9ec, inner #f8bdb0, nose #41302f, pin #fbb0c0,
   pinB #9bd0e4, brass #e8bc66, tin #c9d9e2, glow #fff0b4, wood #b28159,
   woodTop #efd2a0, paper #fffcf2, cover #f49a86, wire #84604c,
   sprout #93c966, moss #93b97c, band #f6a892, wicker #e2b26e
   An unknown name renders black.
4. Every shape is attached to the joint it must move with (see "parts" in
   the character block). Split limbs at the joints and let neighbouring
   parts overlap a little so no gaps show when they bend.
5. Budget: at most 7000 triangles for the whole character (ellipsoid
   w*h*2 triangles each: use w=10..16, h=6..10 for big parts, 8x6 for tiny
   ones). Keep every coordinate within +-3. The script asserts that the
   compressed file fits the game's size limit; staying in budget keeps it safe.
6. Do NOT change anything else in the script: not Model, encode,
   gzip_padded, SIZES, NAMES, main(), and not the other characters' functions.

=== HOW TO READ THE IMAGES ===
- First write a short analysis: overall height, head-to-body ratio, the
  main shapes of each body part, the colour of each part mapped to the
  palette names above, and accessories.
- Then convert to game units using the EXACT measurements as the scale
  (e.g. the hip height). Keep the chunky, soft, rounded toy look:
  prefer overlapping ellipsoids and capsules to boxes, and use boxes only
  for hard objects (bags, books, shoes' soles).
- Faces: eyes are small dark ellipsoids (bead) with a tiny glint ball in
  front, under the Eyes joint. Put blush, mouth and nose on the head's surface,
  pushed in slightly so they do not float.

=== OUTPUT ===
1. The short image analysis (max 15 lines).
2. ONE Python code block containing any new helper functions followed by
   the complete replacement function for this character (same function
   name), ready to paste over the old one. No other code.
3. A table: joint -> parts attached -> colours. Then the total triangle
   count you estimate.
```

---

## Block: CHILD (the player, function `child()`)

```text
CHARACTER: child (function child()). The player: a small kid, about 0.62 tall.

JOINTS (name | parent | position relative to parent | rule)
Hips    | None  | (0, 0.251, 0)          | EXACT
LegL    | Hips  | (0.042, 0, 0)          | y MUST be 0, x may be 0.03-0.05
KneeL   | LegL  | (0, -0.0904, 0)        | EXACT
FootL   | KneeL | (0, -0.0869, 0)        | EXACT (ankle)
LegR    | Hips  | (-0.042, 0, 0)         | mirror of LegL
KneeR   | LegR  | (0, -0.0904, 0)        | EXACT
FootR   | KneeR | (0, -0.0869, 0)        | EXACT
Torso   | Hips  | (0, 0.03, 0)           | free
Head    | Torso | (0, 0.156, 0)          | free (neck pivot)
Eyes    | Head  | (0, ~0.10, ~0.095)     | free, at the eyes' centre on the face
Flicks  | Head  | (0, ~0.18, ~0.05)      | free, root of the front hair tuft
Cowlick | Head  | (0, ~0.205, ~-0.02)    | free, root of the top hair strand
ArmL    | Torso | (0.098, 0.1275, 0)     | free (left shoulder)
ElbowL  | ArmL  | (0, -0.09, 0)          | free
ArmR    | Torso | (-0.098, 0.1275, 0)    | mirror
ElbowR  | ArmR  | (0, -0.09, 0)          | mirror
Bag     | Torso | (~-0.095, ~0.06, ~0.02)| free, top of the satchel (pivot)

EXACT FEET AND HANDS
- Shoe soles: bottom exactly 0.0725 below the Foot joint (y = -0.0725 in Foot
  space), reaching from z = -0.078 (heel) to z = +0.15 (toe): big chunky shoes.
- Hand (fist) centre exactly at (+-0.029, -0.102, 0.052) in Elbow space
  (+x for the left hand). The game moves the hands to grip a bow and a fishing rod with it.

PARTS (what goes under which joint)
Hips: waist/seat. LegL/R: thighs. KneeL/R: shins. FootL/R: shoes.
Torso: upper body, clothes, bag strap. Head: head, ears, hair, blush, mouth.
Eyes: ONLY the eyes (the game squashes this joint vertically to blink).
Flicks: front hair tuft (bounces). Cowlick: top strand (sways).
ArmL/R: upper arms. ElbowL/R: forearms + hands.
Bag: the satchel, hanging BELOW its joint (it swings like a pendulum).
```

---

## Block: CORGI (the pet that follows the player, function `corgi()`)

```text
CHARACTER: corgi (function corgi()). A corgi puppy that walks UPRIGHT on its
hind legs beside the player, about 0.5 tall. Front legs act as little arms.

JOINTS (name | parent | position relative to parent | rule)
Hips     | None  | (0, 0.197, 0)          | EXACT
LegL     | Hips  | (0.04, 0, 0)           | y MUST be 0
KneeL    | LegL  | (0, -0.0711, 0)        | EXACT
FootL    | KneeL | (0, -0.0754, 0)        | EXACT
LegR     | Hips  | (-0.04, 0, 0)          | mirror
KneeR    | LegR  | (0, -0.0711, 0)        | EXACT
FootR    | KneeR | (0, -0.0754, 0)        | EXACT
Torso    | Hips  | (0, 0.03, 0)           | free
Head     | Torso | (0, ~0.14, ~0.02)      | free
Eyes     | Head  | (0, ~0.09, ~0.09)      | free, eyes' centre
EarL     | Head  | (~0.06, ~0.16, ~-0.01) | free, base of the left ear
EarR     | Head  | (~-0.06, ~0.16, ~-0.01)| mirror
ArmL     | Torso | (~0.08, ~0.10, ~0.02)  | free, left front leg shoulder
ElbowL   | ArmL  | (0, ~-0.07, 0)         | free
ArmR     | Torso | (~-0.08, ~0.10, ~0.02) | mirror
ElbowR   | ArmR  | (0, ~-0.07, 0)         | mirror
Tail     | Hips  | (0, ~0.02, ~-0.07)     | free, base of the tail
Pack     | Torso | (0, ~0.09, ~-0.07)     | free, centre of the backpack
Pinwheel | Pack  | (0, ~0.10, ~-0.02)     | free, hub of the pinwheel

EXACT FEET
- Paw soles: bottom exactly 0.049 below the Foot joint, from z = -0.05 to
  z = +0.10.

PARTS
Hips: rump. LegL/R + KneeL/R: hind legs. FootL/R: hind paws.
Torso: chest, belly. Head: head, muzzle, nose, tongue.
Eyes: ONLY the eyes (blink). EarL/R: one ear each, rising ABOVE the joint
(they flop and twitch). ArmL/R + ElbowL/R: front legs and paws.
Tail: points backwards (-z) from its joint (wags side to side).
Pack: backpack + straps (bobs up and down).
Pinwheel: blades + hub only. It SPINS around the z axis, so the blades lie in
the XY plane. Its stick belongs to Pack.
```

---

## Block: READER (NPC sitting reading, function `reader()`)

```text
CHARACTER: reader (function reader()). A person sitting cross-legged on the
grass, reading a book held in front of the chest. Never walks. Sitting
height about 0.55. The game only breathes (scales Body), nods the head,
blinks, lifts the right arm a little, taps the left foot and turns one page.

JOINTS (name | parent | position relative to parent | rule)
Body  | None | (0, 0, 0)            | EXACT, on the ground under the seat
Head  | Body | (0, ~0.32, 0)        | free, neck pivot
Eyes  | Head | (0, ~0.085, ~0.095)  | free, eyes' centre (looking down at the book)
ArmR  | Body | (~-0.10, ~0.26, ~0.01) | free, right shoulder
FootL | Body | (~0.05, ~0.03, ~0.16)  | free, left ankle
Page  | Body | (0, ~0.15, ~0.20)      | free, bottom of the book's spine

THE BOOK (EXACT direction)
- The spine runs from the Page joint along the unit vector
  A = (0, cos 0.62, -sin 0.62) = (0, 0.8139, -0.5810), length 0.12, so the top
  of the book leans towards the reader's face.
- The open book: two halves lying around the spine in a shallow V, built with
  panel() and rotate(): the left half = rotate((0.085,0,0), A, 0.3), the right
  half = rotate((0.085,0,0), A, pi-0.3), each with covers (cover) and a few
  pages (paper). These halves belong to Body.
- ONE turning page under the Page joint: panel((0,0,0), (0.079,0,0),
  mul(A, 0.12), 0.002) in paper, i.e. in its rest pose lying along +x from
  the spine. The game rotates it around A from the right side to the left side.

PARTS
Body: torso, hips, crossed legs, right shoe, left arm + hand holding the
left side of the book, both book halves.
Head: face, hair, hat, glasses. Eyes: ONLY the eyes (blink).
ArmR: the whole right arm + hand, at the right edge of the book.
FootL: the left shoe only (taps). Page: the turning page only.
```

---

## FEEDBACK PROMPT (for the next rounds, with a screenshot of the game)

```text
Here is a screenshot of your model in the game next to the reference image.
Differences I see: <describe: e.g. head too small, hair too flat, shoes
float, wrong colour on the jacket...>.
Fix them, keeping the same hard contract (joint names/parents/EXACT
measurements/palette names/triangle budget). Output the full replacement
function again in one code block, plus a one-line list of what you changed.
```

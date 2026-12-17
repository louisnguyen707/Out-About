# Prompts for building the game's characters in Blender

How to use: paste the **COMMON RULES** block, then the block for **one** character, into the AI that drives Blender (for example Claude with Blender MCP, or an assistant that writes Blender Python scripts). Make one character per conversation.

The output is a `.glb` file. It still has to be converted into the game's `.bin` format with a separate converter script (not written yet).

---

## COMMON RULES (paste before every character)

```text
You are building a low-poly character in Blender for a cozy pastel 3D web game
(three.js). The game moves each body part rigidly from a list of named joints,
so the joint names, hierarchy and positions below are a hard contract.
Follow these rules exactly.

UNITS AND AXES
- 1 Blender unit = 1 game unit. The characters are tiny (about 0.6 tall); do not scale up.
- Blender Z is up. The character FACES -Y. The character's LEFT side is +X.
- The ground is Z = 0. The character's root stands at the world origin.
- All coordinates below are in Blender space (X, Y, Z), and joint positions
  are RELATIVE TO THE PARENT JOINT.

JOINTS
- Every joint is an EMPTY object (Plain Axes, display size 0.02) with the
  exact name given (case-sensitive, no ".001" suffixes).
- Build the parent/child hierarchy exactly as listed. A joint with parent "-"
  has no parent.
- Every Empty keeps rotation (0,0,0) and scale (1,1,1). Only location is set.
  The game ignores joint rotation in the rest pose.
- Do NOT use an Armature, bones, vertex groups, skinning, shape keys or modifiers
  that remain unapplied. The game cannot read them.

MESHES
- Every visible part is a separate mesh object PARENTED to the joint it must
  move with (parent type: Object, keep transform). Several meshes may share a joint.
- A mesh moves only with its joint, so split parts at the joints
  (e.g. upper arm under ArmL, forearm + hand under ElbowL), with small
  overlaps/rounded ends so no gap shows when bending.
- Apply scale and rotation on every mesh (Ctrl+A), keep the parenting.
- Style: soft rounded chibi shapes (subdivided cubes/UV spheres, then
  applied), smooth shading, no textures, no UV maps needed.
- Budget: at most about 6000 triangles for the whole character. Every
  mesh stays under 60000 vertices. Every coordinate stays within ±3 units.

COLOURS (very important)
- The game does NOT read material colours or textures. It colours each face by
  the MATERIAL NAME, looking it up in its own palette. Use ONLY these material
  names (viewport colour shown for preview, set Base Color to it):
  skin #ffe2ca, blush #f9ab98, hair #86563f, lock #a36a48, bead #33262c,
  glint #ffffff, mouth #b25a50, tongue #f99a9a, teeth #fffdf6,
  hoodie #aad8c0, hoodieDeep #8dc2a9, tee #fffaf0, jacket #f9c55f,
  trousers #9aa1d4, denim #97b8de, navy #6584b4, shoe #f9b699,
  sneaker #f4987f, rubber #fff8ea, sole #f0dfc0, boot #9a6546,
  beanie #f0b4c2, pom #fff8f0, knit #f8ca5c, bandana #7cc0cb,
  leather #a56e48, canvas #8aa674, canvasDeep #6d8b5f, rope #e2c596,
  fur #f3a35c, cream #fff9ec, inner #f8bdb0, nose #41302f,
  pin #fbb0c0, pinB #9bd0e4, brass #e8bc66, tin #c9d9e2,
  wood #b28159, woodTop #efd2a0, paper #fffcf2, cover #f49a86, wire #84604c
- A material whose name is not in this list renders BLACK.

AMBIENT OCCLUSION (optional but recommended)
- Add a colour attribute named exactly "aOpen" (Point domain, float colour).
  Store baked ambient occlusion in it as greyscale: 1.0 (white) = open to the
  sky, about 0.2 = deep folds (armpits, under the chin, between the legs).
  If you skip this, fill it with white.

EXPORT
- File > Export > glTF 2.0, format "glTF Binary (.glb)", +Y Up ON,
  Apply Modifiers ON, include Empties/all objects, materials "Export",
  colour attributes ON. Name the file as told in the character block.
- Before exporting, print the object hierarchy (name, parent, location) and the
  triangle count, and check that every joint name in the list exists exactly once.
```

---

## CHILD (the player): `child.glb`

```text
CHARACTER: "child", the player character. A small, cheerful kid
(about 0.62 tall) on a day out in the countryside: chubby round head (big,
about 40% of the height), short messy brown hair with a fringe tuft at the
front and one cowlick strand sticking up on top, small dark bead eyes with a
white glint, pink blush on the cheeks, mint green hoodie (hoodie, cuffs and
hem hoodieDeep), lavender-blue trousers (trousers), chunky peach sneakers
(shoe with sole), and a small brown leather satchel (leather) on the right hip
on a strap across the chest.
Arms hang relaxed at the sides in the rest pose, legs straight and slightly
apart. Hands are simple round mitts (skin).

JOINTS (name - parent - location relative to the parent):
Hips      - -        - (0, 0, 0.251)   pelvis; centre of the hips
LegL      - Hips     - (0.042, 0, 0)   left hip joint; Z offset MUST be 0
KneeL     - LegL     - (0, 0, -0.0904) EXACT
FootL     - KneeL    - (0, 0, -0.0869) EXACT, ankle
LegR      - Hips     - (-0.042, 0, 0)
KneeR     - LegR     - (0, 0, -0.0904)
FootR     - KneeR    - (0, 0, -0.0869)
Torso     - Hips     - (0, 0, 0.03)    base of the spine
Head      - Torso    - (0, 0, 0.156)   neck pivot
Eyes      - Head     - (0, -0.095, 0.10)  centre between the eyes, on the face
Flicks    - Head     - (0, -0.05, 0.18)   root of the fringe tuft
Cowlick   - Head     - (0, 0.02, 0.205)   root of the cowlick strand
ArmL      - Torso    - (0.098, 0, 0.1275) left shoulder
ElbowL    - ArmL     - (0, 0, -0.09)
ArmR      - Torso    - (-0.098, 0, 0.1275)
ElbowR    - ArmR     - (0, 0, -0.09)
Bag       - Torso    - (-0.095, -0.02, 0.06)  top of the satchel, where the strap attaches

HARD MEASUREMENTS (the walk cycle is computed from them):
- The bottom of each shoe is exactly 0.0725 below its Foot joint, so the
  soles touch Z = 0. The sole reaches about 0.078 BEHIND the ankle (+Y) and
  about 0.15 IN FRONT (-Y): big chunky shoes.
- The centre of each hand (fist) is at (±0.029, -0.052, -0.102) relative to
  its Elbow (+X for the left hand). The game moves the hands to hold a bow and a fishing
  rod with this point.

WHAT GOES UNDER WHICH JOINT:
- Hips: trouser seat/waist. LegL/R: thighs. KneeL/R: shins. FootL/R: shoes.
- Torso: hoodie body, strap. Head: face, ears, hair cap, blush, mouth.
- Eyes: the two eye beads + glints ONLY (the game squashes this joint
  vertically to blink, so it must sit at the eyes' centre height).
- Flicks: the fringe tuft (it bounces when walking).
- Cowlick: the strand on top (it sways).
- ArmL/R: upper sleeves. ElbowL/R: forearm sleeves + hands.
- Bag: the satchel, hanging BELOW its joint (it swings like a pendulum).
```

---

## CORGI (the pet that follows the player): `corgi.glb`

```text
CHARACTER: "corgi", a tiny corgi puppy that walks UPRIGHT ON ITS HIND LEGS
next to the player, like a little companion (about 0.5 tall). Orange fur
(fur) with cream (cream) muzzle, chest, belly and paws, big upright pointed ears with
pink insides (inner), dark nose (nose), small pink tongue (tongue), bead eyes
(bead + glint), a fluffy short tail, a small green canvas backpack (canvas,
straps canvasDeep) with a paper pinwheel on a stick poking up from it
(blades alternating pin and pinB, stick wood).
Front legs act as little arms hanging at the chest in the rest pose.

JOINTS (name - parent - location relative to the parent):
Hips      - -        - (0, 0, 0.197)
LegL      - Hips     - (0.04, 0, 0)    Z offset MUST be 0
KneeL     - LegL     - (0, 0, -0.0711) EXACT
FootL     - KneeL    - (0, 0, -0.0754) EXACT
LegR      - Hips     - (-0.04, 0, 0)
KneeR     - LegR     - (0, 0, -0.0711)
FootR     - KneeR    - (0, 0, -0.0754)
Torso     - Hips     - (0, 0, 0.03)
Head      - Torso    - (0, -0.02, 0.14)
Eyes      - Head     - (0, -0.09, 0.09)
EarL      - Head     - (0.06, 0.01, 0.16)  base of the left ear
EarR      - Head     - (-0.06, 0.01, 0.16)
ArmL      - Torso    - (0.08, -0.02, 0.10) left front leg, shoulder
ElbowL    - ArmL     - (0, 0, -0.07)
ArmR      - Torso    - (-0.08, -0.02, 0.10)
ElbowR    - ArmR     - (0, 0, -0.07)
Tail      - Hips     - (0, 0.07, 0.02)     base of the tail
Pack      - Torso    - (0, 0.07, 0.09)     centre of the backpack
Pinwheel  - Pack     - (0, 0.02, 0.10)     hub of the pinwheel

HARD MEASUREMENTS:
- Paw soles are exactly 0.049 below their Foot joint (touching Z = 0),
  reaching about 0.05 behind (+Y) and 0.10 in front (-Y) of the ankle.

WHAT GOES UNDER WHICH JOINT:
- Hips: rump. LegL/R, KneeL/R: hind legs. FootL/R: hind paws.
- Torso: chest and belly. Head: head, muzzle, nose, tongue, cheeks.
- Eyes: eyes only (squashed vertically to blink).
- EarL/R: one ear each, rising ABOVE the joint (they flop and twitch).
- ArmL/R + ElbowL/R: front legs and front paws.
- Tail: the tail, pointing backwards (+Y) from its joint (it wags side to side).
- Pack: backpack and straps (it bobs). Pinwheel: blades + hub only. It SPINS
  around the Y axis (front-to-back), so the blades lie in the XZ plane, facing
  backwards. The stick goes under Pack.
```

---

## READER (NPC sitting reading on the meadow): `reader.glb`

```text
CHARACTER: "reader", a calm young person sitting cross-legged on the grass
and reading a book held in both hands in front of the chest. It never walks;
the game only breathes, nods the head, blinks, taps the left foot and turns
a page. Sitting height about 0.55. Pink knit beanie (beanie) with a pom (pom),
brown hair (hair) showing below it, round wire glasses (wire), bead eyes
(bead + glint) looking down at the book, mint hoodie (hoodie / hoodieDeep),
lavender trousers (trousers), peach shoes (shoe, sole). Book: covers (cover),
pages (paper).

JOINTS (name - parent - location relative to the parent):
Body      - -        - (0, 0, 0)        on the ground, under the centre of the seat
Head      - Body     - (0, 0, 0.32)     neck pivot
Eyes      - Head     - (0, -0.095, 0.085)  centre between the eyes
ArmR      - Body     - (-0.10, -0.01, 0.26)  right shoulder
FootL     - Body     - (0.05, -0.16, 0.03)   left ankle (the foot that taps)
Page      - Body     - (0, -0.20, 0.15)      bottom of the book's spine

THE BOOK AND THE PAGE (important):
- The spine of the book runs from the Page joint along the direction
  (0, 0.581, 0.814): tilted so the top leans back towards the reader's face.
  The spine is 0.12 long.
- The open book lies in a shallow V around the spine: the left half on the +X
  side, the right half on the -X side, each about 0.085 wide (covers + a few
  stacked pages), under Body.
- ONE separate turning page: a thin flat sheet (0.002 thick) under the Page joint,
  lying in the plane that contains the spine direction and +X, extending from
  the spine towards +X, 0.08 wide and 0.12 tall. The game rotates this page
  around the spine axis from the right side to the left side.

WHAT GOES UNDER WHICH JOINT:
- Body: torso, hips, crossed legs, right shoe, left arm + left hand holding
  the left half of the book, both book halves (it breathes by scaling).
- Head: face, hair, beanie, pom, glasses. Eyes: eyes only (blink).
- ArmR: the whole right arm + hand, resting at the right edge of the book
  (it lifts slightly to turn the page).
- FootL: the left shoe only (it taps).
- Page: the single turning page only.
```

---

## Notes for the person running this

- **Fixed measurements:**
  - The positions marked EXACT, and the `Hips` height, are the numbers the game uses to compute walking (`hip`, `thigh`, `shin`, `sole` in `src/characters/models.js`). If they are wrong, the feet sink into the ground or float.
  - The other positions (Head, Eyes, Ear…) can move a little to suit the drawing. Only the names and the parent joint must stay as written.
- **Converting:**
  - After exporting the `.glb` files, you need a script that turns `.glb` into `.bin`, and writes the files into `assets/`. Then run `npm run build`: it updates the sizes in `FILES` of `index.html`.
  - `tools/make_placeholder_models.py` already has the `.bin` encoder. Only the `.glb` reading part is missing.

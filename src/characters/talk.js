// NPC nói chuyện: lại gần thì chào, đứng gần thì kể chuyện từng câu, đi xa thì tạm biệt.
// Lời nằm trong r_.residents (text/index.js), chọn theo type của NPC; trong world/maps.js
// một resident có thể ghi talk: `tên khác` để mượn lời của type khác, hoặc talk: !1 để im lặng.

var TALK_NEAR = 3.6; // lại gần hơn chừng này (m) thì NPC chào
var TALK_FAR = 6; // đi xa hơn chừng này thì NPC tạm biệt
var TALK_FIRST = 0.6; // chờ NPC quay mặt lại rồi mới chào (giây)
var TALK_EVERY = 5.5; // khoảng nghỉ giữa hai câu khi đứng gần (giây)
var TALK_NAME = 3; // tên còn hiện thêm chừng này giây sau câu tạm biệt
var TALK_TINT = `#f9c55f`;

function residentTalk({ residents, specs, hero, camera, music, speech }) {
  let pick = (list) => list?.[Math.floor(Math.random() * list.length)],
    speakers = residents.map((actor, i) => {
      let spec = specs[i],
        box = new Box3().setFromObject(actor.root);
      return {
        actor,
        key: spec.talk === !1 ? null : (spec.talk ?? spec.type),
        tint: spec.tint ?? TALK_TINT,
        label: speech.person(),
        top: box.max.y - actor.root.position.y + 0.12,
        head: new Vector3(),
        near: !1,
        wait: 0,
        named: 0,
        chat: Math.floor(Math.random() * 5),
      };
    }),
    words = (s) => (s.key ? r_.residents?.[s.key] : null),
    name = (s, on) => s.label.set({ name: on ? (words(s)?.name ?? ``) : ``, tint: s.tint }),
    say = (s, line) => {
      line && (s.label.say(line), music.pop(1 / (1 + camera.position.distanceTo(s.head) / 14)));
    };
  // đổi ngôn ngữ: tên đang hiện cũng đổi theo
  a_(() => speakers.forEach((s) => name(s, s.named > 0)));
  return {
    /** Gọi mỗi khung hình, sau khi camera đã đặt xong. `active`: đang tự đi chơi (không phải phim). */
    update(dt, active) {
      for (let s of speakers) {
        let { actor: a, label: l } = s,
          lines = words(s),
          d = Math.hypot(hero.x - a.x, hero.z - a.z);
        if (lines && active && !s.near && d < TALK_NEAR)
          ((s.near = !0), (s.wait = TALK_FIRST), (s.named = 1 / 0), name(s, !0));
        else if (s.near && (!active || d > TALK_FAR)) {
          ((s.near = !1), (s.named = TALK_NAME));
          active ? say(s, pick(lines?.bye)) : (l.hush(), (s.named = 0), name(s, !1));
        }
        // câu đầu mỗi lần gặp là lời chào, sau đó kể tiếp từ chỗ lần trước bỏ dở
        if (s.near && (s.wait -= dt) <= 0) {
          (say(s, s.said ? lines.chat[s.chat++ % lines.chat.length] : pick(lines.hello)),
            (s.said = !0),
            (s.wait = TALK_EVERY));
        }
        s.near || (s.said = !1);
        s.named > 0 && !s.near && (s.named -= dt) <= 0 && name(s, !1);
        (s.head.set(a.x, a.root.position.y + s.top, a.z), l.follow(camera, s.head));
      }
    },
  };
}

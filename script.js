(() => {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  $$("[data-page]").forEach((a) => {
    if (a.dataset.page === document.body.dataset.page)
      a.classList.add("active");
  });
  const video = $(".galaxy-video");
  if (video) {
    video.play().catch(() => {});
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) video.play().catch(() => {});
    });
  }
  const canvas = $("#stars");
  if (canvas) {
    const c = canvas.getContext("2d");
    let stars = [];
    function resize() {
      const d = Math.min(devicePixelRatio || 1, 2);
      canvas.width = innerWidth * d;
      canvas.height = innerHeight * d;
      c.setTransform(d, 0, 0, d, 0, 0);
      stars = Array.from(
        { length: Math.min(180, Math.floor(innerWidth / 6)) },
        () => ({
          x: Math.random() * innerWidth,
          y: Math.random() * innerHeight,
          r: Math.random() * 1.5 + 0.25,
          a: Math.random() * 0.7 + 0.2,
          v: Math.random() * 0.35 + 0.05,
          p: Math.random() * 6.28,
        }),
      );
    }
    function draw() {
      c.clearRect(0, 0, innerWidth, innerHeight);
      for (const s of stars) {
        s.y += s.v;
        s.p += 0.018;
        if (s.y > innerHeight) {
          s.y = 0;
          s.x = Math.random() * innerWidth;
        }
        c.beginPath();
        c.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        c.fillStyle = `rgba(230,225,255,${s.a * (0.65 + 0.35 * Math.sin(s.p))})`;
        c.fill();
      }
      requestAnimationFrame(draw);
    }
    addEventListener("resize", resize);
    resize();
    draw();
  }
  const modal = $("#songModal"),
    music = $("#musicBtn"),
    audio = $("#bgMusic");
  const playMusic = () => {
    if (audio) {
      audio
        .play()
        .then(() => {
          if (music) music.textContent = "♫ Đang phát nhạc";
        })
        .catch(() => {});
    }
  };
  playMusic();
  // Browsers may block audible autoplay; start playback on the first user interaction.
  const startOnInteraction = () => {
    playMusic();
    document.removeEventListener("pointerdown", startOnInteraction);
    document.removeEventListener("keydown", startOnInteraction);
  };
  document.addEventListener("pointerdown", startOnInteraction, { once: true });
  document.addEventListener("keydown", startOnInteraction, { once: true });
  music?.addEventListener("click", () => {
    if (!audio) return;
    if (audio.paused) {
      playMusic();
      if (modal) modal.classList.add("show");
    } else {
      audio.pause();
      if (music) music.textContent = "♫ Phát bài hát";
    }
  });
  $("#closeSong")?.addEventListener("click", () => {
    modal?.classList.remove("show");
  });
  function toast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2600);
  }
  const letterEl = $("#letterText");
  if (letterEl) {
    const letter = `Long này,

Chúc mừng sinh nhật nhé em zai! Vậy là em đã bước sang tuổi 19 rồi. Mong rằng hành trình phía trước sẽ có thật nhiều niềm vui, những người bạn tốt và những cơ hội tuyệt vời.

Cảm ơn em zai vì đã là một người bạn đáng quý. Chúc em zai luôn giữ được sự tự tin, tinh thần lạc quan và lòng nhiệt huyết với những điều mình yêu thích. Có những ngày thật rực rỡ, cũng sẽ có ngày không như ý, nhưng mong em zai luôn tin vào bản thân và bước tiếp theo cách của riêng mình.

Tuổi mới: học được điều hay, làm được điều thích, đi đến nơi muốn đến và tạo ra thật nhiều kỷ niệm đáng nhớ.

Sinh nhật vui vẻ nhé em zai Việt Long! 🎂`;
    let i = 0;
    const timer = setInterval(() => {
      letterEl.textContent = letter.slice(0, ++i);
      if (i >= letter.length) clearInterval(timer);
    }, 22);
  }
  const fw = $("#fireworks");
  let ctx,
    fwW = 0,
    fwH = 0,
    particles = [];
  if (fw) {
    ctx = fw.getContext("2d");
    function resizeFW() {
      const r = fw.getBoundingClientRect(),
        d = Math.min(devicePixelRatio || 1, 2);
      fw.width = r.width * d;
      fw.height = r.height * d;
      fwW = r.width;
      fwH = r.height;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    function burst(x = Math.random() * fwW, y = Math.random() * fwH * 0.65) {
      const hue = Math.random() * 360;
      for (let i = 0; i < 65; i++) {
        const a = (Math.PI * 2 * i) / 65 + Math.random() * 0.08,
          s = Math.random() * 3.5 + 1.2;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 1,
          decay: Math.random() * 0.012 + 0.009,
          hue,
        });
      }
    }
    function animate() {
      ctx.clearRect(0, 0, fwW, fwH);
      if (Math.random() < 0.035) burst();
      particles = particles.filter((p) => p.life > 0);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.vx *= 0.99;
        p.life -= p.decay;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},100%,75%,${p.life})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = ctx.fillStyle;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      requestAnimationFrame(animate);
    }
    addEventListener("resize", resizeFW);
    resizeFW();
    animate();
    $("#moreFireworks")?.addEventListener("click", () => {
      for (let i = 0; i < 8; i++)
        setTimeout(
          () =>
            burst(
              fwW * (0.12 + Math.random() * 0.76),
              fwH * (0.15 + Math.random() * 0.55),
            ),
          i * 220,
        );
    });
  }
  $("#blowBtn")?.addEventListener("click", () => {
    $("#cake")?.classList.add("off");
    toast("Điều ước đã được gửi tới vũ trụ ✦");
    if (fw)
      for (let i = 0; i < 5; i++)
        setTimeout(
          () =>
            burst(
              fwW * (0.2 + Math.random() * 0.6),
              fwH * (0.2 + Math.random() * 0.35),
            ),
          i * 180,
        );
  });
  $("#relightBtn")?.addEventListener("click", () => {
    $("#cake")?.classList.remove("off");
    toast("Ngọn nến đã sáng trở lại ✨");
  });
  const gift = $("#giftBox"),
    giftMessage = $("#giftMessage"),
    giftCaption = $("#giftCaption");
  function toggleGift() {
    if (!gift) return;
    const opened = gift.classList.toggle("open");
    giftMessage?.classList.toggle("show", opened);
    if (giftCaption)
      giftCaption.textContent = opened
        ? "A SURPRISE JUST FOR YOU"
        : "A LITTLE SURPRISE FOR YOU";
    toast(
      opened ? "Hộp quà bí mật đã được mở ✨" : "Hộp quà đã được đóng lại 🎁",
    );
    if (opened && fw)
      for (let i = 0; i < 4; i++)
        setTimeout(
          () =>
            burst(
              fwW * (0.36 + Math.random() * 0.28),
              fwH * (0.28 + Math.random() * 0.28),
            ),
          i * 150,
        );
  }
  gift?.addEventListener("click", toggleGift);
  gift?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleGift();
    }
  });
  $("#openGiftBtn")?.addEventListener("click", toggleGift);
  const aura = document.createElement("div");
  aura.className = "pointer-aura";
  document.body.appendChild(aura);
  let last = 0;
  addEventListener(
    "pointermove",
    (e) => {
      document.body.style.setProperty("--mx", e.clientX + "px");
      document.body.style.setProperty("--my", e.clientY + "px");
      aura.style.left = e.clientX + "px";
      aura.style.top = e.clientY + "px";
      aura.classList.add("active");
      if (
        e.pointerType === "mouse" &&
        performance.now() - last > 100 &&
        Math.random() > 0.45
      ) {
        last = performance.now();
        const sp = document.createElement("span");
        sp.className = "sparkle-pop";
        sp.textContent = ["✦", "✧", "⋆"][Math.floor(Math.random() * 3)];
        sp.style.left = e.clientX + "px";
        sp.style.top = e.clientY + "px";
        document.body.appendChild(sp);
        setTimeout(() => sp.remove(), 850);
      }
    },
    { passive: true },
  );
  addEventListener("pointerdown", () => aura.classList.add("down"));
  addEventListener("pointerup", () => aura.classList.remove("down"));
  addEventListener("pointerleave", () => aura.classList.remove("active"));
  $$(".panel").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const r = card.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-2px)`;
      card.classList.add("tilt-active");
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
      card.classList.remove("tilt-active");
    });
  });
})();

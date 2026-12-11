
(() => {
  "use strict";

  /* =========================
     CIRCUIT BACKGROUND
     ========================= */

  const canvas = document.getElementById("circuit");

  if (canvas) {
    const ctx = canvas.getContext("2d");

    if (ctx) {
      let width = 0;
      let height = 0;
      let particles = [];
      let frame = 0;
      let animationId = null;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      function resize() {
        const ratio = Math.min(
          window.devicePixelRatio || 1,
          2
        );

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        particles = Array.from({ length: 35 }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          speed: 0.3 + Math.random() * 0.8,
          size: 1 + Math.random() * 2
        }));
      }

      function animate() {
        ctx.clearRect(0, 0, width, height);

        frame += 0.01;

        particles.forEach(p => {
          p.y += p.speed;

          if (p.y > height) {
            p.y = 0;
            p.x = Math.random() * width;
          }

          const alpha = 0.15 + Math.sin(frame + p.x) * 0.12;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

          ctx.fillStyle =
            `rgba(25,207,255,${Math.max(0.05, alpha)})`;

          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + 35, p.y - 35);

          ctx.strokeStyle = "rgba(25,207,255,.10)";
          ctx.stroke();
        });

        if (!reducedMotion) {
          animationId = requestAnimationFrame(animate);
        }
      }

      resize();
      animate();

      window.addEventListener("resize", resize);

      document.addEventListener("visibilitychange", () => {
        if (document.hidden && animationId !== null) {
          cancelAnimationFrame(animationId);
          animationId = null;
        } else if (!document.hidden && !reducedMotion && animationId === null) {
          animate();
        }
      });
    }
  }

  /* =========================
     REVEAL ANIMATIONS
     ========================= */

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    revealItems.forEach(element => {
      observer.observe(element);
    });

  } else {
    revealItems.forEach(element => {
      element.classList.add("visible");
    });
  }

})();
                        

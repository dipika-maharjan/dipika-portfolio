import { useEffect } from "react";

export default function CursorGlitter() {
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.className = "cursor-glitter-canvas";
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let DPR = window.devicePixelRatio || 1;

    function resize() {
      DPR = window.devicePixelRatio || 1;
      canvas.width = Math.floor(canvas.clientWidth * DPR);
      canvas.height = Math.floor(canvas.clientHeight * DPR);
      ctx.scale(DPR, DPR);
    }

    resize();
    window.addEventListener("resize", resize);

    const particles = [];

    const styles = getComputedStyle(document.documentElement);
    const themeColors = [
      (styles.getPropertyValue("--plum") || "#7a2d6b").trim(),
      (styles.getPropertyValue("--lavender") || "#e8d5f5").trim(),
      (styles.getPropertyValue("--rose") || "#d4788c").trim(),
    ];

    let lastSpawn = 0;
    function spawn(x, y) {
      const now = Date.now();
      // slightly less throttle so effect is a bit more visible
      if (now - lastSpawn < 60) return;
      lastSpawn = now;

      // usually one particle, sometimes two for a bit more sparkle
      const count = Math.random() < 0.22 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.7) * 1.0 - 0.4,
          size: 1 + Math.random() * 1.8,
          life: 0,
          ttl: 32 + Math.random() * 20,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.07,
          color: themeColors[Math.floor(Math.random() * themeColors.length)],
        });
      }
    }

    let mouseX = -1000,
      mouseY = -1000;

    function onMove(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      spawn(mouseX, mouseY);
    }

    function onLeave() {
      mouseX = -1000;
      mouseY = -1000;
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);

    let rafId;

    function drawStar(x, y, r, rotation, alpha, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color || "rgba(255,255,255,0.95)";
      // simple 4-point star
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.25, -r * 0.25);
      ctx.lineTo(r, 0);
      ctx.lineTo(r * 0.25, r * 0.25);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.25, r * 0.25);
      ctx.lineTo(-r, 0);
      ctx.lineTo(-r * 0.25, -r * 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function render() {
      ctx.clearRect(0, 0, canvas.width / DPR, canvas.height / DPR);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.015; // gentler gravity
        p.rotation += p.spin;
        const t = p.life / p.ttl;
        const alpha = Math.max(0, 1 - t);
        const size = p.size * (1 - t * 0.6);
        drawStar(p.x, p.y, size, p.rotation, alpha * 0.85, p.color);
        if (p.life > p.ttl) particles.splice(i, 1);
      }
      rafId = requestAnimationFrame(render);
    }

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", resize);
      document.body.removeChild(canvas);
    };
  }, []);

  return null;
}

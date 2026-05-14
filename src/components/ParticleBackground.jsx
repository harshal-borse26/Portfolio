import { useEffect, useRef } from "react";

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width, height, particles, animationId;

    const init = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = [];

      // Layer 1: Small fog blobs (much smaller, barely there)
      for (let i = 0; i < 20; i++) {
        particles.push({
          type: "blob",
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 60 + 30,   // was 200-300, now 30-90
          speedX: (Math.random() - 0.5) * 0.08,
          speedY: (Math.random() - 0.5) * 0.08,
          opacity: Math.random() * 0.015 + 0.005, // extremely faint
          color: Math.random() > 0.5 ? [79, 140, 255] : [167, 139, 250]
        });
      }

      // Layer 2: Tiny dust motes
      for (let i = 0; i < 60; i++) {
        particles.push({
          type: "dust",
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 12 + 4,    // much smaller
          speedX: (Math.random() - 0.5) * 0.2,
          speedY: (Math.random() - 0.5) * 0.2,
          opacity: Math.random() * 0.04 + 0.01,
          color: Math.random() > 0.7 ? [79, 140, 255] : [167, 139, 250]
        });
      }

      // Layer 3: Sparkles
      for (let i = 0; i < 70; i++) {
        particles.push({
          type: "sparkle",
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1 + 0.3,
          speedX: (Math.random() - 0.5) * 0.4,
          speedY: (Math.random() - 0.5) * 0.4,
          opacity: Math.random() * 0.4 + 0.1,
          color: [255, 255, 255]
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Super faint connecting lines between nearby particles
      ctx.strokeStyle = "rgba(79,140,255,0.02)";
      ctx.lineWidth = 0.3;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          if (a.type === "sparkle" || b.type === "sparkle") continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(79,140,255,${0.015 * (1 - dist / 150)})`;
            ctx.stroke();
          }
        }
      }

      // Draw each particle
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        // wrap around with a soft margin
        if (p.x < -150) p.x = width + 150;
        if (p.x > width + 150) p.x = -150;
        if (p.y < -150) p.y = height + 150;
        if (p.y > height + 150) p.y = -150;

        if (p.type === "blob") {
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          gradient.addColorStop(0, `rgba(${p.color.join(",")}, ${p.opacity})`);
          gradient.addColorStop(1, "rgba(11,14,20,0)");
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color.join(",")}, ${p.opacity})`;
          ctx.fill();
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    init();
    animate();
    window.addEventListener("resize", init);
    return () => {
      window.removeEventListener("resize", init);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};

export default ParticleBackground;
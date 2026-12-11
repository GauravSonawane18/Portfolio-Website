"use client";

import { useEffect, useRef } from "react";

const CyberBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let rafId;

    // Soft out-of-focus 3D studio bokeh spheres
    const orbs = Array.from({ length: 24 }, (_, idx) => {
      const radius = Math.random() * 18 + 8;
      const isAccent = idx % 3 === 0;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: radius,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        color: isAccent ? "0, 255, 153" : "150, 175, 255",
        alpha: isAccent ? Math.random() * 0.14 + 0.05 : Math.random() * 0.08 + 0.03,
      };
    });

    const animate = () => {
      ctx.clearRect(0, 0, w, h);

      orbs.forEach((orb) => {
        orb.x += orb.vx;
        orb.y += orb.vy;

        if (orb.x < -orb.r || orb.x > w + orb.r) orb.vx *= -1;
        if (orb.y < -orb.r || orb.y > h + orb.r) orb.vy *= -1;

        const grad = ctx.createRadialGradient(
          orb.x - orb.r * 0.3,
          orb.y - orb.r * 0.3,
          orb.r * 0.1,
          orb.x,
          orb.y,
          orb.r
        );
        grad.addColorStop(0, `rgba(${orb.color}, ${orb.alpha})`);
        grad.addColorStop(1, `rgba(${orb.color}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[-1] pointer-events-none opacity-80"
    />
  );
};

export default CyberBackground;

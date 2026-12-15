import { useEffect, useRef } from "react";

// These contours and iris centers are in the 1086 × 1448 avatar's coordinates.
const eyes = [
  {
    x: 516.5,
    y: 293,
    lid: "M492 300 Q503 284 521 285 Q534 285 542 295 Q508 306 492 300Z",
  },
  {
    x: 643,
    y: 267.5,
    lid: "M619 278 Q631 260 648 260 Q660 260 669 268 Q646 280 619 278Z",
  },
];

function Iris({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="13.4" fill="url(#avatar-iris)" />
      <circle r="6.3" fill="#080506" />
    </g>
  );
}

function Reflection({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse
        cx="2"
        cy="-3.6"
        rx="5.5"
        ry="2.4"
        fill="#aeceff"
        opacity=".18"
      />
      <circle cx="4" cy="-4.2" r="1.95" fill="#f5fbff" />
      <circle cx="-2.7" cy="-2.7" r="1.15" fill="#b1d4ff" opacity=".73" />
    </g>
  );
}

export default function TrackingAvatar({ src, active }) {
  const actor = useRef(null);
  const layer = useRef(null);
  const pupils = useRef(null);
  const reflections = useRef(null);

  useEffect(() => {
    if (!active) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointer = null;
    let x = 0,
      y = 0;
    const overlay = layer.current;
    const irises = pupils.current;
    const highlights = reflections.current;

    function update() {
      frame = 0;
      let targetX = 0,
        targetY = 0;
      if (pointer) {
        const rect = actor.current.getBoundingClientRect();
        // Use the midpoint of both eyes, so the gaze stays parallel up close.
        const dx = pointer.clientX - rect.left - rect.width * (580 / 1086);
        const dy = pointer.clientY - rect.top - rect.height * (280 / 1448);
        const distance = Math.hypot(dx, dy, rect.width * 0.32);
        targetX = (9.5 * dx) / distance;
        targetY = (5.5 * dy) / distance;
      }

      x += (targetX - x) * 0.24;
      y += (targetY - y) * 0.24;
      irises.setAttribute("transform", `translate(${x} ${y})`);
      // The light on the cornea moves less than the iris beneath it.
      highlights.setAttribute("transform", `translate(${x * 0.8} ${y * 0.28})`);
      if (Math.hypot(targetX - x, targetY - y) > 0.025) {
        frame = requestAnimationFrame(update);
      }
    }

    function track(event) {
      if (motion.matches || event.pointerType === "touch") return;
      pointer = event;
      overlay.style.opacity = "1";
      if (!frame) frame = requestAnimationFrame(update);
    }

    function reset() {
      pointer = null;
      overlay.style.opacity = "0";
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener("pointermove", track, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    motion.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      overlay.style.opacity = "0";
      irises.removeAttribute("transform");
      highlights.removeAttribute("transform");
      window.removeEventListener("pointermove", track);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      motion.removeEventListener("change", reset);
    };
  }, [active]);

  return (
    <div ref={actor} className="actor" aria-hidden="true">
      <img src={src} alt="" fetchPriority="high" />
      <svg className="avatar-gaze" viewBox="480 250 200 60" ref={layer}>
        <defs>
          <clipPath id="avatar-lids">
            {eyes.map((eye) => (
              <path key={eye.x} d={eye.lid} />
            ))}
          </clipPath>
          <radialGradient id="avatar-iris" cx=".51" cy=".58" r=".55">
            <stop offset=".4" stopColor="#392216" />
            <stop offset=".68" stopColor="#51351d" />
            <stop offset=".85" stopColor="#2c1b12" />
            <stop offset="1" stopColor="#11090a" />
          </radialGradient>
          <linearGradient id="avatar-lid-shade" x1="0" y1="0" x2=".08" y2=".96">
            <stop stopColor="#100604" stopOpacity=".9" />
            <stop offset=".44" stopColor="#230f12" stopOpacity=".18" />
            <stop offset=".78" stopColor="#5b2215" stopOpacity=".05" />
            <stop offset="1" stopColor="#431c16" stopOpacity=".46" />
          </linearGradient>
          <radialGradient id="avatar-sclera" r=".56">
            <stop stopColor="#ebe1df" />
            <stop offset=".68" stopColor="#b3a2a5" />
            <stop offset="1" stopColor="#704537" />
          </radialGradient>
        </defs>
        <g clipPath="url(#avatar-lids)">
          {eyes.map((eye) => (
            <path key={eye.x} d={eye.lid} fill="url(#avatar-sclera)" />
          ))}
          <g ref={pupils}>
            {eyes.map((eye) => (
              <Iris key={eye.x} x={eye.x} y={eye.y} />
            ))}
          </g>
          {eyes.map((eye) => (
            <path
              key={eye.x}
              d={eye.lid}
              fill="url(#avatar-lid-shade)"
              stroke="#260f0b"
              strokeOpacity=".4"
              strokeWidth="1.2"
            />
          ))}
          <g ref={reflections} opacity=".88">
            {eyes.map((eye) => (
              <Reflection key={eye.x} x={eye.x} y={eye.y} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}

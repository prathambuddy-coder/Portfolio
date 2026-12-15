import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Download,
} from "lucide-react";
import TrackingAvatar from "./TrackingAvatar.jsx";
import Illustration from "./ProjectDiagrams.jsx";
import "@fontsource/anton/latin-400.css";
import "@fontsource/caveat-brush/latin-400.css";
import "./studio.css";

const clamp = (n) => Math.max(0, Math.min(1, n));
const ease = (n) => n * n * (3 - 2 * n);
const avatar = "/avatar.png";

function Pass() {
  return (
    <div className="pass-rig">
      <div className="lanyard" />
      <div className="clasp" />
      <a
        className="pass"
        href="/resume.pdf"
        download="Pratham Wankhade Resume.pdf"
        aria-label="Download Pratham’s résumé"
      >
        <div className="id-paper">
          <div className="id-top">
            <img src="/pw.svg" alt="" />
            VIT Pune
          </div>
          <div className="passport">
            <img src={avatar} alt="" />
          </div>
          <strong>
            Pratham
            <br />
            Wankhade
          </strong>
          <span>AI &amp; ML Engineering</span>
          <div className="id-action">
            Résumé <Download />
          </div>
        </div>
      </a>
    </div>
  );
}

function Computer({ item, active, go }) {
  return (
    <div className="machine">
      <div className="spin">
        <div className="cover">
          <img src="/pw.svg" alt="" />
        </div>
        <div className="monitor">
          <div className="glass">
            <div className="demo" key={item.id}>
              <Illustration category={item.category} />
            </div>
          </div>
        </div>
        <div className="hinge" />
      </div>
      <button
        type="button"
        className="screen-hit"
        onClick={go}
        aria-label={active ? "Show next project" : "Open projects"}
      />
    </div>
  );
}

export default function Studio({ projects, children }) {
  const runway = useRef(null);
  const touch = useRef(null);
  const [step, setStep] = useState(-1);
  const active = step >= 0;
  const current = projects[Math.max(step, 0)];
  const last = step === projects.length - 1;

  useLayoutEffect(() => {
    const root = runway.current;
    const stage = root.querySelector(".studio");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let settleTimer;
    let previous = scrollY;
    let forward = true;
    let dragging = false;
    // Finish only the first camera turn, leaving project and document scrolling native.
    function settle() {
      if (dragging || reduced.matches) return;
      const progress = -root.getBoundingClientRect().top / stage.offsetHeight;
      if (progress > 0.025 && progress < 0.985) {
        const toCase = forward ? progress > 0.055 : progress > 0.95;
        document
          .getElementById(toCase ? "projects" : "home")
          .scrollIntoView({ behavior: "smooth" });
      }
    }
    function onScroll() {
      if (scrollY !== previous) forward = scrollY > previous;
      previous = scrollY;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 210);
      schedule();
    }
    const hold = () => {
      dragging = true;
    };
    const release = () => {
      dragging = false;
      onScroll();
    };

    function paint() {
      frame = 0;
      const h = stage.offsetHeight;
      const position = -root.getBoundingClientRect().top / h;
      const dive = reduced.matches
        ? Number(position >= 0.5)
        : ease(clamp(position));
      const next =
        (position < 0.72 && !reduced.matches) || position < 0.5
          ? -1
          : Math.min(projects.length - 1, Math.round((position - 1) / 0.8));
      setStep(next);
      const put = (name, v) => stage.style.setProperty(name, v);
      put("--dive", dive);
      put("--exit", ease(clamp(dive * 1.72)));
      put("--turn", (1 - dive) * -180 + "deg");
      put("--lift", Math.sin(dive * Math.PI));
      put(
        "--project-in",
        reduced.matches
          ? Number(next >= 0)
          : ease(clamp((position - 0.73) / 0.24)),
      );
      const progress = clamp((position - 1) / 0.8 - Math.max(0, next) + 0.5);
      put("--playhead", reduced.matches ? 1 : progress);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    // The app mounts after the browser's initial attempt to resolve the URL fragment.
    const target = document.getElementById(location.hash.slice(1));
    if (target && !scrollY)
      target.scrollIntoView({ behavior: "instant", block: "start" });
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchstart", hold, { passive: true });
    window.addEventListener("touchend", release, { passive: true });
    window.addEventListener("touchcancel", release, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchstart", hold);
      window.removeEventListener("touchend", release);
      window.removeEventListener("touchcancel", release);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, [projects]);

  function move(index) {
    const id =
      index < 0
        ? "home"
        : index >= projects.length
          ? "about"
          : projects[index].id;
    history.replaceState(history.state, "", "#" + id);
    document.getElementById(id).scrollIntoView({ block: "start" });
  }
  useEffect(() => {
    function key(e) {
      if (
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.defaultPrevented ||
        document.querySelector("dialog[open]")
      )
        return;
      if (e.target.closest("input,select,textarea,[contenteditable]")) return;
      const box = runway.current.getBoundingClientRect();
      if (box.top > 1 || box.bottom < innerHeight * 0.86) return;
      if (e.code === "Space" && e.target.closest("button,a")) return;
      const dir = ["ArrowDown", "ArrowRight", "PageDown", "Space"].includes(
        e.code,
      )
        ? 1
        : ["ArrowUp", "ArrowLeft", "PageUp"].includes(e.code)
          ? -1
          : 0;
      if (!dir) return;
      e.preventDefault();
      if (!e.repeat) move(step + dir);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  function swipe(e) {
    if (!touch.current) return;
    const x = e.changedTouches[0].clientX - touch.current.clientX;
    const y = e.changedTouches[0].clientY - touch.current.clientY;
    if (Math.abs(x) > 56 && Math.abs(x) > Math.abs(y) * 1.6)
      move(step - Math.sign(x));
    touch.current = null;
  }
  return (
    <section
      id="home"
      ref={runway}
      aria-label="Portfolio"
      style={{ "--count": projects.length }}
    >
      <section id="projects" aria-label="Project positions">
        {projects.map((p, i) => (
          <div id={p.id} key={p.id} style={{ top: i * 80 + "svh" }} />
        ))}
      </section>
      <div
        className="studio"
        data-case={active ? current.id : "start"}
        onTouchStart={(e) =>
          (touch.current = e.touches.length === 1 ? e.touches[0] : null)
        }
        onTouchEnd={swipe}
      >
        <div className="backdrop" aria-hidden="true" />
        <div className="cast" inert={active}>
          <h1 aria-label="Pratham Wankhade">
            <span>Pratham</span>
            <em>Wankhade</em>
          </h1>
          <TrackingAvatar src={avatar} active={!active} />
          <div className="desk" />
          <div className="studio-bio">
            <p>
              I study AI and machine learning at VIT Pune. I love building
              projects and experimenting with AI agents.
            </p>
            <a href="/resume.pdf" download="Pratham Wankhade Resume.pdf">
              Download résumé <Download />
            </a>
          </div>
          <Pass />
          <div className="studio-bottom">
            {children}
            <a href="#projects" className="scroll-work">
              Scroll into my work <ArrowDown />
            </a>
          </div>
        </div>
        <Computer
          active={active}
          item={current}
          go={() => move(last ? 0 : step + 1)}
        />
        <div className="project-layer" inert={!active}>
          <div
            className="case-info"
            key={current.id}
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="paper-ticket">
              <div className="ticket-inner">
                <span>
                  Project {String(step + 1).padStart(2, "0")} / 0
                  {projects.length}
                </span>
                <h2>{current.name}</h2>
                <p>{current.category}</p>
                {current.role && <p>{current.role}</p>}
              </div>
            </div>
            <div className="project-text">
              <p>{current.description}</p>
              <p className="stack">{current.stack}</p>
              {current.url ? (
                <a href={current.url} target="_blank" rel="noopener">
                  View on GitHub <ArrowUpRight />
                </a>
              ) : (
                <a href="#contact">
                  Ask me about it <ArrowUpRight />
                </a>
              )}
            </div>
          </div>
          <div className="case-controls">
            <button onClick={() => move(step - 1)}>
              <ArrowLeft />
              {step === 0 ? "Intro" : "Previous"}
            </button>
            <div className="case-picker">
              {projects.map(({ id, name }, i) => (
                <a
                  key={id}
                  href={"#" + id}
                  aria-label={name}
                  aria-current={step === i ? "location" : undefined}
                />
              ))}
            </div>
            <button onClick={() => move(step + 1)}>
              {last ? "About me" : "Next"}
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

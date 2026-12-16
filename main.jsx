import { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Mail,
  Maximize,
  X,
  Pause,
  Play,
} from "lucide-react";
import {
  SiPython,
  SiJavascript,
  SiOpencv,
  SiNumpy,
  SiDocker,
  SiGit,
  SiFastapi,
  SiMysql,
} from "react-icons/si";
import PillNav from "./bits/PillNav.jsx";
import About from "./About.jsx";
import LogoLoop from "./bits/LogoLoop.jsx";
import "./styles.css";
import "./portfolio.css";
import Studio from "./Studio.jsx";
import Contact from "./Contact.jsx";
import { usePortfolioMotion } from "./usePortfolioMotion.js";

const projects = [
  {
    name: "AquaSafe",
    id: "aquasafe",
    role: "Team lead",
    category: "Remote sensing",
    description:
      "I led the team building AquaSafe. It processes Sentinel-2 L2A bands to segment water bodies, cross-check masks with NDWI, and rank contamination zones with confidence scores.",
    stack: "Python · FastAPI · Deep learning · Remote sensing",
    url: "https://github.com/sushantzanwar/AquaSafe",
  },
  {
    name: "Relay",
    id: "zen",
    role: "Team lead",
    category: "Predictive maintenance",
    description:
      "I led the team that built Relay. It streams ESP32 sensor telemetry, calibrates a 60-sample healthy baseline, and flags abnormal motor vibration or temperature using Isolation Forest.",
    stack: "Python · ESP32 · Isolation Forest · VON",
    url: "https://github.com/prathambuddy-coder/Machine_health_Monitoring_System_EDI",
  },
  {
    name: "Von Fault Diagnosis",
    id: "von",
    category: "Industrial AI",
    description:
      "Replays compressor telemetry over Modbus and MQTT, flags suspect windows, and runs RAG over the machine manual with confidence-gated triage to surface fault tickets.",
    stack: "RAG · MQTT · Modbus · PostgreSQL · pgvector · Docker",
    url: "https://github.com/arunpune/von-fault-diagnosis-poc",
  },
  {
    name: "Face Recognition Attendance",
    id: "attendance",
    category: "Computer vision",
    description:
      "I built AttendAI to match student faces in live feeds or classroom photos, filter screen spoofs via blur and glare checks, and manage class attendance in Flask.",
    stack: "Python · OpenCV · Flask · dlib · face_recognition",
    url: "https://github.com/prathambuddy-coder/Attendance_system_using_face_recognition",
  },
];

function SceneViewer() {
  const dialog = useRef(null);
  return (
    <>
      <button
        className="scene-trigger"
        onClick={() => dialog.current.showModal()}
        aria-haspopup="dialog"
      >
        <Maximize /> <span>View artwork</span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Eclipse artwork"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <img
          src="/eclipse.png"
          alt="A lone traveler looks across a mountain valley toward a blue eclipse."
        />
        <button aria-label="Close scene" onClick={() => dialog.current.close()}>
          <X />
        </button>
      </dialog>
    </>
  );
}

function SocialLinks() {
  return (
    <div className="social">
      <a
        aria-label="GitHub"
        href="https://github.com/prathambuddy-coder"
        target="_blank"
        rel="noopener"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.11.8-.25.8-.56v-2.15c-3.25.71-3.94-1.38-3.94-1.38-.53-1.35-1.3-1.71-1.3-1.71-1.06-.73.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.76.4-1.27.74-1.56-2.59-.29-5.32-1.29-5.32-5.77 0-1.27.46-2.32 1.2-3.13-.12-.29-.52-1.48.12-3.09 0 0 .98-.31 3.2 1.2a11.2 11.2 0 0 1 5.83 0c2.23-1.51 3.21-1.2 3.21-1.2.64 1.61.24 2.8.12 3.09.75.81 1.2 1.86 1.2 3.13 0 4.49-2.73 5.47-5.33 5.76.42.36.79 1.07.79 2.16v3.19c0 .31.21.68.8.56A11.6 11.6 0 0 0 12 .7Z" />
        </svg>{" "}
        GitHub
      </a>
      <a
        aria-label="LinkedIn"
        href="https://www.linkedin.com/in/pratham-wankhade-53622a39b/"
        target="_blank"
        rel="noopener"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM4.4 9h3.3v10.6H4.4zm1.65-5.4a1.93 1.93 0 1 0 0 3.86 1.93 1.93 0 1 0 0-3.86ZM10 9v10.6h3.3v-5.25c0-1.39.26-2.73 1.98-2.73 1.69 0 1.72 1.58 1.72 2.82v5.16h3.3v-5.82c0-2.86-.62-5.05-3.96-5.05-1.6 0-2.67.88-3.11 1.71V9Z"
          />
        </svg>{" "}
        LinkedIn
      </a>
      <a aria-label="Email Pratham" href="mailto:prathamwankhade875@gmail.com">
        <Mail /> Email
      </a>
    </div>
  );
}
function Portfolio() {
  usePortfolioMotion();
  return (
    <>
      <header>
        <a href="#home" aria-label="Pratham Wankhade home">
          <img src="/pw.svg" width="48" height="24" alt="PW" />
        </a>
        <Navigation />
        <Sound />
        <span aria-hidden="true" className="reading-line" />
      </header>
      <main>
        <Studio projects={projects}>
          <SocialLinks />
        </Studio>
        <About>
          <div className="tools">
            <div className="about-notes">
              <div className="artwork">
                <img
                  src="/eclipse.png"
                  alt="A lone traveler at the edge of a valley under a blue eclipse."
                  loading="lazy"
                />
                <SceneViewer />
              </div>
              <p>
                The traveler under the eclipse is the kind of opening scene that
                makes me want to see where the path leads.
              </p>
              <p>
                I’ve also taken part in ET AI Hackathon 2.0 and the Adobe
                University Hackathon.
              </p>
            </div>
            <div className="about-toolkit">
              <h3>Tools I use</h3>
              <dl>
                <dt>Languages</dt>
                <dd>Python, C, C++, Java, JavaScript</dd>
                <dt>AI &amp; data</dt>
                <dd>scikit-learn, OpenCV, NumPy, Pandas, MySQL</dd>
                <dt>Development</dt>
                <dd>FastAPI, Flask, Git, Docker, AWS</dd>
                <dt>Certifications</dt>
                <dd>
                  Google &amp; Kaggle AI Agents Intensive · Infosys Springboard
                  AI, NLP &amp; Deep Learning
                </dd>
              </dl>
              <Skills />
            </div>
          </div>
        </About>
      </main>
      <Contact>
        <SocialLinks />
      </Contact>
    </>
  );
}

// Slowly vary each note of a quiet suspended chord independently.
function createAtmosphere() {
  const context = new AudioContext();
  const volume = context.createGain();
  volume.gain.value = 0;
  volume.connect(context.destination);
  const notes = [110, 164.81, 220.3, 246.94, 329.63, 440];
  notes.forEach((hz, index) => {
    const tone = context.createOscillator();
    tone.frequency.value = hz;
    const level = context.createGain();
    level.gain.value = 0.055 / (index + 1);
    const swell = context.createOscillator();
    swell.frequency.value = 0.03 + index * 0.013;
    const depth = context.createGain();
    depth.gain.value = level.gain.value * 0.84;
    swell.connect(depth).connect(level.gain);
    tone.connect(level).connect(volume);
    swell.start();
    tone.start();
  });
  return { context, volume };
}

function Sound() {
  const [status, setStatus] = useState("Sound off");
  const [audio] = useState(() => ({}));
  async function toggle() {
    const play = status === "Sound off";
    try {
      audio.engine ??= createAtmosphere();
      const { context, volume } = audio.engine;
      clearTimeout(audio.timer);
      if (play) await context.resume();
      volume.gain.setTargetAtTime(
        play ? 0.65 : 0,
        context.currentTime,
        play ? 0.35 : 0.055,
      );
      if (!play) audio.timer = setTimeout(() => context.suspend(), 450);
      setStatus(play ? "Sound on" : "Sound off");
    } catch {
      setStatus("Audio unavailable");
    }
  }
  return (
    <button
      className="sound"
      onClick={toggle}
      aria-pressed={status === "Sound on"}
      disabled={status === "Audio unavailable"}
    >
      <span className="bars" aria-hidden="true">
        <b />
        <b />
        <b />
        <b />
        <b />
      </span>
      <span className="status">{status}</span>
    </button>
  );
}

const links = ["Home", "Projects", "About", "Contact"].map((label) => ({
  label,
  href: "#" + label.toLowerCase(),
}));
function Navigation() {
  const [active, setActive] = useState("#home");
  useEffect(() => {
    const header = document.querySelector("header");
    const sections = [...document.querySelectorAll("main section,footer")];
    function update() {
      header.classList.toggle("scrolled", scrollY > 32);
      const end =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const current = end
        ? sections.at(-1)
        : sections.findLast(
            (el) => el.getBoundingClientRect().top <= innerHeight * 0.35,
          );
      setActive("#" + current?.id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <div className="navigation">
      <PillNav
        items={links}
        activeHref={active}
        hoverEffect="glide"
        indicator="dot"
        itemStyle="plain"
        intro={false}
        surface="none"
        highlightColor="var(--bright)"
        highlightTextColor="var(--ink)"
        textColor="var(--ink)"
        bounce={0}
        stretch={0}
      />
    </div>
  );
}

const logos = Object.entries({
  Python: SiPython,
  JavaScript: SiJavascript,
  OpenCV: SiOpencv,
  NumPy: SiNumpy,
  Docker: SiDocker,
  Git: SiGit,
  FastAPI: SiFastapi,
  MySQL: SiMysql,
}).map(([title, Icon]) => ({ title, node: <Icon /> }));
function Skills() {
  const [paused, setPaused] = useState(true);
  return (
    <div className="skills">
      <LogoLoop
        logos={logos}
        intro={false}
        fadeOut={false}
        labels="inline"
        speed={paused ? 0 : 22}
        pauseOnHover
        logoHeight={27}
        gap={40}
      />
      <button
        onClick={() => setPaused(!paused)}
        aria-label={(paused ? "Play" : "Pause") + " technology logos"}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<Portfolio />);

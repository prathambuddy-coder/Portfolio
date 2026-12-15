import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Globe2 } from "lucide-react";
import "./contact.css";

const email = "prathamwankhade875@gmail.com";
const puneTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
});

function LocalTime() {
  const [time, setTime] = useState(() => puneTime.format());
  useEffect(() => {
    const timer = setInterval(() => setTime(puneTime.format()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="contact-time">
      <Globe2 size={17} aria-hidden="true" />
      Pune, India <span>·</span> {time} IST
    </span>
  );
}

function EmailLink() {
  const address = useRef(null);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 2400);
    return () => clearTimeout(timer);
  }, [notice]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setNotice("Copied");
    } catch {
      window.getSelection()?.selectAllChildren(address.current);
      setNotice("Select Copy to save the address");
    }
  }

  return (
    <div className="contact-address">
      <a href={`mailto:${email}`}>
        <span ref={address}>{email}</span>
        <ArrowUpRight aria-hidden="true" />
      </a>
      <button type="button" onClick={copyEmail} aria-label="Copy email address">
        {notice === "Copied" ? <Check /> : <Copy />}
        <span role="status">{notice}</span>
      </button>
    </div>
  );
}

export default function Contact({ children }) {
  return (
    <footer id="contact" aria-labelledby="contact-title">
      {/* Chrome Orbit artwork from MotionSites' free Rovin footer. */}
      <img className="contact-art" src="/contact-orbit.webp" alt="" width="1596" height="986" loading="lazy" />
      <div className="contact-copy">
        <h2 id="contact-title">
          <span className="contact-print">Let’s</span>{" "}
          <span className="contact-script">
            Talk
            <svg viewBox="0 0 300 32" aria-hidden="true">
              <path pathLength="1" d="M5 26 Q119 -4 294 12" />
              <path pathLength="1" d="M49 28 Q131 10 246 16" />
            </svg>
          </span>
        </h2>
        <p>Have a project in mind or want to talk AI?</p>
        <EmailLink />
        {children}
      </div>
      <div className="contact-base">
        <span className="contact-credit">
          <img src="/pw.svg" alt="" width="40" height="20" />
          © {new Date().getFullYear()} Pratham Wankhade
        </span>
        <LocalTime />
        <a href="#home">Back to top <ArrowUp size={18} /></a>
      </div>
    </footer>
  );
}

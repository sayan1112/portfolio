import { useEffect, useState } from "react";
import { profile } from "../data/content.js";

export default function Nav() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }) + " IST"
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="nav-wrap">
      <nav className="nav">
        <a className="logo" href="#top">
          {profile.name}
          <span>.</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#story">Story</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <span className="clock">{time}</span>
        <a className="resume-btn" href={profile.resumeUrl}>
          Resume
        </a>
      </nav>
    </header>
  );
}

import { profile } from "../data/content.js";

// Opening intro: name letters rise one by one, a progress line fills,
// then the whole panel slides away. Click / tap Skip to jump straight in.
export default function Intro({ leaving, onSkip }) {
  const letters = profile.name.toUpperCase().split("");

  return (
    <div className={leaving ? "intro leaving" : "intro"} aria-hidden={leaving}>
      <div className="intro-center">
        <p className="intro-small">Portfolio</p>
        <div className="intro-name" aria-label={profile.name}>
          {letters.map((letter, i) => (
            <span key={i} style={{ animationDelay: `${0.12 + i * 0.09}s` }}>
              {letter}
            </span>
          ))}
          <span className="intro-dot" style={{ animationDelay: `${0.12 + letters.length * 0.09}s` }}>
            .
          </span>
        </div>
        <div className="intro-bar">
          <span />
        </div>
      </div>
      <button className="intro-skip" onClick={onSkip}>
        Skip →
      </button>
    </div>
  );
}

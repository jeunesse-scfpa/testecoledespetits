"use client";

import { useEffect, useState } from "react";

const INTRO_KEY = "lecole-home-intro-played-v3";
const EXIT_AT_MS = 2050;
const REMOVE_AT_MS = 2450;

export function HomeWelcomeIntro() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasPlayed = sessionStorage.getItem(INTRO_KEY) === "true";

    if (prefersReducedMotion || hasPlayed) {
      sessionStorage.setItem(INTRO_KEY, "true");
      return;
    }

    setVisible(true);
    document.documentElement.classList.add("intro-playing");

    const exitTimer = window.setTimeout(() => {
      setLeaving(true);
      sessionStorage.setItem(INTRO_KEY, "true");
      document.documentElement.classList.remove("intro-playing");
      document.documentElement.classList.add("intro-complete");
    }, EXIT_AT_MS);

    const removeTimer = window.setTimeout(() => {
      setVisible(false);
      document.documentElement.classList.remove("intro-complete");
    }, REMOVE_AT_MS);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
      document.documentElement.classList.remove("intro-playing", "intro-complete");
    };
  }, []);

  const skip = () => {
    sessionStorage.setItem(INTRO_KEY, "true");
    document.documentElement.classList.remove("intro-playing");
    document.documentElement.classList.add("intro-complete");
    setLeaving(true);
    window.setTimeout(() => {
      setVisible(false);
      document.documentElement.classList.remove("intro-complete");
    }, 360);
  };

  if (!visible) return null;

  return (
    <div className={`welcome-intro ${leaving ? "welcome-intro--leaving" : ""}`} role="dialog" aria-label="L'École des Petits welcome animation">
      <button className="welcome-intro__skip" type="button" onClick={skip} aria-label="Skip welcome animation">
        Skip
      </button>

      <div className="welcome-intro__scene">
        <div className="welcome-intro__glow" />
        <svg
          className="welcome-intro__illustration"
          viewBox="0 0 720 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path className="intro-ground" d="M104 326C184 305 266 312 350 323C451 336 548 337 622 315" />
          <path className="intro-grass" d="M178 323V305M196 324V311M212 321V304M496 329V309M512 329V315M532 326V306" />

          <g className="intro-child intro-child--left">
            <path className="intro-line" d="M176 149C156 128 123 134 110 159C96 188 111 219 139 220C170 221 196 183 176 149Z" />
            <path className="intro-hair" d="M118 151C105 135 118 116 137 123M132 127C125 110 151 103 160 123M156 126C177 110 196 133 183 151" />
            <circle className="intro-cheek" cx="129" cy="174" r="3" />
            <circle className="intro-cheek" cx="166" cy="174" r="3" />
            <path className="intro-line" d="M135 188C144 196 157 196 166 188" />
            <path className="intro-fill-navy" d="M116 236L146 202L186 236L181 288H122L116 236Z" />
            <path className="intro-line" d="M122 239L99 258M184 238L221 218M221 218L234 225M128 288L119 322M174 288L187 322" />
            <circle className="intro-hand" cx="99" cy="258" r="7" />
            <circle className="intro-hand" cx="234" cy="225" r="7" />
            <path className="intro-line" d="M109 323H132M179 323H201" />
          </g>

          <g className="intro-child intro-child--right">
            <path className="intro-line" d="M555 158C535 131 494 132 480 163C467 192 484 218 515 219C546 220 574 185 555 158Z" />
            <path className="intro-hair" d="M484 157C492 130 527 121 548 148M498 137C505 119 535 123 542 142" />
            <circle className="intro-cheek" cx="501" cy="174" r="3" />
            <circle className="intro-cheek" cx="538" cy="174" r="3" />
            <path className="intro-line" d="M506 189C515 196 528 196 537 189" />
            <path className="intro-fill-navy" d="M485 231H552L558 286H479L485 231Z" />
            <path className="intro-line" d="M486 239L448 218M448 218L436 225M556 239L592 256M492 286L482 322M544 286L554 322" />
            <circle className="intro-hand" cx="436" cy="225" r="7" />
            <circle className="intro-hand" cx="592" cy="256" r="7" />
            <path className="intro-line" d="M471 323H494M544 323H568" />
          </g>

          <g className="intro-ball">
            <circle cx="0" cy="0" r="30" fill="#FFF8EC" />
            <circle cx="0" cy="0" r="30" className="intro-line" />
            <path className="intro-line" d="M-13 -26C-30 -7 -27 16 -8 28M13 -26C30 -7 27 16 8 28M-24 -5C-9 5 8 5 24 -5" />
          </g>

          <path className="intro-arc intro-arc--one" d="M250 178C292 118 384 104 438 175" />
          <path className="intro-arc intro-arc--two" d="M280 208C322 155 389 151 418 207" />

          <g className="intro-flower intro-flower--left">
            <path d="M76 315V275" />
            <circle cx="76" cy="266" r="7" />
            <circle cx="63" cy="266" r="7" />
            <circle cx="89" cy="266" r="7" />
            <circle cx="76" cy="253" r="7" />
            <circle cx="76" cy="279" r="7" />
          </g>
          <g className="intro-flower intro-flower--right">
            <path d="M646 315V276" />
            <circle cx="646" cy="267" r="7" />
            <circle cx="633" cy="267" r="7" />
            <circle cx="659" cy="267" r="7" />
            <circle cx="646" cy="254" r="7" />
            <circle cx="646" cy="280" r="7" />
          </g>
        </svg>

        <div className="welcome-intro__brand">
          <p>L'École des Petits</p>
          <span>Prince Albert</span>
        </div>
      </div>
    </div>
  );
}

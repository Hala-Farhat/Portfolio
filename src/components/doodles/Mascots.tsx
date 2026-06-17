/** Chibi kawaii girl — big head, slim dress, section props */

import type { ReactNode } from 'react';

function ChibiGirl({
  dress = '#FFD6E8',
  hair = '#6B4423',
  children,
}: {
  dress?: string;
  hair?: string;
  children?: ReactNode;
}) {
  return (
    <>
      {/* pigtails */}
      <ellipse cx="24" cy="42" rx="9" ry="16" fill={hair} stroke="#5C4A4A" strokeWidth="1.2" />
      <ellipse cx="76" cy="42" rx="9" ry="16" fill={hair} stroke="#5C4A4A" strokeWidth="1.2" />
      <circle cx="24" cy="28" r="5" fill="#F4B8C8" stroke="#5C4A4A" strokeWidth="1" />
      <circle cx="76" cy="28" r="5" fill="#F4B8C8" stroke="#5C4A4A" strokeWidth="1" />
      {/* head */}
      <circle cx="50" cy="40" r="24" fill="#FFF0E0" stroke="#5C4A4A" strokeWidth="2" />
      <path
        d="M28 34 Q50 18 72 34 Q68 28 50 26 Q32 28 28 34"
        fill={hair}
        stroke="#5C4A4A"
        strokeWidth="1.2"
      />
      {/* eyes */}
      <ellipse cx="41" cy="42" rx="5" ry="6" fill="#3D3530" />
      <ellipse cx="59" cy="42" rx="5" ry="6" fill="#3D3530" />
      <circle cx="43" cy="40" r="2" fill="#fff" />
      <circle cx="61" cy="40" r="2" fill="#fff" />
      {/* blush */}
      <circle cx="33" cy="48" r="4" fill="#FFB8C8" opacity="0.55" />
      <circle cx="67" cy="48" r="4" fill="#FFB8C8" opacity="0.55" />
      {/* smile */}
      <path d="M44 52 Q50 57 56 52" fill="none" stroke="#5C4A4A" strokeWidth="1.6" strokeLinecap="round" />
      {/* neck + dress */}
      <rect x="46" y="62" width="8" height="5" rx="2" fill="#FFF0E0" stroke="#5C4A4A" strokeWidth="1" />
      <path
        d="M36 67 L64 67 L60 98 L40 98 Z"
        fill={dress}
        stroke="#5C4A4A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* arms */}
      <path d="M36 72 Q26 76 24 86" fill="none" stroke="#5C4A4A" strokeWidth="2" strokeLinecap="round" />
      <path d="M64 72 Q74 76 76 86" fill="none" stroke="#5C4A4A" strokeWidth="2" strokeLinecap="round" />
      {/* legs */}
      <line x1="44" y1="98" x2="42" y2="110" stroke="#5C4A4A" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="56" y1="98" x2="58" y2="110" stroke="#5C4A4A" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="41" cy="111" rx="5" ry="3" fill="#F4B8C8" stroke="#5C4A4A" strokeWidth="1" />
      <ellipse cx="59" cy="111" rx="5" ry="3" fill="#F4B8C8" stroke="#5C4A4A" strokeWidth="1" />
      {children}
    </>
  );
}

export function WelcomeMascot() {
  return (
    <svg className="mascot mascot--wave" viewBox="0 0 100 120" aria-hidden>
      <ChibiGirl>
        <path
          d="M76 86 Q88 72 94 58"
          fill="none"
          stroke="#5C4A4A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="95" cy="55" r="5" fill="#FFF0E0" stroke="#5C4A4A" strokeWidth="1.5" />
      </ChibiGirl>
      <text x="78" y="22" fontSize="14">
        ✨
      </text>
    </svg>
  );
}

export function ThinkingMascot() {
  return (
    <svg className="mascot mascot--think" viewBox="0 0 100 120" aria-hidden>
      <ChibiGirl dress="#D4E4FF">
        <path d="M64 72 L70 58" stroke="#5C4A4A" strokeWidth="2" strokeLinecap="round" />
        <circle cx="71" cy="56" r="3.5" fill="#FFF0E0" stroke="#5C4A4A" strokeWidth="1.2" />
      </ChibiGirl>
      <text x="72" y="18" fontSize="12">
        💭
      </text>
    </svg>
  );
}

export function ToolboxMascot() {
  return (
    <svg className="mascot mascot--toolbox" viewBox="0 0 100 120" aria-hidden>
      <ChibiGirl dress="#FFE8D6">
        <rect x="68" y="74" width="22" height="14" rx="2" fill="#B8E0D2" stroke="#5C4A4A" strokeWidth="1.3" />
        <text x="73" y="85" fontSize="9">
          🛠
        </text>
      </ChibiGirl>
    </svg>
  );
}

export function DesignerMascot() {
  return (
    <svg className="mascot mascot--designer" viewBox="0 0 100 120" aria-hidden>
      <ChibiGirl dress="#FFD6E8">
        <line x1="68" y1="80" x2="84" y2="64" stroke="#5C4A4A" strokeWidth="1.8" />
        <path d="M83 62 L90 59 L87 68 Z" fill="#F4B8C8" stroke="#5C4A4A" strokeWidth="1" />
      </ChibiGirl>
      <text x="4" y="18" fontSize="13">
        🎨
      </text>
    </svg>
  );
}

export function ExperienceMascot() {
  return (
    <svg className="mascot mascot--experience" viewBox="0 0 100 120" aria-hidden>
      <ChibiGirl dress="#FFD6B8">
        <path d="M68 76 L80 64 L84 74 L74 78 Z" fill="#FFD700" stroke="#5C4A4A" strokeWidth="1.2" />
        <text x="74" y="70" fontSize="8">
          🏆
        </text>
      </ChibiGirl>
    </svg>
  );
}

export function MailMascot() {
  return (
    <svg className="mascot mascot--mail" viewBox="0 0 100 120" aria-hidden>
      <ChibiGirl dress="#B8E0D2">
        <rect x="62" y="72" width="28" height="18" rx="2" fill="#FFF5E6" stroke="#5C4A4A" strokeWidth="1.3" />
        <path d="M62 72 L76 84 L90 72" fill="none" stroke="#5C4A4A" strokeWidth="1.3" />
      </ChibiGirl>
      <text x="4" y="116" fontSize="9" fill="#C97B84">
        write me!
      </text>
    </svg>
  );
}

import type { ReactNode } from "react";
import { NavIcon, PeopleIcon } from "./navigation-icons";

/** A sun around a code tag. */
function SummerOfCodeIcon() {
  return (
    <NavIcon>
      <g fill="#ffc348">
        {[0, 45, 90, 135].map((angle) => (
          <rect
            key={angle}
            x="9.6"
            y=".6"
            width="4.8"
            height="22.8"
            rx="1.8"
            transform={`rotate(${angle} 12 12)`}
          />
        ))}
      </g>
      <circle cx="12" cy="12" r="7.6" fill="#df8a1f" />
      <path
        fill="none"
        stroke="#fffdf5"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.2 9.7 7 12l2.2 2.300m5.6-4.600L17 12l-2.2 2.300M12.9 8.900l-1.8 6.2"
      />
    </NavIcon>
  );
}

/** A penguin, for the Linux Foundation. */
function PenguinIcon() {
  return (
    <NavIcon>
      <path fill="#0b5d66" d="M4.7 12.5 1.8 17q-.6 1.3.8 1.300L6 17Zm14.6 0 2.9 4.500q.6 1.3-.8 1.300L18 17Z" />
      <path fill="#123f47" d="M12 .8c-4 0-6 2.9-6 6.4 0 2.3-1.8 4.9-1.8 8.8 0 4.2 3.2 6.4 7.8 6.400s7.8-2.2 7.8-6.400c0-3.9-1.8-6.5-1.8-8.8 0-3.5-2-6.4-6-6.400Z" />
      <path fill="#fffdf5" d="M12 9.500c-3.2 0-5.2 2.7-5.2 6.1 0 3.3 2.2 5 5.2 5s5.2-1.7 5.2-5c0-3.4-2-6.1-5.2-6.100Z" />
      <circle cx="9.7" cy="6.3" r="1.9" fill="#fffdf5" />
      <circle cx="14.3" cy="6.3" r="1.9" fill="#fffdf5" />
      <circle cx="10.1" cy="6.5" r=".9" fill="#123f47" />
      <circle cx="13.9" cy="6.5" r=".9" fill="#123f47" />
      <path fill="#ffc348" d="M9.6 8.600q2.4-1.5 4.8 0L12 11.400Z" />
      <path fill="#df8a1f" d="M5.4 23.200q-.7-2.7 2.3-2.9 3 .2 3.3 2.900Zm7.6 0q.3-2.7 3.3-2.9 3 .2 2.3 2.900Z" />
    </NavIcon>
  );
}

/** A laptop showing building blocks. */
function HackathonIcon() {
  return (
    <NavIcon>
      <rect x="2.5" y="2.5" width="19" height="15" rx="3" fill="#9c3028" />
      <rect x="4.7" y="4.7" width="14.6" height="10.6" rx="1.3" fill="#fffdf5" />
      <rect x="6.3" y="10.3" width="3.5" height="3.7" rx=".8" fill="#df493a" />
      <rect x="10.250" y="8.2" width="3.5" height="5.8" rx=".8" fill="#ffc348" />
      <rect x="14.2" y="6.1" width="3.5" height="7.9" rx=".8" fill="#245bcc" />
      <path fill="#df493a" d="M.6 18h22.800v.9a3 3 0 0 1-3 3H3.600a3 3 0 0 1-3-3Z" />
      <rect x="9" y="18" width="6" height="1.7" rx=".85" fill="#9c3028" />
    </NavIcon>
  );
}

function CoinIcon() {
  return (
    <NavIcon>
      <circle cx="13.3" cy="13" r="10" fill="#a84a08" />
      <circle cx="11" cy="11.5" r="10.2" fill="#f28a24" />
      <circle cx="11" cy="11.5" r="7.9" fill="#ffb14a" />
      <path
        fill="none"
        stroke="#8a3a08"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.7 7.600v7.800m0-7.800h3.200a1.950 1.950 0 0 1 0 3.900H8.700m0 0h3.700a1.950 1.950 0 0 1 0 3.900H8.700M9.7 5.900v1.500m2.4-1.500v1.500m-2.4 8.200v1.500m2.4-1.500v1.5"
      />
    </NavIcon>
  );
}

/** A gear, for desktop software. */
function GearIcon() {
  return (
    <NavIcon>
      <g fill="#1b479f">
        {[0, 45, 90, 135].map((angle) => (
          <rect
            key={angle}
            x="9.3"
            y=".7"
            width="5.4"
            height="22.6"
            rx="1.5"
            transform={`rotate(${angle} 12 12)`}
          />
        ))}
      </g>
      <circle cx="12" cy="12" r="8.7" fill="#245bcc" />
      <path
        fill="none"
        stroke="#fffdf5"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.5 7.700v8.600m5.3-8.600L9.8 12l5 4.3"
      />
    </NavIcon>
  );
}

/** A globe with a heart. */
function OutreachIcon() {
  return (
    <NavIcon>
      <circle cx="10.5" cy="10.5" r="9.9" fill="#7751d3" />
      <path
        fill="none"
        stroke="#d3c2fb"
        strokeWidth="1.5"
        d="M.6 10.500h19.800M10.5 1.800C6 6.7 6 14.3 10.5 19.2 15 14.3 15 6.7 10.5 1.800Z"
      />
      <path
        fill="#df493a"
        stroke="#fffdf5"
        strokeWidth="1.5"
        strokeLinejoin="round"
        d="M17.2 22.900c-3.4-2-5.3-3.9-5.3-6.100a2.9 2.9 0 0 1 5.3-1.7 2.9 2.9 0 0 1 5.3 1.700c0 2.2-1.9 4.1-5.3 6.100Z"
      />
    </NavIcon>
  );
}

const themes: Record<string, { hue: string; icon: ReactNode }> = {
  "google-summer-of-code": { hue: "hue-amber", icon: <SummerOfCodeIcon /> },
  "lfx-mentorship": { hue: "hue-teal", icon: <PenguinIcon /> },
  "mlh-fellowship": { hue: "hue-red", icon: <HackathonIcon /> },
  "summer-of-bitcoin": { hue: "hue-orange", icon: <CoinIcon /> },
  "season-of-kde": { hue: "hue-blue", icon: <GearIcon /> },
  outreachy: { hue: "hue-purple", icon: <OutreachIcon /> },
};

/** Each program's colour and icon. Icons are our own drawings, not logos. */
export const programTheme = (slug: string) =>
  themes[slug] ?? { hue: "hue-red", icon: <PeopleIcon /> };

"use client";

import { money } from "@/lib/budget-utils";
import type { SpendStatus } from "@/types/budget";

const COLOR: Record<SpendStatus, string> = {
  safe: "var(--green-9)",
  warning: "var(--amber-9)",
  exceeded: "var(--red-9)",
};

const BODY_TOP = 55;
const BODY_HEIGHT = 150;
// 12 wave segments of 40px; the wave scrolls 80px per loop
const WAVE = `M-80 ${BODY_TOP} q20 -8 40 0 ${"t40 0 ".repeat(11)}V${BODY_TOP + 20} H-80 Z`;

export function PiggyBank({
  percentUsed,
  remaining,
  total,
  status,
}: {
  percentUsed: number;
  remaining: number;
  total: number;
  status: SpendStatus;
}) {
  const leftFraction = Math.min(1, Math.max(0, 1 - percentUsed / 100));
  const offset = (1 - leftFraction) * BODY_HEIGHT;
  const color = COLOR[status];

  return (
    <div className="flex flex-col items-center gap-2">
      <style>{`
        @keyframes pig-wave { from { transform: translateX(0); } to { transform: translateX(-80px); } }
        @keyframes pig-coin {
          0%   { transform: translateY(-14px); opacity: 0; }
          15%  { opacity: 1; }
          70%  { transform: translateY(34px); opacity: 1; }
          80%  { transform: translateY(40px); opacity: 0; }
          100% { transform: translateY(40px); opacity: 0; }
        }
        @keyframes pig-shake {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-1.8deg); }
          75% { transform: rotate(1.8deg); }
        }
        .pig-wave { animation: pig-wave 3s linear infinite; }
        .pig-coin { animation: pig-coin 3.2s ease-in infinite; }
        .pig-shake { transform-origin: 160px 130px; animation: pig-shake 0.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .pig-wave, .pig-coin, .pig-shake { animation: none; }
        }
      `}</style>

      <svg
        viewBox="0 0 320 240"
        className="w-full max-w-[340px]"
        role="img"
        aria-label={`${Math.round(leftFraction * 100)}% of the budget remains`}
      >
        <defs>
          <clipPath id="pig-clip">
            <ellipse cx="160" cy="130" rx="110" ry="75" />
          </clipPath>
        </defs>

        <g className={status === "exceeded" ? "pig-shake" : undefined}>
          {/* tail */}
          <path
            d="M52 122 q-24 -8 -16 -28 q10 -12 20 2"
            fill="none"
            stroke="var(--gray-12)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* legs */}
          <rect
            x="92"
            y="188"
            width="34"
            height="38"
            rx="12"
            fill="var(--pink-5)"
            stroke="var(--gray-12)"
            strokeWidth="3"
          />
          <rect
            x="196"
            y="188"
            width="34"
            height="38"
            rx="12"
            fill="var(--pink-5)"
            stroke="var(--gray-12)"
            strokeWidth="3"
          />

          {/* ear */}
          <path
            d="M196 70 L206 36 L232 64 Z"
            fill="var(--pink-6)"
            stroke="var(--gray-12)"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* body: empty part, then liquid level */}
          <ellipse cx="160" cy="130" rx="110" ry="75" fill="var(--pink-3)" />
          <g clipPath="url(#pig-clip)">
            <g
              style={{
                transform: `translateY(${offset}px)`,
                transition: "transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <rect
                x="-80"
                y={BODY_TOP + 4}
                width="500"
                height="220"
                fill={color}
                opacity="0.9"
              />
              <g className="pig-wave">
                <path d={WAVE} fill={color} opacity="0.9" />
              </g>
            </g>
          </g>
          <ellipse
            cx="160"
            cy="130"
            rx="110"
            ry="75"
            fill="none"
            stroke="var(--gray-12)"
            strokeWidth="3.5"
          />

          {/* snout and face */}
          <ellipse
            cx="274"
            cy="136"
            rx="22"
            ry="17"
            fill="var(--pink-6)"
            stroke="var(--gray-12)"
            strokeWidth="3"
          />
          <circle cx="267" cy="136" r="3" fill="var(--gray-12)" />
          <circle cx="281" cy="136" r="3" fill="var(--gray-12)" />
          <circle cx="236" cy="108" r="5" fill="var(--gray-12)" />

          {/* coin slot and falling coin */}
          <rect
            x="130"
            y="56"
            width="60"
            height="8"
            rx="4"
            fill="var(--gray-12)"
          />
          <g
            className={status === "exceeded" ? undefined : "pig-coin"}
            style={{ opacity: status === "exceeded" ? 0 : undefined }}
          >
            <circle
              cx="160"
              cy="22"
              r="12"
              fill="var(--amber-9)"
              stroke="var(--gray-12)"
              strokeWidth="2.5"
            />
            <text
              x="160"
              y="27"
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill="var(--gray-12)"
            >
              K
            </text>
          </g>
        </g>
      </svg>

      <div className="text-center">
        <div className="text-2xl font-bold">
          {remaining >= 0 ? money(remaining) : `-${money(Math.abs(remaining))}`}
        </div>
        <div className="text-sm text-[var(--gray-11)]">
          {remaining >= 0
            ? `left of ${money(total)} (${Math.round(leftFraction * 100)}%)`
            : `over your ${money(total)} budget`}
        </div>
      </div>
    </div>
  );
}

export function VaMonogramSvg({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        stroke="var(--rule)"
        strokeWidth="1.5"
        fill="var(--surface)"
      />
      <path
        d="M8.5 11.5L14.5 24.5L18.5 15.5"
        stroke="var(--ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 24.5L22.5 11.5L27.5 24.5"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.8 20H25.2"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WaterlineHeroSvg({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 460 210"
      fill="none"
      role="img"
      aria-label="Original line composition transitioning from a chat waveform on the left into a city water reservoir basin on the right"
      className={compact ? "w-full h-auto max-h-[150px] lg:max-h-[210px]" : "w-full h-auto"}
    >
      {/* Subtle architectural baseline grid */}
      <line x1="16" y1="36" x2="444" y2="36" stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 5" />
      <line x1="16" y1="108" x2="444" y2="108" stroke="var(--rule)" strokeWidth="1" />
      <line x1="16" y1="176" x2="444" y2="176" stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 5" />

      {/* Left scale: conversation / chat waveform bars (Wyzer) */}
      <g stroke="var(--ink-muted)" strokeWidth="1.5" strokeLinecap="round" opacity="0.65">
        <line x1="36" y1="84" x2="36" y2="132" />
        <line x1="56" y1="68" x2="56" y2="148" />
        <line x1="76" y1="54" x2="76" y2="162" />
        <line x1="96" y1="74" x2="96" y2="142" />
        <line x1="116" y1="48" x2="116" y2="168" />
        <line x1="136" y1="82" x2="136" y2="134" />
        <line x1="156" y1="64" x2="156" y2="152" />
      </g>

      {/* Synthetic chat markers */}
      <rect x="30" y="30" width="54" height="14" rx="7" fill="var(--bg-elevated)" stroke="var(--rule)" />
      <rect x="94" y="22" width="74" height="14" rx="7" fill="var(--bg-elevated)" stroke="var(--rule)" />

      {/* Right scale: reservoir basin contour & gauge ticks (Mumbai WRMS) */}
      <path
        d="M276 112 L302 158 H414 L436 112"
        stroke="var(--ink-muted)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
      <path
        d="M294 128 C324 123, 348 134, 380 128 C400 124, 412 128, 424 127"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M306 144 C332 141, 362 147, 392 143 C402 142, 410 144, 416 143"
        stroke="var(--accent)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.38"
      />
      {/* Reservoir gauge scale */}
      <g stroke="var(--ink-muted)" strokeWidth="1.2">
        <line x1="440" y1="84" x2="440" y2="158" />
        <line x1="435" y1="96" x2="444" y2="96" />
        <line x1="435" y1="112" x2="444" y2="112" />
        <line x1="435" y1="128" x2="444" y2="128" />
        <line x1="435" y1="144" x2="444" y2="144" />
      </g>

      {/* Continuous connecting waterline motif */}
      <path
        className="waterline-path"
        d="M20 108 L36 86 L56 144 L76 58 L96 138 L116 52 L136 130 L156 68 L174 114 L190 102 C214 108, 236 108, 260 108 C294 108, 314 100, 344 108 C374 116, 404 102, 438 108"
        stroke="var(--accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Scale labels */}
      <text x="20" y="196" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="10.5">
        CHAT EXPORT · MICRO
      </text>
      <text x="310" y="196" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="10.5">
        CITY RESERVOIRS · MACRO
      </text>
    </svg>
  );
}

export function WaterlineEchoSvg() {
  return (
    <svg
      viewBox="0 0 320 34"
      fill="none"
      aria-hidden="true"
      className="w-48 max-w-full h-auto"
    >
      <path
        d="M4 18 L18 10 L30 25 L42 6 L54 27 L66 12 L78 18 C118 18, 152 13, 198 18 C242 23, 278 14, 316 18"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InteractUpDiagramSvg() {
  return (
    <svg
      viewBox="0 0 480 300"
      fill="none"
      role="img"
      aria-label="Architectural diagram of InteractUP Compass seven-factor weights and SpeakLab audio pace waveform"
      className="w-full h-full"
    >
      <rect width="480" height="300" fill="var(--bg-elevated)" />
      <text x="24" y="34" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="11">
        ILLUSTRATIVE DIAGRAM · COMPASS + SPEAKLAB
      </text>
      {/* Left panel: 7-factor weighted bars */}
      <rect x="24" y="52" width="212" height="220" rx="10" fill="var(--surface)" stroke="var(--rule)" />
      <text x="40" y="78" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600">
        7-Factor Compass Engine
      </text>
      {[
        { label: "Ambition", w: 140 },
        { label: "Profile", w: 96 },
        { label: "Confidence", w: 84 },
        { label: "Bandwidth", w: 72 },
        { label: "Discipline", w: 64 },
        { label: "Keywords", w: 88 },
        { label: "Format", w: 54 },
      ].map((item, idx) => {
        const y = 96 + idx * 24;
        return (
          <g key={item.label}>
            <text x="40" y={y + 11} fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="10">
              {item.label}
            </text>
            <rect x="116" y={y + 3} width="104" height="8" rx="4" fill="var(--bg-elevated)" />
            <rect x="116" y={y + 3} width={(item.w / 140) * 104} height="8" rx="4" fill="var(--accent)" />
          </g>
        );
      })}

      {/* Right panel: SpeakLab waveform & WPM pace */}
      <rect x="252" y="52" width="204" height="220" rx="10" fill="var(--surface)" stroke="var(--rule)" />
      <text x="268" y="78" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600">
        SpeakLab Web Audio
      </text>
      <text x="268" y="98" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="10">
        TARGET PACE · 95–155 WPM
      </text>
      {[28, 44, 62, 34, 70, 52, 24, 58, 40, 66, 30, 48].map((h, i) => (
        <rect
          key={i}
          x={270 + i * 14}
          y={152 - h / 2}
          width="7"
          height={h}
          rx="3.5"
          fill={i % 3 === 0 ? "var(--accent)" : "var(--ink-muted)"}
          opacity={i % 3 === 0 ? 0.95 : 0.45}
        />
      ))}
      <line x1="268" y1="214" x2="438" y2="214" stroke="var(--rule)" />
      <text x="268" y="236" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="10">
        FILLER CHECK · UM / LIKE / SO
      </text>
      <text x="268" y="254" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11">
        30-DAY ROADMAP OUTPUT
      </text>
    </svg>
  );
}

export function WyzerDiagramSvg() {
  return (
    <svg
      viewBox="0 0 480 300"
      fill="none"
      role="img"
      aria-label="Illustrative diagram of Wyzer WhatsApp analyzer using synthetic chat messages and a 24-hour activity grid"
      className="w-full h-full"
    >
      <rect width="480" height="300" fill="var(--bg-elevated)" />
      <text x="24" y="34" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="11">
        SYNTHETIC PREVIEW · PREPROCESSOR → ANALYTICS
      </text>

      {/* Synthetic chat bubbles */}
      <rect x="24" y="52" width="196" height="220" rx="10" fill="var(--surface)" stroke="var(--rule)" />
      <text x="40" y="78" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600">
        Synthetic Chat Log
      </text>
      <rect x="40" y="94" width="152" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--rule)" />
      <text x="50" y="110" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="9.5">
        Member 1 · 10:14 AM
      </text>
      <text x="50" y="123" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="10.5">
        Dataset upload done hai
      </text>

      <rect x="52" y="140" width="152" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--rule)" />
      <text x="62" y="156" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
        Member 2 · 10:16 AM
      </text>
      <text x="62" y="169" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="10.5">
        Hinglish filter check karo
      </text>

      <rect x="40" y="192" width="164" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--rule)" strokeDasharray="3 3" />
      <text x="50" y="212" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
        stop_hinglish.txt
      </text>
      <text x="50" y="229" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10">
        filtered: hai, karo
      </text>
      <text x="50" y="244" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10">
        kept: dataset, upload
      </text>

      {/* Right panel: Activity heatmap grid */}
      <rect x="236" y="52" width="220" height="220" rx="10" fill="var(--surface)" stroke="var(--rule)" />
      <text x="252" y="78" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600">
        Weekly Activity Heatmap
      </text>
      <text x="252" y="96" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
        DAY × HOUR (SEABORN)
      </text>
      {[0, 1, 2, 3, 4, 5, 6].map((row) =>
        [0, 1, 2, 3, 4, 5, 6, 7].map((col) => {
          const intensity = ((row * 3 + col * 5) % 4) + 1;
          const opacity = intensity === 4 ? 0.92 : intensity === 3 ? 0.62 : intensity === 2 ? 0.34 : 0.14;
          return (
            <rect
              key={`${row}-${col}`}
              x={254 + col * 23}
              y={110 + row * 19}
              width="19"
              height="15"
              rx="3"
              fill="var(--accent)"
              opacity={opacity}
            />
          );
        })
      )}
      <text x="254" y="256" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
        5 TABS · TIMELINE · WORDS · EMOJI
      </text>
    </svg>
  );
}

export function CarRentalDiagramSvg() {
  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      role="img"
      aria-label="Diagram showing MySQL transaction row lock preventing overlapping car bookings"
      className="w-full h-auto"
    >
      <rect width="360" height="150" rx="8" fill="var(--bg-elevated)" stroke="var(--rule)" />
      <text x="16" y="24" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="10">
        MCA SEM 1 · MYSQL TRANSACTION FLOW
      </text>
      <rect x="16" y="38" width="96" height="40" rx="6" fill="var(--surface)" stroke="var(--accent)" />
      <text x="24" y="55" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="9.5">
        BEGIN TXN
      </text>
      <text x="24" y="69" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="9">
        FOR UPDATE
      </text>
      <path d="M112 58H132" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="132" y="38" width="104" height="40" rx="6" fill="var(--surface)" stroke="var(--rule)" />
      <text x="140" y="55" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="9.5">
        OVERLAP CHECK
      </text>
      <text x="140" y="69" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9">
        status=confirmed
      </text>
      <path d="M236 58H254" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="254" y="38" width="90" height="40" rx="6" fill="var(--surface)" stroke="var(--rule)" />
      <text x="262" y="55" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="9.5">
        SERVER CALC
      </text>
      <text x="262" y="69" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="9">
        -30% 1st trip
      </text>
      <rect x="16" y="94" width="328" height="38" rx="6" fill="var(--surface)" stroke="var(--rule)" strokeDasharray="3 3" />
      <text x="180" y="117" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="8.5">
        CONCURRENT REQUEST B → WAITS ON LOCK → REJECTED IF OVERLAPPING
      </text>
    </svg>
  );
}

export function CampusCareDiagramSvg() {
  const stages = ["Pending", "Assigned", "In Progress", "Resolved", "Verified"];
  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      role="img"
      aria-label="Five-stage CampusCare repair workflow diagram from Pending to Verified with student reopen path"
      className="w-full h-auto"
    >
      <rect width="360" height="150" rx="8" fill="var(--bg-elevated)" stroke="var(--rule)" />
      <text x="16" y="24" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="10">
        MCA REENGINEERING · 5-STAGE WORKFLOW
      </text>
      {stages.map((stage, i) => {
        const x = 14 + i * 68;
        const isLast = i === stages.length - 1;
        return (
          <g key={stage}>
            <rect
              x={x}
              y="48"
              width="60"
              height="36"
              rx="6"
              fill="var(--surface)"
              stroke={isLast ? "var(--accent)" : "var(--rule)"}
            />
            <text
              x={x + 30}
              y="69"
              textAnchor="middle"
              fill={isLast ? "var(--accent)" : "var(--ink)"}
              fontFamily="var(--font-mono)"
              fontSize="8.5"
            >
              {stage}
            </text>
            {!isLast && <path d={`M${x + 60} 66H${x + 68}`} stroke="var(--ink-muted)" strokeWidth="1.4" />}
          </g>
        );
      })}
      <path
        d="M248 84 V110 H44 V84"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <text x="146" y="128" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
        STUDENT VERIFIES OR REOPENS · SLA ALERTS (24H–168H)
      </text>
    </svg>
  );
}

export function RentoDiagramSvg() {
  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      role="img"
      aria-label="Rento BCA capstone repository layout showing nested client and server separation"
      className="w-full h-auto"
    >
      <rect width="360" height="150" rx="8" fill="var(--bg-elevated)" stroke="var(--rule)" />
      <text x="16" y="24" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="10">
        BCA CAPSTONE · NESTED RENTO/ LAYOUT
      </text>
      <rect x="16" y="42" width="152" height="46" rx="6" fill="var(--surface)" stroke="var(--rule)" />
      <text x="26" y="61" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10">
        rento/client/
      </text>
      <text x="26" y="77" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9">
        Catalog &amp; booking UI
      </text>

      <rect x="192" y="42" width="152" height="46" rx="6" fill="var(--surface)" stroke="var(--rule)" />
      <text x="202" y="61" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10">
        rento/server/
      </text>
      <text x="202" y="77" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9">
        Domain API boundary
      </text>

      <path d="M168 65H192" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="16" y="102" width="328" height="32" rx="6" fill="var(--surface)" stroke="var(--rule)" />
      <text x="26" y="122" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="9.5">
        DOMAIN CONTINUITY → REVISITED IN MCA CAR RENTAL SYSTEM
      </text>
    </svg>
  );
}

export function KabaddiCourtSvg() {
  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      role="img"
      aria-label="Original diagram of a standard kabaddi court showing mid-line, baulk lines, bonus lines, and side lobbies"
      className="w-full h-auto max-w-[280px]"
    >
      <rect x="10" y="14" width="260" height="152" rx="6" fill="var(--bg-elevated)" stroke="var(--ink)" strokeWidth="1.6" />
      {/* Side lobbies */}
      <line x1="10" y1="32" x2="270" y2="32" stroke="var(--rule)" strokeWidth="1.3" />
      <line x1="10" y1="148" x2="270" y2="148" stroke="var(--rule)" strokeWidth="1.3" />
      {/* Mid line */}
      <line x1="140" y1="14" x2="140" y2="166" stroke="var(--accent)" strokeWidth="2.2" />
      {/* Baulk lines */}
      <line x1="88" y1="32" x2="88" y2="148" stroke="var(--ink-muted)" strokeWidth="1.4" />
      <line x1="192" y1="32" x2="192" y2="148" stroke="var(--ink-muted)" strokeWidth="1.4" />
      {/* Bonus lines */}
      <line x1="62" y1="32" x2="62" y2="148" stroke="var(--ink-muted)" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="218" y1="32" x2="218" y2="148" stroke="var(--ink-muted)" strokeWidth="1.2" strokeDasharray="3 3" />
      {/* Labels */}
      <text x="140" y="10" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="8.5">
        MID LINE
      </text>
      <text x="88" y="92" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="7.5" transform="rotate(-90 88 92)">
        BAULK
      </text>
      <text x="192" y="92" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="7.5" transform="rotate(-90 192 92)">
        BAULK
      </text>
      <text x="140" y="177" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="8.5">
        13M × 10M COURT · 2× BCA CHAMPION
      </text>
    </svg>
  );
}

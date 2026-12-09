import React from 'react';

export default function CognitiveRadarChart({ faculties }) {
  const isAllZero = !faculties || Object.values(faculties).every(v => v === 0);
  const data = [
    { label: "Memory", value: faculties?.memory ?? 0 },
    { label: "Attention", value: faculties?.attention ?? 0 },
    { label: "Visual Recall", value: faculties?.visualRecall ?? 0 },
    { label: "Reaction Speed", value: faculties?.speed ?? 0 },
    { label: "Consistency", value: faculties?.consistency ?? 0 },
  ];

  const size = 260;
  const center = size / 2;
  const radius = size * 0.38;
  const totalSides = data.length;

  // Calculate coordinates for polygon vertices
  const getCoordinates = (index, value) => {
    const angle = (Math.PI * 2 / totalSides) * index - Math.PI / 2;
    const r = (value / 100) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  // Generate web rings (25%, 50%, 75%, 100%)
  const rings = [25, 50, 75, 100];

  // Polygon path for patient values
  const points = data.map((d, i) => {
    const pt = getCoordinates(i, d.value);
    return `${pt.x},${pt.y}`;
  }).join(' ');

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="overflow-visible">
        {/* Background Grid Rings */}
        {rings.map((ringVal) => {
          const ringPoints = data.map((_, i) => {
            const pt = getCoordinates(i, ringVal);
            return `${pt.x},${pt.y}`;
          }).join(' ');

          return (
            <polygon
              key={ringVal}
              points={ringPoints}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="1"
              strokeDasharray={ringVal === 100 ? "" : "3 3"}
            />
          );
        })}

        {/* Axis Spokes */}
        {data.map((_, i) => {
          const endPt = getCoordinates(i, 100);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={endPt.x}
              y2={endPt.y}
              stroke="#CBD5E1"
              strokeWidth="1"
            />
          );
        })}

        {/* Patient Performance Polygon */}
        <polygon
          points={points}
          fill="rgba(13, 148, 136, 0.25)"
          stroke="#0D9488"
          strokeWidth="2.5"
          className="transition-all duration-700"
        />

        {/* Points & Values */}
        {data.map((d, i) => {
          const pt = getCoordinates(i, d.value);
          const labelPt = getCoordinates(i, 120);

          return (
            <g key={i}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r="4.5"
                fill="#0D9488"
                stroke="#FFFFFF"
                strokeWidth="2"
                className="hover:scale-125 transition-transform"
              />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="central"
                className="text-[10px] font-bold fill-slate-700 select-none"
              >
                {d.label}
              </text>
              <text
                x={labelPt.x}
                y={labelPt.y + 11}
                textAnchor="middle"
                dominantBaseline="central"
                className="text-[9px] font-extrabold fill-teal-700 select-none"
              >
                {d.value}%
              </text>
            </g>
          );
        })}
      </svg>
      {isAllZero && (
        <span className="text-[11px] font-bold text-slate-400 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full mt-2">
          Clinical Baseline Pending (Play 1st Game to Map)
        </span>
      )}
    </div>
  );
}

'use client';

import { JOSHUA_NATIONS } from "@/data/nations";
import { JoshuaNation } from "@/types/prayerGate";

interface NationMapCardProps {
    nation: JoshuaNation;
    onSelectNation?: (nationId: string) => void;
}

// Project lat/lng into our 350x140 SVG map focused on the 10/40 Window (-25..150 lng, -15..55 lat)
function projectCoords(lat: number, lng: number){
    return {
        x: (lng + 25) * 2,
        y: (55 - lat) * 2,
    };
}

function formatPopulation(population: number) : string {
    if (population >= 1_000_000_000){
        return `${(population / 1_000_000_000).toFixed(2)}B`;
    }
    if (population >= 1_000_000) {
        return `${(population / 1_000_000).toFixed(1)}M`;
    }
    return population.toLocaleString();
}

export default function NationMapCard({
    nation,
    onSelectNation,
}: NationMapCardProps){
    return (
        <div className="rounded-2xl border border-[#F8FAFC]/15 bg-[#F8FAFC]/5 p-4 space-y-3">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#F59E0B]">
                        10/40 Window Focus
                    </p>
                    <h3 className="text-base font-semibold text-[#F8FAFC]">
                        {nation.name}
                    </h3>
                </div>
                <span className="rounded-full border border-[#F8FAFC]/15 px-2.5 py-1 text-[11px]  text-[#F8FAFC]/80">
                    {nation.region}
                </span>
            </div>
            {/* Lightweight SVG 10/40 Window Map */}
            <div className="overflow-hidden rounded-xl border border-[#F8FAFC]/10 bg-[#0F172A]">
                <svg
                    viewBox="0 0 350 140"
                    className="w-full h-auto block"
                    role="img"
                    aria-label={`10/40 Window map highlighting ${nation.name}`}
                            >
                                {/* 10°N to 40°N Band (y = 30 to y = 90) */}
                    <rect
                        x="0"
                        y="30"
                        width="350"
                        height="60"
                        fill="#F59E0B"
                        fillOpacity="0.08"
                    />
                    <line
                        x1="0"
                        y1="30"
                        x2="350"
                        y2="30"
                        stroke="#F59E0B"
                        strokeOpacity="0.35"
                        strokeDasharray="4 4"
                        strokeWidth="1"
                    />
                    <line
                        x1="0"
                        y1="90"
                        x2="350"
                        y2="90"
                        stroke="#F59E0B"
                        strokeOpacity="0.35"
                        strokeDasharray="4 4"
                        strokeWidth="1"
                    />
                    <text
                        x="6"
                        y="26"
                        fill="#F59E0B"
                        fillOpacity="0.65"
                        fontSize="7"
                    >
                        40°N
                    </text>
                    <text
                        x="6"
                        y="99"
                        fill="#F59E0B"
                        fillOpacity="0.65"
                        fontSize="7"
                    >
                        10°N
                    </text>

                    {/* Simplified Africa silhouette */}
                    <path
                        d="M 30 40 L 70 36 L 114 48 L 126 70 L 152 86 L 130 130 L 100 140 L 74 140 L 60 100 L 16 80 L 18 60 Z"
                        fill="#F8FAFC"
                        fillOpacity="0.08"
                        stroke="#F8FAFC"
                        strokeOpacity="0.22"
                        strokeWidth="1"
                    />

                    {/* Simplified Europe, Middle East & Asia silhouette */}
                    <path
                        d="M 32 36 L 40 14 L 70 0 L 330 0 L 334 30 L 294 50 L 268 86 L 256 106 L 246 78 L 230 66 L 210 84 L 204 94 L 194 70 L 184 60 L 166 66 L 140 84 L 120 54 L 120 38 L 104 36 L 96 28 L 70 28 Z"
                        fill="#F8FAFC"
                        fillOpacity="0.08"
                        stroke="#F8FAFC"
                        strokeOpacity="0.22"
                        strokeWidth="1"
                    />

                    {/* Simplified Indonesia archipelago */}
                    <path
                        d="M 242 104 L 262 118 L 258 123 L 240 110 Z M 264 121 L 288 122 L 286 127 L 263 126 Z M 272 102 L 288 102 L 286 116 L 270 114 Z M 292 107 L 304 108 L 300 120 L 290 118 Z"
                        fill="#F8FAFC"
                        fillOpacity="0.08"
                        stroke="#F8FAFC"
                        strokeOpacity="0.22"
                        strokeWidth="1"
                    />

                    {/* Curated 10/40 Nation Pins */}
                    {JOSHUA_NATIONS.map((item) => {
                        const { x, y } = projectCoords(item.lat, item.lng);
                        const isSelected = item.id === nation.id;

                        return (
                        <g
                            key={item.id}
                            onClick={() => onSelectNation?.(item.id)}
                            className={onSelectNation ? 'cursor-pointer' : undefined}
                        >
                            {isSelected && (
                            <circle
                                cx={x}
                                cy={y}
                                r="9"
                                fill="#F59E0B"
                                fillOpacity="0.25"
                            />
                            )}
                            <circle
                            cx={x}
                            cy={y}
                            r={isSelected ? 4.5 : 3}
                            fill={isSelected ? '#F59E0B' : '#F8FAFC'}
                            fillOpacity={isSelected ? 1 : 0.45}
                            stroke="#0F172A"
                            strokeWidth="1"
                            />
                            {isSelected && (
                            <text
                                x={x}
                                y={y - 9}
                                textAnchor="middle"
                                fill="#F59E0B"
                                fontSize="8"
                                fontWeight="600"
                            >
                                {item.name}
                            </text>
                            )}
                        </g>
                        );
                    })}
            </svg>
            </div>

            {/* Key Joshua Project Reference Statistics */}
            <div>
                <div className="rounded-xl border border-[#F8FAFC]/10 bg-[#0F172A]/60 p-2.5">
          <p className="text-[#F8FAFC]/55">Population</p>
          <p className="mt-0.5 font-semibold text-[#F8FAFC]">
            {formatPopulation(nation.population)}
          </p>
        </div>

        <div className="rounded-xl border border-[#F8FAFC]/10 bg-[#0F172A]/60 p-2.5">
          <p className="text-[#F8FAFC]/55">Unreached / Evangelical</p>
          <p className="mt-0.5 font-semibold text-[#F59E0B]">
            {nation.percentUnreached}%{' '}
            <span className="font-normal text-[#F8FAFC]/65">
              / {nation.percentEvangelical}%
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-[#F8FAFC]/10 bg-[#0F172A]/60 p-2.5">
          <p className="text-[#F8FAFC]/55">Primary Language</p>
          <p className="mt-0.5 font-medium text-[#F8FAFC]">
            {nation.primaryLanguage}
          </p>
        </div>

        <div className="rounded-xl border border-[#F8FAFC]/10 bg-[#0F172A]/60 p-2.5">
          <p className="text-[#F8FAFC]/55">Primary Religion</p>
          <p className="mt-0.5 font-medium text-[#F8FAFC]">
            {nation.primaryReligion}
          </p>
        </div>
        </div>
        </div>
    )
}
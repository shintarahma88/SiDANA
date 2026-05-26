/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PieData {
  name: string;
  value: number;
  color: string;
}

interface InteractivePieChartProps {
  data: PieData[];
}

export default function InteractivePieChart({ data }: InteractivePieChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const total = data.reduce((sum, item) => sum + item.value, 0);

  // SVG coordinates calculations
  let accumulatedAngle = -90; // Start from top

  const slices = data.map((item, idx) => {
    const percentage = total > 0 ? (item.value / total) * 100 : 0;
    const angleSize = total > 0 ? (item.value / total) * 360 : 0;
    
    const startAngle = accumulatedAngle;
    const endAngle = accumulatedAngle + angleSize;
    accumulatedAngle = endAngle;

    // Convert to radians for math
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const r = 100; // Radius
    const cx = 110; // Center X
    const cy = 110; // Center Y

    // Coordinates
    const x1 = cx + r * Math.cos(startRad);
    const y1 = cy + r * Math.sin(startRad);
    const x2 = cx + r * Math.cos(endRad);
    const y2 = cy + r * Math.sin(endRad);

    const largeArcFlag = angleSize > 180 ? 1 : 0;

    // Create SVG Path
    const pathData = angleSize === 360 
      ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
      : `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

    // Angle in the middle of the slice (for explosive hover translation)
    const midAngle = startAngle + angleSize / 2;
    const midRad = (midAngle * Math.PI) / 180;
    const hoverOffset = 8;
    const tx = hoveredIdx === idx ? hoverOffset * Math.cos(midRad) : 0;
    const ty = hoveredIdx === idx ? hoverOffset * Math.sin(midRad) : 0;

    return {
      pathData,
      tx,
      ty,
      percentage,
      ...item,
    };
  });

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full">
      {/* SVG Canvas */}
      <div className="relative w-[220px] h-[220px] shrink-0">
        <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-md select-none overflow-visible">
          <g>
            {slices.map((slice, idx) => {
              if (slice.value === 0) return null;
              return (
                <g key={slice.name}>
                  <motion.path
                    d={slice.pathData}
                    fill={slice.color}
                    stroke="#ffffff"
                    strokeWidth={2}
                    animate={{
                      x: slice.tx,
                      y: slice.ty,
                      scale: hoveredIdx === idx ? 1.03 : 1,
                    }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="cursor-pointer outline-none transition-all duration-200"
                    style={{
                      transformOrigin: '110px 110px',
                    }}
                  />
                </g>
              );
            })}
          </g>
        </svg>

        {/* Hover info tooltip centered in donut space or overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <AnimatePresence mode="wait">
            {hoveredIdx !== null && (
              <motion.div
                key={hoveredIdx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="bg-slate-900/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/50 shadow-xl max-w-[140px] text-center"
              >
                <div className="text-[10px] text-slate-400 font-medium truncate">
                  {slices[hoveredIdx].name}
                </div>
                <div className="text-xs text-white font-bold font-mono">
                  {slices[hoveredIdx].percentage.toFixed(1)}%
                </div>
                <div className="text-[9px] text-brand-light-blue font-semibold mt-0.5">
                  {formatRupiah(slices[hoveredIdx].value)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Legends column */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 w-full">
        {data.map((item, idx) => {
          const percentage = total > 0 ? (item.value / total) * 100 : 0;
          const isSelected = hoveredIdx === idx;
          const isAnySelected = hoveredIdx !== null;

          return (
            <motion.div
              key={item.name}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              animate={{
                opacity: !isAnySelected || isSelected ? 1 : 0.5,
                x: isSelected ? 4 : 0,
              }}
              className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors duration-155 ${
                isSelected ? 'bg-slate-50 border border-slate-200/60 shadow-xs' : 'bg-transparent border border-transparent'
              }`}
            >
              <div
                className="w-3 h-3 rounded-full shrink-0 shadow-xs transition-transform duration-200"
                style={{
                  backgroundColor: item.color,
                  transform: isSelected ? 'scale(1.25)' : 'scale(1)',
                }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-700 truncate">
                    {item.name}
                  </span>
                  <span className="text-xs font-bold text-slate-500 font-mono">
                    {percentage.toFixed(1)}%
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                  {formatRupiah(item.value)}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

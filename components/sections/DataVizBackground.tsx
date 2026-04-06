"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Generate random circular tracks
const generateTracks = (count: number) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    radius: 150 + i * 40,
    dashArray: `${Math.random() * 40 + 10} ${Math.random() * 60 + 20}`,
    speed: (Math.random() * 40 + 20) * (Math.random() > 0.5 ? 1 : -1),
    stops: Array.from({ length: 12 }).map(() => ({
      offset: `${Math.random() * 100}%`,
      // Theme colors based on logo (Turquoise and Gold)
      color: ["#475569", "#64748b", "#2dd4bf", "#34d399", "#d4af37", "#f59e0b"][
        Math.floor(Math.random() * 6)
      ],
      width: Math.random() * 15 + 5,
    })),
  }));
};

// Generate matrix grid representing blood sample screening
const generateMatrix = (rows: number, cols: number, density: number = 0.6) => {
  const cells = [];
  const biomarkerColors = ["#2dd4bf", "#34d399", "#3cdcb0", "#d4af37", "#f59e0b"]; // Turquoise and Gold variations
  
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Density of particles
      if (Math.random() > density) {
        // Conceptualize: Fluorescence Nanodiamonds detecting extremely rare viral biomarkers
        const isBiomarker = Math.random() > 0.92; // Detection event
        
        cells.push({
          id: `${r}-${c}`,
          x: c * 20,
          y: r * 20,
          // Normal cells: subtle gray/white for dark mode contrast. Biomarkers: multi-color neon.
          color: isBiomarker ? biomarkerColors[Math.floor(Math.random() * biomarkerColors.length)] : ["#334155", "#475569", "#64748b", "#94a3b8"][
            Math.floor(Math.random() * 4)
          ],
          baseOpacity: Math.random() > 0.8 ? 0.4 : 0.15,
          isBiomarker,
          blinkDuration: Math.random() * 3 + 2,
          blinkDelay: Math.random() * 4
        });
      }
    }
  }
  return cells;
};

// Generate nodes representing quantum sensors
const generateNodes = (count: number) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    x: Math.random() * 600,
    y: Math.random() * 600,
    size: Math.random() * 20 + 8,
    // Themed neon nodes
    color: ["#2dd4bf", "#34d399", "#3cdcb0", "#d4af37", "#f59e0b"][
      Math.floor(Math.random() * 5)
    ],
    // Add pulsing properties
    pulseDuration: Math.random() * 2 + 1.5,
    pulseDelay: Math.random() * 3
  }));
};

export function DataVizBackground() {
  const [mounted, setMounted] = useState(false);

  // Use state to avoid hydration mismatch
  const [tracks] = useState(() => generateTracks(12));
  const [leftMatrix] = useState(() => generateMatrix(38, 18, 0.6));
  const [rightMatrix] = useState(() => generateMatrix(40, 25, 0.45)); // Denser matrix for the right side
  const [nodes] = useState(() => generateNodes(18));
  const [connections] = useState(() => {
    // Generate some random lines between nodes
    const lines = [];
    for (let i = 0; i < 24; i++) {
      const idx1 = Math.floor(Math.random() * 18);
      let idx2 = Math.floor(Math.random() * 18);
      while (idx1 === idx2) idx2 = Math.floor(Math.random() * 18);
      lines.push({ id: i, source: idx1, target: idx2 });
    }
    return lines;
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#050505]">
      {/* Subtle linear track matrix at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[200px] opacity-40 mix-blend-screen flex justify-center">
         <div className="w-full max-w-7xl flex gap-1 items-end overflow-hidden pb-4">
            {Array.from({length: 80}).map((_, i) => {
                const height = Math.random() * 150 + 20;
                // Themed colors based on logo
                const colors = ["bg-neutral-800", "bg-slate-800", "bg-teal-400", "bg-emerald-400", "bg-amber-500", "bg-yellow-500"];
                const colColors = Array.from({length: Math.floor(Math.random() * 3 + 1)}).map(() => colors[Math.floor(Math.random()*colors.length)]);
                
                return (
                    <div key={i} className="flex-1 min-w-[12px] flex flex-col gap-1 items-center justify-end" style={{opacity: Math.random() * 0.5 + 0.3}}>
                        {colColors.map((col, j) => (
                           <motion.div 
                             key={j} 
                             className={`w-full ${col} rounded-sm`} 
                             style={{height: Math.random() * 40 + 10}} 
                             animate={{ opacity: [0.5, 1, 0.5] }}
                             transition={{ duration: Math.random() * 2 + 1, repeat: Infinity, delay: Math.random() * 2 }}
                           />
                        ))}
                    </div>
                )
            })}
         </div>
      </div>

      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0 mix-blend-screen opacity-75">
        
        {/* Right side: Circular Tracks */}
        <g className="translate-x-[90vw] translate-y-[45vh] md:translate-x-[85vw] md:translate-y-[50vh] lg:translate-x-[80vw] lg:translate-y-[45vh] origin-center">
          {tracks.map((track) => (
            <motion.circle
              key={track.id}
              cx="0"
              cy="0"
              r={track.radius}
              fill="none"
              stroke={track.id % 3 === 0 ? "#2dd4bf" : track.id % 4 === 0 ? "#d4af37" : "#1e293b"}
              strokeWidth={Math.random() * 10 + 4}
              strokeDasharray={track.dashArray}
              opacity={track.id % 2 === 0 ? 0.8 : 0.4}
              animate={{ rotate: 360 }}
              transition={{
                duration: Math.abs(track.speed),
                repeat: Infinity,
                ease: "linear",
                reverse: track.speed < 0
              }}
              style={{ transformOrigin: "0 0" }}
            />
          ))}
          {/* Inner circle fill block */}
           {tracks.map((track) => (
            <motion.g
              key={`g-${track.id}`}
              animate={{ rotate: 360 }}
              transition={{
                duration: Math.abs(track.speed) * 1.5,
                repeat: Infinity,
                ease: "linear",
                reverse: track.speed > 0
              }}
              style={{ transformOrigin: "0 0" }}
            >
               {track.stops.map((stop, i) => (
                 <circle
                   key={i}
                   cx="0"
                   cy="0"
                   r={track.radius}
                   fill="none"
                   stroke={stop.color}
                   strokeWidth={stop.width}
                   strokeDasharray={`10 ${2 * Math.PI * track.radius}`}
                   strokeDashoffset={-(2 * Math.PI * track.radius) * parseFloat(stop.offset) / 100}
                 />
               ))}
            </motion.g>
           ))}
        </g>

        {/* Right Side: The explicit Blinking Matrix */}
        <g className="hidden md:block translate-x-[65vw] translate-y-[5vh] lg:translate-x-[70vw] lg:translate-y-[5vh]">
            {rightMatrix.map((cell) => (
                <motion.rect 
                  key={`rm-${cell.id}`} 
                  x={cell.x} 
                  y={cell.y} 
                  width="14" 
                  height="14" 
                  fill={cell.color} 
                  // Fluorescent blinking effect for biomarkers
                  initial={{ opacity: cell.isBiomarker ? 0 : cell.baseOpacity }}
                  animate={cell.isBiomarker ? {
                      opacity: [0, 1, 0.4, 1, 0, 0], // Rapid blink then fade
                      filter: ["blur(0px)", "blur(2px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)"]
                  } : {
                      opacity: [cell.baseOpacity, cell.baseOpacity * 0.4, cell.baseOpacity]
                  }}
                  transition={cell.isBiomarker ? {
                      duration: 4, 
                      delay: cell.blinkDelay,
                      repeat: Infinity,
                      times: [0, 0.05, 0.1, 0.15, 0.2, 1] 
                  } : {
                      duration: cell.blinkDuration,
                      delay: cell.blinkDelay,
                      repeat: Infinity,
                      ease: "easeInOut"
                  }}
                  style={cell.isBiomarker ? { 
                    filter: `drop-shadow(0px 0px 6px ${cell.color})`,
                  } : {}}
                />
            ))}
        </g>

        {/* Left Side: Network Node Interconnections */}
        <g className="hidden lg:block translate-x-[5vw]">
            {/* Network Nodes */}
            <g className="translate-x-[30vw] translate-y-[15vh]">
                {connections.map(conn => {
                   const s = nodes[conn.source];
                   const t = nodes[conn.target];
                   return (
                       <line 
                         key={conn.id} 
                         x1={s.x} 
                         y1={s.y} 
                         x2={t.x} 
                         y2={t.y} 
                         stroke="#475569" 
                         strokeWidth="1.5" 
                         opacity="0.6" 
                       />
                   )
                })}
                {nodes.map(node => (
                   <motion.rect
                     key={node.id}
                     x={node.x - node.size/2}
                     y={node.y - node.size/2}
                     width={node.size}
                     height={node.size}
                     fill={node.color}
                     style={node.id % 3 === 0 ? { rx: "50%", transformOrigin: `${node.x}px ${node.y}px` } : { transformOrigin: `${node.x}px ${node.y}px` }} 
                     // Sensor pulsing effect
                     animate={{
                         scale: [1, 1.15, 1],
                         opacity: [0.7, 1, 0.7],
                         filter: ["drop-shadow(0px 0px 0px rgba(0,0,0,0))", `drop-shadow(0px 0px 6px ${node.color})`, "drop-shadow(0px 0px 0px rgba(0,0,0,0))"]
                     }}
                     transition={{
                         duration: node.pulseDuration,
                         delay: node.pulseDelay,
                         repeat: Infinity,
                         ease: "easeInOut"
                     }}
                   />
                ))}
            </g>
        </g>
      </svg>
    </div>
  );
}

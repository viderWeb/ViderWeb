import { motion } from "framer-motion";

const shapes = [
  { type: "hexagon", size: 60, x: "10%", y: "20%", delay: 0, duration: 20 },
  { type: "square", size: 40, x: "85%", y: "15%", delay: 2, duration: 25 },
  { type: "triangle", size: 50, x: "75%", y: "70%", delay: 1, duration: 22 },
  { type: "diamond", size: 35, x: "15%", y: "75%", delay: 3, duration: 28 },
  { type: "cross", size: 45, x: "90%", y: "45%", delay: 0.5, duration: 24 },
  { type: "hexagon", size: 30, x: "50%", y: "85%", delay: 2.5, duration: 26 },
  { type: "square", size: 25, x: "25%", y: "40%", delay: 1.5, duration: 23 },
  { type: "circle", size: 20, x: "65%", y: "25%", delay: 4, duration: 21 },
  { type: "triangle", size: 35, x: "5%", y: "55%", delay: 3.5, duration: 27 },
  { type: "diamond", size: 28, x: "45%", y: "10%", delay: 2, duration: 19 },
];

function Hexagon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <polygon
        points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Square({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect
        x="10"
        y="10"
        width="80"
        height="80"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        rx="4"
      />
    </svg>
  );
}

function Triangle({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <polygon
        points="50,10 90,90 10,90"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Diamond({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <polygon
        points="50,5 95,50 50,95 5,50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Cross({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path
        d="M50,20 L50,80 M20,50 L80,50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Circle({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ShapeComponent({ type, size }: { type: string; size: number }) {
  switch (type) {
    case "hexagon":
      return <Hexagon size={size} />;
    case "square":
      return <Square size={size} />;
    case "triangle":
      return <Triangle size={size} />;
    case "diamond":
      return <Diamond size={size} />;
    case "cross":
      return <Cross size={size} />;
    case "circle":
      return <Circle size={size} />;
    default:
      return <Circle size={size} />;
  }
}

export function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
      />

      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute text-primary/10"
          style={{
            left: shape.x,
            top: shape.y,
          }}
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={{
            opacity: [0, 0.6, 0.4, 0.6, 0],
            scale: [0.8, 1, 1.1, 1, 0.8],
            rotate: [0, 90, 180, 270, 360],
            y: [0, -30, -15, -45, 0],
            x: [0, 15, -10, 20, 0],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ShapeComponent type={shape.type} size={shape.size} />
        </motion.div>
      ))}

      <svg className="absolute inset-0 w-full h-full opacity-[0.02]">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <motion.div
        className="absolute top-[15%] right-[8%] w-2 h-2 bg-primary/30 rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-[20%] left-[12%] w-3 h-3 bg-accent/40 rounded-full"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute top-[60%] right-[20%] w-1.5 h-1.5 bg-primary/25 rounded-full"
        animate={{
          scale: [1, 2, 1],
          opacity: [0.25, 0.6, 0.25],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
    </div>
  );
}

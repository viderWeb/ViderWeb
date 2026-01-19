import { useEffect, useState } from "react";

interface Shape {
  id: number;
  type: string;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
}

const shapeTypes = ["hexagon", "square", "triangle", "diamond", "cross", "circle"];

function generateShapes(): Shape[] {
  return Array.from({ length: 12 }, (_, i) => ({
    id: i,
    type: shapeTypes[i % shapeTypes.length],
    size: 20 + Math.random() * 40,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: 15 + Math.random() * 15,
    delay: Math.random() * 5,
  }));
}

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
  const [shapes, setShapes] = useState<Shape[]>([]);

  useEffect(() => {
    setShapes(generateShapes());
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow animation-delay-1000" />

      {shapes.map((shape, index) => (
        <div
          key={shape.id}
          className={`absolute animate-float-rotate ${
            index % 3 === 0 
              ? 'text-primary/40' 
              : index % 3 === 1 
                ? 'text-blue-500/35' 
                : 'text-cyan-400/30'
          }`}
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            animationDuration: `${shape.duration}s`,
            animationDelay: `${shape.delay}s`,
          }}
        >
          <ShapeComponent type={shape.type} size={shape.size} />
        </div>
      ))}

      <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="absolute top-[15%] right-[8%] w-3 h-3 bg-primary/60 rounded-full animate-pulse-dot" />
      <div className="absolute bottom-[20%] left-[12%] w-4 h-4 bg-blue-500/50 rounded-full animate-pulse-dot animation-delay-1000" />
      <div className="absolute top-[60%] right-[20%] w-2.5 h-2.5 bg-cyan-400/50 rounded-full animate-pulse-dot animation-delay-500" />
      <div className="absolute top-[40%] left-[5%] w-2 h-2 bg-primary/50 rounded-full animate-pulse-dot" style={{ animationDelay: '1.5s' }} />
      <div className="absolute bottom-[35%] right-[10%] w-3 h-3 bg-blue-400/40 rounded-full animate-pulse-dot" style={{ animationDelay: '2s' }} />
    </div>
  );
}

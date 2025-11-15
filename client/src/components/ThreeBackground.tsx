import { useEffect, useRef } from "react";
import { initThreeBackground } from "@/lib/three-setup";

export function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const setupRef = useRef<any>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    try {
      setupRef.current = initThreeBackground(canvasRef.current);
      setupRef.current.animate();
    } catch (error) {
      console.error("Failed to initialize Three.js background:", error);
    }

    return () => {
      if (setupRef.current) {
        setupRef.current.cleanup();
      }
    };
  }, []);

  return <canvas ref={canvasRef} id="three-canvas" className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none" />;
}

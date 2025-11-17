import { useEffect, useRef } from "react";

const GridBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const BLOCK_SIZE = 28;
    const STROKE_COLOR = "#1e1e1e";
    const BASE_FILL = "#09090b";
    const PHASE_DURATION = 100;
    const EFFECT_DURATION = 300;

    const colorA = "#00ff99";
    const colorB = "#00cc66";

    const effects: Array<{ col: number; row: number; start: number }> = [];

    const resizeCanvas = () => {
      const newWidth = Math.floor(window.innerWidth / BLOCK_SIZE) * BLOCK_SIZE;
      const newHeight = Math.floor(window.innerHeight / BLOCK_SIZE) * BLOCK_SIZE;
      canvas.width = newWidth;
      canvas.height = newHeight;
    };

    const drawGrid = () => {
      const cols = Math.floor(canvas.width / BLOCK_SIZE);
      const rows = Math.floor(canvas.height / BLOCK_SIZE);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * BLOCK_SIZE;
          const y = r * BLOCK_SIZE;
          ctx.fillStyle = BASE_FILL;
          ctx.fillRect(x, y, BLOCK_SIZE, BLOCK_SIZE);
          ctx.strokeStyle = STROKE_COLOR;
          ctx.lineWidth = 0.4;
          ctx.strokeRect(x, y, BLOCK_SIZE, BLOCK_SIZE);
        }
      }
    };

    const drawCheckerboard = (x: number, y: number) => {
      const mini = BLOCK_SIZE / 15;
      for (let i = 0; i < 15; i++) {
        for (let j = 0; j < 15; j++) {
          ctx.fillStyle = (i + j) % 2 === 0 ? colorA : BASE_FILL;
          ctx.fillRect(x + j * mini, y + i * mini, mini, mini);
        }
      }
    };

    const drawDiagonalDither = (x: number, y: number) => {
      const mini = BLOCK_SIZE / 15;
      for (let i = 0; i < 15; i++) {
        for (let j = 0; j < 15; j++) {
          ctx.fillStyle = (i + j) % 3 === 0 ? STROKE_COLOR : BASE_FILL;
          ctx.fillRect(x + j * mini, y + i * mini, mini, mini);
        }
      }
    };

    const drawEffect = (col: number, row: number, dt: number) => {
      const x = col * BLOCK_SIZE;
      const y = row * BLOCK_SIZE;
      if (dt < PHASE_DURATION) {
        drawCheckerboard(x, y);
      } else if (dt < 2 * PHASE_DURATION) {
        ctx.fillStyle = colorB;
        ctx.fillRect(x, y, BLOCK_SIZE, BLOCK_SIZE);
      } else if (dt < EFFECT_DURATION) {
        drawDiagonalDither(x, y);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const x = (e.clientX - rect.left) * scaleX;
      const y = (e.clientY - rect.top) * scaleY;
      const col = Math.floor(x / BLOCK_SIZE);
      const row = Math.floor(y / BLOCK_SIZE);
      effects.push({ col, row, start: Date.now() });
    };

    const animate = () => {
      requestAnimationFrame(animate);
      drawGrid();
      const now = Date.now();
      for (let i = effects.length - 1; i >= 0; i--) {
        const eff = effects[i];
        const dt = now - eff.start;
        if (dt < EFFECT_DURATION) {
          drawEffect(eff.col, eff.row, dt);
        } else {
          effects.splice(i, 1);
        }
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: "transparent" }}
    />
  );
};

export default GridBackground;

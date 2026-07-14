import { useEffect, useRef, useState } from "react";
import { createGlassesScene } from "../../three/createGlassesScene";
import "./LoadingScreen.css";

export default function LoadingScreen({ onComplete }) {
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const sceneApi = createGlassesScene(canvas);

    let p = 0;
    const tick = () => {
      p = Math.min(1, p + 0.012);
      setProgress(p);
      sceneApi.setAssembly(p);
      sceneApi.renderer.render(sceneApi.scene, sceneApi.camera);
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        sceneApi.animateIdle();
        setTimeout(() => setFading(true), 500);
        setTimeout(() => onComplete(), 1300);
      }
    };
    requestAnimationFrame(tick);

    return () => sceneApi.dispose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`loading-screen ${fading ? "loading-screen--fade" : ""}`}>
      <canvas ref={canvasRef} className="loading-canvas" />
      <div className="loading-label">
        <span>FOCUSING</span>
        <div className="loading-bar">
          <div className="loading-bar-fill" style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
        <span className="loading-percent">{Math.round(progress * 100)}%</span>
      </div>
    </div>
  );
}

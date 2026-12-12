import { useEffect, useRef, useState } from "react";
import * as PIXI from "pixi.js";
import gsap from "gsap";

export default function App() {
  const containerRef = useRef(null);
  const charRef = useRef(null);
  const appRef = useRef(null);
  const [status, setStatus] = useState("Ready");

  useEffect(() => {
    let mounted = true;
    const app = new PIXI.Application();

    const initPixi = async () => {
      await app.init({
        width: 1100,
        height: 540,
        backgroundColor: 0x1e293b,
        antialias: true,
      });

      if (!mounted || !containerRef.current) {
        app.destroy(true);
        return;
      }

      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(app.canvas);
      appRef.current = app;

      const ground = new PIXI.Graphics();
      ground.rect(0, 440, 1100, 100).fill(0x334155);
      app.stage.addChild(ground);

      const character = new PIXI.Container();
      character.x = 220;
      character.y = 440;

      const body = new PIXI.Graphics();
      body.roundRect(-24, -110, 48, 70, 12).fill(0x38bdf8);

      const head = new PIXI.Graphics();
      head.circle(0, -142, 28).fill(0xfbbf24);

      const leftLeg = new PIXI.Graphics();
      leftLeg.roundRect(-18, -42, 14, 42, 6).fill(0xe2e8f0);

      const rightLeg = new PIXI.Graphics();
      rightLeg.roundRect(4, -42, 14, 42, 6).fill(0xe2e8f0);

      character.addChild(leftLeg, rightLeg, body, head);
      app.stage.addChild(character);
      charRef.current = character;

      gsap.to(body.scale, {
        y: 1.04,
        duration: 0.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    };

    initPixi();

    return () => {
      mounted = false;
      if (appRef.current) {
        appRef.current.destroy(true);
        appRef.current = null;
      }
    };
  }, []);

  const moveTo = (targetX, label) => {
    if (!charRef.current) return;
    setStatus(label);
    gsap.killTweensOf(charRef.current);
    gsap.to(charRef.current, {
      x: targetX,
      y: 440,
      duration: 1.4,
      ease: "power2.inOut",
      onComplete: () => {
        if (charRef.current) setStatus("Idle");
      },
    });
  };

  const hopCharacter = () => {
    if (!charRef.current) return;
    setStatus("Hopping");
    gsap.to(charRef.current, {
      y: 385,
      duration: 0.28,
      yoyo: true,
      repeat: 1,
      ease: "power1.out",
      onComplete: () => {
        if (charRef.current) setStatus("Idle");
      },
    });
  };

  return (
    <div
      style={{
        padding: 20,
        fontFamily: "sans-serif",
        color: "#fff",
        background: "#0f172a",
        minHeight: "100vh",
      }}
    >
      <h2>Broz Toon Studio — Phase 2 Engine Test</h2>
      <p>
        Status: <strong>{status}</strong>
      </p>

      <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
        <button onClick={() => moveTo(220, "Walking Left")}>Move Left</button>
        <button onClick={() => moveTo(860, "Walking Right")}>Move Right</button>
        <button onClick={hopCharacter}>Hop</button>
      </div>

      <div
        ref={containerRef}
        style={{
          border: "2px solid #475569",
          borderRadius: 8,
          overflow: "hidden",
          width: 1100,
        }}
      />
    </div>
  );
}
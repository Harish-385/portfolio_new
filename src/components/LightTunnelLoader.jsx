import React, { useEffect, useState } from "react";
import LightTunnel from "./LightTunnel";

/**
 * LightTunnelLoader — ReactBits LightTunnel full-screen loading animation.
 * Features:
 *  - Crystal-clear WebGL2 light tunnel with 56 fiber-optic cables
 *  - Zero tunnel opacity (deep space black background)
 *  - Gold & White glowing light comets streaming into depth
 *  - Interactive mouse steering and click-triggered light pulses
 *  - Minimal, high-fashion typography that does not obstruct the vortex
 */
export default function LightTunnelLoader({ onDone }) {
  const [phase, setPhase] = useState("active"); // active -> exit -> gone

  useEffect(() => {
    const tExit = setTimeout(() => setPhase("exit"), 2600);
    const tDone = setTimeout(() => {
      setPhase("gone");
      onDone?.();
    }, 3200);

    const handleKeyDown = (e) => {
      if (e.key === "Escape" || e.code === "Space") {
        setPhase("exit");
        setTimeout(() => {
          setPhase("gone");
          onDone?.();
        }, 500);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(tExit);
      clearTimeout(tDone);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onDone]);

  if (phase === "gone") return null;

  const handleSkip = () => {
    setPhase("exit");
    setTimeout(() => {
      setPhase("gone");
      onDone?.();
    }, 500);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        backgroundColor: "#08090B",
        overflow: "hidden",
        pointerEvents: phase === "exit" ? "none" : "auto",
        transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        opacity: phase === "exit" ? 0 : 1,
        transform: phase === "exit" ? "scale(1.05)" : "scale(1)",
      }}
    >
      {/* WebGL Light Tunnel (Full Screen Canvas) */}
      <div style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <LightTunnel
          cableColor="#ffffff"
          pulseColor="#ffffff"
          cableCount={56}
          pulseDensity={0.5}
          flowDirection="inward"
          mouseInteraction={true}
          clickSurge={true}
          tunnelColor="#ffffff"
          tunnelOpacity={0}
          speed={0.1}
          pulseSpeed={2}
          pulseLength={0.28}
          pulseBlend={0.6}
          pulseWidth={1}
          thickness={0.35}
          rimWidth={0.15}
          waviness={0.3}
          sway={0.5}
          bend={0.4}
          glow={1}
          size={1}
          fadeNear={0.5}
          fadeFar={2}
          brightness={1}
          colorVariance={true}
          grain={false}
          mouseStrength={0.1}
          intro={true}
          lightMode={false}
        />
      </div>

      {/* Skip Button */}
      <button
        onClick={handleSkip}
        type="button"
        style={{
          position: "absolute",
          top: 24,
          right: 28,
          zIndex: 20,
          background: "rgba(18, 18, 22, 0.65)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(10px)",
          color: "rgba(245, 243, 239, 0.7)",
          padding: "7px 16px",
          borderRadius: 20,
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "0.72rem",
          letterSpacing: "0.12em",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 6,
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "#FFC900";
          e.currentTarget.style.borderColor = "rgba(255, 201, 0, 0.5)";
          e.currentTarget.style.boxShadow = "0 0 15px rgba(255, 201, 0, 0.25)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "rgba(245, 243, 239, 0.7)";
          e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        <span>SKIP</span>
        <span style={{ fontSize: "0.62rem", opacity: 0.6 }}>[ESC]</span>
      </button>
    </div>
  );
}

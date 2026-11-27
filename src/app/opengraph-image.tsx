import { ImageResponse } from "next/og";

export const alt = "GreenMech Automation – ISO 9001 Certified CNC & VMC Precision Machining in Coimbatore";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          background: "linear-gradient(135deg, #05080D 0%, #0A1B2E 58%, #071523 100%)",
          color: "#EEF2F5",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "58px",
                height: "58px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #1B72B8, #F47920)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              GM
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "30px", fontWeight: 800, color: "#FFFFFF" }}>
                GreenMech Automation
              </span>
              <span style={{ fontSize: "15px", fontWeight: 700, color: "#F47920", letterSpacing: "0.18em" }}>
                PERFECTION IN PRECISION
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(244, 121, 32, 0.55)",
              background: "rgba(244, 121, 32, 0.12)",
              fontSize: "16px",
              fontWeight: 700,
              color: "#FFB347",
              letterSpacing: "0.1em",
            }}
          >
            ISO 9001 · TUV INDIA
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "64px",
              fontWeight: 900,
              lineHeight: 1.06,
              color: "#FFFFFF",
            }}
          >
            <span>Precision CNC &amp; VMC</span>
            <div style={{ display: "flex", gap: "16px" }}>
              <span style={{ color: "#F47920" }}>Machining</span>
              <span>in Coimbatore</span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: "24px", lineHeight: 1.45, color: "#A9C0D6" }}>
            VMC Milling · CNC Turning · Surface Grinding with HMI · Heavy Rough Milling · M1TR DRO Milling
          </div>
        </div>

        {/* Footer strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#8FA3B3",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            <div style={{ display: "flex", gap: "6px" }}>
              <span style={{ color: "#FFFFFF", fontWeight: 700 }}>26+</span>
              <span>Precision Machines</span>
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              <span style={{ color: "#FFFFFF", fontWeight: 700 }}>1600×840 mm</span>
              <span>Max VMC Bed</span>
            </div>
            <div style={{ display: "flex" }}>
              <span style={{ color: "#FFFFFF", fontWeight: 700 }}>Aerospace · Oil &amp; Gas · Automotive</span>
            </div>
          </div>
          <span style={{ color: "#F47920", fontWeight: 700 }}>greenmech.in</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const runtime = "edge";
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
          background: "linear-gradient(135deg, #ffffff 0%, #eef2ff 45%, #e0e7ff 100%)",
          padding: 72
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            borderRadius: 48,
            background: "rgba(255,255,255,0.75)",
            boxShadow: "0 20px 60px rgba(15, 23, 42, 0.12)",
            padding: 64
          }}
        >
          <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 20,
                background: "#4f46e5",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                fontWeight: 800
              }}
            >
              99
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>{siteConfig.name}</div>
              <div style={{ fontSize: 16, color: "#334155" }}>Doorstep mobile repair</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ fontSize: 56, fontWeight: 900, color: "#0f172a", lineHeight: 1.05 }}>
              Screen, glass & battery replacement
            </div>
            <div style={{ fontSize: 22, color: "#334155" }}>
              {siteConfig.serviceAreas.join(" • ")}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, color: "#0f172a" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ width: 10, height: 10, borderRadius: 99, background: "#4f46e5" }} />
              <div>{siteConfig.phone}</div>
            </div>
            <div style={{ color: "#334155" }}>{siteConfig.domain}</div>
          </div>
        </div>
      </div>
    ),
    size
  );
}


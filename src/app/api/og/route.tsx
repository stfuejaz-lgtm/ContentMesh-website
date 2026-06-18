import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? siteConfig.tagline;
  const eyebrow = searchParams.get("eyebrow") ?? "AI Video Production Agency";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "linear-gradient(135deg, #05060c 0%, #101a52 45%, #1347f5 72%, #cf0f1d 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "18px",
              background: "linear-gradient(135deg, #2563ff, #cf0f1d)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "34px",
              fontWeight: 800,
            }}
          >
            ◈
          </div>
          <div style={{ fontSize: "30px", fontWeight: 700 }}>
            Content Mesh Studios
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "26px",
              color: "#8eb5ff",
              fontWeight: 600,
              marginBottom: "20px",
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.05,
              maxWidth: "950px",
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ fontSize: "26px", color: "#bcd2ff" }}>
          contentmeshstudios.com
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

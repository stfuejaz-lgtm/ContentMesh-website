import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? siteConfig.tagline;
  const eyebrow = searchParams.get("eyebrow") ?? "AI Production Studios";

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
          backgroundColor: "#fdfcf8",
          backgroundImage:
            "linear-gradient(135deg, #ffe6d4 0%, #fdfcf8 42%, #d9e8f8 100%)",
          color: "#171717",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          {/* Origami faceted mark */}
          <svg width="76" height="76" viewBox="0 0 48 48">
            <polygon points="24,3 5,23 24,23" fill="#f15a22" />
            <polygon points="24,3 43,23 24,23" fill="#1c4c8b" />
            <polygon points="5,23 24,45 24,23" fill="#1c4c8b" />
            <polygon points="43,23 24,45 24,23" fill="#f1ead6" />
            <polygon points="24,23 14,34 24,34" fill="#d8470f" />
            <polygon points="24,23 34,34 24,34" fill="#193f70" />
          </svg>
          <div style={{ display: "flex", fontSize: "38px", fontWeight: 800 }}>
            <span style={{ color: "#d8470f" }}>Content</span>
            <span style={{ color: "#193f70" }}>Mesh.</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "24px",
              color: "#d8470f",
              fontWeight: 700,
              marginBottom: "20px",
              textTransform: "uppercase",
              letterSpacing: "3px",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 800,
              lineHeight: 1.05,
              maxWidth: "980px",
              color: "#1a1a1a",
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ fontSize: "24px", color: "#1c4c8b", fontWeight: 600 }}>
          contentmeshstudios.com
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

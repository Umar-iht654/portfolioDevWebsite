import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview image used when the site is shared on LinkedIn etc. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fbfaf9",
          color: "#17161a",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#66568f",
          }}
        >
          MSc Advanced Data Science & AI · University of Liverpool
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: -3 }}>
            {site.name}
          </div>
          <div style={{ marginTop: 20, fontSize: 38, color: "#5d5a64" }}>
            Software engineer: full-stack, cloud and applied AI
          </div>
        </div>
        <div
          style={{
            display: "flex",
            borderTop: "2px solid #e3e0dc",
            paddingTop: 28,
            fontSize: 24,
            color: "#5d5a64",
          }}
        >
          StatusWatch · Lecture Video Retrieval · CRM · FLEX
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

export const runtime = "edge";

const sansUrl = new URL("../../node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf", import.meta.url);
const monoUrl = new URL("../../node_modules/geist/dist/fonts/geist-mono/GeistMono-Regular.ttf", import.meta.url);

export async function GET(request: Request) {
  const [sans, mono] = await Promise.all([sansUrl, monoUrl].map(async (url) => (await fetch(url)).arrayBuffer()));
  const title = new URL(request.url).searchParams.get("title")?.trim() || "gmoniava.com";
  const fontSize = title.length > 60 ? 72 : title.length > 40 ? 84 : 102;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px 84px",
          background: "#faf9f5",
          color: "#191b20",
          fontFamily: "Geist",
        }}
      >
        <div style={{ width: 82, height: 10, background: "#265bea" }} />
        <div
          style={{
            fontSize,
            letterSpacing: -Math.round(fontSize * 0.05),
            lineHeight: 1.04,
            textWrap: "balance",
            lineClamp: Math.floor(360 / (fontSize * 1.04)),
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            height: 65,
            borderTop: "2px solid #deded8",
            paddingTop: 26,
            fontFamily: "Geist Mono",
            fontSize: 27,
            color: "#636770",
          }}
        >
          gmoniava.com
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Geist", data: sans },
        { name: "Geist Mono", data: mono },
      ],
    }
  );
}

import { ImageResponse } from "next/og";

/** Latin TTF (Google Fonts). Satori / ImageResponse ne supporte pas le woff2. */
const EPILOGUE_TTF =
  "https://fonts.gstatic.com/s/epilogue/v20/O4ZMFGj5hxF0EhjimngomvnCCtqb30OX1zTiDA.ttf";
const SORA_TTF =
  "https://fonts.gstatic.com/s/sora/v17/xMQOuFFYT72X5wkB_18qmnndmSdSnn-K.ttf";

export const alt = "Chariow Paywall, plugin WordPress";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  let fonts:
    | {
        name: string;
        data: ArrayBuffer;
        style: "normal";
        weight: 400 | 700;
      }[]
    | undefined;

  try {
    const [epilogueData, soraData] = await Promise.all([
      fetch(EPILOGUE_TTF).then((r) => {
        if (!r.ok) throw new Error("Epilogue");
        return r.arrayBuffer();
      }),
      fetch(SORA_TTF).then((r) => {
        if (!r.ok) throw new Error("Sora");
        return r.arrayBuffer();
      }),
    ]);
    fonts = [
      { name: "Epilogue", data: epilogueData, style: "normal", weight: 700 },
      { name: "Sora", data: soraData, style: "normal", weight: 400 },
    ];
  } catch {
    /* build hors ligne ou erreur réseau : repli sur pile système de @vercel/og */
  }

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background:
            "linear-gradient(145deg, #FFEFD3 0%, #FFCC00 42%, #CDA400 72%, #483800 100%)",
          padding: 72,
        }}
      >
        <div
          style={{
            fontFamily: "Epilogue, system-ui, sans-serif",
            fontSize: 56,
            fontWeight: 700,
            color: "#171000",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}
        >
          Chariow Paywall
        </div>
        <div
          style={{
            fontFamily: "Sora, system-ui, sans-serif",
            fontSize: 28,
            fontWeight: 400,
            color: "rgba(23, 16, 0, 0.88)",
            marginTop: 20,
            maxWidth: 900,
            lineHeight: 1.35,
          }}
        >
          Plugin Paywall WordPress · Paiement mobile money · Cartes
        </div>
      </div>
    ),
    {
      ...size,
      ...(fonts ? { fonts } : {}),
    },
  );
}

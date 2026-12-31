import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0E0D0C",
          borderRadius: 36,
          border: "4px solid #2A2622",
          position: "relative",
        }}
      >
        <div
          style={{
            fontSize: 104,
            fontFamily: "Georgia, serif",
            color: "#F3EFE7",
            lineHeight: 1,
            marginLeft: -8,
          }}
        >
          K
        </div>
        <div
          style={{
            position: "absolute",
            top: 32,
            right: 32,
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: "#D47145",
          }}
        />
      </div>
    ),
    {
      ...size,
    },
  );
}

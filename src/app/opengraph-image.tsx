import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Nagaram Manoj Kumar — SAP ABAP Developer";
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#0A0A0C",
          padding: "72px 80px",
          border: "1px solid #26262B",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              fontWeight: 700,
              fontFamily: "monospace",
              color: "#F2F2EE",
            }}
          >
            <span style={{ color: "#8EF0C0" }}>{"{"}</span>
            <span>NMK</span>
            <span style={{ color: "#7DD3FC" }}>{"}"}</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              fontFamily: "monospace",
              color: "#9A9DA3",
              border: "1px solid #26262B",
              backgroundColor: "#0F0F11",
              padding: "10px 20px",
              borderRadius: "999px",
            }}
          >
            SAP ABAP Developer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 600,
              color: "#9A9DA3",
            }}
          >
            Nagaram Manoj Kumar
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#F2F2EE",
            }}
          >
            <span>I build ABAP reports that turn</span>
            <span style={{ display: "flex" }}>
              <span>SAP data into </span>
              <span style={{ color: "#8EF0C0", marginLeft: "18px" }}>
                clear answers.
              </span>
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #26262B",
            paddingTop: "28px",
            fontSize: "22px",
            fontFamily: "monospace",
            color: "#9A9DA3",
          }}
        >
          <span>SAP ABAP · Joule Studio Certified · Python · AI / ML</span>
          <span style={{ color: "#8EF0C0" }}>Open to roles</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

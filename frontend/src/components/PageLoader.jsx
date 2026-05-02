import { LoaderIcon } from "lucide-react";

function PageLoader() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          padding: "32px 40px",
          borderRadius: "24px",
          background: "rgba(255, 255, 255, 0.06)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 10px 40px rgba(0,0,0,0.35)",
        }}
      >
        <LoaderIcon
          style={{
            width: "42px",
            height: "42px",
            color: "#22d3ee",
            animation: "spin 1s linear infinite",
          }}
        />

        <p
          style={{
            color: "rgba(255,255,255,0.75)",
            fontSize: "14px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          Loading...
        </p>
      </div>

      <style>
        {`
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}

export default PageLoader;
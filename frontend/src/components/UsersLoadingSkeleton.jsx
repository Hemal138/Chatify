function UsersLoadingSkeleton() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        width: "100%",
      }}
    >
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          style={{
            padding: "16px",
            borderRadius: "20px",
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.05)",
            animation: "pulse 1.8s ease-in-out infinite",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            {/* Avatar */}
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "999px",
                background:
                  "linear-gradient(135deg, rgba(71,85,105,0.8), rgba(51,65,85,0.5))",
                flexShrink: 0,
              }}
            ></div>

            {/* Text Content */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {/* Name */}
              <div
                style={{
                  height: "14px",
                  width: "75%",
                  borderRadius: "999px",
                  background:
                    "linear-gradient(90deg, rgba(51,65,85,0.7), rgba(71,85,105,0.9), rgba(51,65,85,0.7))",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 2s infinite linear",
                }}
              ></div>

              {/* Message Preview */}
              <div
                style={{
                  height: "11px",
                  width: "50%",
                  borderRadius: "999px",
                  background:
                    "linear-gradient(90deg, rgba(51,65,85,0.5), rgba(71,85,105,0.7), rgba(51,65,85,0.5))",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 2s infinite linear",
                }}
              ></div>
            </div>
          </div>
        </div>
      ))}

      <style>
        {`
          @keyframes pulse {
            0%, 100% {
              opacity: 0.75;
            }
            50% {
              opacity: 1;
            }
          }

          @keyframes shimmer {
            0% {
              background-position: 200% 0;
            }
            100% {
              background-position: -200% 0;
            }
          }
        `}
      </style>
    </div>
  );
}

export default UsersLoadingSkeleton;
"use client";

import React from "react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem 1rem",
          backgroundColor: "#F8FAFC",
          color: "#1A1A1A",
          fontFamily: 'Georgia, "Times New Roman", serif',
        }}
      >
        <div
          style={{
            maxWidth: "600px",
            width: "100%",
            backgroundColor: "#FFFFFF",
            border: "1px solid rgba(0, 56, 101, 0.12)",
            borderTop: "4px solid #D4AF37",
            borderRadius: "8px",
            padding: "2.5rem 2rem",
            textAlign: "center",
            boxSizing: "border-box",
          }}
        >
          <p
            style={{
              margin: "0 0 0.75rem",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#003865",
              fontFamily: "system-ui, -apple-system, sans-serif",
            }}
          >
            Mac Consultores Jurídicos &amp; Asociados
          </p>
          <h1
            style={{
              margin: "0 0 1rem",
              fontSize: "1.9rem",
              lineHeight: 1.2,
              color: "#003865",
              fontWeight: 600,
            }}
          >
            Error inesperado / Unexpected error
          </h1>
          <p
            style={{
              margin: "0 0 2rem",
              fontSize: "1rem",
              lineHeight: 1.6,
              color: "#52525B",
              fontFamily: "system-ui, -apple-system, sans-serif",
            }}
          >
            No fue posible cargar la aplicación en este momento. / We were unable to
            load the application at this time.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              padding: "13px 30px",
              borderRadius: "50px",
              border: "1px solid #D4AF37",
              backgroundColor: "#003865",
              color: "#FFFFFF",
              fontSize: "0.88rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Reintentar / Try again
          </button>
        </div>
      </body>
    </html>
  );
}

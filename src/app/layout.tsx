"use client";

import React from "react";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        {/* Navbar */}
        <header
          style={{
            background: "#1a73e8",
            color: "white",
            padding: "1rem",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <h2>My Survey Site</h2>
          <nav>
            <Link href="/" style={{ marginRight: "1rem", color: "white" }}>
              Home
            </Link>
            <Link href="/create-form" style={{ color: "white" }}>
              Create Form
            </Link>
          </nav>
        </header>

        {/* Main Content */}
        <main style={{ padding: "1rem" }}>{children}</main>

        {/* Footer
        <footer
          style={{
            background: "#f1f1f1",
            textAlign: "center",
            padding: "1rem",
            marginTop: "2rem",
          }}
        >
          <p>© 2025 My Survey Website</p>
        </footer> */}
      </body>
    </html>
  );
}

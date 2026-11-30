"use client";

import { useEffect } from "react";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { projectId } from "@/sanity/env";

export function Studio() {
  useEffect(() => {
    document.body.style.zoom = "1";
    document.documentElement.style.backgroundColor = "#101112";
    document.body.style.backgroundColor = "#101112";

    return () => {
      document.body.style.zoom = "";
      document.documentElement.style.backgroundColor = "";
      document.body.style.backgroundColor = "";
    };
  }, []);

  if (!projectId) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "2rem",
          color: "#f4f4f5",
          backgroundColor: "#101112",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
        }}
      >
        <div>
          <h1 style={{ fontSize: "1.25rem", marginBottom: "0.75rem" }}>
            Sanity Studio is not configured
          </h1>
          <p style={{ color: "#a1a1aa", maxWidth: "32rem" }}>
            Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
            <code>NEXT_PUBLIC_SANITY_DATASET</code> in your environment variables
            to load Sanity Studio.
          </p>
        </div>
      </main>
    );
  }

  return <NextStudio config={config} />;
}

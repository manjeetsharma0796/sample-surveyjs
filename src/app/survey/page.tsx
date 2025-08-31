"use client";

import React, { useEffect, useState } from "react";
import {
  SurveyCreator,
  SurveyCreatorComponent,
} from "survey-creator-react";
import "survey-core/survey-core.min.css";
import "survey-creator-core/survey-creator-core.min.css";

export default function CreateFormPage() {
  const [creator, setCreator] = useState<SurveyCreator | null>(null);
  const [title, setTitle] = useState("");
  const [formJSON, setFormJSON] = useState<any>(null);

  useEffect(() => {
    const c = new SurveyCreator({ showLogicTab: true });
    setCreator(c);

    // Save function
    c.saveSurveyFunc = () => {
      const json = c.JSON;
      setFormJSON(json);
      console.log("Form JSON:", json);
      alert("Form ready to publish!");
    };
  }, []);

  // Publish to MongoDB
  const handlePublish = async () => {
    if (!title || !creator) {
      alert("Please enter a title and build the form first!");
      return;
    }

    try {
      const res = await fetch("/api/save-survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, json: creator?.JSON }),
      });
      const data = await res.json();
      alert(data.message || "Survey saved!");
    } catch (err) {
      console.error(err);
      alert("Failed to save survey.");
    }
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Title input */}
      <div style={{ padding: "10px", background: "#f0f0f0" }}>
        <input
          type="text"
          placeholder="Enter survey title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "300px", padding: "5px" }}
        />
        <button
          onClick={handlePublish}
          style={{
            marginLeft: "10px",
            padding: "6px 12px",
            background: "#1e40af",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Publish
        </button>
      </div>

      {/* Survey Creator */}
      <div style={{ flex: 1 }}>
        {creator ? <SurveyCreatorComponent creator={creator} /> : <p>Loading...</p>}
      </div>
    </div>
  );
}

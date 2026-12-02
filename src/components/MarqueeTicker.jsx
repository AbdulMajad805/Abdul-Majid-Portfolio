import React from "react";

const tools = [
  "LangGraph",
  "LangChain",
  "LLMs",
  "RAG systems",
  "FastAPI",
  "PyTorch",
  "Vision Transformers (ViT)",
  "OpenCV",
  "YOLOv8",
  "Hugging Face",
  "Scikit-Learn",
  "Streamlit",
];

export default function MarqueeTicker() {
  return (
    <div className="marquee-section" aria-hidden="true">
      <div className="marquee-track">
        {/* Double the array for a seamless loop */}
        {[...tools, ...tools].map((tool, idx) => (
          <div key={idx} className="marquee-item">
            <span className="marquee-dot">✦</span>
            <span>{tool}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

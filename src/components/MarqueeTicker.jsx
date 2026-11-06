import React from 'react';

const tools = [
  "PyTorch", "Vision Transformers (ViT)", "OpenCV", "YOLOv8",
  "Hugging Face", "LLM APIs", "RAG Systems", "Scikit-Learn",
  "Streamlit", "XGBoost", "Random Forest", "NLTK & spaCy",
  "Pandas & NumPy", "Power BI"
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
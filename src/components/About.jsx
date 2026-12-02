import React from "react";
import { siteConfig } from "../config/site";
import { Languages, Award, BookOpen } from "lucide-react";

export default function About() {
  const { identity, languages } = siteConfig;

  return (
    <section className="section-spacer container" id="about">
      <div className="section-label">Background & Focus</div>
      <h2 className="section-title">About Abdul Majid</h2>

      <div className="about-grid">
        <div className="about-text">
          <p>{identity.about}</p>
          <p>
            My technical work is grounded in reproducible methodology—from
            robust exploratory data analysis and feature engineering to deep
            model evaluation and clean application deployment using Streamlit
            and modern APIs.
          </p>
        </div>

        <div className="about-portrait-card">
          <img
            src={identity.portrait}
            alt="Abdul Majid"
            style={{
              width: "100%",
              borderRadius: "12px",
              border: "1px solid var(--border-subtle)",
            }}
          />
        </div>

        <div className="languages-box">
          <h3 className="languages-title">
            <Languages size={18} color="var(--accent)" />
            <span>Languages & Proficiency</span>
          </h3>

          <div className="language-list">
            {languages.map((lang) => (
              <div key={lang.language} className="language-item">
                <span className="language-name">{lang.language}</span>
                <span className="language-level">{lang.proficiency}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "1.25rem",
              padding: "0.75rem",
              background: "var(--bg-elevated)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                color: "var(--accent)",
                display: "block",
              }}
            >
              IELTS ACADEMIC ACCREDITATION
            </span>
            <span
              style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}
            >
              Overall 6.5 (Listening: 7.0, Reading: 6.0, Writing: 6.0, Speaking:
              6.0)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

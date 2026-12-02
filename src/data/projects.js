export const projectsData = [
  {
    id: "emotion-aware-food-recommendation",
    title: "Emotion-Aware Food Recommendation System",
    category: "AI / Machine Learning",
    displayCategory: "Computer Vision & RecSys",
    year: "2026",
    summary:
      "Personalized hybrid food recommender combining facial emotion recognition, collaborative filtering, and nutritional constraints.",
    description:
      "Final Year Project (BS Honors Thesis). Developing a hybrid AI-based recommendation engine that captures user affective state via Vision Transformer (ViT) facial emotion recognition and fuses it with user preference history through collaborative filtering. Incorporates health-aware filtering layers to ensure contextually relevant, nutritionally balanced suggestions.",
    role: "Lead FYP AI Developer",
    status: "Developing (Final Year Project)",
    tools: [
      "Python",
      "PyTorch",
      "Vision Transformer",
      "OpenCV",
      "Collaborative Filtering",
      "Scikit-learn",
    ],
    featured: true,
    accentPattern: "radial",
  },
  {
    id: "paperpilot-atlas",
    title: "PaperPilotAtlas — AI Research Paper Analysis Platform",
    category: "NLP / LLMs",
    displayCategory: "Agentic AI & Research Automation",
    year: "2026",
    summary:
      "AI-powered research assistant designed to analyze academic papers, extract key insights, identify research gaps, and support systematic literature reviews.",
    description:
      "Developing an intelligent research-paper analysis platform that leverages Large Language Models, Retrieval-Augmented Generation (RAG), and agentic workflows to automate academic literature analysis. The system processes research papers, extracts structured information, summarizes methodologies and findings, and enables contextual question answering across academic documents. Designed around specialized AI agents for document analysis, information retrieval, research comparison, and insight generation, with LangGraph-based orchestration to coordinate multi-step research workflows and maintain contextual state.",
    role: "AI Engineer / Developer",
    status: "In Progress",
    tools: [
      "Python",
      "LangChain",
      "LangGraph",
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "LLMs",
      "Document Intelligence",
      "Vector Databases",
      "Semantic Search",
      "Prompt Engineering",
    ],
    featured: true,
    accentPattern: "grid",
  },
  {
    id: "healthguide-rag",
    title: "HealthGuide — RAG-Powered Healthcare Guidelines Assistant",
    category: "NLP / LLMs",
    displayCategory: "RAG & Generative AI",
    year: "2026",
    summary:
      "Evidence-based healthcare information assistant using RAG, hybrid search, and LLMs to retrieve reliable answers from medical guidelines.",
    description:
      "Developed an evidence-based healthcare guidelines assistant using Retrieval-Augmented Generation (RAG). Implemented a document processing pipeline to extract, clean, chunk, and index WHO healthcare guideline documents. Integrated Hugging Face sentence embeddings, Qdrant Cloud vector database, and hybrid retrieval combining BM25 and dense semantic search. Incorporated cross-encoder reranking to improve retrieval relevance and Groq-powered LLM generation to produce context-grounded responses with source citations and abstention when supporting evidence is insufficient. Developed an interactive Streamlit interface for querying healthcare guidelines.",
    role: "AI Engineer / Developer",
    status: "Completed (v1.0)",
    tools: [
      "Python",
      "LangChain",
      "RAG",
      "Qdrant Cloud",
      "Hugging Face",
      "Sentence Transformers",
      "BM25",
      "Cross-Encoder Reranking",
      "Groq API",
      "Streamlit",
    ],
    featured: true,
    accentPattern: "code",
  },

  {
    id: "linguaflow-translator",
    title: "LinguaFlow — AI Language Translator",
    category: "NLP / LLMs",
    displayCategory: "NLP Application",
    year: "2026",
    summary:
      "Multilingual translation system with interactive controls and dynamic dialect preservation.",
    description:
      "Developed during the CodeAlpha AI internship. Built a clean, responsive multilingual neural translation interface capable of translating text cross-lingually with high semantic fidelity and interactive UI feedback.",
    role: "AI Intern / Developer",
    status: "Completed",
    tools: ["Python", "NLP", "Streamlit", "Hugging Face"],
    featured: true,
    accentPattern: "grid",
  },
  {
    id: "ai-code-reviewer",
    title: "AI Code Reviewer System",
    category: "NLP / LLMs",
    displayCategory: "LLM Developer Tool",
    year: "2026",
    summary:
      "Intelligent code analysis system identifying runtime defects, code smells, and security violations.",
    description:
      "NAVTTC capstone project. Engineered an AI-driven static inspection tool that leverages modern Large Language Models to diagnose algorithmic bugs, propose idiomatic refactorings, and enforce clean architecture standards.",
    role: "AI Project Developer",
    status: "Completed",
    tools: ["Python", "Streamlit", "LLM APIs", "Prompt Engineering"],
    featured: true,
    accentPattern: "code",
  },
  {
    id: "object-detection-tracking",
    title: "Real-Time Object Detection & Tracking",
    category: "Computer Vision",
    displayCategory: "Computer Vision",
    year: "2026",
    summary:
      "Deep learning pipeline for multi-target spatial detection and temporal trajectory tracking.",
    description:
      "Built a high-throughput computer vision pipeline using YOLOv8 and OpenCV that detects, classifies, and tracks multiple objects across concurrent camera and video streams with robust occlusion resilience.",
    role: "Vision Project Developer",
    status: "Completed",
    tools: ["YOLOv8", "OpenCV", "Deep Learning", "Python"],
    featured: true,
    accentPattern: "target",
  },
  {
    id: "ai-roster-management",
    title: "AI Roster Management System",
    category: "NLP / LLMs",
    displayCategory: "LLM Automation",
    year: "2026",
    summary:
      "Automated personnel scheduling, attendance tracking, and natural-language shift summaries.",
    description:
      "NAVTTC project. Developed an intelligent scheduling optimization tool that models staff availability, automatically solves shift allocation constraints, and synthesizes shift briefing reports using LLM APIs.",
    role: "AI Project Developer",
    status: "Completed",
    tools: ["Python", "Streamlit", "LLM APIs", "Pandas"],
    featured: false,
    accentPattern: "calendar",
  },
  {
    id: "ocr-text-recognition",
    title: "OCR Text Recognition System",
    category: "Computer Vision",
    displayCategory: "OCR & Vision",
    year: "2026",
    summary:
      "Optical character recognition engine for digitized document parsing and tabular extraction.",
    description:
      "Constructed an automated document intelligence utility combining EasyOCR and OpenCV image preprocessing (adaptive thresholding, deskewing) to accurately transcribe text from degraded document scans.",
    role: "Vision Developer",
    status: "Completed",
    tools: ["Python", "OpenCV", "EasyOCR", "NLP"],
    featured: false,
    accentPattern: "scan",
  },
];

export const projectCategories = [
  "All",
  "AI / Machine Learning",
  "Computer Vision",
  "NLP / LLMs",
  "Data Analytics",
];

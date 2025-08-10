// src/hooks/useContentAnalysis.js
import { useState, useEffect, useCallback } from "react";
import { useDebounce } from "./useDebounce";
import { useHateSpeech } from "./useHateSpeech";

export const useContentAnalysis = (text, userId, delay = 500) => {
  const [riskLevel, setRiskLevel] = useState("NONE");
  const [confidence, setConfidence] = useState(0);
  const [warnings, setWarnings] = useState([]);

  const debouncedText = useDebounce(text, delay);
  const { analyzeText, isAnalyzing } = useHateSpeech();

  const analyzeContent = useCallback(async () => {
    if (!debouncedText || !debouncedText.trim() || !userId) {
      setRiskLevel("NONE");
      setConfidence(0);
      setWarnings([]);
      return;
    }

    const analysis = await analyzeText(debouncedText, userId);

    setRiskLevel(analysis.risk);
    setConfidence(analysis.confidence);

    // Generate warnings based on analysis
    const newWarnings = [];

    if (analysis.risk === "HIGH") {
      newWarnings.push("⚠️ This content may violate community guidelines");
    } else if (analysis.risk === "MEDIUM") {
      newWarnings.push("🔸 Please consider rephrasing this content");
    } else if (analysis.risk === "LOW") {
      newWarnings.push("💭 This content might be improved");
    }

    if (analysis.details?.hasExcessiveCaps) {
      newWarnings.push("🔤 Using too many capital letters");
    }

    if (analysis.matchedKeywords?.length > 0) {
      newWarnings.push(`🚫 Detected potentially inappropriate words`);
    }

    setWarnings(newWarnings);
  }, [debouncedText, userId, analyzeText]);

  useEffect(() => {
    analyzeContent();
  }, [analyzeContent]);

  const getRiskColor = () => {
    switch (riskLevel) {
      case "HIGH":
        return "text-red-600 border-red-300 bg-red-50";
      case "MEDIUM":
        return "text-yellow-600 border-yellow-300 bg-yellow-50";
      case "LOW":
        return "text-orange-600 border-orange-300 bg-orange-50";
      default:
        return "text-gray-600 border-gray-300 bg-white";
    }
  };

  const canSubmit = riskLevel !== "HIGH";

  return {
    riskLevel,
    confidence,
    warnings,
    isAnalyzing,
    getRiskColor,
    canSubmit,
  };
};

export default useContentAnalysis;

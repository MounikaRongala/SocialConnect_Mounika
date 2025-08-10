// src/hooks/useHateSpeech.js
import { useState, useCallback } from "react";
import hateSpeechDetector from "../services/hateSpeechDetector";

export const useHateSpeech = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastAnalysis, setLastAnalysis] = useState(null);

  const analyzeText = useCallback(async (text, userId) => {
    if (!text || !text.trim()) {
      setLastAnalysis(null);
      return { isHateSpeech: false, confidence: 0, risk: "NONE" };
    }

    setIsAnalyzing(true);
    try {
      const result = await hateSpeechDetector.analyzeText(text, userId);
      setLastAnalysis(result);
      return result;
    } catch (error) {
      console.error("Error analyzing text:", error);
      return { isHateSpeech: false, confidence: 0, risk: "NONE" };
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const isUserBlocked = useCallback((userId) => {
    return hateSpeechDetector.isUserBlocked(userId);
  }, []);

  const getUserViolations = useCallback((userId) => {
    return hateSpeechDetector.getUserViolations(userId);
  }, []);

  const unblockUser = useCallback((userId) => {
    hateSpeechDetector.unblockUser(userId);
  }, []);

  const getStatistics = useCallback(() => {
    return hateSpeechDetector.getStatistics();
  }, []);

  return {
    analyzeText,
    isAnalyzing,
    lastAnalysis,
    isUserBlocked,
    getUserViolations,
    unblockUser,
    getStatistics,
  };
};

export default useHateSpeech;

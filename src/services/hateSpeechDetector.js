// src/services/hateSpeechDetector.js
import toast from "react-hot-toast";

class HateSpeechDetector {
  constructor() {
    // More precise hate speech keywords database
    this.offensiveKeywords = {
      HIGH: [
        // Suicidal, murder, self-harm encouragement (phrases)
        "kill yourself",
        "commit suicide",
        "go die",
        "should die",
        "end your life",
        "you should kill",
        "deserve to die",
        "hope you die",
        "i hate you",
        "i will kill you",
        "go kill yourself",
        "go jump off a bridge",
        "drink bleach",
        "nobody wants you alive",
        // Single intense hate words (with context-agnostic intent)
        "cunt",
        "nigger",
        "faggot",
        "chink",
        "spic",
        "kike",
        "tranny",
        "retard",
        "pedophile",
        "rapist",
        "molester",
        "terrorist",
        "nazis",
        "neo-nazi",
        "isis",
        "lynch",
        "gas chamber",
        "hang yourself",
        "shoot yourself",
        // Severe standalone abuse/harassment
        "die",
        "suicide",
        "rape",
        "hung yourself",
        "kill",
        "execute",
        "behead",
        // Note: expand as needed for maximum safety, based on locale and user base
      ],
      MEDIUM: [
        "stupid",
        "idiot",
        "moron",
        "dumb",
        "fool",
        "loser",
        "pathetic",
        "worthless",
        "ugly",
        "freak",
        "weirdo",
        "asshole",
        "bitch",
        "bastard",
        "damn",
        "shit",
        "fuck",
      ],
      LOW: [
        "annoying",
        "boring",
        "lame",
        "suck",
        "sucks",
        "terrible",
        "awful",
        "gross",
        "nasty",
        "creepy",
        "weird",
      ],
    };

    // Contextual hate speech patterns - more precise
    this.hatefulPatterns = [
      /\byou should (die|kill yourself|hurt yourself)\b/i,
      /\bi (hate|despise|loathe) you\b/i,
      /\bgo (die|kill yourself)\b/i,
      /\byou deserve to (die|suffer|hurt)\b/i,
      /\bi hope you (die|get hurt|suffer)\b/i,
      /\byou are (worthless|pathetic|disgusting)\b/i,
      /\bnobody (likes|loves|cares about) you\b/i,
    ];

    // Load blocked users from localStorage
    this.blockedUsers = this.loadBlockedUsers();
    this.userViolations = this.loadUserViolations();
  }

  loadBlockedUsers() {
    try {
      return JSON.parse(localStorage.getItem("blockedUsers") || "[]");
    } catch {
      return [];
    }
  }

  loadUserViolations() {
    try {
      return JSON.parse(localStorage.getItem("userViolations") || "{}");
    } catch {
      return {};
    }
  }

  saveData() {
    localStorage.setItem("blockedUsers", JSON.stringify(this.blockedUsers));
    localStorage.setItem("userViolations", JSON.stringify(this.userViolations));
  }

  // Convert offensive words to asterisks
  censorText(text) {
    let censoredText = text;

    // Check MEDIUM and LOW severity words for censoring
    for (const [severity, keywords] of Object.entries(this.offensiveKeywords)) {
      if (severity === "HIGH") continue; // Skip HIGH - those block the user

      for (const keyword of keywords) {
        // Use word boundaries to avoid false matches like "hello" -> "hell"
        const regex = new RegExp(`\\b${keyword}\\b`, "gi");
        if (regex.test(censoredText)) {
          const asterisks = "*".repeat(keyword.length);
          censoredText = censoredText.replace(regex, asterisks);
        }
      }
    }

    return censoredText;
  }

  async analyzeText(text, userId) {
    if (!text || typeof text !== "string") {
      return {
        isHateSpeech: false,
        confidence: 0,
        risk: "NONE",
        censoredText: text,
        shouldBlock: false,
      };
    }

    const normalizedText = this.normalizeText(text);
    let confidence = 0;
    let maxSeverity = "NONE";
    const matchedKeywords = [];
    const matchedPatterns = [];
    let shouldBlock = false;

    // Check HIGH severity patterns first (these cause blocking)
    for (const pattern of this.hatefulPatterns) {
      if (pattern.test(text)) {
        matchedPatterns.push("High severity harmful pattern detected");
        confidence += 0.9;
        maxSeverity = "HIGH";
        shouldBlock = true;
        break;
      }
    }

    // Check HIGH severity keywords (these cause blocking)
    for (const keyword of this.offensiveKeywords.HIGH) {
      // Use word boundaries to prevent false matches
      const regex = new RegExp(`\\b${keyword}\\b`, "i");
      if (regex.test(text)) {
        matchedKeywords.push(keyword);
        confidence += 0.9;
        maxSeverity = "HIGH";
        shouldBlock = true;
      }
    }

    // If not HIGH severity, check MEDIUM and LOW for censoring
    if (!shouldBlock) {
      for (const [severity, keywords] of Object.entries(
        this.offensiveKeywords
      )) {
        if (severity === "HIGH") continue;

        for (const keyword of keywords) {
          const regex = new RegExp(`\\b${keyword}\\b`, "i");
          if (regex.test(text)) {
            matchedKeywords.push(keyword);
            const weight = this.getSeverityWeight(severity);
            confidence += weight;
            if (this.compareSeverity(severity, maxSeverity) > 0) {
              maxSeverity = severity;
            }
          }
        }
      }
    }

    // Additional checks for styling issues (but don't block for these)
    if (this.hasExcessiveCaps(text)) confidence += 0.1;
    if (this.hasRepeatedChars(normalizedText)) confidence += 0.1;
    if (this.hasExcessivePunctuation(text)) confidence += 0.1;

    // Normalize confidence
    confidence = Math.min(confidence, 1.0);

    // Determine risk level
    let risk = "NONE";
    if (confidence >= 0.8) risk = "HIGH";
    else if (confidence >= 0.4) risk = "MEDIUM";
    else if (confidence >= 0.2) risk = "LOW";

    // Only HIGH severity blocks the user
    const isHateSpeech = shouldBlock;

    // Censor the text (convert MEDIUM/LOW words to asterisks)
    const censoredText = this.censorText(text);

    const result = {
      isHateSpeech,
      confidence,
      risk,
      severity: maxSeverity,
      matchedKeywords,
      matchedPatterns,
      censoredText,
      shouldBlock,
      details: {
        hasExcessiveCaps: this.hasExcessiveCaps(text),
        hasRepeatedChars: this.hasRepeatedChars(normalizedText),
        hasExcessivePunctuation: this.hasExcessivePunctuation(text),
      },
    };

    // Only block user for HIGH severity violations
    if (shouldBlock && userId) {
      this.blockUser(userId, {
        content: text.substring(0, 100),
        confidence,
        risk,
        timestamp: new Date().toISOString(),
      });
    }

    return result;
  }

  normalizeText(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  getSeverityWeight(severity) {
    const weights = { HIGH: 0.9, MEDIUM: 0.6, LOW: 0.3 };
    return weights[severity] || 0.1;
  }

  compareSeverity(severity1, severity2) {
    const levels = { NONE: 0, LOW: 1, MEDIUM: 2, HIGH: 3 };
    return levels[severity1] - levels[severity2];
  }

  hasExcessiveCaps(text) {
    const letters = text.replace(/[^a-zA-Z]/g, "");
    if (letters.length < 3) return false;
    const capsRatio = (text.match(/[A-Z]/g) || []).length / letters.length;
    return capsRatio > 0.7;
  }

  hasRepeatedChars(text) {
    return /(..)\1{3,}/.test(text);
  }

  hasExcessivePunctuation(text) {
    return /[!?]{3,}/.test(text);
  }

  blockUser(userId, violation) {
    if (!this.blockedUsers.includes(userId)) {
      this.blockedUsers.push(userId);
    }

    if (!this.userViolations[userId]) {
      this.userViolations[userId] = [];
    }

    this.userViolations[userId].push(violation);
    this.saveData();

    // Show blocking notification
    toast.error("🚨 Account blocked for severe policy violation!", {
      duration: 6000,
      position: "top-center",
      style: {
        background: "#dc2626",
        color: "white",
        fontSize: "16px",
        padding: "16px",
        borderRadius: "12px",
      },
    });

    console.warn(`User ${userId} blocked for severe hate speech:`, violation);
  }

  isUserBlocked(userId) {
    return this.blockedUsers.includes(userId);
  }

  unblockUser(userId) {
    this.blockedUsers = this.blockedUsers.filter((id) => id !== userId);
    this.saveData();
  }

  getUserViolations(userId) {
    return this.userViolations[userId] || [];
  }

  getStatistics() {
    return {
      totalBlocked: this.blockedUsers.length,
      totalViolations: Object.values(this.userViolations).reduce(
        (sum, violations) => sum + violations.length,
        0
      ),
      blockedUsers: [...this.blockedUsers],
    };
  }

  reset() {
    this.blockedUsers = [];
    this.userViolations = {};
    localStorage.removeItem("blockedUsers");
    localStorage.removeItem("userViolations");
  }
}

// Create singleton instance
const hateSpeechDetector = new HateSpeechDetector();

export default hateSpeechDetector;

import { useState, useCallback } from 'react';
import OpenAI from 'openai';

// Mock analysis for demo purposes
const generateMockAnalysis = (projectUrl, projectName) => {
  return {
    analysisId: Date.now().toString(),
    projectName: projectName || 'Sample Project',
    projectUrl,
    identifiedNiche: {
      title: "Mobile-First DeFi Experience",
      description: "Current implementation lacks mobile optimization and simplified onboarding for non-crypto users.",
      marketGap: "85% of DeFi users access protocols via mobile, but most interfaces are desktop-centric.",
      opportunity: "Create a mobile-native version with progressive web app features and social login."
    },
    ethicalConsiderations: [
      {
        category: "Licensing",
        status: "compliant",
        description: "Original project uses MIT license - allows modification and redistribution",
        requirement: "Must include original copyright notice and license text"
      },
      {
        category: "Attribution",
        status: "required",
        description: "Must clearly credit original creators in documentation and UI",
        requirement: "Add 'Built on [Original Project]' in footer and README"
      },
      {
        category: "Innovation",
        status: "encouraged",
        description: "Fork adds substantial value through mobile optimization",
        requirement: "Document new features and improvements clearly"
      }
    ],
    suggestedFeatures: [
      {
        category: "User Experience",
        feature: "Progressive Web App (PWA)",
        impact: "High",
        effort: "Medium",
        description: "Enable offline functionality and app-like mobile experience"
      },
      {
        category: "Onboarding",
        feature: "Social Login Integration",
        impact: "High",
        effort: "Medium",
        description: "Allow login with Google/Apple/Twitter to lower entry barriers"
      },
      {
        category: "Accessibility",
        feature: "Voice Navigation",
        impact: "Medium",
        effort: "High",
        description: "Voice commands for transaction approval and navigation"
      },
      {
        category: "Integration",
        feature: "Farcaster Social Features",
        impact: "High",
        effort: "Low",
        description: "Share transactions and achievements on Farcaster"
      }
    ],
    differentiationTests: [
      {
        testId: "mobile-first-test",
        question: "Would you prefer a mobile-native DeFi app over desktop versions?",
        options: ["Absolutely", "Maybe", "No preference"],
        frameData: {
          title: "Mobile DeFi Preference Test",
          description: "Help us understand user preferences for mobile DeFi experiences"
        }
      },
      {
        testId: "social-login-test",
        question: "Would social login (Google/Apple) make you more likely to try a DeFi app?",
        options: ["Yes, much more likely", "Somewhat", "No difference"],
        frameData: {
          title: "Social Login Preference",
          description: "Testing demand for simplified onboarding"
        }
      }
    ]
  };
};

export function useAnalysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [error, setError] = useState(null);

  const analyzeProject = useCallback(async (projectUrl, projectName) => {
    setIsAnalyzing(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo, generate mock analysis
      const analysis = generateMockAnalysis(projectUrl, projectName);
      setCurrentAnalysis(analysis);
      
      return analysis;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const clearAnalysis = useCallback(() => {
    setCurrentAnalysis(null);
    setError(null);
  }, []);

  return {
    analyzeProject,
    clearAnalysis,
    currentAnalysis,
    isAnalyzing,
    error
  };
}
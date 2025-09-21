import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { ProjectAnalysisForm } from './components/ProjectAnalysisForm';
import { AnalysisCard } from './components/AnalysisCard';
import { PaymentModal } from './components/PaymentModal';
import { useAnalysis } from './hooks/useAnalysis';
import { usePaymentContext } from './hooks/usePaymentContext';
import { Sparkles, Github, Target, Zap } from 'lucide-react';

function App() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [pendingAnalysis, setPendingAnalysis] = useState(null);
  const [hasPaid, setHasPaid] = useState(false);
  
  const { analyzeProject, currentAnalysis, isAnalyzing, error, clearAnalysis } = useAnalysis();
  const { isConnected } = usePaymentContext();

  const handleAnalyzeRequest = async (projectUrl, projectName) => {
    if (!isConnected) {
      alert('Please connect your wallet to analyze projects');
      return;
    }

    // Store pending analysis and show payment modal
    setPendingAnalysis({ projectUrl, projectName });
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = async () => {
    setHasPaid(true);
    setShowPaymentModal(false);
    
    if (pendingAnalysis) {
      try {
        await analyzeProject(pendingAnalysis.projectUrl, pendingAnalysis.projectName);
      } catch (err) {
        console.error('Analysis failed:', err);
      }
      setPendingAnalysis(null);
    }
  };

  const handleNewAnalysis = () => {
    clearAnalysis();
    setHasPaid(false);
  };

  return (
    <AppShell>
      {/* Hero Section */}
      {!currentAnalysis && !isAnalyzing && (
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center">
              <Github className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-display text-gray-900">ForkMaster</h1>
              <p className="text-sm text-gray-600">Ethical Project Forking Platform</p>
            </div>
          </div>
          
          <p className="text-body text-gray-600 max-w-2xl mx-auto mb-8">
            Ethically forge your next big thing by building on the shoulders of giants. 
            Discover forking opportunities, ensure compliance, and create differentiated value.
          </p>

          {/* Feature Highlights */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Niche Discovery</h3>
              <p className="text-sm text-gray-600">Identify underserved market segments</p>
            </div>
            
            <div className="card text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Github className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Ethical Framework</h3>
              <p className="text-sm text-gray-600">Ensure legal and ethical compliance</p>
            </div>
            
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Value-Add Features</h3>
              <p className="text-sm text-gray-600">AI-powered enhancement suggestions</p>
            </div>
            
            <div className="card text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Rapid Testing</h3>
              <p className="text-sm text-gray-600">Validate ideas with Farcaster Frames</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      {!currentAnalysis && !isAnalyzing ? (
        <ProjectAnalysisForm 
          onAnalyze={handleAnalyzeRequest}
          isAnalyzing={isAnalyzing}
          error={error}
        />
      ) : (
        <div className="space-y-6">
          {isAnalyzing && (
            <AnalysisCard variant="loading" />
          )}
          
          {currentAnalysis && (
            <>
              <AnalysisCard analysis={currentAnalysis} />
              <div className="text-center">
                <button
                  onClick={handleNewAnalysis}
                  className="btn-secondary"
                >
                  Analyze Another Project
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
        amount="$1.00"
      />
    </AppShell>
  );
}

export default App;
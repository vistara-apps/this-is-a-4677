import React, { useState } from 'react';
import { Search, Loader2, AlertCircle } from 'lucide-react';

export function ProjectAnalysisForm({ onAnalyze, isAnalyzing, error }) {
  const [projectUrl, setProjectUrl] = useState('');
  const [projectName, setProjectName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!projectUrl.trim()) return;
    onAnalyze(projectUrl.trim(), projectName.trim());
  };

  return (
    <div className="card max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-display mb-2">Analyze a Project</h2>
        <p className="text-body text-gray-600">
          Enter a Base project URL or name to discover ethical forking opportunities
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="projectUrl" className="block text-sm font-medium text-gray-700 mb-2">
            Project URL or GitHub Repository *
          </label>
          <input
            id="projectUrl"
            type="text"
            value={projectUrl}
            onChange={(e) => setProjectUrl(e.target.value)}
            placeholder="https://github.com/project/repo or https://app.example.com"
            className="input"
            disabled={isAnalyzing}
            required
          />
        </div>

        <div>
          <label htmlFor="projectName" className="block text-sm font-medium text-gray-700 mb-2">
            Project Name (Optional)
          </label>
          <input
            id="projectName"
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Friendly project name"
            className="input"
            disabled={isAnalyzing}
          />
        </div>

        {error && (
          <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-md">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isAnalyzing || !projectUrl.trim()}
          className="btn-primary w-full flex items-center justify-center space-x-2"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Analyzing Project...</span>
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              <span>Analyze Project</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-6 p-4 bg-blue-50 rounded-md">
        <p className="text-sm text-blue-800">
          <strong>💡 Tip:</strong> Analysis costs $1 per project. Connect your wallet to proceed with paid analysis.
        </p>
      </div>
    </div>
  );
}
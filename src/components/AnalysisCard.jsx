import React, { useState } from 'react';
import { CheckCircle, XCircle, AlertTriangle, TrendingUp, Lightbulb, TestTube, ExternalLink } from 'lucide-react';
import { NicheSuggestion } from './NicheSuggestion';
import { EthicalChecklistItem } from './EthicalChecklistItem';
import { FrameGenerator } from './FrameGenerator';

export function AnalysisCard({ analysis, variant = 'default' }) {
  const [activeTab, setActiveTab] = useState('niche');
  const [selectedTest, setSelectedTest] = useState(null);

  if (variant === 'loading') {
    return (
      <div className="card animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded w-4/6"></div>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  const tabs = [
    { id: 'niche', label: 'Niche Opportunity', icon: TrendingUp },
    { id: 'ethics', label: 'Ethical Framework', icon: CheckCircle },
    { id: 'features', label: 'Value-Add Features', icon: Lightbulb },
    { id: 'testing', label: 'Differentiation Tests', icon: TestTube },
  ];

  return (
    <div className="card max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="border-b border-gray-200 pb-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{analysis.projectName}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <ExternalLink className="w-4 h-4" />
              <a 
                href={analysis.projectUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                {analysis.projectUrl}
              </a>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            Analysis ID: {analysis.analysisId}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="animate-slide-up">
        {activeTab === 'niche' && (
          <NicheSuggestion 
            niche={analysis.identifiedNiche} 
            variant="highlighted" 
          />
        )}

        {activeTab === 'ethics' && (
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Ethical Forking Checklist</h4>
            {analysis.ethicalConsiderations.map((item, index) => (
              <EthicalChecklistItem
                key={index}
                item={item}
                variant={item.status === 'compliant' ? 'checked' : 'unchecked'}
              />
            ))}
          </div>
        )}

        {activeTab === 'features' && (
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Suggested Value-Add Features</h4>
            <div className="grid gap-4 sm:grid-cols-2">
              {analysis.suggestedFeatures.map((feature, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-medium text-gray-900">{feature.feature}</h5>
                    <div className="flex space-x-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        feature.impact === 'High' ? 'bg-green-100 text-green-800' :
                        feature.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {feature.impact} Impact
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        feature.effort === 'Low' ? 'bg-green-100 text-green-800' :
                        feature.effort === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {feature.effort} Effort
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{feature.description}</p>
                  <div className="text-xs text-gray-500">Category: {feature.category}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'testing' && (
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Rapid Differentiation Tests</h4>
            <div className="space-y-4">
              {analysis.differentiationTests.map((test, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900 mb-2">{test.frameData.title}</h5>
                      <p className="text-sm text-gray-600 mb-2">{test.question}</p>
                      <div className="flex flex-wrap gap-2">
                        {test.options.map((option, optionIndex) => (
                          <span key={optionIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            {option}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedTest(test)}
                      className="btn-primary text-sm px-4 py-2"
                    >
                      Run Test
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {selectedTest && (
              <FrameGenerator
                test={selectedTest}
                onClose={() => setSelectedTest(null)}
                variant="preview"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
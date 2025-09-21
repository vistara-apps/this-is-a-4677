import React from 'react';
import { Target, TrendingUp, Users, Zap } from 'lucide-react';

export function NicheSuggestion({ niche, variant = 'default' }) {
  if (!niche) return null;

  return (
    <div className={`space-y-6 ${variant === 'highlighted' ? 'animate-slide-up' : ''}`}>
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
          <Target className="w-6 h-6 text-accent" />
        </div>
        <h4 className="text-lg font-semibold text-gray-900">Identified Market Opportunity</h4>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Main Opportunity */}
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-6">
          <h5 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            <span>{niche.title}</span>
          </h5>
          <p className="text-gray-700 mb-4">{niche.description}</p>
          <div className="bg-white rounded-md p-3">
            <p className="text-sm font-medium text-gray-900 mb-1">Key Opportunity:</p>
            <p className="text-sm text-gray-600">{niche.opportunity}</p>
          </div>
        </div>

        {/* Market Gap */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h5 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span>Market Gap Analysis</span>
          </h5>
          <p className="text-gray-700 mb-4">{niche.marketGap}</p>
          <div className="bg-white rounded-md p-3">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-900">Recommended Action</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              Focus on mobile-first design and simplified user onboarding to capture this underserved market segment.
            </p>
          </div>
        </div>
      </div>

      {/* Competitive Advantage */}
      <div className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-lg p-6">
        <h5 className="font-semibold text-gray-900 mb-3">Competitive Advantage Strategy</h5>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-lg font-bold text-primary">1</span>
            </div>
            <p className="text-sm font-medium text-gray-900">Identify Gap</p>
            <p className="text-xs text-gray-600 mt-1">Mobile optimization lacking</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-lg font-bold text-primary">2</span>
            </div>
            <p className="text-sm font-medium text-gray-900">Build Solution</p>
            <p className="text-xs text-gray-600 mt-1">PWA with offline support</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-lg font-bold text-primary">3</span>
            </div>
            <p className="text-sm font-medium text-gray-900">Capture Market</p>
            <p className="text-xs text-gray-600 mt-1">85% mobile user base</p>
          </div>
        </div>
      </div>
    </div>
  );
}
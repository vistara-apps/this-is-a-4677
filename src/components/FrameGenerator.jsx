import React, { useState } from 'react';
import { X, Share2, Copy, Check } from 'lucide-react';

export function FrameGenerator({ test, onClose, variant = 'input' }) {
  const [copied, setCopied] = useState(false);
  const [responses, setResponses] = useState({});

  const handleOptionClick = (option) => {
    setResponses(prev => ({
      ...prev,
      [option]: (prev[option] || 0) + 1
    }));
  };

  const frameUrl = `https://forkmaster.com/frame/${test.testId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(frameUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (variant === 'input') {
    return (
      <div className="border border-gray-200 rounded-lg p-4">
        <h5 className="font-medium text-gray-900 mb-2">Generate Farcaster Frame</h5>
        <p className="text-sm text-gray-600 mb-4">
          Create a Farcaster Frame to test community interest in your differentiation strategy.
        </p>
        <button className="btn-primary text-sm">
          Generate Frame
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Farcaster Frame Preview</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Frame Preview */}
        <div className="p-6">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 mb-6">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 text-white">
              <h4 className="text-lg font-bold mb-2">{test.frameData.title}</h4>
              <p className="text-sm opacity-90 mb-4">{test.frameData.description}</p>
              <p className="text-base mb-4">{test.question}</p>
              
              <div className="space-y-2">
                {test.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleOptionClick(option)}
                    className="w-full bg-white/20 hover:bg-white/30 text-white border border-white/30 rounded-md py-2 px-4 text-sm transition-colors"
                  >
                    {option} {responses[option] ? `(${responses[option]})` : ''}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Frame Actions */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Frame URL</label>
                <div className="flex">
                  <input
                    type="text"
                    value={frameUrl}
                    readOnly
                    className="input rounded-r-none border-r-0"
                  />
                  <button
                    onClick={handleCopy}
                    className="bg-gray-100 border border-gray-300 rounded-r-md px-3 py-2 hover:bg-gray-200 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-gray-600" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <button className="btn-primary flex items-center justify-center space-x-2">
                <Share2 className="w-4 h-4" />
                <span>Share on Farcaster</span>
              </button>
              <button className="btn-secondary">
                Save Frame to Profile
              </button>
            </div>

            {/* Response Summary */}
            {Object.keys(responses).length > 0 && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h5 className="font-medium text-gray-900 mb-3">Live Response Summary</h5>
                <div className="space-y-2">
                  {Object.entries(responses).map(([option, count]) => (
                    <div key={option} className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">{option}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full"
                            style={{ 
                              width: `${(count / Math.max(...Object.values(responses))) * 100}%` 
                            }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
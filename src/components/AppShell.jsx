import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Github, Zap } from 'lucide-react';

export function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and title */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Github className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">ForkMaster</h1>
                <p className="text-xs text-gray-500 hidden sm:block">Ethical Project Forking</p>
              </div>
            </div>

            {/* Connect button */}
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-16">
        <div className="max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Zap className="w-4 h-4 text-accent" />
              <span>Built on Base • Powered by Farcaster</span>
            </div>
            <div className="text-sm text-gray-500">
              © 2024 ForkMaster. Ethically forge your next big thing.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
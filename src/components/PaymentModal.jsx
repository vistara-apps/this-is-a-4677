import React, { useState } from 'react';
import { X, CreditCard, Loader2, CheckCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function PaymentModal({ isOpen, onClose, onSuccess, amount = "$1.00" }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { createSession, isConnected } = usePaymentContext();

  const handlePayment = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsProcessing(true);
    try {
      await createSession(amount);
      setIsSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        setIsSuccess(false);
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed: ' + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Complete Payment</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            disabled={isProcessing}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSuccess ? (
            <div className="text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Payment Successful!</h4>
              <p className="text-gray-600">Your analysis will begin shortly...</p>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <CreditCard className="w-16 h-16 text-primary mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Project Analysis</h4>
                <p className="text-gray-600">
                  Pay {amount} to unlock detailed project analysis with ethical forking recommendations.
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h5 className="font-medium text-gray-900 mb-2">What you'll get:</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Niche opportunity identification</li>
                  <li>• Ethical forking framework & checklist</li>
                  <li>• Value-add feature suggestions</li>
                  <li>• Differentiation testing templates</li>
                </ul>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={onClose}
                  className="btn-secondary flex-1"
                  disabled={isProcessing}
                >
                  Cancel
                </button>
                <button
                  onClick={handlePayment}
                  disabled={isProcessing || !isConnected}
                  className="btn-primary flex-1 flex items-center justify-center space-x-2"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      <span>Pay {amount}</span>
                    </>
                  )}
                </button>
              </div>

              {!isConnected && (
                <p className="text-sm text-red-600 mt-3 text-center">
                  Please connect your wallet to proceed with payment
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
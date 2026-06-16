import { useState } from 'react';
import { authStore } from '@/stores/authStore';
import { SpecialistProfile, SubscriptionStatus } from '@/types';
import { supabase } from '@/lib/supabaseClient';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

const SpecialistBilling = () => {
  const { user } = authStore();
  const specialistUser = user as SpecialistProfile;
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isPremium = specialistUser?.subscriptionStatus === SubscriptionStatus.PREMIUM;

  const features = [
    'Unlimited job listings',
    'Priority job matching',
    'Advanced filtering & search',
    'Specialist analytics',
    'Dedicated support',
    'Monthly billing',
  ];

  const handleUpgrade = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      // Call Supabase Edge Function for checkout
      const { data, error } = await supabase.functions.invoke('billing-checkout', {
        body: { priceId: process.env.VITE_STRIPE_PRICE_ID || 'price_monthly_premium' }
      });
      if (error) throw error;

      if (data?.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to initialize checkout');
      setIsProcessing(false);
    }
  };

  const handleManageSubscription = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      const { data, error } = await supabase.functions.invoke('billing-manage-subscription');
      if (error) throw error;
      
      if (data?.portalUrl) {
        window.location.href = data.portalUrl;
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to access billing portal');
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-primary mb-2">Premium Subscription</h1>
        <p className="text-gray-600 text-lg">
          Unlock unlimited job listings and exclusive features
        </p>
      </div>

      {/* Current Status */}
      {isPremium && (
        <div className="mb-8 bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-center">
            <CheckCircleIcon className="w-6 h-6 text-green-600 mr-3" />
            <div>
              <p className="font-semibold text-green-900">You have an active Premium subscription</p>
              <p className="text-sm text-green-700">Thank you for supporting AfyaNest!</p>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-8 bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Pricing Card */}
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        {/* Current Plan Info */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">What's Included?</h2>
          <ul className="space-y-3">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-center">
                <CheckCircleIcon className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pricing Section */}
        <div className="bg-white border-2 border-primary rounded-lg p-8 text-center">
          <div className="mb-6">
            <p className="text-gray-600 mb-2">Monthly subscription</p>
            <div className="text-5xl font-bold text-primary mb-2">
              $3<span className="text-2xl text-gray-600">/mo</span>
            </div>
            <p className="text-sm text-gray-500">Billed monthly</p>
          </div>

          {isPremium ? (
            <button
              onClick={handleManageSubscription}
              disabled={isProcessing}
              className="w-full bg-gray-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              {isProcessing ? 'Loading...' : 'Manage Subscription'}
            </button>
          ) : (
            <button
              onClick={handleUpgrade}
              disabled={isProcessing}
              className="w-full bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#158ace] transition-colors disabled:opacity-50"
            >
              {isProcessing ? 'Processing...' : 'Upgrade to Premium'}
            </button>
          )}

          <p className="text-xs text-gray-500 mt-4">
            Cancel anytime from your billing portal
          </p>
        </div>
      </div>

      {/* Free Plan Info */}
      <div className="mt-12 bg-gray-50 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-2">Free Plan</h3>
        <p className="text-sm text-gray-600">
          Starting as a free member, you can view the first 5 job listings. Upgrade to premium to access unlimited jobs and additional features.
        </p>
      </div>

      {/* FAQ Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-primary mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Can I cancel my subscription?',
              a: 'Yes, you can cancel anytime from your billing portal. Your subscription will remain active until the end of the current billing period.',
            },
            {
              q: 'What payment methods do you accept?',
              a: 'We accept all major credit cards through our secure Stripe payment processor.',
            },
            {
              q: 'Is my payment information secure?',
              a: 'Yes, all payments are processed securely through Stripe, a PCI-compliant payment processor.',
            },
          ].map((item, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4">
              <p className="font-semibold text-gray-900 mb-2">{item.q}</p>
              <p className="text-sm text-gray-600">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpecialistBilling;

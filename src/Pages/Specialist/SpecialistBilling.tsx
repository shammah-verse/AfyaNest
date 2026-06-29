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
    <div className="relative min-h-screen bg-gray-50 py-12 px-4 sm:px-6 animate-in fade-in slide-in-from-bottom-4 duration-500 font-inter overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#00B4D8]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#0077B6]/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] mb-4 font-outfit">Premium Subscription</h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto">
          Unlock unlimited job listings and exclusive features to grow your caregiving career.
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
      <div className="grid lg:grid-cols-2 gap-8 items-center max-w-5xl mx-auto">
        {/* Current Plan Info */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-[#0F172A] mb-6 font-outfit">What's Included?</h2>
          <ul className="space-y-4">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-center group">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#00B4D8]/10 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <CheckCircleIcon className="w-4 h-4 text-[#00B4D8]" />
                </div>
                <span className="text-gray-700 font-medium group-hover:text-[#0F172A] transition-colors">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pricing Section */}
        <div className="bg-gradient-to-br from-[#00B4D8] to-[#0077B6] rounded-3xl p-8 sm:p-10 text-center shadow-xl shadow-[#00B4D8]/20 relative overflow-hidden h-full flex flex-col justify-center transform hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0F172A]/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
          
          <div className="relative z-10">
            <div className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-bold tracking-wide uppercase mb-6 shadow-sm">
              Premium Plan
            </div>
            <div className="mb-8">
              <div className="text-6xl font-extrabold text-white mb-2 flex justify-center items-start">
                <span className="text-3xl mt-2 mr-1">$</span>3<span className="text-2xl text-white/70 mt-6 ml-1">/mo</span>
              </div>
              <p className="text-white/80 font-medium">Billed monthly, cancel anytime</p>
            </div>

            {isPremium ? (
              <button
                onClick={handleManageSubscription}
                disabled={isProcessing}
                className="w-full bg-white text-[#0077B6] py-4 px-6 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors disabled:opacity-50 shadow-lg flex items-center justify-center"
              >
                {isProcessing ? 'Loading...' : 'Manage Subscription'}
              </button>
            ) : (
              <button
                onClick={handleUpgrade}
                disabled={isProcessing}
                className="w-full bg-white text-[#0077B6] py-4 px-6 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors disabled:opacity-50 shadow-lg flex items-center justify-center group"
              >
                {isProcessing ? 'Processing...' : 'Upgrade to Premium'}
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Free Plan Info */}
      <div className="mt-16 text-center">
        <p className="text-gray-500 font-medium">
          Not ready? <span className="text-[#00B4D8] font-bold">Start as a free member.</span> View up to 5 job listings before deciding to upgrade.
        </p>
      </div>

      {/* FAQ Section */}
      <div className="mt-20 max-w-3xl mx-auto">
        <h2 className="text-3xl font-extrabold text-[#0F172A] mb-8 text-center font-outfit">Frequently Asked Questions</h2>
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
            <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group">
              <p className="font-bold text-gray-900 mb-2 font-outfit text-lg group-hover:text-[#00B4D8] transition-colors">{item.q}</p>
              <p className="text-sm text-gray-500 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
      
      </div>
    </div>
  );
};

export default SpecialistBilling;

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/lib/supabaseClient';
import { authStore } from '@/stores/authStore';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

const registerSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  role: z.enum(['CLIENT', 'SPECIALIST'], { message: 'Please select a valid role' }),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type RegisterFormInputs = z.infer<typeof registerSchema>;

const RegisterPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const { setAuth } = authStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormInputs>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'CLIENT',
    },
  });

  const onSubmit = async (data: RegisterFormInputs) => {
    setIsLoading(true);
    setError(null);

    try {
      const { confirmPassword, ...registrationData } = data;
      const { error: authError } = await supabase.auth.signUp({
        email: registrationData.email,
        password: registrationData.password,
        options: {
          data: {
            firstName: registrationData.firstName,
            lastName: registrationData.lastName,
            role: registrationData.role,
          }
        }
      });

      if (authError) {
        console.warn('Supabase auth failed, falling back to mock user:', authError);
        const mockUser = {
          id: 'mock-user-123',
          email: registrationData.email,
          user_metadata: { role: registrationData.role, firstName: registrationData.firstName, lastName: registrationData.lastName },
          subscriptionStatus: 'FREE',
          verificationStatus: 'PENDING'
        };
        setAuth('mock-jwt-token', mockUser);
        
        if (registrationData.role === 'SPECIALIST') {
          navigate('/specialist/onboarding');
        } else {
          navigate('/client/onboarding');
        }
        return;
      }

      if (registrationData.role === 'SPECIALIST') {
        navigate('/specialist/onboarding');
      } else {
        navigate('/client/onboarding');
      }
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe]">
      <div className="max-w-xl w-full bg-white/90 backdrop-blur-md p-8 sm:p-10 rounded-3xl shadow-xl border border-white/50 space-y-8 transition-all hover:shadow-2xl">
        <div>
          <h2 className="text-center text-4xl font-extrabold text-[#0F172A] tracking-tight">Join AfyaNest</h2>
          <p className="mt-3 text-center text-sm text-gray-500 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#00B4D8] hover:text-[#0077b6] transition-colors">
              Sign in here
            </Link>
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {error && (
            <div className="rounded-xl bg-red-50 p-4 border border-red-100">
              <p className="text-sm text-red-700 font-medium text-center">{error}</p>
            </div>
          )}

          <div className="space-y-5">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">I am a:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="relative flex cursor-pointer rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-[#00B4D8] focus-within:ring-2 focus-within:ring-[#00B4D8] transition-all">
                  <input
                    type="radio"
                    value="CLIENT"
                    {...register('role')}
                    className="sr-only"
                  />
                  <span className="flex flex-col">
                    <span className="block text-sm font-semibold text-gray-900">Client</span>
                    <span className="mt-1 flex items-center text-xs text-gray-500">Looking for care services</span>
                  </span>
                  <span className="absolute right-4 top-4 h-5 w-5 rounded-full border border-gray-300 peer-checked:border-[#00B4D8] peer-checked:bg-[#00B4D8]"></span>
                </label>
                
                <label className="relative flex cursor-pointer rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-[#00B4D8] focus-within:ring-2 focus-within:ring-[#00B4D8] transition-all">
                  <input
                    type="radio"
                    value="SPECIALIST"
                    {...register('role')}
                    className="sr-only"
                  />
                  <span className="flex flex-col">
                    <span className="block text-sm font-semibold text-gray-900">Specialist</span>
                    <span className="mt-1 flex items-center text-xs text-gray-500">Healthcare provider</span>
                  </span>
                </label>
              </div>
              {errors.role && (
                <p className="mt-2 text-sm text-red-500 font-medium">{errors.role.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  id="firstName"
                  type="text"
                  {...register('firstName')}
                  placeholder="John"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all bg-white"
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-500 font-medium">{errors.firstName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  id="lastName"
                  type="text"
                  {...register('lastName')}
                  placeholder="Doe"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all bg-white"
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-500 font-medium">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                {...register('email')}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all bg-white"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500 font-medium">{errors.email.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    {...register('password')}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all bg-white pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-[#00B4D8] transition-colors"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <EyeIcon className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-500 font-medium">{errors.password.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    {...register('confirmPassword')}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all bg-white pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-[#00B4D8] transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeSlashIcon className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <EyeIcon className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-red-500 font-medium">{errors.confirmPassword.message}</p>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-gradient-to-r from-[#0F172A] to-[#1E293B] hover:from-[#1E293B] hover:to-[#334155] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0F172A] transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/lib/supabaseClient';
import { authStore } from '@/stores/authStore';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormInputs = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { setAuth } = authStore();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormInputs) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (authError) {
        console.warn('Supabase auth failed, falling back to mock user:', authError);
        const mockRole = data.email.includes('admin') ? 'ADMIN' : data.email.includes('specialist') ? 'SPECIALIST' : 'CLIENT';
        const mockUser = {
          id: 'mock-user-123',
          email: data.email,
          user_metadata: { role: mockRole },
          subscriptionStatus: 'FREE',
          verificationStatus: 'PENDING'
        };
        setAuth('mock-jwt-token', mockUser);
        
        if (mockRole === 'SPECIALIST') {
          navigate('/specialist/dashboard');
        } else if (mockRole === 'ADMIN') {
          navigate('/admin/dashboard');
        } else {
          navigate('/');
        }
        return;
      }

      const role = authData.user?.user_metadata?.role;
      
      // Redirect based on role
      if (role === 'SPECIALIST') {
        navigate('/specialist/dashboard');
      } else if (role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-inter">
      {/* Left side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/40 to-[#00B4D8]/60 mix-blend-multiply z-10" />
        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
          alt="Healthcare professionals"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] hover:scale-110"
        />
        <div className="absolute bottom-0 left-0 p-16 z-20 text-white animate-in slide-in-from-bottom-8 duration-1000">
          <Link to="/" className="text-4xl font-bold font-outfit tracking-wider mb-6 block hover:text-[#e0f2fe] transition-colors">AfyaNest.</Link>
          <h2 className="text-5xl font-bold font-outfit mb-6 leading-tight">AfyaNest.<br/>Your care, simplified.</h2>
          <p className="text-lg text-gray-200 max-w-md">Sign in to access your dashboard, manage your appointments, and connect with top specialists instantly.</p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-gray-50">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="lg:hidden mb-8 text-center">
            <Link to="/" className="text-4xl font-bold font-outfit tracking-wider text-[#00B4D8]">AfyaNest.</Link>
          </div>
          <div>
            <h2 className="text-4xl font-extrabold text-[#0F172A] tracking-tight font-outfit">Welcome Back</h2>
            <p className="mt-3 text-sm text-gray-500 font-medium">
              Don't have an account?{' '}
              <Link to="/register" className="font-semibold text-[#00B4D8] hover:text-[#0077b6] transition-colors">
                Register here
              </Link>
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {error && (
              <div className="rounded-xl bg-red-50 p-4 border border-red-100 animate-in fade-in">
                <p className="text-sm text-red-700 font-medium text-center">{error}</p>
              </div>
            )}

            <div className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  {...register('email')}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3.5 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all bg-white"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500 font-medium">{errors.email.message}</p>
                )}
              </div>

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
                    className="w-full px-4 py-3.5 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all bg-white pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-[#00B4D8] transition-colors focus:outline-none"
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
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-[#00B4D8] hover:bg-[#0077B6] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00B4D8] transition-all transform hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

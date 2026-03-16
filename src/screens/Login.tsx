import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Building2, Lock, Mail } from 'lucide-react';
import { Button } from '../components/Button';

interface LoginProps {
  onLogin: (role: 'admin' | 'hr' | 'employee' | 'accountant') => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'admin' | 'hr' | 'employee' | 'accountant'>('admin');
  const [isFirstTime, setIsFirstTime] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole);
    
    if (isFirstTime) {
      navigate('/setup/welcome');
    } else {
      navigate('/');
    }
  };

  const handleQuickLogin = (role: 'admin' | 'hr' | 'employee' | 'accountant') => {
    onLogin(role);
    navigate('/');
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4" 
      style={{ 
        background: 'linear-gradient(144.583deg, rgb(239, 246, 255) 0%, rgb(255, 255, 255) 50%, rgb(240, 253, 250) 100%)'
      }}
    >
      <div className="bg-white relative rounded-[14px] w-full max-w-[448px]">
        <div 
          aria-hidden="true" 
          className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" 
          style={{ boxShadow: '0px 20px 25px 0px rgba(0,0,0,0.1), 0px 8px 10px 0px rgba(0,0,0,0.1)' }}
        />
        
        <div className="p-[33px] flex flex-col gap-[51px] relative">
          {/* Header with Icon */}
          <div className="flex flex-col items-center gap-4">
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ 
                background: 'linear-gradient(138.814deg, rgb(43, 127, 255) 0%, rgb(0, 187, 167) 100%)' 
              }}
            >
              <Building2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-[30px] leading-[36px] text-[#0f172b] not-italic" style={{ fontFamily: 'Anta, sans-serif' }}>
              Welcome Back
            </h1>
            <p className="text-base leading-6 text-[#45556c]">
              Sign in to your account
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Email Field */}
            <div className="flex flex-col gap-1">
              <label className="text-sm leading-[14px] text-[#0a0a0a]">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#f3f3f5] h-9 rounded-lg px-3 py-1 text-sm text-[#717182] border-0 focus:ring-2 focus:ring-[#2B7FFF] focus:ring-opacity-20"
                placeholder="admin@company.com"
                required
              />
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-1">
              <label className="text-sm leading-[14px] text-[#0a0a0a]">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-[#f3f3f5] h-9 rounded-lg px-3 py-1 text-sm text-[#717182] border-0 focus:ring-2 focus:ring-[#2B7FFF] focus:ring-opacity-20"
                placeholder="demo123"
                required
              />
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between h-6">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-[13px] h-[13px]"
                />
                <span className="text-base leading-6 text-[#45556c]">Remember me</span>
              </label>
              <button 
                type="button"
                className="text-base leading-6 text-[#155dfc] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="bg-[#030213] h-9 rounded-lg text-white text-sm leading-5 hover:bg-[#1a1a2e] transition-all"
            >
              Sign In
            </button>
          </form>

          {/* Quick Demo Login */}
          <div className="flex flex-col gap-4">
            {/* Divider */}
            <div className="relative h-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#e2e8f0]" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white px-2">
                  <span className="text-sm leading-5 text-[#62748e]">Quick Demo Login</span>
                </div>
              </div>
            </div>

            {/* Role Buttons */}
            <div className="grid grid-cols-2 grid-rows-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="bg-white border border-[rgba(0,0,0,0.1)] rounded-lg py-1 px-3 text-xs leading-4 text-[#0a0a0a] hover:bg-[#f9fafb] hover:border-[#2B7FFF] transition-all"
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('hr')}
                className="bg-white border border-[rgba(0,0,0,0.1)] rounded-lg py-1 px-3 text-xs leading-4 text-[#0a0a0a] hover:bg-[#f9fafb] hover:border-[#2B7FFF] transition-all"
              >
                HR Manager
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('accountant')}
                className="bg-white border border-[rgba(0,0,0,0.1)] rounded-lg py-1 px-3 text-xs leading-4 text-[#0a0a0a] hover:bg-[#f9fafb] hover:border-[#2B7FFF] transition-all"
              >
                Accountant
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('employee')}
                className="bg-white border border-[rgba(0,0,0,0.1)] rounded-lg py-1 px-3 text-xs leading-4 text-[#0a0a0a] hover:bg-[#f9fafb] hover:border-[#2B7FFF] transition-all"
              >
                Employee
              </button>
              <button
                type="button"
                onClick={() => setIsFirstTime(true)}
                className="bg-white border border-[rgba(0,0,0,0.1)] rounded-lg py-1 px-3 text-xs leading-4 text-[#0a0a0a] hover:bg-[#f9fafb] hover:border-[#2B7FFF] transition-all"
              >
                First-Time Setup
              </button>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="h-6 flex items-center justify-center">
            <p className="text-sm leading-5 text-[#45556c]">
              Don't have an account?{' '}
              <button 
                type="button"
                className="text-base leading-6 text-[#155dfc] hover:underline"
              >
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

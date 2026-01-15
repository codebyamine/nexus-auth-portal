import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';

/**
 * NexusAuth Portal - Modern authentication interface
 * Features glasmorphic design with gradient accents and smooth interactions
 */
export default function AuthPortal() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate authentication delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header Section */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 glass-card flex items-center justify-center">
              <Lock className="w-8 h-8 text-cyan-400" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">NexusAuth</h1>
          <p className="text-slate-300 text-sm">Secure authentication portal</p>
        </div>

        {/* Main Form Card */}
        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
          {/* Email Input */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-200">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 w-5 h-5 text-cyan-400/60" />
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                required
                className="input-glow pl-12 bg-white/5 border-white/20 text-white placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-slate-200">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 w-5 h-5 text-cyan-400/60" />
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                required
                className="input-glow pl-12 pr-12 bg-white/5 border-white/20 text-white placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3.5 text-cyan-400/60 hover:text-cyan-400 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                className="border-white/20 bg-white/5"
              />
              <label
                htmlFor="remember"
                className="text-sm text-slate-300 cursor-pointer hover:text-slate-200 transition-colors"
              >
                Remember me
              </label>
            </div>
            <a
              href="#"
              className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full btn-gradient text-white font-semibold py-2.5 rounded-lg disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <span className="animate-spin mr-2">⚙️</span>
                Signing in...
              </span>
            ) : (
              'Sign In'
            )}
          </Button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-slate-400">
                Or continue with
              </span>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: 'Google', icon: '🔍' },
              { name: 'GitHub', icon: '🐙' },
              { name: 'Apple', icon: '🍎' },
            ].map((provider) => (
              <button
                key={provider.name}
                type="button"
                className="glass-card-hover py-2.5 flex items-center justify-center text-lg hover:scale-105 transform transition-all"
              >
                {provider.icon}
              </button>
            ))}
          </div>
        </form>

        {/* Sign Up Link */}
        <div className="text-center mt-6">
          <p className="text-slate-400 text-sm">
            Don't have an account?{' '}
            <a href="#" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">
              Sign up
            </a>
          </p>
        </div>

        {/* Footer Info */}
        <div className="text-center mt-8 text-xs text-slate-500">
          <p>Secured by NexusAuth • Enterprise-grade security</p>
        </div>
      </div>
    </div>
  );
}

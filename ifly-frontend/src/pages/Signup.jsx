import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, AlertCircle, User, Phone } from 'lucide-react';

// --- MOCK ICONS for Social Logins ---
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
    <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.021,35.596,44,30.138,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
  </svg>
);
const AppleIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.39,12.3C19.4,12.07 19.4,11.83 19.4,11.6C19.4,8.82 18.06,6.13 15.82,4.32C14.73,3.34 13.3,2.77 11.86,2.77C10.05,2.77 8.35,3.67 7.21,5.29C5.8,7.25 5.5,9.58 6.43,11.8C7.35,14 9.05,15.17 10.9,15.17C11.33,15.17 11.75,15.1 12.15,14.96C12.55,14.82 12.93,14.72 13.32,14.72C14.3,14.72 15.3,15.12 16.14,15.83C15.2,16.65 14.07,17.11 12.8,17.11C11.2,17.11 9.68,16.33 8.65,15.23C8.58,15.15 8.51,15.07 8.44,14.98C8.37,14.89 8.3,14.8 8.24,14.7C7.03,13.2 6.94,11.05 7.82,9.45C8.7,7.85 10.4,6.91 12.1,6.91C12.5,6.91 12.89,6.97 13.27,7.09C13.36,7.12 13.44,7.15 13.53,7.18C14.48,7.5 15.26,8.3 15.68,9.26C15.06,9.68 14.5,10.27 14.5,11.11C14.5,12.15 15.35,13 16.39,13C17.03,13 17.6,12.68 18.03,12.21C18.4,12.31 18.83,12.3 19.39,12.3M12.14,21.23C13.2,21.23 14.2,20.65 14.93,19.73C15.65,18.8 16.05,17.65 16.05,16.42C16.05,16.12 16.03,15.82 15.98,15.52C15.23,15.95 14.3,16.23 13.32,16.23C12.92,16.23 12.54,16.16 12.15,16.03C11.76,15.9 11.34,15.8 10.9,15.8C9.2,15.8 7.6,14.7 6.75,12.85C5.9,11.05 6.2,8.8 7.5,7C8.13,6.03 9.1,5.4 10.15,5.07C10.6,4.91 11.08,4.82 11.58,4.82C12.83,4.82 14.05,5.3 14.95,6.23C13.3,7.43 12.45,9.3 12.45,11.45C12.45,11.55 12.45,11.65 12.45,11.75C12.45,13.75 13.5,15.55 15.1,16.65C14.05,18.05 12.45,18.9 10.6,18.9C9.55,18.9 8.55,18.6 7.7,18.05C8.8,19.95 10.4,21.23 12.14,21.23Z"></path>
  </svg>
);

// Reusable Input Field Component
const InputField = ({ id, label, type, placeholder, value, onChange, icon: Icon, children }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <div className="relative">
      <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Icon className="text-gray-400" size={20} />
      </span>
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        required
      />
      {children}
    </div>
  </div>
);


// --- MAIN SIGNUP PAGE COMPONENT ---
const SignupPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // --- Client-Side Validation ---
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (!formData.agreedToTerms) {
      setError('You must agree to the Terms & Conditions to continue.');
      return;
    }

    // --- Successful Signup ---
    alert('Account created successfully! Redirecting to profile completion...');
    // In a real app, you would redirect here, e.g., to a profile setup page.
    console.log('Form Data:', formData);
  };

  return (
    <div className="min-h-screen flex bg-gray-50 font-sans">
      {/* Left Column: Image */}
      <div className="hidden lg:block w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500835556837-99ac94a94552?q=80&w=1887&auto=format&fit=crop')" }}>
        <div className="w-full h-full bg-black/30 flex items-end p-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            >
                <h1 className="text-white text-4xl font-bold leading-tight">Begin Your Journey<br/>with a Single Click.</h1>
                <p className="text-white/80 mt-4 text-lg">Create an account to unlock exclusive deals and manage your travels effortlessly.</p>
            </motion.div>
        </div>
      </div>

      {/* Right Column: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <motion.div 
            className="max-w-md w-full"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <a href="/" className="text-3xl font-bold text-blue-600 mb-6 block text-center lg:text-left">iFly</a>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Your Account</h2>
          <p className="text-gray-600 mb-6">Join us and start planning your next adventure today.</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <button className="flex items-center justify-center gap-3 w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              <GoogleIcon /> <span className="font-semibold text-gray-700">Sign up with Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              <AppleIcon /> <span className="font-semibold text-gray-700">Sign up with Apple</span>
            </button>
          </div>

          <div className="flex items-center my-6">
            <hr className="w-full border-gray-300" />
            <span className="px-4 text-gray-500 font-medium">OR</span>
            <hr className="w-full border-gray-300" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField id="fullName" label="Full Name" type="text" placeholder="John Doe" value={formData.fullName} onChange={handleChange} icon={User} />
            <InputField id="email" label="Email Address" type="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} icon={Mail} />
            <InputField id="mobile" label="Mobile Number" type="tel" placeholder="9876543210" value={formData.mobile} onChange={handleChange} icon={Phone} />
            
            <InputField id="password" label="Password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={formData.password} onChange={handleChange} icon={Lock}>
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700">
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </InputField>

            <InputField id="confirmPassword" label="Confirm Password" type={showConfirmPassword ? 'text' : 'password'} placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} icon={Lock}>
              <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700">
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </InputField>

            <div className="flex items-start">
              <input id="agreedToTerms" name="agreedToTerms" type="checkbox" checked={formData.agreedToTerms} onChange={handleChange} className="h-4 w-4 mt-0.5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"/>
              <label htmlFor="agreedToTerms" className="ml-3 block text-sm text-gray-700">
                I agree to the <a href="#" className="font-medium text-blue-600 hover:underline">Terms & Conditions</a>
              </label>
            </div>

            {error && (
              <motion.div 
                className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <AlertCircle size={20} />
                <p className="text-sm font-medium">{error}</p>
              </motion.div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <a href="/login" className="font-medium text-blue-600 hover:text-blue-500">
              Login
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SignupPage;

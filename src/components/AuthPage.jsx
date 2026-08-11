import React, { useState } from 'react';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineUser, HiOutlinePhone, HiX, HiArrowLeft } from 'react-icons/hi';

const AuthPage = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  if (!isOpen) return null;

  const validate = () => {
    let newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!formData.email) newErrors.email = "Required";
    else if (!emailRegex.test(formData.email)) newErrors.email = "Invalid email";
    
    if (!formData.password) newErrors.password = "Required";
    else if (formData.password.length < 6) newErrors.password = "Min 6 chars";

    if (!isLogin) {
      if (!formData.name.trim()) newErrors.name = "Required";
      if (!formData.phone) newErrors.phone = "Required";
      else if (!/^[0-9]{10}$/.test(formData.phone)) newErrors.phone = "10 digits required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert(`${isLogin ? 'Login' : 'Registration'} Successful!`);
      onClose();
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-emerald-950/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      ></div>

      {/* Compact Modal Container */}
      <div className="relative w-full max-w-[380px] bg-white rounded-[2rem] shadow-2xl overflow-hidden animate-slide-up">
        
        {/* Top Actions */}
        <div className="flex justify-between items-center px-6 pt-6">
          <button 
            onClick={onClose}
            className="flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-emerald-600 transition-colors"
          >
            <HiArrowLeft /> Back to Home
          </button>
          <button 
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
          >
            <HiX size={20} />
          </button>
        </div>

        <div className="px-6 pb-8 pt-4">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-black text-gray-900 leading-tight">
              {isLogin ? 'Welcome Back' : 'Join Us'}
            </h2>
            <p className="text-xs text-gray-500 font-medium mt-1">
              {isLogin ? 'Sign in to your account' : 'Start your health journey today'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Full Name (Register Only) */}
            {!isLogin && (
              <div>
                <div className="relative">
                  <input 
                    name="name"
                    type="text"
                    placeholder="Full Name"
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 border-2 rounded-xl outline-none transition-all text-sm font-medium ${errors.name ? 'border-red-400' : 'border-transparent focus:border-emerald-500 focus:bg-white'}`}
                    value={formData.name}
                    onChange={handleChange}
                  />
                  <HiOutlineUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                </div>
                {errors.name && <p className="text-[10px] text-red-500 mt-1 ml-1 font-bold">{errors.name}</p>}
              </div>
            )}

            {/* Email Field */}
            <div>
              <div className="relative">
                <input 
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  className={`w-full pl-10 pr-4 py-3 bg-gray-50 border-2 rounded-xl outline-none transition-all text-sm font-medium ${errors.email ? 'border-red-400' : 'border-transparent focus:border-emerald-500 focus:bg-white'}`}
                  value={formData.email}
                  onChange={handleChange}
                />
                <HiOutlineMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              </div>
              {errors.email && <p className="text-[10px] text-red-500 mt-1 ml-1 font-bold">{errors.email}</p>}
            </div>

            {/* Phone Field (Register Only) */}
            {!isLogin && (
              <div>
                <div className="relative">
                  <input 
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 border-2 rounded-xl outline-none transition-all text-sm font-medium ${errors.phone ? 'border-red-400' : 'border-transparent focus:border-emerald-500 focus:bg-white'}`}
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  <HiOutlinePhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                </div>
                {errors.phone && <p className="text-[10px] text-red-500 mt-1 ml-1 font-bold">{errors.phone}</p>}
              </div>
            )}

            {/* Password Field */}
            <div>
              <div className="relative">
                <input 
                  name="password"
                  type="password"
                  placeholder="Password"
                  className={`w-full pl-10 pr-4 py-3 bg-gray-50 border-2 rounded-xl outline-none transition-all text-sm font-medium ${errors.password ? 'border-red-400' : 'border-transparent focus:border-emerald-500 focus:bg-white'}`}
                  value={formData.password}
                  onChange={handleChange}
                />
                <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              </div>
              {errors.password && <p className="text-[10px] text-red-500 mt-1 ml-1 font-bold">{errors.password}</p>}
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full py-3.5 bg-emerald-600 text-white rounded-xl font-black text-sm shadow-lg shadow-emerald-100 hover:bg-emerald-700 hover:-translate-y-0.5 active:scale-95 transition-all mt-2"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {/* Footer Toggle */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500 font-medium">
              {isLogin ? "New here?" : "Joined before?"}{' '}
              <button 
                onClick={() => { setIsLogin(!isLogin); setErrors({}); }}
                className="text-emerald-600 font-black hover:underline"
              >
                {isLogin ? 'Sign Up' : 'Log In'}
              </button>
            </p>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-up {
          animation: slideUp 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}} />
    </div>
  );
};

export default AuthPage;

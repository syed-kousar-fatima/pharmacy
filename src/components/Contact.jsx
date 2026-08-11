import React, { useState } from 'react';
import { HiOutlineMail, HiOutlinePhone, HiOutlineUser, HiOutlineChatAlt2 } from 'react-icons/hi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit number";
    }

    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API Call
      setTimeout(() => {
        alert('Message sent successfully! Our team will contact you shortly.');
        setFormData({ name: '', email: '', phone: '', message: '' });
        setIsSubmitting(false);
      }, 1500);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">
            Get In <span className="text-emerald-600">Touch</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto font-medium">
            Have a question about a prescription or our services? Our pharmacists are ready to help you.
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-[2.5rem] shadow-2xl shadow-emerald-100/50 overflow-hidden flex flex-col md:flex-row animate-slide-up">
          {/* Contact Info Side */}
          <div className="md:w-1/3 bg-emerald-600 p-10 text-white flex flex-col justify-between relative">
            <div className="z-10">
              <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="p-3 bg-emerald-500 rounded-xl group-hover:bg-white group-hover:text-emerald-600 transition-all">
                    <HiOutlinePhone size={24} />
                  </div>
                  <p className="font-medium">+91 98765 43210</p>
                </div>
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="p-3 bg-emerald-500 rounded-xl group-hover:bg-white group-hover:text-emerald-600 transition-all">
                    <HiOutlineMail size={24} />
                  </div>
                  <p className="font-medium">help@pharmacare.in</p>
                </div>
              </div>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-500 rounded-full opacity-50"></div>
          </div>

          {/* Form Side */}
          <div className="md:w-2/3 p-8 md:p-14">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name Field */}
                <div className="relative">
                  <label className="text-sm font-bold text-gray-700 mb-2 block">Full Name</label>
                  <div className="relative">
                    <input 
                      name="name"
                      type="text"
                      className={`w-full pl-12 pr-4 py-4 bg-gray-50 border-2 rounded-2xl outline-none transition-all ${errors.name ? 'border-red-400' : 'border-transparent focus:border-emerald-500 focus:bg-white'}`}
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1 font-bold">{errors.name}</p>}
                </div>

                {/* Email Field */}
                <div className="relative">
                  <label className="text-sm font-bold text-gray-700 mb-2 block">Email Address</label>
                  <div className="relative">
                    <input 
                      name="email"
                      type="email"
                      className={`w-full pl-12 pr-4 py-4 bg-gray-50 border-2 rounded-2xl outline-none transition-all ${errors.email ? 'border-red-400' : 'border-transparent focus:border-emerald-500 focus:bg-white'}`}
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1 font-bold">{errors.email}</p>}
                </div>
              </div>

              {/* Phone Field */}
              <div className="relative">
                <label className="text-sm font-bold text-gray-700 mb-2 block">Phone Number</label>
                <div className="relative">
                  <input 
                    name="phone"
                    type="tel"
                    className={`w-full pl-12 pr-4 py-4 bg-gray-50 border-2 rounded-2xl outline-none transition-all ${errors.phone ? 'border-red-400' : 'border-transparent focus:border-emerald-500 focus:bg-white'}`}
                    placeholder="9876543210"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  <HiOutlinePhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                </div>
                {errors.phone && <p className="text-red-500 text-xs mt-1 font-bold">{errors.phone}</p>}
              </div>

              {/* Message Field */}
              <div className="relative">
                <label className="text-sm font-bold text-gray-700 mb-2 block">Your Message</label>
                <div className="relative">
                  <textarea 
                    name="message"
                    rows="4"
                    className={`w-full pl-12 pr-4 py-4 bg-gray-50 border-2 rounded-2xl outline-none transition-all ${errors.message ? 'border-red-400' : 'border-transparent focus:border-emerald-500 focus:bg-white'}`}
                    placeholder="How can we help you today?"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                  <HiOutlineChatAlt2 className="absolute left-4 top-6 text-gray-400" size={20} />
                </div>
                {errors.message && <p className="text-red-500 text-xs mt-1 font-bold">{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-5 rounded-2xl text-lg shadow-xl shadow-emerald-100 hover:-translate-y-1 active:scale-95 transition-all disabled:opacity-70 disabled:transform-none"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slideUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        .animate-fade-in {
          animation: slideUp 0.6s ease-out forwards;
        }
      `}} />
    </section>
  );
};

export default Contact;

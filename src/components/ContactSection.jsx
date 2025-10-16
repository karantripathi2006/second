import React, { useState, useCallback } from 'react';
import { Mail, Smartphone, MapPin, CheckCircle } from 'lucide-react';
import Button from './Button';

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);


  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

 
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setIsLoading(true);

  
    setTimeout(() => {
      console.log('Form Submitted:', formData);
      setIsSubmitted(true);
      setIsLoading(false);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  }, [formData]);

 
  const InputField = ({ label, name, type = 'text', required = true }) => (
    <div className="mb-6">
      <label htmlFor={name} className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
      <input
        type={type}
        id={name}
        name={name}
        required={required}
        value={formData[name]}
        onChange={handleChange}
        className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:ring-teal-500 focus:border-teal-500 transition duration-300"
        disabled={isLoading}
      />
    </div>
  );

  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Connect with <span className="text-teal-400">Our Team</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Ready to integrate AI into your real estate strategy? Drop us a message or use the details below.
          </p>
        </div>

        <div className="lg:flex lg:space-x-12">
          
          <div className="lg:w-1/3 bg-slate-800 p-8 rounded-2xl shadow-xl h-fit mb-12 lg:mb-0">
            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                <div className="ml-4">
                  <p className="text-sm text-slate-400">Business Email</p>
                  <a href="mailto:info@rrintelligence.com" className="text-white hover:text-teal-400 transition">info@rrintelligence.com</a>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                <div className="ml-4">
                  <p className="text-sm text-slate-400">Global Headquarters</p>
                  <p className="text-white">San Francisco, CA (Remote-First Operations)</p>
                </div>
              </div>
              <div className="flex items-start">
                <Smartphone className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                <div className="ml-4">
                  <p className="text-sm text-slate-400">Phone Support</p>
                  <p className="text-white">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          
          <div className="lg:w-2/3 bg-slate-800 p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">Send us a message</h3>
            
            {isSubmitted ? (
              <div className="text-center py-20 bg-slate-700/50 rounded-xl transition duration-500">
                <CheckCircle className="w-12 h-12 text-teal-400 mx-auto mb-4" />
                <p className="text-xl font-semibold text-white">Thank you! Your message has been received.</p>
                <p className="text-slate-300 mt-2">We will get back to you within 24 business hours.</p>
                <Button onClick={() => setIsSubmitted(false)} className="mt-6 bg-slate-600 hover:bg-slate-500">
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                  <InputField label="Full Name" name="name" />
                  <InputField label="Email Address" name="email" type="email" />
                </div>
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:ring-teal-500 focus:border-teal-500 transition duration-300"
                    disabled={isLoading}
                  ></textarea>
                </div>
                <Button type="submit" className="w-full mt-4" disabled={isLoading}>
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  ) : 'Send Message'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

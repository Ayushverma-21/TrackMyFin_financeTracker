import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Mail, 
  Phone, 
  Send, 
  CheckCircle
} from 'lucide-react';

const Contact: React.FC = () => {
  const { isDark } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="transition-colors duration-200">
      <section className={`py-16 sm:py-20 ${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
        <div className="mx-auto w-full max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className={`mb-6 text-4xl font-bold sm:text-5xl md:text-6xl ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Get in <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className={`mx-auto mb-8 max-w-3xl text-lg sm:text-xl md:text-2xl ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Have questions about Finance Tracker? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className={`py-16 sm:py-20 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="mx-auto w-full min-w-0 max-w-xl lg:max-w-none">
              <div className={`h-full rounded-2xl border p-6 shadow-sm sm:p-8 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                <h2 className={`mb-6 text-center text-2xl font-bold sm:text-3xl lg:text-left ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Send us a Message
                </h2>
              
              {isSubmitted ? (
                <div className={`p-8 rounded-2xl text-center ${isDark ? 'bg-green-900/20 border border-green-500/30' : 'bg-green-50 border border-green-200'}`}>
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className={`text-2xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Message Sent!
                  </h3>
                  <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
                    Thank you for contacting us. We'll get back to you soon!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                      placeholder="Enter your email"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className={`w-full px-4 py-3 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                      placeholder="Tell us how we can help..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 px-6 rounded-lg font-semibold transition-all ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'}`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Sending...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </div>
                    )}
                  </button>
                </form>
              )}
              </div>
            </div>
            
            <div className="mx-auto w-full min-w-0 max-w-xl lg:max-w-none">
              <h2 className={`mb-6 text-center text-2xl font-bold sm:text-3xl lg:mb-8 lg:text-left ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className={`flex items-start gap-4 rounded-2xl border p-5 sm:p-6 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                  <Mail className="mt-1 h-6 w-6 shrink-0 text-blue-600" />
                  <div className="min-w-0">
                    <h3 className={`mb-1 text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Email Us</h3>
                    <p className={`mb-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Get in touch via email</p>
                    <a
                      href="mailto:vermaayush6387@gmail.com"
                      className={`break-words font-medium transition-colors hover:text-blue-600 ${isDark ? 'text-gray-300' : 'text-gray-800'}`}
                    >
                      vermaayush6387@gmail.com
                    </a>
                  </div>
                </div>
                <div className={`flex items-start gap-4 rounded-2xl border p-5 sm:p-6 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                  <Phone className="mt-1 h-6 w-6 shrink-0 text-blue-600" />
                  <div className="min-w-0">
                    <h3 className={`mb-1 text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Call Us</h3>
                    <p className={`mb-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Speak with our team</p>
                    <a
                      href="tel:+917084470460"
                      className={`font-medium transition-colors hover:text-blue-600 ${isDark ? 'text-gray-300' : 'text-gray-800'}`}
                    >
                      +91 70844 70460
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
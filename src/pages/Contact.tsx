import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, Github, Linkedin, MapPin, Terminal, CheckCircle2, AlertCircle, MessageSquare, Copy, Check } from 'lucide-react';
import Scene from '../components/3d/Scene';
import SEO from '../components/seo/SEO';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Stop any bubbling
    navigator.clipboard.writeText('rcjztr@proton.me');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      const response = await fetch('https://formspree.io/f/mvzzobkq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormState({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com/RCJOEZTAR', color: 'hover:text-purple-500' },
    { name: 'Discord', icon: MessageSquare, url: 'https://discord.com/users/1189625820902338641', color: 'hover:text-indigo-500' },
    { 
      name: 'Email', 
      icon: Mail, 
      url: '#', // Changed from mailto to prevent opening mail client
      color: 'hover:text-red-500',
      action: handleCopyEmail,
      isEmail: true 
    }
  ];

  return (
    <main className="relative min-h-screen w-full overflow-hidden flex items-center justify-center p-4">
      <SEO 
        title="Contact" 
        description="Initiate a secure transmission. Connect with RC for projects and collaborations."
      />
      {/* 3D Background Layer */}
      <div className="absolute inset-0 z-0 opacity-40">
        <Scene />
      </div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black via-black/80 to-black/90 pointer-events-none" />

      <motion.div 
        className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Left Column: Info & Status */}
        <div className="space-y-8 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-mono mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span>SYSTEM ONLINE // READY FOR UPLINK</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 mb-4 tracking-tighter">
              Let's <br/>
              <span className="text-primary">Connect.</span>
            </h1>
            
            <p className="text-gray-400 text-lg max-w-md leading-relaxed">
              Initiate a secure transmission. Whether you have a project in mind or just want to explore the digital frontier together.
            </p>
          </motion.div>

          {/* Contact Nodes */}
          <div className="space-y-4">
            <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-4">Communication Nodes</h3>
            <div className="grid gap-4">
              {socialLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={link.action}
                  className={`group flex items-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300 ${link.color} cursor-pointer relative overflow-hidden`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + (idx * 0.1) }}
                  whileHover={{ x: 10, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                >
                  <div className="p-2 rounded-lg bg-black/50 mr-4 group-hover:scale-110 transition-transform relative z-10">
                    {link.isEmail && copiedEmail ? (
                      <Check size={20} className="text-green-500 animate-bounce" />
                    ) : (
                      <link.icon size={20} />
                    )}
                  </div>
                  <span className="font-mono text-sm flex-1 relative z-10">
                    {link.isEmail && copiedEmail ? 'Copied to Clipboard!' : link.name}
                  </span>
                  
                  {link.isEmail && (
                    <div className={`absolute inset-0 bg-green-500/10 transition-opacity duration-300 ${copiedEmail ? 'opacity-100' : 'opacity-0'}`} />
                  )}

                  {!link.isEmail && (
                    <Terminal size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-primary relative z-10" />
                  )}
                  {link.isEmail && !copiedEmail && (
                     <Copy size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-primary relative z-10" />
                  )}
                </motion.a>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-gray-500 text-sm font-mono">
            <MapPin size={14} />
            <span>Grau du roi // FRANCE</span>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-600/20 blur-3xl -z-10 rounded-full opacity-20" />
          
          <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
            {/* Decorative Top Bar */}
            <div className="flex items-center space-x-2 mb-8 opacity-50">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="h-px bg-white/20 flex-1 ml-4" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-1">
                <label className="text-xs font-mono text-primary ml-1">USER_ID</label>
                <div className="relative group/input">
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-mono"
                    placeholder="Enter your name..."
                  />
                  <div className="absolute inset-0 rounded-lg border border-primary/0 group-focus-within/input:border-primary/50 pointer-events-none transition-all duration-500" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-primary ml-1">COMMS_LINK</label>
                <div className="relative group/input">
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-mono"
                    placeholder="Enter your mail..."
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-primary ml-1">DATA_PACKET</label>
                <div className="relative group/input">
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all resize-none font-mono"
                    placeholder="Enter your message..."
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || submitStatus === 'success'}
                className={`w-full relative group overflow-hidden rounded-lg p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 ${isSubmitting ? 'cursor-not-allowed opacity-70' : ''}`}
              >
                <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-slate-950 px-3 py-4 text-sm font-medium text-white backdrop-blur-3xl transition-all group-hover:bg-slate-900">
                  {isSubmitting ? (
                    <span className="flex items-center space-x-2">
                      <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      <span>TRANSMITTING...</span>
                    </span>
                  ) : submitStatus === 'success' ? (
                    <span className="flex items-center space-x-2 text-green-500">
                      <CheckCircle2 size={18} />
                      <span>TRANSMISSION COMPLETE</span>
                    </span>
                  ) : submitStatus === 'error' ? (
                    <span className="flex items-center space-x-2 text-red-500">
                      <AlertCircle size={18} />
                      <span>TRANSMISSION FAILED</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-2">
                      <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      <span>INITIATE UPLINK</span>
                    </span>
                  )}
                </span>
              </button>
            </form>
            
            {/* Success Message Overlay */}
            <AnimatePresence>
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-20"
                >
                  <div className="text-center p-6 border border-green-500/30 bg-green-500/10 rounded-2xl max-w-xs mx-4">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 size={32} className="text-green-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Message Received</h3>
                    <p className="text-gray-400 text-sm">Your data packet has been successfully decrypted and stored in the mainframe.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
};

export default Contact;

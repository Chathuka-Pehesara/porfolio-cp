'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { soundFx } from '@/lib/soundFx';
import {
  Mail,
  Github,
  Linkedin,
  Youtube,
  Send,
  CheckCircle2,
  Copy,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { contact } = PORTFOLIO_DATA;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<'idle' | 'transmitting' | 'success'>('idle');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) errs.message = 'Please provide your message';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      soundFx.playClick();
      return;
    }

    soundFx.playWarp();
    setStatus('transmitting');

    setTimeout(() => {
      setStatus('success');
      soundFx.playIntroChime();

      const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      window.location.href = mailtoUrl;
    }, 1100);
  };

  const copyEmail = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen py-20 px-4 md:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="flex flex-col items-start mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ivory-200/10 bg-midnight-800/80 text-teal-accent text-xs font-mono tracking-wider uppercase mb-3">
          <Mail className="w-3.5 h-3.5 text-teal-accent" />
          <span>07 / Connect</span>
        </div>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white">
          Have an Idea? Let&apos;s Build Something Extraordinary.
        </h2>
        <p className="text-sm sm:text-base text-muted mt-3 max-w-xl font-sans leading-relaxed">
          {contact.subheadline}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Direct Coordinates */}
        <div className="lg:col-span-5 space-y-6">
          {/* Email Quick-Copy Card */}
          <div className="p-7 sm:p-8 rounded-3xl border border-ivory-200/10 bg-midnight-800/60 backdrop-blur-xl shadow-lg relative overflow-hidden group">
            <div className="text-xs font-mono text-teal-accent uppercase tracking-wider mb-2">
              Direct Contact
            </div>
            <div className="text-base sm:text-lg font-mono font-medium text-ivory-200 mb-4 break-all">
              {contact.email}
            </div>

            <button
              onClick={copyEmail}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-midnight-700/60 hover:bg-midnight-700 border border-ivory-200/10 hover:border-teal-accent/40 text-xs font-mono text-ivory-200 hover:text-teal-accent transition-all"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-accent" />
                  <span>Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Email Address</span>
                </>
              )}
            </button>
          </div>

          {/* Social Channels */}
          <div className="p-7 sm:p-8 rounded-3xl border border-ivory-200/10 bg-midnight-800/60 backdrop-blur-xl shadow-lg">
            <div className="text-xs font-mono text-muted-subtle uppercase tracking-wider mb-5">
              Profiles / Verified Coordinates
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="p-4 rounded-xl border border-ivory-200/8 bg-midnight-900/60 hover:border-teal-accent/50 hover:bg-midnight-800 transition-all flex flex-col items-center text-center group"
              >
                <Github className="w-5 h-5 text-ivory-200 group-hover:text-teal-accent transition-colors mb-1.5" />
                <span className="text-xs font-display font-medium text-ivory-200">
                  GitHub
                </span>
                <span className="text-[10px] font-mono text-muted-subtle mt-0.5">Codebase</span>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="p-4 rounded-xl border border-ivory-200/8 bg-midnight-900/60 hover:border-champagne-accent/50 hover:bg-midnight-800 transition-all flex flex-col items-center text-center group"
              >
                <Linkedin className="w-5 h-5 text-ivory-200 group-hover:text-champagne-accent transition-colors mb-1.5" />
                <span className="text-xs font-display font-medium text-ivory-200">
                  LinkedIn
                </span>
                <span className="text-[10px] font-mono text-muted-subtle mt-0.5">Network</span>
              </a>

              <a
                href={contact.youtube}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="p-4 rounded-xl border border-ivory-200/8 bg-midnight-900/60 hover:border-ice-accent/50 hover:bg-midnight-800 transition-all flex flex-col items-center text-center group"
              >
                <Youtube className="w-5 h-5 text-ivory-200 group-hover:text-ice-accent transition-colors mb-1.5" />
                <span className="text-xs font-display font-medium text-ivory-200">
                  YouTube
                </span>
                <span className="text-[10px] font-mono text-muted-subtle mt-0.5">Cinema</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-7 sm:p-10 rounded-3xl border border-ivory-200/10 bg-midnight-800/70 backdrop-blur-xl shadow-xl relative">
            <div className="flex items-center justify-between pb-5 mb-7 border-b border-ivory-200/8">
              <span className="text-xs font-mono text-teal-accent uppercase tracking-wider">
                Transmission Form
              </span>
              <span className="text-xs font-mono text-muted-subtle">Direct Dispatch</span>
            </div>

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 flex flex-col items-center text-center space-y-3.5"
                >
                  <div className="w-14 h-14 rounded-full bg-teal-accent/15 border border-teal-accent text-teal-accent flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-ivory-200">
                    Message Prepared
                  </h3>
                  <p className="text-sm text-muted max-w-md font-sans leading-relaxed">
                    Your message packet has been prepared and opened in your email client. Thank you for connecting with Chathuka Pehesara!
                  </p>
                  <button
                    onClick={() => {
                      setStatus('idle');
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="mt-5 px-6 py-2 rounded-full border border-ivory-200/15 text-xs font-mono text-ivory-200 hover:bg-midnight-700 transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe / Studio Director"
                      className={`w-full px-4 py-3.5 rounded-xl border bg-midnight-900 text-ivory-200 placeholder-muted-subtle text-sm focus:outline-none transition-all ${
                        errors.name
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-ivory-200/10 focus:border-teal-accent'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-rose-400 text-xs font-mono mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-2">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. contact@domain.com"
                      className={`w-full px-4 py-3.5 rounded-xl border bg-midnight-900 text-ivory-200 placeholder-muted-subtle text-sm focus:outline-none transition-all ${
                        errors.email
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-ivory-200/10 focus:border-teal-accent'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-rose-400 text-xs font-mono mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your project, collaboration concept, or inquiry..."
                      className={`w-full px-4 py-3.5 rounded-xl border bg-midnight-900 text-ivory-200 placeholder-muted-subtle text-sm focus:outline-none transition-all resize-none ${
                        errors.message
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-ivory-200/10 focus:border-teal-accent'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-rose-400 text-xs font-mono mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'transmitting'}
                    className="w-full relative px-7 py-3.5 rounded-xl bg-teal-accent text-midnight-950 font-display font-semibold tracking-wider text-xs uppercase shadow-[0_0_20px_rgba(102,183,176,0.25)] hover:shadow-[0_0_30px_rgba(102,183,176,0.4)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 disabled:opacity-50"
                  >
                    {status === 'transmitting' ? (
                      <span>Transmitting...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5 text-midnight-950" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] font-mono text-muted-subtle text-center">
                    Dispatches directly to ChathukaPehesara02@gmail.com with instant mailto fallback.
                  </p>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

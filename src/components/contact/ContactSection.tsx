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
  Loader2,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { contact } = PORTFOLIO_DATA;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<'idle' | 'transmitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) errs.message = 'Please provide your message';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'transmitting') return;

    if (!validate()) {
      soundFx.playClick();
      return;
    }

    soundFx.playWarp();
    setStatus('transmitting');
    setErrorMessage('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          _subject: `Portfolio Inquiry from ${formData.name.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => null);

      if (
        response.ok ||
        (data && (data.success === 'true' || data.success === true || (data.message && data.message.includes('Activation'))))
      ) {
        setStatus('success');
        soundFx.playIntroChime();
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(data?.message || 'Transmission failed');
      }
    } catch (err) {
      console.error('Contact form submission error:', err);
      setStatus('error');
      setErrorMessage(
        `Unable to dispatch message directly right now. You can email directly at ${contact.email} or try again.`
      );
    }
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
      className="relative min-h-screen scroll-mt-24 pt-24 sm:pt-28 pb-20 px-4 md:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Header with Protected Top Spacing */}
      <div className="flex flex-col items-start mb-12 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ivory-200/10 bg-midnight-800/80 text-teal-accent text-xs font-mono tracking-wider uppercase mb-3">
          <Mail className="w-3.5 h-3.5 text-teal-accent" />
          <span>06 / Connect</span>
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
          {/* Email Quick-Copy Card with Prominent Typography */}
          <div className="p-7 sm:p-8 rounded-3xl border border-ivory-200/10 bg-midnight-800/60 backdrop-blur-xl shadow-lg relative overflow-hidden group">
            <div className="text-xs font-mono text-teal-accent uppercase tracking-wider mb-2.5">
              Direct Contact
            </div>

            {/* Email Address: Prominent with subtle copy feedback */}
            <div
              className={`text-lg sm:text-xl font-mono font-semibold transition-colors duration-200 mb-4 break-all select-all ${
                copied ? 'text-teal-accent' : 'text-white'
              }`}
            >
              {contact.email}
            </div>

            <button
              onClick={copyEmail}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-mono transition-all duration-200 ${
                copied
                  ? 'bg-teal-accent/15 border-teal-accent/40 text-teal-accent font-medium'
                  : 'bg-midnight-700/60 hover:bg-midnight-700 border-ivory-200/10 hover:border-teal-accent/40 text-ivory-200 hover:text-teal-accent'
              }`}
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

          {/* Social Profiles Card */}
          <div className="p-7 sm:p-8 rounded-3xl border border-ivory-200/10 bg-midnight-800/60 backdrop-blur-xl shadow-lg">
            <div className="text-xs font-mono text-muted-subtle uppercase tracking-wider mb-5">
              Social Profiles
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
              <span className="text-xs font-mono text-muted-subtle">Let&apos;s Connect</span>
            </div>

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="py-12 flex flex-col items-center text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-teal-accent/15 border border-teal-accent text-teal-accent flex items-center justify-center shadow-[0_0_15px_rgba(20,184,166,0.35)]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-display font-bold text-white mb-2">
                      Message Sent Successfully
                    </h3>
                    <p className="text-sm text-ivory-200/80 max-w-md font-sans leading-relaxed">
                      Thank you for reaching out! Your message has been dispatched directly to Chathuka Pehesara. You will receive a response shortly.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setStatus('idle');
                      setFormData({ name: '', email: '', message: '' });
                      setErrorMessage('');
                    }}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-midnight-900 hover:bg-midnight-800 border border-ivory-200/10 text-xs font-mono text-ivory-200 hover:text-white transition-colors"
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
                      disabled={status === 'transmitting'}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe / Studio Director"
                      className={`w-full px-4 py-3.5 rounded-xl border bg-midnight-900 text-ivory-200 placeholder-muted-subtle text-sm focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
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
                      disabled={status === 'transmitting'}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. contact@domain.com"
                      className={`w-full px-4 py-3.5 rounded-xl border bg-midnight-900 text-ivory-200 placeholder-muted-subtle text-sm focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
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
                      disabled={status === 'transmitting'}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your project, collaboration concept, or inquiry..."
                      className={`w-full px-4 py-3.5 rounded-xl border bg-midnight-900 text-ivory-200 placeholder-muted-subtle text-sm focus:outline-none transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed ${
                        errors.message
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-ivory-200/10 focus:border-teal-accent'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-rose-400 text-xs font-mono mt-1">{errors.message}</p>
                    )}
                  </div>

                  {/* Optional Error Alert with Mailto Fallback */}
                  {status === 'error' && errorMessage && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-start gap-2.5 text-xs font-mono text-rose-300">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <div className="flex-1 space-y-1">
                        <p>{errorMessage}</p>
                        <a
                          href={`mailto:${contact.email}?subject=Portfolio Inquiry from ${encodeURIComponent(formData.name || 'Visitor')}&body=${encodeURIComponent(formData.message || '')}`}
                          className="inline-flex items-center gap-1 text-teal-accent hover:underline font-medium"
                        >
                          <span>Send via your email client instead</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Primary Submit CTA with Loading State */}
                  <button
                    type="submit"
                    disabled={status === 'transmitting'}
                    className="w-full relative px-7 py-3.5 rounded-xl bg-teal-accent text-midnight-950 font-display font-semibold tracking-wider text-xs uppercase shadow-[0_0_20px_rgba(102,183,176,0.25)] hover:shadow-[0_0_30px_rgba(102,183,176,0.4)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {status === 'transmitting' ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin text-midnight-950" />
                        <span>Sending Message...</span>
                      </span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5 text-midnight-950" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] font-mono text-muted-subtle text-center">
                    Directly dispatches to {contact.email} with mailto fallback.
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

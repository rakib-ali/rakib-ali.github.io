import { FormEvent, useState } from 'react';
import { ArrowRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
};

/**
 * Contact section matching the "Let's talk." 2-column layout with
 * click-to-copy email, social icon buttons, and underline-styled form.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.contact.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PORTFOLIO_DATA.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section
      id="contact"
      className="border-t border-white/5 bg-[#0e0e0e] px-6 py-24 sm:px-10 sm:py-28 md:px-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left column */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              {PORTFOLIO_DATA.contact.headline}
            </h2>
            <p className="mt-4 max-w-sm text-xs sm:text-sm leading-relaxed text-zinc-400">
              {PORTFOLIO_DATA.contact.subtext}
            </p>

            <div className="mt-6 space-y-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-zinc-300 transition-colors"
              >
                <span>{PORTFOLIO_DATA.contact.email}</span>
                {copied ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-mono text-emerald-400">
                    <Check className="h-3 w-3" /> Copied
                  </span>
                ) : (
                  <Copy className="h-3.5 w-3.5 text-zinc-500 group-hover:text-white transition-colors" />
                )}
              </button>
              <p className="text-xs text-zinc-500">
                {PORTFOLIO_DATA.contact.phone} • {PORTFOLIO_DATA.contact.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {PORTFOLIO_DATA.contact.socials.map((social) => {
              const Icon = SOCIAL_ICONS[social.icon];
              const isExternal = social.href.startsWith('http');
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#121215] px-3 py-2 text-xs font-medium text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Right column: Underline-style contact form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-7">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
            <label className="block">
              <span className="block text-xs font-semibold text-zinc-300">
                Your name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="What should I call you?"
                className="mt-2 w-full border-b border-white/15 bg-transparent pb-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white focus:outline-none transition-colors"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-zinc-300">
                Email address
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-2 w-full border-b border-white/15 bg-transparent pb-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white focus:outline-none transition-colors"
              />
            </label>
          </div>

          <label className="block">
            <span className="block text-xs font-semibold text-zinc-300">
              What do you want to build?
            </span>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="A little about your opportunity or project..."
              className="mt-2 w-full resize-none border-b border-white/15 bg-transparent pb-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white focus:outline-none transition-colors"
            />
          </label>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-black hover:bg-zinc-200 transition-colors"
            >
              <span>Send a small note</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            {submitted && (
              <span className="text-xs font-medium text-emerald-400">
                Opening your email client with your message ready to send.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

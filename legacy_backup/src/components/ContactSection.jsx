import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Threads from './Threads';
import { SiGithub, SiLinkedin } from 'react-icons/si';
import { FiPhone, FiCheckCircle, FiAlertCircle, FiSend, FiLoader, FiExternalLink, FiCopy, FiX } from 'react-icons/fi';
import { playSuccess, playPop } from '../utils/audio';

const ContactSection = ({ theme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ from: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState(null); // { type: 'success' | 'info' | 'error', title: string, message: string }
  const [copied, setCopied] = useState(false);

  const handleOpenGmail = () => {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=harish9123456@gmail.com&su=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`From: ${formData.from}\n\n${formData.message}`)}`;
    window.open(gmailUrl, '_blank');
  };

  const handleCopyDetails = () => {
    const text = `To: harish9123456@gmail.com\nFrom: ${formData.from}\nSubject: ${formData.subject}\n\n${formData.message}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setNotification(null);

    const emailBody = `From sender email: ${formData.from}\n\nMessage:\n${formData.message}`;

    try {
      const response = await fetch('https://formsubmit.co/ajax/harish9123456@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          'Sender Email': formData.from,
          'Subject Line': formData.subject,
          'Message Content': formData.message,
          _replyto: formData.from,
          _subject: `📩 New Portfolio Message from ${formData.from}: ${formData.subject}`,
          _template: 'box',
          _captcha: 'false'
        })
      });

      if (response.ok) {
        try { playSuccess(); } catch (err) { }
        setNotification({
          type: 'success',
          title: 'Message Sent Successfully!',
          message: `Your message was delivered successfully.We will reply to ${formData.from} soon!`
        });
        setFormData({ from: '', subject: '', message: '' });
        setIsOpen(false);
      } else {
        throw new Error('Service response not OK');
      }
    } catch (error) {
      // Direct Mailto & Webmail fallback
      const mailtoUrl = `mailto:harish9123456@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(emailBody)}`;
      window.location.href = mailtoUrl;

      try { playPop(); } catch (err) { }
      setNotification({
        type: 'info',
        title: 'Mail Client Triggered',
        message: 'Your default mail application was launched. If your mail app did not open automatically, click below to send via Gmail directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={`relative w-full h-[800px] flex items-center justify-center overflow-hidden transition-colors duration-300 ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#f5f5f0] text-[#1a1a1a]'}`}>

      {/* Toast Notification Banner */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            className={`fixed top-16 sm:top-20 right-4 left-4 sm:left-auto md:right-10 z-[300] max-w-md p-3.5 sm:p-4 rounded-2xl border shadow-2xl backdrop-blur-xl flex items-start gap-3 ${notification.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-100 shadow-emerald-950/50'
                : notification.type === 'error'
                  ? 'bg-red-950/90 border-red-500/50 text-red-100 shadow-red-950/50'
                  : 'bg-blue-950/90 border-blue-500/50 text-blue-100 shadow-blue-950/50'
              }`}
          >
            {notification.type === 'success' ? (
              <FiCheckCircle size={22} className="text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <FiAlertCircle size={22} className="text-blue-400 shrink-0 mt-0.5" />
            )}
            <div className="flex-1 pr-2">
              <h4 className="font-bold text-sm uppercase tracking-wide">{notification.title}</h4>
              <p className="text-xs mt-1 opacity-90 leading-relaxed">{notification.message}</p>

              {notification.type === 'info' && (
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={handleOpenGmail}
                    className="px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <FiExternalLink size={12} />
                    Open Gmail Web
                  </button>
                  <button
                    onClick={handleCopyDetails}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <FiCopy size={12} />
                    {copied ? 'Copied!' : 'Copy Text'}
                  </button>
                </div>
              )}
            </div>
            <button
              onClick={() => setNotification(null)}
              className="p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <FiX size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* The Threads Background - Multiplies silky dark threads in light mode, screen glow in dark mode */}
      <div className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
        theme === 'dark' ? 'opacity-70 mix-blend-screen' : 'opacity-85 mix-blend-multiply'
      }`}>
        <Threads
          amplitude={1}
          distance={0}
          enableMouseInteraction={true}
          color={theme === 'dark' ? [1, 1, 1] : [0.15, 0.15, 0.18]}
        />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-sm uppercase tracking-widest mb-4 font-semibold ${
            theme === 'dark' ? 'text-white/70' : 'text-gray-600'
          }`}
        >
          What's next?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`font-display font-black text-6xl md:text-8xl tracking-tighter uppercase mb-12 ${
            theme === 'dark' ? 'text-white' : 'text-gray-950'
          }`}
        >
          Get In Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className={`max-w-xl mx-auto text-lg mb-16 leading-relaxed ${
            theme === 'dark' ? 'text-white/80' : 'text-gray-700'
          }`}
        >
          I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, my inbox is always open!
        </motion.p>

        <motion.button
          onClick={() => {
            setIsOpen(true);
            try { playPop(); } catch (err) { }
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className={`inline-block px-12 py-5 font-bold uppercase tracking-widest text-sm rounded-full transition-all duration-300 cursor-pointer shadow-xl ${
            theme === 'dark' ? 'bg-white text-black hover:bg-white/80' : 'bg-black text-white hover:bg-black/80'
          }`}
        >
          Say Hello
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-24 flex justify-center gap-8 animate-fade-in"
        >
          <a href="https://github.com/Harish-385" target="_blank" rel="noopener noreferrer" className={`opacity-60 hover:opacity-100 hover:-translate-y-1 transition-all ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`} title="GitHub">
            <SiGithub size={24} />
          </a>
          <a href="https://www.linkedin.com/in/harish385" target="_blank" rel="noopener noreferrer" className={`opacity-60 hover:opacity-100 hover:-translate-y-1 transition-all ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`} title="LinkedIn">
            <SiLinkedin size={24} />
          </a>
          <a href="tel:+918015206937" className={`opacity-60 hover:opacity-100 hover:-translate-y-1 transition-all ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`} title="Phone: +91 8015206937">
            <FiPhone size={24} />
          </a>
        </motion.div>
      </div>

      {/* Slide-in side drawer for contact */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed top-0 right-0 h-full w-full sm:w-[450px] z-50 p-5 sm:p-8 shadow-2xl flex flex-col justify-between border-l overflow-y-auto
                ${theme === 'dark' ? 'bg-[#0f0f0f]/95 border-white/10 text-white' : 'bg-white/95 border-black/10 text-black'} backdrop-blur-md`}
            >
              <div>
                <div className="flex justify-between items-center mb-6 sm:mb-8">
                  <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-wider">Say Hello</h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className={`p-2 rounded-full hover:bg-current/10 transition-colors cursor-pointer ${theme === 'dark' ? 'text-white' : 'text-black'}`}
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 text-left">
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-bold opacity-70 mb-2">From (Your Email)</label>
                    <input
                      type="email"
                      required
                      value={formData.from}
                      onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                      className={`w-full p-4 rounded-xl border text-sm focus:outline-none transition-all
                        ${theme === 'dark' ? 'bg-transparent border-white/20 focus:border-white text-white placeholder-gray-500' : 'bg-black/[0.02] border-black/20 focus:border-black text-gray-900 placeholder-gray-400'}`}
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest font-bold opacity-70 mb-2">Subject</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full p-4 rounded-xl border text-sm focus:outline-none transition-all
                        ${theme === 'dark' ? 'bg-transparent border-white/20 focus:border-white text-white placeholder-gray-500' : 'bg-black/[0.02] border-black/20 focus:border-black text-gray-900 placeholder-gray-400'}`}
                      placeholder="Project Discussion / Job Inquiry"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest font-bold opacity-70 mb-2">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full p-4 rounded-xl border text-sm focus:outline-none transition-all resize-none
                        ${theme === 'dark' ? 'bg-transparent border-white/20 focus:border-white text-white placeholder-gray-500' : 'bg-black/[0.02] border-black/20 focus:border-black text-gray-900 placeholder-gray-400'}`}
                      placeholder="Hi Harish, I would like to discuss..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] cursor-pointer disabled:opacity-50
                      ${theme === 'dark' ? 'bg-white text-black hover:bg-white/90' : 'bg-black text-white hover:bg-black/90'}`}
                  >
                    {isSubmitting ? (
                      <>
                        <FiLoader size={16} className="animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <FiSend size={16} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <div className="pt-2 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={handleOpenGmail}
                      className="w-full py-3 px-4 rounded-xl border border-current/20 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <FiExternalLink size={14} />
                      <span>Compose in Gmail Web</span>
                    </button>
                  </div>
                </form>
              </div>

              <div className="mt-8 text-xs opacity-50 text-center font-mono space-y-1">
                <div>Direct to: harish9123456@gmail.com</div>
                <div>Phone: +91 8015206937</div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ContactSection;

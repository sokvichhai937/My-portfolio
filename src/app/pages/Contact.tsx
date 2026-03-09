import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Github, Linkedin, Mail, Code2, Send, CheckCircle } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    // In a real app, this would send to an API
    console.log('Form submitted:', data);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      reset();
    }, 5000);
  };

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/sivpunleu",
      icon: Github,
      username: "@sivpunleu",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/share/15bzZb2ug7m/?mibextid=wwXIfr",
      icon: Linkedin,
      username: "/sivpunleu",
    },
    {
      name: "Telegram",
      url: "https://t.me/sivpunleu",
      icon: Code2,
      username: "@sivpunleu",
    },
    {
      name: "Email",
      url: "mailto:your.email@example.com",
      icon: Mail,
      username: "sivpunleu174@gmail.com",
    },
  ];

  return (
    <div className="min-h-screen py-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-mono mb-6">
            Get in <span className="text-[#22d3ee]">Touch</span>
          </h1>
          <p className="text-xl text-[#a1a1aa] max-w-2xl">
            I'm currently available for freelance projects and full-time opportunities.
            Whether you have a question or just want to say hi, I'll get back to you as soon as possible.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block font-mono text-sm mb-2">
                  Name <span className="text-[#ef4444]">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  {...register('name', { required: 'Name is required' })}
                  className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg font-mono text-sm focus:outline-none focus:border-[#22d3ee] transition-colors"
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-[#ef4444] font-mono">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block font-mono text-sm mb-2">
                  Email <span className="text-[#ef4444]">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg font-mono text-sm focus:outline-none focus:border-[#22d3ee] transition-colors"
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-[#ef4444] font-mono">{errors.email.message}</p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block font-mono text-sm mb-2">
                  Subject <span className="text-[#ef4444]">*</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  {...register('subject', { required: 'Subject is required' })}
                  className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg font-mono text-sm focus:outline-none focus:border-[#22d3ee] transition-colors"
                  placeholder="Project Inquiry"
                />
                {errors.subject && (
                  <p className="mt-1 text-sm text-[#ef4444] font-mono">{errors.subject.message}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block font-mono text-sm mb-2">
                  Message <span className="text-[#ef4444]">*</span>
                </label>
                <textarea
                  id="message"
                  rows={6}
                  {...register('message', {
                    required: 'Message is required',
                    minLength: {
                      value: 10,
                      message: 'Message must be at least 10 characters',
                    },
                  })}
                  className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg font-mono text-sm focus:outline-none focus:border-[#22d3ee] transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-[#ef4444] font-mono">{errors.message.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitted}
                className="w-full px-6 py-3 bg-[#22d3ee] text-[#0a0a0a] rounded-lg font-mono hover:bg-[#06b6d4] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-[#22d3ee]/10 border border-[#22d3ee]/20 rounded-lg"
                >
                  <p className="text-sm font-mono text-[#22d3ee]">
                    Thanks for reaching out! I'll get back to you soon.
                  </p>
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Social Links */}
            <div>
              <h2 className="text-2xl font-mono mb-6 text-[#22d3ee]">Connect</h2>
              <div className="space-y-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-4 bg-[#18181b] border border-[#27272a] rounded-lg hover:border-[#22d3ee]/30 transition-all"
                  >
                    <div className="p-3 bg-[#22d3ee]/10 rounded-lg group-hover:bg-[#22d3ee]/20 transition-colors">
                      <link.icon className="w-5 h-5 text-[#22d3ee]" />
                    </div>
                    <div>
                      <div className="font-mono text-sm mb-1">{link.name}</div>
                      <div className="font-mono text-xs text-[#a1a1aa] group-hover:text-[#22d3ee] transition-colors">
                        {link.username}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-gradient-to-br from-[#22d3ee]/5 to-[#a78bfa]/5 border border-[#22d3ee]/20 rounded-lg p-6">
              <h3 className="font-mono mb-3 text-[#22d3ee]">Working Hours</h3>
              <p className="text-sm text-[#a1a1aa] mb-4">
                Monday - Friday: 9:00 AM - 6:00 PM (PST)
              </p>
              
              <h3 className="font-mono mb-3 text-[#22d3ee]">Response Time</h3>
              <p className="text-sm text-[#a1a1aa] mb-4">
                I typically respond within 24 hours during business days.
              </p>

              <h3 className="font-mono mb-3 text-[#22d3ee]">Location</h3>
              <p className="text-sm text-[#a1a1aa]">
                San Francisco Bay Area, CA
                <br />
                Open to remote opportunities worldwide
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

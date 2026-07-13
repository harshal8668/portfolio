import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { HiPaperAirplane } from 'react-icons/hi';
import { personalInfo } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { SectionWrapper, AnimatedSection, FadeUpItem } from '../../animations/variants';

const contactInfo = [
  { icon: FaEnvelope, label: 'Email', value: personalInfo.email, href: personalInfo.social.email },
  { icon: FaPhone, label: 'Phone', value: personalInfo.phone, href: personalInfo.social.phone },
  { icon: FaMapMarkerAlt, label: 'Location', value: personalInfo.location },
  { icon: FaGithub, label: 'GitHub', value: 'harshalborkar', href: personalInfo.social.github },
  { icon: FaLinkedin, label: 'LinkedIn', value: 'harshalborkar', href: personalInfo.social.linkedin },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <SectionWrapper id="contact" className="bg-obsidian-light/30">
      <SectionHeading
        tag="Contact"
        title="Let's Connect"
        subtitle="Have a project in mind or want to discuss opportunities? Reach out!"
      />

      <AnimatedSection className="grid lg:grid-cols-5 gap-10">
        <FadeUpItem className="lg:col-span-2">
          <GlassCard className="h-full">
            <h3 className="font-display text-xl font-semibold text-white mb-6">Get in Touch</h3>
            <div className="space-y-5">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center group-hover:border-neon-cyan/30 transition-colors">
                    <Icon className="w-4 h-4 text-neon-cyan" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wider">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-sm text-gray-300 hover:text-neon-cyan transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-gray-300">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl overflow-hidden glass h-40 flex items-center justify-center">
              <div className="text-center">
                <FaMapMarkerAlt className="w-6 h-6 text-neon-cyan mx-auto mb-2" />
                <p className="text-sm text-gray-400">Pune, Maharashtra, India</p>
              </div>
            </div>
          </GlassCard>
        </FadeUpItem>

        <FadeUpItem delay={0.15} className="lg:col-span-3">
          <GlassCard>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs text-gray-500 uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl glass bg-transparent text-white text-sm placeholder-gray-600 focus:outline-none focus:border-neon-cyan/50 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs text-gray-500 uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl glass bg-transparent text-white text-sm placeholder-gray-600 focus:outline-none focus:border-neon-cyan/50 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs text-gray-500 uppercase tracking-wider mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl glass bg-transparent text-white text-sm placeholder-gray-600 focus:outline-none focus:border-neon-cyan/50 transition-colors"
                  placeholder="Project inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs text-gray-500 uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl glass bg-transparent text-white text-sm placeholder-gray-600 focus:outline-none focus:border-neon-cyan/50 transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <Button type="submit" icon={HiPaperAirplane} className="w-full sm:w-auto">
                {submitted ? 'Opening Email Client...' : 'Send Message'}
              </Button>
            </form>
          </GlassCard>
        </FadeUpItem>
      </AnimatedSection>
    </SectionWrapper>
  );
}

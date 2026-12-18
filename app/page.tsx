import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import OfflineAwareHome from '@/components/OfflineAwareHome';
import CoursesSection from '@/components/CoursesSection';
import { Lock, Download, GraduationCap, Smartphone, Mail, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import { SITE_NAME, SITE_TAGLINE, SUPPORT_EMAIL, WHATSAPP_NUMBER, LOCATION_LABEL, LOCATION_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: SITE_NAME,
  description: SITE_TAGLINE,
};

const FEATURES = [
  {
    icon: <Download className="w-10 h-10 text-amber-500" />,
    title: 'Offline Video Access',
    desc: 'Download course videos directly to your device and keep learning without using mobile data.',
  },
  {
    icon: <Lock className="w-10 h-10 text-amber-500" />,
    title: 'Secure Access',
    desc: 'Your account and purchased courses are private and safely secured to your device.',
  },
  {
    icon: <Smartphone className="w-10 h-10 text-amber-500" />,
    title: 'Multi-Device Support',
    desc: 'Access your coursework seamlessly on any phone, tablet, or computer right from the browser.',
  },
  {
    icon: <GraduationCap className="w-10 h-10 text-amber-500" />,
    title: 'Progress Tracking',
    desc: 'Track your watch progress automatically and pick up right where you left off.',
  },
];

export default function HomePage() {
  return (
    <OfflineAwareHome>
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-20 sm:px-8 lg:px-12 relative overflow-hidden">
        {/* Background glow */}
        <div
          aria-hidden
          className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse,rgba(245,158,11,0.12)_0%,transparent_70%)] pointer-events-none"
        />

        <div className="relative max-w-4xl mx-auto">
          <span className="inline-block bg-amber-500/10 border border-amber-500/30 text-amber-600 rounded-full px-4 py-1 text-xs font-semibold tracking-widest uppercase mb-7">
            {SITE_NAME}
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-slate-900 mb-6">
            Learn In-Demand Skills &{' '}
            <span className="text-amber-500">Build Your Future</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-10">
            Stream professional video courses or download them to watch offline.
            Learn at your own pace, on any device, with secure lifetime access.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="#courses"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-500 text-slate-900 font-bold text-base rounded-xl no-underline hover:bg-amber-600 transition-colors"
            >
              Browse Our Courses →
            </a>
            <Link
              href="/register"
              className="inline-flex items-center px-8 py-3.5 bg-slate-100 border border-slate-300 text-slate-900 font-semibold text-base rounded-xl no-underline hover:border-slate-400 transition-colors"
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <CoursesSection />

      {/* Features */}
      <section id="features" className="px-6 py-20 sm:px-8 lg:px-12 border-t border-slate-200 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-2">
            Platform Features
          </h2>
          <p className="text-center text-slate-600 mb-14 text-base sm:text-lg">
            Built for learners with limited bandwidth — optimized for low-data and offline study.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="card p-7">
                <div className="mb-4">{f.icon}</div>
                <h3 className="font-semibold mb-2 text-base sm:text-lg">
                  {f.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section id="contact" className="px-6 py-20 sm:px-8 lg:px-12 border-t border-slate-200 bg-slate-50/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-8">Get In Touch</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mb-4">
            {(WHATSAPP_NUMBER || LOCATION_LABEL) && (
              <div className="card p-6 flex flex-col gap-3">
                <div className="flex items-center gap-3 text-amber-500 font-semibold">
                  <Phone className="w-5 h-5" /> Contact
                </div>
                <p className="text-slate-600 text-sm flex flex-col gap-1">
                  {WHATSAPP_NUMBER && (
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-amber-600 transition-colors"
                    >
                      WhatsApp
                    </a>
                  )}
                  {LOCATION_LABEL && (
                    LOCATION_URL ? (
                      <a
                        href={LOCATION_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-amber-600 transition-colors"
                      >
                        {LOCATION_LABEL}
                      </a>
                    ) : (
                      <span>{LOCATION_LABEL}</span>
                    )
                  )}
                </p>
              </div>
            )}

            <div className="card p-6 flex flex-col gap-3">
              <div className="flex items-center gap-3 text-amber-500 font-semibold">
                <Mail className="w-5 h-5" /> Email Address
              </div>
              <p className="text-slate-600 text-sm">
                <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-amber-600 transition-colors">{SUPPORT_EMAIL}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 sm:px-8 lg:px-12 text-center border-t border-slate-200 bg-slate-50/60">
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-slate-600 mb-8 text-base sm:text-lg">
            Create an account, enroll in a course, and unlock interactive video lessons.
          </p>
          <Link
            href="/register"
            className="inline-flex px-10 py-3.5 bg-amber-500 text-slate-900 font-bold text-base rounded-xl no-underline hover:bg-amber-600 transition-colors"
          >
            Get Started Online
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20 sm:px-8 lg:px-12 border-t border-slate-200 bg-slate-50/40">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4">
            <a
              href="#hero"
              className="text-xs text-muted hover:underline cursor-pointer"
            >
              ← Back to Top
            </a>
          </div>
          <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700, marginBottom: '1rem' }}>
            About {SITE_NAME}
          </h1>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '1.05rem' }}>
            {SITE_NAME} is an online learning platform dedicated to making quality
            video courses accessible and affordable.
          </p>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
            The platform is optimized to work even on slow connections or offline,
            allowing you to download videos and keep learning without interruption.
          </p>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2.5rem' }}>
            Access is unlocked after payment verification. No subscriptions,
            no hidden fees.
          </p>

          <div className="card">
            <h2 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem' }}>
              Contact Us
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              For course, payment, or any other questions:
            </p>
            {WHATSAPP_NUMBER && (
              <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                WhatsApp: <strong>{WHATSAPP_NUMBER}</strong>
              </p>
            )}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              style={{ color: 'var(--brand-400)', textDecoration: 'none', fontWeight: 600 }}
            >
              {SUPPORT_EMAIL}
            </a>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.75rem' }}>
              We typically respond within 24 hours.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </OfflineAwareHome>
  );
}

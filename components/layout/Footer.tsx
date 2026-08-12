"use client";

import { useState } from "react";
import Link from "next/link";
import ContactSection from "@/components/ui/ContactSection";
import FeatureNoticeModal, { NoticeContent } from "@/components/ui/FeatureNoticeModal";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [notice, setNotice] = useState<NoticeContent | null>(null);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSocialClick = (platformName: string) => {
    setNotice({
      title: `${platformName} Channel Coming Soon`,
      subtitle: "PROTOTYPE SOCIAL LINK",
      message: `Official ${platformName} account to be confirmed. Social channel integrations will be activated in a future update.`,
      actionText: "Got it",
    });
  };

  const handleFaqClick = () => {
    setNotice({
      title: "Frequently Asked Questions",
      subtitle: "HELP & RESOURCES",
      message: "Our FAQ resource center is currently being prepared and will be available in an upcoming website update.",
      actionText: "Got it",
    });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");

    if (!email.trim()) {
      setEmailError("Please enter an email address.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setNotice({
      title: "Newsletter Subscriptions Coming Soon",
      subtitle: "WEBSITE PROTOTYPE",
      message: "Newsletter signup is currently part of the website prototype. Subscription functionality will be available in a future update.",
      actionText: "Got it",
    });
    setEmail("");
  };

  return (
    <footer className="bg-navy text-white pt-16 md:pt-20 pb-12 px-gutter border-t border-navy-light">
      <div className="max-w-container-max mx-auto">
        {/* Unified Top Block: Contact (Left) | Divider | Footer Content (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch pb-16">
          {/* LEFT HALF — CONTACT (Contained Crisp White Card) */}
          <div className="lg:col-span-6 pb-12 lg:pb-0 lg:pr-8 border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="bg-surface text-on-background p-6 md:p-8 rounded-xl border border-divider shadow-lg h-full">
              <ContactSection />
            </div>
          </div>

          {/* RIGHT HALF — FOOTER CONTENT */}
          <div className="lg:col-span-6 flex flex-col justify-start gap-8">
            {/* 1. Brand & Description */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="font-headline-sm text-headline-sm font-semibold text-white">
                  NGO Website
                </span>
              </div>
              <p className="font-body-md text-body-md text-white/80 text-sm max-w-md mb-5 leading-relaxed">
                Community-focused nonprofit working to connect people, opportunity and meaningful local action.
              </p>

              {/* 2. 5 Recognizable Social Media Buttons */}
              <div className="flex flex-wrap gap-3">
                {/* Instagram */}
                <button
                  type="button"
                  onClick={() => handleSocialClick("Instagram")}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:text-accent hover:border-accent transition-colors bg-navy-light/50 cursor-pointer"
                  aria-label="Instagram (Prototype link — account to be confirmed)"
                  title="Prototype social link — official account to be confirmed"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </button>
                {/* Facebook */}
                <button
                  type="button"
                  onClick={() => handleSocialClick("Facebook")}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:text-accent hover:border-accent transition-colors bg-navy-light/50 cursor-pointer"
                  aria-label="Facebook (Prototype link — account to be confirmed)"
                  title="Prototype social link — official account to be confirmed"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </button>
                {/* X / Twitter */}
                <button
                  type="button"
                  onClick={() => handleSocialClick("X (Twitter)")}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:text-accent hover:border-accent transition-colors bg-navy-light/50 cursor-pointer"
                  aria-label="X / Twitter (Prototype link — account to be confirmed)"
                  title="Prototype social link — official account to be confirmed"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </button>
                {/* LinkedIn */}
                <button
                  type="button"
                  onClick={() => handleSocialClick("LinkedIn")}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:text-accent hover:border-accent transition-colors bg-navy-light/50 cursor-pointer"
                  aria-label="LinkedIn (Prototype link — account to be confirmed)"
                  title="Prototype social link — official account to be confirmed"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </button>
                {/* YouTube */}
                <button
                  type="button"
                  onClick={() => handleSocialClick("YouTube")}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:text-accent hover:border-accent transition-colors bg-navy-light/50 cursor-pointer"
                  aria-label="YouTube (Prototype link — account to be confirmed)"
                  title="Prototype social link — official account to be confirmed"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* 3. Divider & Proportional 3-Column Footer Grid (3 / 3 / 6 split) */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-6 border-t border-white/10">
              {/* Explore Links (3 cols) */}
              <div className="sm:col-span-3">
                <h4 className="font-label-caps text-label-caps text-accent mb-4 uppercase font-semibold">
                  Explore
                </h4>
                <ul className="space-y-3">
                  <li>
                    <Link
                      className="font-body-md text-body-md text-white/80 text-sm hover:text-accent transition-colors"
                      href="/about"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="font-body-md text-body-md text-white/80 text-sm hover:text-accent transition-colors"
                      href="/projects"
                    >
                      Projects
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="font-body-md text-body-md text-white/80 text-sm hover:text-accent transition-colors"
                      href="/events"
                    >
                      Events
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Get Involved Links (3 cols) */}
              <div className="sm:col-span-3">
                <h4 className="font-label-caps text-label-caps text-accent mb-4 uppercase font-semibold">
                  Get Involved
                </h4>
                <ul className="space-y-3">
                  <li>
                    <Link
                      className="font-body-md text-body-md text-white/80 text-sm hover:text-accent transition-colors"
                      href="/volunteer"
                    >
                      Volunteer
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="font-body-md text-body-md text-white/80 text-sm hover:text-accent transition-colors"
                      href="#contact"
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleFaqClick}
                      className="font-body-md text-body-md text-white/80 text-sm hover:text-accent transition-colors text-left cursor-pointer"
                    >
                      FAQs
                    </button>
                  </li>
                </ul>
              </div>

              {/* Newsletter Signup (6 cols / 50% width) */}
              <div className="sm:col-span-6">
                <h4 className="font-label-caps text-label-caps text-accent mb-4 uppercase font-semibold">
                  Connect
                </h4>
                <p className="font-body-md text-body-md text-white/80 mb-3 text-xs">
                  Subscribe to our newsletter for updates on our work.
                </p>
                <form className="flex flex-col sm:flex-row items-stretch gap-2.5 w-full" onSubmit={handleNewsletterSubmit}>
                  <div className="w-full min-w-0 flex-1 flex flex-col">
                    <input
                      className="w-full bg-white text-on-background border border-white/20 rounded-md px-3.5 py-2.5 text-xs font-body-md focus:outline-none focus:border-accent placeholder:text-secondary"
                      placeholder="Enter your email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError("");
                      }}
                    />
                    {emailError && (
                      <p className="text-accent text-[11px] mt-1 font-medium">{emailError}</p>
                    )}
                  </div>
                  <button
                    className="bg-primary text-white px-4 py-2.5 rounded-md text-xs font-nav-link hover:bg-primary-dark transition-colors flex items-center justify-center gap-1.5 flex-shrink-0 whitespace-nowrap cursor-pointer self-start sm:self-auto shadow-sm"
                    type="submit"
                    aria-label="Subscribe"
                  >
                    <span>Subscribe</span>
                    <span className="material-symbols-outlined text-[14px]">send</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* SINGLE SHARED BOTTOM ROW: COPYRIGHT & PROTOTYPE DISCLAIMER */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="font-body-md text-body-md text-white/80 text-sm">
              © 2026 NGO Website. All rights reserved.
            </p>
            <p className="font-body-md text-body-md text-white/60 text-xs">
              Website prototype • Content and organizational details subject to verification.
            </p>
          </div>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:text-accent hover:border-accent transition-colors bg-navy-light/50 cursor-pointer"
            aria-label="Scroll to top"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_upward</span>
          </button>
        </div>
      </div>

      {/* Reusable Feature Notice Modal */}
      <FeatureNoticeModal notice={notice} onClose={() => setNotice(null)} />
    </footer>
  );
}

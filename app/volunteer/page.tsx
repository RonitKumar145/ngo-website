"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import PrototypeNotice from "@/components/ui/PrototypeNotice";

export default function VolunteerPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showNotice, setShowNotice] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { id, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [id]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [id]: value }));
    }
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: "" }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.interest) {
      newErrors.interest = "Please select an area of interest.";
    }
    if (!formData.consent) {
      newErrors.consent = "You must agree to the privacy policy to submit.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // 1. Reset form state to fresh empty defaults
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      interest: "",
      message: "",
      consent: false,
    });
    setErrors({});

    // 2. Immediately show the Future Implementation Coming Soon notice
    setShowNotice(true);
  };

  return (
    <main>
      {/* 1. Hero Section */}
      <section className="max-w-container-max mx-auto px-gutter pt-6 md:pt-10 pb-section-v-mobile md:pb-section-v-desktop">
        <PrototypeNotice
          variant="banner"
          label="WEBSITE PROTOTYPE"
          message="Volunteer opportunities and registration options are subject to verification by NGO leaders."
          className="mb-8"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <span className="font-label-caps text-label-caps text-primary tracking-widest block mb-4 font-semibold">
              GET INVOLVED
            </span>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background mb-6">
              There Are Many Ways to Help.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
              Share your time, skills or ideas with your community. Every contribution, big or small, creates a ripple effect of positive change.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#volunteer-form"
                className="bg-primary text-white px-6 py-3 rounded-md font-nav-link text-nav-link hover:bg-primary-dark transition-colors inline-flex items-center gap-2 shadow-sm"
              >
                Become a Volunteer
                <span className="material-symbols-outlined text-[18px]" data-icon="arrow_forward">
                  arrow_forward
                </span>
              </a>
              <Link
                href="#contact"
                className="border border-outline text-on-background px-6 py-3 rounded-md font-nav-link text-nav-link hover:bg-surface-variant transition-colors inline-flex items-center gap-2"
              >
                Contact Us
              </Link>
            </div>
          </div>
          <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-divider">
            <img
              className="object-cover w-full h-full"
              alt="Community Members Collaborating"
              data-alt="A documentary style photograph of Indian community members engaging in a collaborative activity outdoors."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoe9-kl9QOXV29FoaNH7w6f6rYr056Y6o8MkhBSX9_k4bPsYkj1jzjhYaa8k8HvySaGymlMPVCWFfGp5PMWlwc8ry4C6Yl3w4-FWVQCLD3TJ9ZZ0M3lB-1_KA-TL9GL50LFHf-TJQ_TjapeBLPt5mpBt8y8ua7faaeuxeO8nrnGhm_XHoHLT7j_c6vGF2rgZHqCQSt9Ms9B7-9TnuT9sK3Bthr1Lvx2tXLIE2v4VSwx55wh2Tqkg6oQA"
            />
          </div>
        </div>
      </section>

      {/* 2. Ways to Contribute */}
      <section className="bg-surface-container-low py-section-v-mobile md:py-section-v-desktop border-y border-divider">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-headline-md text-headline-md text-on-background mb-4">
              Ways to Contribute
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We believe everyone has something valuable to offer. Find the path that aligns with your passions and availability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-surface p-8 border border-divider rounded-lg">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary text-[24px]" data-icon="schedule">
                  schedule
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-background mb-3">
                Give Your Time
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Join our weekend drives, assist in community centers, or help organize local events. Regular or one-time commitments welcome.
              </p>
            </div>
            {/* Card 2 */}
            <div className="bg-surface p-8 border border-divider rounded-lg">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary text-[24px]" data-icon="psychology">
                  psychology
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-background mb-3">
                Share Your Skills
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Are you a teacher, designer, accountant, or carpenter? We often need specialized skills for specific community projects and training sessions.
              </p>
            </div>
            {/* Card 3 */}
            <div className="bg-surface p-8 border border-divider rounded-lg">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary text-[24px]" data-icon="lightbulb">
                  lightbulb
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-background mb-3">
                Bring an Idea
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Have a proposal for a new initiative in your neighborhood? Let&apos;s collaborate. We provide the platform, you provide the spark.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Form Section */}
      <section className="py-section-v-mobile md:py-section-v-desktop max-w-3xl mx-auto px-gutter" id="volunteer-form">
        <div className="text-center mb-12">
          <h2 className="font-headline-md text-headline-md text-on-background mb-4">
            Volunteer With Us
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Fill out the form below and our team will get in touch with you shortly.
          </p>
        </div>

        {showNotice ? (
          <div className="bg-surface p-8 md:p-12 border border-divider rounded-lg text-center space-y-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <span className="material-symbols-outlined text-4xl">volunteer_activism</span>
            </div>
            <span className="font-label-caps text-label-caps text-primary tracking-widest block uppercase text-xs font-semibold">
              VOLUNTEER REGISTRATION
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-background">
              Volunteer Registration Coming Soon
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto leading-relaxed">
              Thank you for your interest in volunteering with us. Volunteer registration is currently part of the website prototype. Online registration will be available in a future update. We appreciate your willingness to contribute to the community.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowNotice(false)}
                className="bg-primary text-white font-nav-link text-nav-link px-6 py-3 rounded-md hover:bg-primary-dark transition-colors cursor-pointer text-xs shadow-sm"
              >
                Got it
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 bg-surface p-8 md:p-12 border border-divider rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block font-label-caps text-label-caps text-on-background" htmlFor="fullName">
                  Full Name <span className="text-error">*</span>
                </label>
                <input
                  className="w-full bg-background border border-divider rounded-md focus:border-primary focus:ring-primary font-body-md text-body-md p-3 text-on-background"
                  id="fullName"
                  placeholder="Your Name"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                />
                {errors.fullName && (
                  <p className="text-error text-xs font-body-md mt-1 font-medium">{errors.fullName}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="block font-label-caps text-label-caps text-on-background" htmlFor="email">
                  Email Address <span className="text-error">*</span>
                </label>
                <input
                  className="w-full bg-background border border-divider rounded-md focus:border-primary focus:ring-primary font-body-md text-body-md p-3 text-on-background"
                  id="email"
                  placeholder="xyz@example.com"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <p className="text-error text-xs font-body-md mt-1 font-medium">{errors.email}</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block font-label-caps text-label-caps text-on-background" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  className="w-full bg-background border border-divider rounded-md focus:border-primary focus:ring-primary font-body-md text-body-md p-3 text-on-background"
                  id="phone"
                  placeholder="+91 **********"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <label className="block font-label-caps text-label-caps text-on-background" htmlFor="interest">
                  Area of Interest <span className="text-error">*</span>
                </label>
                <select
                  className="w-full bg-background border border-divider rounded-md focus:border-primary focus:ring-primary font-body-md text-body-md p-3 text-on-surface-variant"
                  id="interest"
                  value={formData.interest}
                  onChange={handleChange}
                >
                  <option value="">Select an area...</option>
                  <option value="education">Education &amp; Tutoring</option>
                  <option value="health">Health Awareness</option>
                  <option value="events">Event Organization</option>
                  <option value="skills">Skills Training</option>
                  <option value="other">Other</option>
                </select>
                {errors.interest && (
                  <p className="text-error text-xs font-body-md mt-1 font-medium">{errors.interest}</p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <label className="block font-label-caps text-label-caps text-on-background" htmlFor="message">
                Message (Optional)
              </label>
              <textarea
                className="w-full bg-background border border-divider rounded-md focus:border-primary focus:ring-primary font-body-md text-body-md p-3 resize-none text-on-background"
                id="message"
                placeholder="Tell us why you want to volunteer..."
                rows={4}
                value={formData.message}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <input
                  className="mt-1 border-divider rounded text-primary focus:ring-primary bg-background cursor-pointer"
                  id="consent"
                  type="checkbox"
                  checked={formData.consent}
                  onChange={handleChange}
                />
                <label className="font-body-md text-body-md text-on-surface-variant text-sm cursor-pointer" htmlFor="consent">
                  I agree to the privacy terms.
                </label>
              </div>
              {errors.consent && (
                <p className="text-error text-xs font-body-md mt-1 font-medium">{errors.consent}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full md:w-auto bg-primary text-white px-8 py-3.5 rounded-md font-nav-link text-nav-link hover:bg-primary-dark transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              Become a Volunteer
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </form>
        )}
      </section>
    </main>
  );
}

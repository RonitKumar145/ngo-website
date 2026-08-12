"use client";

import { useState, useEffect, FormEvent } from "react";
import { createPortal } from "react-dom";
import { useVolunteer } from "@/components/context/VolunteerContext";

export default function VolunteerModal() {
  const { isModalOpen, closeModal } = useVolunteer();
  const [mounted, setMounted] = useState(false);
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Close modal or notice on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isModalOpen) {
        if (showNotice) {
          setShowNotice(false);
        } else {
          handleCloseEntirely();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, showNotice]);

  if (!mounted || !isModalOpen) return null;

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
      newErrors.consent = "You must agree to the privacy terms.";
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

    /**
     * Future Backend Handoff Point:
     * When connecting to a real API endpoint in future updates (e.g. POST /api/volunteer),
     * replace `setShowNotice(true)` with your async fetch / Server Action call here.
     */
    setShowNotice(true);
  };

  const handleCloseEntirely = () => {
    setShowNotice(false);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      interest: "",
      message: "",
      consent: false,
    });
    setErrors({});
    closeModal();
  };

  return createPortal(
    <div className="fixed top-20 left-0 right-0 bottom-0 z-40 flex items-center justify-center p-4 md:p-6 pointer-events-auto">
      {/**
       * DOM SIBLING ISOLATION ARCHITECTURE:
       * - SIBLING 1: Transparent backdrop layer carrying onClick={handleCloseEntirely}.
       * - SIBLING 2: Modal card container without click handlers.
       * This architectural separation guarantees that interacting with or clicking anywhere inside
       * the form card will NEVER bubble to close the modal.
       */}
      <div
        className="absolute inset-0 bg-transparent"
        onClick={handleCloseEntirely}
        aria-hidden="true"
      />

      {/* SIBLING 2: Modal Card Container */}
      <div className="relative z-50 bg-surface text-on-background border border-divider rounded-xl shadow-2xl max-w-lg w-full p-6 md:p-8 my-auto overflow-y-auto max-h-[calc(100vh-7rem)] animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          type="button"
          onClick={handleCloseEntirely}
          className="absolute top-4 right-4 text-secondary hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container cursor-pointer"
          aria-label="Close volunteer form"
        >
          <span className="material-symbols-outlined text-[22px]">close</span>
        </button>

        {showNotice ? (
          /* Notice View: Displayed immediately upon valid submission */
          <div className="text-center py-4 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <span className="material-symbols-outlined text-3xl">volunteer_activism</span>
            </div>
            <span className="font-label-caps text-label-caps text-primary tracking-widest block uppercase text-xs font-semibold">
              VOLUNTEER REGISTRATION
            </span>
            <h3 id="notice-dialog-title" className="font-headline-sm text-headline-sm text-on-background">
              Volunteer Registration Coming Soon
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm leading-relaxed max-w-sm mx-auto">
              Thank you for your interest in volunteering with us. Volunteer registration is currently part of the website prototype. Online registration will be available in a future update. We appreciate your willingness to contribute to the community.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowNotice(false)}
                className="bg-primary text-white font-nav-link text-nav-link px-6 py-2.5 rounded-md hover:bg-primary-dark transition-colors text-xs cursor-pointer shadow-sm"
              >
                Got it
              </button>
            </div>
          </div>
        ) : (
          /* Form View */
          <div>
            {/* Header */}
            <div className="mb-6 pr-8">
              <span className="font-label-caps text-label-caps text-primary tracking-widest block mb-1 uppercase text-xs font-semibold">
                GET INVOLVED
              </span>
              <h2 id="volunteer-modal-title" className="font-headline-md text-headline-md text-on-background">
                Become a Volunteer
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant text-xs mt-1">
                Share your time, skills or ideas to help us build stronger, more connected communities.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-caps text-label-caps text-on-background text-xs mb-1" htmlFor="fullName">
                    Full Name <span className="text-error">*</span>
                  </label>
                  <input
                    className="w-full bg-background border border-divider rounded-md px-3 py-2 text-xs font-body-md focus:outline-none focus:border-primary text-on-background"
                    id="fullName"
                    placeholder="Your Name"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                  {errors.fullName && (
                    <p className="text-error text-[11px] mt-0.5 font-medium">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block font-label-caps text-label-caps text-on-background text-xs mb-1" htmlFor="email">
                    Email Address <span className="text-error">*</span>
                  </label>
                  <input
                    className="w-full bg-background border border-divider rounded-md px-3 py-2 text-xs font-body-md focus:outline-none focus:border-primary text-on-background"
                    id="email"
                    placeholder="xyz@example.com"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <p className="text-error text-[11px] mt-0.5 font-medium">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-caps text-label-caps text-on-background text-xs mb-1" htmlFor="phone">
                    Phone Number
                  </label>
                  <input
                    className="w-full bg-background border border-divider rounded-md px-3 py-2 text-xs font-body-md focus:outline-none focus:border-primary text-on-background"
                    id="phone"
                    placeholder="+91 **********"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block font-label-caps text-label-caps text-on-background text-xs mb-1" htmlFor="interest">
                    Area of Interest <span className="text-error">*</span>
                  </label>
                  <select
                    className="w-full bg-background border border-divider rounded-md px-3 py-2 text-xs font-body-md focus:outline-none focus:border-primary text-on-surface-variant"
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
                    <p className="text-error text-[11px] mt-0.5 font-medium">{errors.interest}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block font-label-caps text-label-caps text-on-background text-xs mb-1" htmlFor="message">
                  Message (Optional)
                </label>
                <textarea
                  className="w-full bg-background border border-divider rounded-md px-3 py-2 text-xs font-body-md focus:outline-none focus:border-primary resize-none text-on-background"
                  id="message"
                  placeholder="Tell us why you want to volunteer..."
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <div>
                <div className="flex items-start gap-2.5">
                  <input
                    className="mt-0.5 border-divider rounded text-primary focus:ring-primary bg-background cursor-pointer"
                    id="consent"
                    type="checkbox"
                    checked={formData.consent}
                    onChange={handleChange}
                  />
                  <label className="font-body-md text-body-md text-on-surface-variant text-[11px] leading-tight cursor-pointer" htmlFor="consent">
                    I agree to the privacy terms.
                  </label>
                </div>
                {errors.consent && (
                  <p className="text-error text-[11px] mt-0.5 font-medium">{errors.consent}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white font-nav-link text-nav-link py-3 rounded-md hover:bg-primary-dark transition-colors text-sm mt-4 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                Become a Volunteer
              </button>
            </form>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

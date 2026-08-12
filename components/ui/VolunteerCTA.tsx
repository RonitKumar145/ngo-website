"use client";

import { useVolunteer } from "@/components/context/VolunteerContext";

export default function VolunteerCTA() {
  const { isVolunteerSelected, openModal } = useVolunteer();

  return (
    <section className="relative w-full py-section-v-desktop flex items-center justify-center text-center overflow-hidden">
      {/* Background Image (Blurred ONLY) */}
      <img
        alt="Volunteers working"
        className="absolute inset-0 w-full h-full object-cover blur-[8px] scale-105 pointer-events-none"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgqLXXYpwxTWFd-JKuXI1-pYFxklEDKb-JRchIQThxkQREp8nRIGLjVQ7ejxF58lDwBXfHrtWstj9UOp7Nfqv1wJ9omzpsBgBP23Zj3N5qHAYylglSDF4zOXtiXP1yXvjAIN8RsjH-YD0mJ-JFnzctni3ZgDvAHEQG3fJlba-qNfUk4tBX9Cx6BRrq3hQ0UZWNHCmWKy5R2qLA3hE96wtEpWBzkskMcIibC6IU04DY0vRTi7ePPNR6sg"
      />
      {/* Dark Navy Overlay */}
      <div className="absolute inset-0 bg-navy/75"></div>

      {/* Content Block (100% Crisp & Sharp, Unblurred) */}
      <div className="relative z-10 px-gutter max-w-3xl mx-auto">
        <span
          className="material-symbols-outlined text-accent text-5xl mb-6 block transition-all duration-300 drop-shadow-sm"
          style={{
            fontVariationSettings: isVolunteerSelected
              ? "'FILL' 1, 'wght' 600"
              : "'FILL' 0, 'wght' 400",
          }}
        >
          volunteer_activism
        </span>
        <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-white mb-6 drop-shadow-sm font-semibold">
          Ready to make a difference?
        </h2>
        <p className="font-body-lg text-body-lg text-white/90 mb-10 max-w-2xl mx-auto drop-shadow-sm">
          Join our network of dedicated volunteers and help us build stronger, more connected communities.
        </p>
        <button
          type="button"
          onClick={openModal}
          aria-pressed={isVolunteerSelected}
          className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded hover:bg-primary-dark transition-colors font-nav-link text-nav-link cursor-pointer shadow-lg"
        >
          Become a Volunteer
          <span
            className="material-symbols-outlined text-[20px] transition-all duration-300"
            style={{
              fontVariationSettings: isVolunteerSelected
                ? "'FILL' 1, 'wght' 600"
                : "'FILL' 0, 'wght' 400",
            }}
          >
            {isVolunteerSelected ? "favorite" : "arrow_forward"}
          </span>
        </button>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import PrototypeNotice from "@/components/ui/PrototypeNotice";
import { useVolunteer } from "@/components/context/VolunteerContext";

export default function AboutPage() {
  const { openModal } = useVolunteer();

  return (
    <main>
      {/* 1. Hero / Header */}
      <section id="who-we-are" className="scroll-mt-24 max-w-container-max mx-auto px-gutter pt-6 md:pt-10 pb-section-v-mobile md:pb-section-v-desktop">
        <div className="max-w-3xl space-y-6">
          <PrototypeNotice
            variant="banner"
            label="PROTOTYPE STATEMENT"
            message="Final organizational statement and details to be confirmed by verified NGO leadership."
          />
          <p className="font-label-caps text-label-caps text-primary tracking-widest uppercase">
            WHO WE ARE
          </p>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary">
            Driven by Purpose, Rooted in Community
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            We are a dedicated group of community members, organizers, and volunteers working together to solve local challenges and build sustainable opportunities for all.
          </p>
        </div>
      </section>

      {/* 2. Purpose Statement */}
      <section id="our-mission" className="scroll-mt-24 bg-surface-container-low border-y border-divider py-section-v-mobile md:py-section-v-desktop px-gutter">
        <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4">
            <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase block mb-2">
              OUR PURPOSE
            </span>
            <h2 className="font-headline-md text-headline-md text-primary">
              Enabling Action Where It Matters Most
            </h2>
          </div>
          <div className="md:col-span-8 space-y-4">
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Every community holds untapped potential. Our goal is to serve as a catalyst — bringing together resources, local knowledge, and passionate people to create lasting positive change.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We focus on practical, ground-level initiatives: from educational workshops and health drives to skill-building sessions that empower individuals and strengthen families.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="max-w-container-max mx-auto px-gutter py-section-v-mobile md:py-section-v-desktop">
        <div className="mb-12">
          <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase block mb-2">
            HOW WE WORK
          </span>
          <h2 className="font-headline-md text-headline-md text-primary">
            Our Core Values
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 border border-divider rounded bg-surface space-y-4">
            <span className="material-symbols-outlined text-4xl text-primary">groups</span>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              Community Ownership
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We listen first. Every project is designed with and led by community members who understand local needs best.
            </p>
          </div>

          <div className="p-8 border border-divider rounded bg-surface space-y-4">
            <span className="material-symbols-outlined text-4xl text-primary">visibility</span>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              Transparency
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We maintain open communication about our goals, progress, and resource allocation at every step.
            </p>
          </div>

          <div className="p-8 border border-divider rounded bg-surface space-y-4">
            <span className="material-symbols-outlined text-4xl text-primary">all_inclusive</span>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              Inclusivity
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Our programs are open to everyone regardless of background, ensuring equal access to growth opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Impact Approach */}
      <section id="our-approach" className="scroll-mt-24 bg-surface-container-low border-y border-divider py-section-v-mobile md:py-section-v-desktop px-gutter">
        <div className="max-w-container-max mx-auto">
          <div className="mb-12 text-center max-w-2xl mx-auto">
            <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase block mb-2">
              METHODOLOGY
            </span>
            <h2 className="font-headline-md text-headline-md text-primary">
              Our 3-Step Approach
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center space-y-4 p-6">
              <span className="w-12 h-12 rounded-full bg-primary text-on-primary font-headline-sm text-headline-sm flex items-center justify-center">
                1
              </span>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                Identify &amp; Listen
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Conducting community town halls and surveys to understand exact ground-level requirements.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-4 p-6">
              <span className="w-12 h-12 rounded-full bg-primary text-on-primary font-headline-sm text-headline-sm flex items-center justify-center">
                2
              </span>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                Mobilize &amp; Act
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Organizing volunteers, gathering resources, and launching structured local programs.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-4 p-6">
              <span className="w-12 h-12 rounded-full bg-primary text-on-primary font-headline-sm text-headline-sm flex items-center justify-center">
                3
              </span>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                Sustain &amp; Handover
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Training local leaders so initiatives continue thriving independently for the long term.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Team / Community Section */}
      <section id="our-team" className="scroll-mt-24 max-w-container-max mx-auto px-gutter py-section-v-mobile md:py-section-v-desktop">
        <div className="mb-12">
          <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase block mb-2">
            PEOPLE BEHIND THE INITIATIVE
          </span>
          <h2 className="font-headline-md text-headline-md text-primary mb-2">
            Community Leadership
          </h2>
          <p className="font-body-md text-body-md text-secondary text-sm">
            Prototype representation — official committee members to be confirmed.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="border border-divider rounded overflow-hidden bg-surface">
            <div className="h-48 bg-surface-container-high flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-secondary">person</span>
            </div>
            <div className="p-4">
              <h3 className="font-nav-link text-nav-link font-semibold text-primary">
                Organizing Committee
              </h3>
              <p className="font-body-md text-body-md text-secondary text-xs">
                Strategic Planning — Members to be confirmed
              </p>
            </div>
          </div>

          <div className="border border-divider rounded overflow-hidden bg-surface">
            <div className="h-48 bg-surface-container-high flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-secondary">groups</span>
            </div>
            <div className="p-4">
              <h3 className="font-nav-link text-nav-link font-semibold text-primary">
                Field Coordinators
              </h3>
              <p className="font-body-md text-body-md text-secondary text-xs">
                Ground Execution — Members to be confirmed
              </p>
            </div>
          </div>

          <div className="border border-divider rounded overflow-hidden bg-surface">
            <div className="h-48 bg-surface-container-high flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-secondary">school</span>
            </div>
            <div className="p-4">
              <h3 className="font-nav-link text-nav-link font-semibold text-primary">
                Education Mentors
              </h3>
              <p className="font-body-md text-body-md text-secondary text-xs">
                Learning Programs — Mentors to be confirmed
              </p>
            </div>
          </div>

          <div className="border border-divider rounded overflow-hidden bg-surface">
            <div className="h-48 bg-surface-container-high flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-secondary">favorite</span>
            </div>
            <div className="p-4">
              <h3 className="font-nav-link text-nav-link font-semibold text-primary">
                Volunteer Network
              </h3>
              <p className="font-body-md text-body-md text-secondary text-xs">
                Community Outreach — Network open
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Banner */}
      <section className="bg-surface-container-low border-t border-divider py-16 px-gutter text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="font-headline-md text-headline-md text-on-background">
            Want to learn more or get involved?
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Connect with our team to find out how you can contribute to ongoing community initiatives.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={openModal}
              className="bg-primary text-white px-6 py-3 rounded-md font-nav-link text-nav-link hover:bg-primary-dark transition-colors cursor-pointer"
            >
              Volunteer With Us
            </button>
            <Link
              href="#contact"
              className="border border-outline text-on-background px-6 py-3 rounded-md font-nav-link text-nav-link hover:bg-surface-variant transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

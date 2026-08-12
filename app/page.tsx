"use client";

import Link from "next/link";
import ProjectCard from "@/components/ui/ProjectCard";
import VolunteerCTA from "@/components/ui/VolunteerCTA";
import PrototypeNotice from "@/components/ui/PrototypeNotice";
import { projectsData } from "@/data/projects";
import { useVolunteer } from "@/components/context/VolunteerContext";

export default function Home() {
  const homeProjects = projectsData.slice(0, 3);
  const { isVolunteerSelected, openModal } = useVolunteer();

  return (
    <main>
      {/* Hero Section */}
      <section className="pt-6 md:pt-10 pb-section-v-mobile md:pb-section-v-desktop px-gutter max-w-container-max mx-auto">
        <div className="mb-6">
          <PrototypeNotice
            label="WEBSITE PROTOTYPE"
            message="Organizational details and impact information are subject to verification."
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-16">
          <div>
            <p className="font-label-caps text-label-caps text-primary tracking-[0.1em] uppercase mb-4 font-semibold">
              COMMUNITY • PEOPLE • OPPORTUNITY
            </p>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-background mb-6">
              Together, We Can Build Stronger Communities
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl">
              A community-focused nonprofit working to connect people, opportunity and meaningful local action.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/projects"
                className="flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded hover:bg-primary-dark transition-colors font-nav-link text-nav-link shadow-sm"
              >
                Explore Our Work
                <span className="material-symbols-outlined text-[20px]" data-icon="arrow_forward">
                  arrow_forward
                </span>
              </Link>
              <button
                type="button"
                onClick={openModal}
                aria-pressed={isVolunteerSelected}
                className="flex items-center justify-center gap-2 border border-primary text-primary px-8 py-4 rounded hover:bg-primary/5 transition-colors font-nav-link text-nav-link cursor-pointer"
              >
                Volunteer With Us
                <span
                  className="material-symbols-outlined text-[20px] transition-all duration-300"
                  style={{
                    fontVariationSettings: isVolunteerSelected
                      ? "'FILL' 1, 'wght' 600"
                      : "'FILL' 0, 'wght' 400",
                  }}
                  data-icon="favorite_border"
                >
                  {isVolunteerSelected ? "favorite" : "favorite_border"}
                </span>
              </button>
            </div>
          </div>
          <div className="relative h-[400px] lg:h-[600px] w-full">
            <img
              alt="Community Gathering"
              className="absolute inset-0 w-full h-full object-cover rounded-lg border border-divider"
              data-alt="A documentary-style photograph of an Indian community gathering."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtLJaRtU7lDN6Tw25xWBuY-W0oYjCfzSDPl0HeK93WU7Q08re_mqvhzmOX-7kZBg5hht3qztg6gACaMASbEY0gYdaX2fMLaN3zLVwyTgQPsJmugaYBk7y1ZA0c43nqNvhcO1uBNV5vz2Ixkkc1oTBhlP0uCi1jCPeeWKauF-bmzhLw6aLiYO16WDUqHGXn5ObYfpW51kXI_bbOatzwHL5Eahq7s8X-bTvceB8kb9Ga45DK7zmcv0oVaA"
            />
          </div>
        </div>

        {/* 3 Key Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-divider">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-primary" data-icon="group">
                group
              </span>
            </div>
            <div>
              <h3 className="font-nav-link text-nav-link font-semibold text-on-background mb-2">
                People First
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                We put people and their experiences at the center.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-primary" data-icon="handshake">
                handshake
              </span>
            </div>
            <div>
              <h3 className="font-nav-link text-nav-link font-semibold text-on-background mb-2">
                Meaningful Action
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Tangible efforts that solve real community challenges.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-primary" data-icon="lightbulb">
                lightbulb
              </span>
            </div>
            <div>
              <h3 className="font-nav-link text-nav-link font-semibold text-on-background mb-2">
                Long-term Impact
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Building sustainable systems and local leadership.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-section-v-mobile md:py-section-v-desktop px-gutter max-w-container-max mx-auto border-t border-divider">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <p className="font-label-caps text-label-caps text-primary tracking-[0.1em] uppercase mb-2 font-semibold">
              OUR INITIATIVES
            </p>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-background">
              Active Community Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="flex items-center gap-2 text-primary font-nav-link text-nav-link hover:underline font-medium"
          >
            View All Projects
            <span className="material-symbols-outlined text-[18px]" data-icon="arrow_forward">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="space-y-16 md:space-y-24">
          {homeProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} reverse={index % 2 === 1} />
          ))}
        </div>
      </section>

      {/* Shared Volunteer CTA Banner */}
      <VolunteerCTA />
    </main>
  );
}

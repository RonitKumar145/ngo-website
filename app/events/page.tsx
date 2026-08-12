"use client";

import { useState } from "react";
import Link from "next/link";
import EventItem from "@/components/ui/EventItem";
import PrototypeNotice from "@/components/ui/PrototypeNotice";
import FeatureNoticeModal, { NoticeContent } from "@/components/ui/FeatureNoticeModal";
import { eventsData } from "@/data/events";
import { useVolunteer } from "@/components/context/VolunteerContext";

export default function EventsPage() {
  const featuredEvent = eventsData.find((e) => e.isFeatured);
  const upcomingEvents = eventsData.filter((e) => !e.isFeatured);
  const [notice, setNotice] = useState<NoticeContent | null>(null);
  const { openModal } = useVolunteer();

  const handleEventDetails = (title: string) => {
    setNotice({
      title: `${title} — Event Details`,
      subtitle: "PROTOTYPE EVENT",
      message: "Event schedule, venue details, and registration options are currently part of the website prototype and will be confirmed in a future update.",
      actionText: "Got it",
    });
  };

  return (
    <main>
      {/* 1. Hero Section */}
      <section id="activities" className="scroll-mt-24 pt-6 md:pt-10 pb-section-v-mobile md:pb-section-v-desktop px-gutter max-w-container-max mx-auto">
        <PrototypeNotice
          variant="banner"
          label="PROTOTYPE EVENT SCHEDULE"
          message="Illustrative event examples — dates, locations and schedules to be confirmed by verified NGO."
          className="mb-6"
        />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-4">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block">
              GET INVOLVED
            </span>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
              Community Events &amp; Activities
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              We regularly organize workshops, awareness drives, and community gatherings. Find out how you can participate or support local initiatives.
            </p>
          </div>
          <div className="md:col-span-6 flex justify-end">
            <div className="border border-divider rounded-lg p-6 bg-surface-container-low max-w-md w-full">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">
                event_available
              </span>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
                Open Opportunities
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                All events are open to local residents and volunteers. No prior experience is required — just a willingness to contribute.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Upcoming Event */}
      {featuredEvent && (
        <section id="past" className="scroll-mt-24 py-section-v-mobile md:py-section-v-desktop px-gutter bg-surface-container-low border-y border-divider">
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest block">
                FEATURED ACTIVITY
              </span>
              <span className="font-label-caps text-xs text-secondary border border-divider bg-surface px-2.5 py-1 rounded uppercase">
                PROTOTYPE EVENT
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7">
                <img
                  className="w-full h-[350px] md:h-[450px] object-cover rounded-lg border border-divider"
                  alt={featuredEvent.title}
                  src={featuredEvent.image}
                />
              </div>
              <div className="md:col-span-5 space-y-4">
                <span className="font-label-caps text-label-caps text-secondary px-3 py-1 border border-divider rounded-full inline-block">
                  {featuredEvent.category}
                </span>
                <h2 className="font-headline-md text-headline-md text-primary">
                  {featuredEvent.title}
                </h2>
                <div className="space-y-2 text-sm text-on-surface-variant">
                  <p className="flex items-center gap-2 font-body-md">
                    <span className="material-symbols-outlined text-primary text-lg">calendar_month</span>
                    {featuredEvent.date} (Date to be confirmed)
                  </p>
                  <p className="flex items-center gap-2 font-body-md">
                    <span className="material-symbols-outlined text-primary text-lg">location_on</span>
                    {featuredEvent.location} (Venue to be confirmed)
                  </p>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant pt-2">
                  {featuredEvent.description}
                </p>
                <div className="pt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={openModal}
                    className="inline-flex items-center gap-2 bg-primary text-white font-nav-link text-nav-link px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors cursor-pointer"
                  >
                    Join as Volunteer
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEventDetails(featuredEvent.title)}
                    className="inline-flex items-center gap-2 border border-primary text-primary font-nav-link text-nav-link px-6 py-3 rounded-lg hover:bg-primary/5 transition-colors cursor-pointer"
                  >
                    Event Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Upcoming Events List */}
      <section id="upcoming" className="scroll-mt-24 py-section-v-mobile md:py-section-v-desktop px-gutter max-w-container-max mx-auto">
        <div className="mb-12">
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-2">
            SCHEDULE
          </span>
          <h2 className="font-headline-md text-headline-md text-primary">
            Upcoming Community Gatherings
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6">
          {upcomingEvents.map((event) => (
            <EventItem
              key={event.id}
              event={event}
              onDetailsClick={(title) => handleEventDetails(title)}
            />
          ))}
        </div>
      </section>

      {/* 4. Final CTA Section */}
      <section className="py-section-v-mobile md:py-section-v-desktop px-gutter bg-surface-container-high text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="font-headline-md text-headline-md text-on-background mb-6">
            Want to be part of future activities?
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-10">
            Find a way to participate, volunteer or simply learn more about the community work being presented here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={openModal}
              className="bg-primary text-white font-nav-link text-nav-link px-8 py-3 rounded-lg hover:bg-primary-dark transition-colors w-full sm:w-auto text-center cursor-pointer shadow-sm"
            >
              Volunteer With Us
            </button>
            <Link
              href="#contact"
              className="border border-primary text-primary font-nav-link text-nav-link px-8 py-3 rounded-lg hover:bg-primary/5 transition-colors w-full sm:w-auto text-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Reusable Feature Notice Modal for event details */}
      <FeatureNoticeModal notice={notice} onClose={() => setNotice(null)} />
    </main>
  );
}

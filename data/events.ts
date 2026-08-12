/**
 * Event Data Schema & Prototype Schedule
 * Future developers: Update event objects or integrate with a calendar/events API endpoint
 * (e.g. POST /api/events or CMS feed) when connecting real-time event booking.
 */
export interface EventItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  location?: string;
  description: string;
  image?: string;
  isFeatured?: boolean;
}

export const eventsData: EventItem[] = [
  {
    id: "community-awareness-workshop",
    slug: "community-awareness-workshop",
    title: "Community Awareness Workshop",
    date: "14 SEP 2026",
    category: "FEATURED",
    location: "Community Venue",
    description:
      "A prototype community workshop centered around discussion, awareness and local participation.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDrzUoHSzJDlL4Rk5fjMi32eAJXpD5q3f3PihewAyo9YijoHi4mjXj7EOKCssuA89tEXXNM7P6Q0Drc5t7ryHhcq3MwSO4cYEj0xgPqo_2qi6D0b18IHcSiuWNT0sP-341JtWP4ilBTdVKOujIrOG5YmvltcLdNKMvlofjzofWD2CrlN7Bc4SauzAQzVy33nOK_R_fgWeSDa5tRmyozHozN_mTV62WjoY48uk6P-H8No5CxRorJKUKIcA",
    isFeatured: true,
  },
  {
    id: "volunteer-orientation",
    slug: "volunteer-orientation",
    title: "Volunteer Orientation",
    date: "28 SEP 2026",
    category: "Community Session",
    description: "An introductory session for volunteers looking to get involved.",
  },
  {
    id: "skills-sharing-session",
    slug: "skills-sharing-session",
    title: "Skills Sharing Session",
    date: "10 OCT 2026",
    category: "Learning & Participation",
    description:
      "A prototype session focused on sharing practical knowledge and ideas.",
  },
  {
    id: "community-meet-up",
    slug: "community-meet-up",
    title: "Community Meet-Up",
    date: "24 OCT 2026",
    category: "Community Gathering",
    description:
      "A community-focused gathering designed around conversation and participation.",
  },
];

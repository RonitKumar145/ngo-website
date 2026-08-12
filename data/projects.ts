/**
 * Project Data Schema & Prototype Dataset
 * Future developers: Modify or extend this array when adding new community initiatives,
 * or replace `projectsData` with a CMS / database fetch (e.g. Prisma, Sanity, or REST API)
 * when connecting backend infrastructure.
 */
export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  tags?: string[];
}

export const projectsData: Project[] = [
  {
    id: "womens-craft-collective",
    slug: "womens-craft-collective",
    title: "Women's Craft Collective",
    category: "LIVELIHOOD INITIATIVE",
    description:
      "By providing training and resources, we've helped establish a cooperative that empowers local women to turn traditional craft skills into sustainable income. The collective now supports dozens of families and fosters financial independence.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDOVAq6V7sxyMvKvBaxATdTTO1iX-3iGWKlNH-OL4fnq5_YkgLN_LcumDggczbgSaKr24LD2ycHmwRSXpBswEeTRPjmEQtgveL7Toph8xfyJIQbcBIhI38itJ23KG9QZlhnZuZ6jMgwEzWKrYus1zRA6c5YpNK__FbRRiLs6KxBwWkgz3esifhRn8kGHLW1z_hYaY1a4X2n5cLa9iboUSjXlpVhpSo177JVLi0RBBzPtJQlDOrZ2inlVQ",
    imageAlt: "Women working together",
  },
  {
    id: "after-school-learning-hubs",
    slug: "after-school-learning-hubs",
    title: "After-School Learning Hubs",
    category: "EDUCATION ACCESS",
    description:
      "We transform community spaces into safe, engaging learning environments for children after school hours. These hubs provide tutoring, mentorship, and a quiet place to study, ensuring every child has the opportunity to succeed academically.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA9rHMO2HJQkJZFvdHFGI0KpWHZxi44JBlQUvZ7Cx2L2pmRoaKi7KPkMtp0vG7tvoyb1P5J61h7qfM2Hl2M8ZN4NLYQzekri4Ds8e2YBGUqRiFBWAzPXIv56Xv4pS0LYvm1PbZMtnpvITI0GNC6yTWL_F82fkLdreYJnNrARPWxOeaKjtHOIA1UjkzWRY81M9JNg2gCDT2-IdAP6n8wCacPcJ7yQtSIZJ3zQQUzzDMpNDSzFQbesLdalw",
    imageAlt: "Children studying",
  },
  {
    id: "neighborhood-health-outreach",
    slug: "neighborhood-health-outreach",
    title: "Neighborhood Health Outreach",
    category: "HEALTH & WELLBEING",
    description:
      "Our outreach programs focus on preventive care and health education. We coordinate with local health professionals to organize regular check-ups and workshops, making essential health information accessible to everyone in the community.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBCdqGyXf219dv-6UNFJsT5L9nUDTnIbuWfEu-VAKQLs-8D3zMYy8rmexcRGRveap0xOyIi-65Eqz5g14jsRomqfnzvB_4zzRN2oQs0A31duILJcWYsbvGBG6l9h9P3Hyi7hbrr0Bs7Yk2cP4q4Bk-RTl5LHbanrxvfhZGNq8Uzj8ZvaKMWq_ARTJM6HU-vVvGOYD3PFCh5iO8H7G3yhk-i5N5y39aCkWlfe5nFfJ5NDLXe_RzVjXMs2w",
    imageAlt: "Community health initiative",
  },
  {
    id: "community-learning-initiative",
    slug: "community-learning-initiative",
    title: "Community Learning Initiative",
    category: "Community",
    tags: ["Community Development", "Local Initiative"],
    description:
      "A prototype example of a community-focused learning initiative designed around access, participation and practical opportunity. We work closely with local educators to establish spaces that serve both children and adults.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuABAqKNAWhp7oGwVfMv-fY58UaKKU7XW0Gmjdkw5mmQCFV9E0L1wEzwFwt5QIKCxkdtc0VKHSS1jYmmn9b-YEeqCUBgTyRHD1Q8uZHu-bjdJj1wFy9SCkEHqxW-1-bv6WZYjF3JQBWPKIRqHaJB904rzy2OfqDCVI0XWQXVcQuG3mLcBmT2Ga7-IJVttL_l79eFmJ_b8XrsMVfkMcmCRWsK5g-NrswwoI9MhVjrYYR6n2uRPXpnIN0sQQ",
    imageAlt: "Community learning environment",
  },
  {
    id: "local-health-awareness-drive",
    slug: "local-health-awareness-drive",
    title: "Local Health Awareness Drive",
    category: "Health",
    description:
      "Bringing essential health information and basic screening to underserved areas, focusing on preventative care and maternal health through local community health workers.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDu7SkgR1jbqsoabmj0bAlalJ_DoeHfp3aeNtc0tSD2q7QbgoZjSetU_RURvkQzW4-cSZj9bJNDSl05SHkpUGYha0PPPV6A1ZTfZzTpw60BR87_zuviHVCLhNGJ01V9KySDLWkxi-etWafPSG0S3-Gozjti1RWiuzH7ZrN2qK1nxZP1ZlCXa8SFU7DoTPQy93as2E7219Cnam78q6oVHOxsRSk-GgLeQHy6inkDuf7CnMjBeBBhuC0f8w",
    imageAlt: "Local health awareness drive",
  },
];

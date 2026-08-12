"use client";

import { useState } from "react";
import Link from "next/link";
import PrototypeNotice from "@/components/ui/PrototypeNotice";
import FeatureNoticeModal, { NoticeContent } from "@/components/ui/FeatureNoticeModal";
import { useVolunteer } from "@/components/context/VolunteerContext";

interface ProjectItem {
  id: string;
  title: string;
  categoryTag: string;
  categoryGroup: string;
  description: string;
  image: string;
  imageAlt: string;
  tags?: string[];
  isFeatured?: boolean;
}

const allProjects: ProjectItem[] = [
  {
    id: "community-learning-initiative",
    title: "Community Learning Initiative",
    categoryTag: "Community Development",
    categoryGroup: "Community",
    tags: ["PROTOTYPE INITIATIVE", "Community Development"],
    description:
      "A prototype example of a community-focused learning initiative designed around access, participation and practical opportunity. We work closely with local educators to establish spaces that serve both children and adults.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuABAqKNAWhp7oGwVfMv-fY58UaKKU7XW0Gmjdkw5mmQCFV9E0L1wEzwFwt5QIKCxkdtc0VKHSS1jYmmn9b-YEeqCUBgTyRHD1Q8uZHu-bjdJj1wFy9SCkEHqxW-1-bv6WZYjF3JQBWPKIRqHaJB904rzy2OfqDCVI0XWQXVcQuG3mLcBmT2Ga7-IJVttL_l79eFmJ_b8XrsMVfkMcmCRWsK5g-NrswwoI9MhVjrYYR6n2uRPXpnIN0sQQ",
    imageAlt: "Community learning environment",
    isFeatured: true,
  },
  {
    id: "local-health-awareness-drive",
    title: "Local Health Awareness Drive",
    categoryTag: "Health",
    categoryGroup: "Health",
    description:
      "Bringing essential health information and basic screening to underserved areas, focusing on preventative care and maternal health through local community health workers.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDu7SkgR1jbqsoabmj0bAlalJ_DoeHfp3aeNtc0tSD2q7QbgoZjSetU_RURvkQzW4-cSZj9bJNDSl05SHkpUGYha0PPPV6A1ZTfZzTpw60BR87_zuviHVCLhNGJ01V9KySDLWkxi-etWafPSG0S3-Gozjti1RWiuzH7ZrN2qK1nxZP1ZlCXa8SFU7DoTPQy93as2E7219Cnam78q6oVHOxsRSk-GgLeQHy6inkDuf7CnMjBeBBhuC0f8w",
    imageAlt: "Local health awareness drive",
  },
  {
    id: "skills-opportunity-program",
    title: "Skills & Opportunity Program",
    categoryTag: "Skills & Opportunity",
    categoryGroup: "Skills",
    description:
      "Equipping young adults with vocational skills and basic financial literacy to improve employability and support micro-entrepreneurship within the local economy.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAhBLEZDWnv-GwA0hoT1yH3vB4XGgaHnTFJnlGb0KpY0dIy6UxNRmfAqz6AAVF4_4M47s5pFwozfpWmXrT60UJh_C9_Cc9gPfM_dyb2jioF503WavWiow8F_yqh2V2oYxmye9TcrBAIxtKMLzYVPPNqUSZIX2IBBQJoQzJYRxFlXGfh_017PnDzM57cmmHOS4_kNnI_bsr4i-QJm8qW-vIXYozxbuITsP_QtCFEhsxcGQVFyazge4_PbQ",
    imageAlt: "Skills training workshop",
  },
  {
    id: "community-support-initiative",
    title: "Community Support Initiative",
    categoryTag: "Community",
    categoryGroup: "Community",
    description:
      "Establishing localized support networks that provide emergency assistance, resource sharing, and communal spaces for dialogue and collective decision-making.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCLxWDIVfWkG4RK29nKmFW0SfybEGERb4BYEmYxGUoW3kE0O5IOz34I6pCPZVO9oeVA7bE2k6krNfEY6iCi04YnquD2rj4KLpQ8MWg8xWxdKAOwOFNb11ceCmWncP97Z0jOPGl6LDSgemN_DX_L7y1ird3w8XELBUkUkwKgd8vydFiUswyNHEcG5hLk79FP_52bTXSUpUUyfmmRGkpaq7co9KLZ8V5degB8s1eURgxarpeyS5piyDrG5A",
    imageAlt: "Community support initiative",
  },
];

const categories = ["All", "Education", "Community", "Health", "Skills"];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [notice, setNotice] = useState<NoticeContent | null>(null);
  const { openModal } = useVolunteer();

  const featuredProject = allProjects.find((p) => p.isFeatured);
  const collectionProjects = allProjects.filter((p) => !p.isFeatured);

  const filteredCollection =
    selectedCategory === "All"
      ? collectionProjects
      : collectionProjects.filter(
          (p) =>
            p.categoryGroup.toLowerCase() === selectedCategory.toLowerCase() ||
            p.categoryTag.toLowerCase().includes(selectedCategory.toLowerCase())
        );

  const handleProjectDetailClick = (projectTitle: string) => {
    setNotice({
      title: `${projectTitle} — Details`,
      subtitle: "PROTOTYPE INITIATIVE",
      message: "Detailed project documentation and verified impact metrics are currently being prepared and will be published in a future update.",
      actionText: "Got it",
    });
  };

  return (
    <main>
      {/* 1. Intro Section */}
      <section className="pt-6 md:pt-10 pb-8 md:pb-16 px-gutter max-w-container-max mx-auto">
        <div className="max-w-3xl">
          <PrototypeNotice
            variant="banner"
            label="PROTOTYPE INITIATIVE"
            message="Illustrative project examples — final project details and metrics to be confirmed by verified NGO."
            className="mb-6"
          />
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-4">
            Our Work
          </span>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6">
            Projects That Start With People.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            We believe in localized, practical interventions. Our work spans education, healthcare, and skills development, always rooted in the specific needs of the communities we partner with.
          </p>
        </div>
      </section>

      {/* 2. Category Filter */}
      <section className="px-gutter max-w-container-max mx-auto mb-16 md:mb-24">
        <div className="border-b border-divider pb-4 flex overflow-x-auto gap-8">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-nav-link text-nav-link pb-4 -mb-[18px] whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "text-primary font-bold border-b-2 border-primary"
                    : "text-secondary font-medium hover:text-primary"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Project (Asymmetric) */}
      {featuredProject && (
        <section className="px-gutter max-w-container-max mx-auto mb-section-v-mobile md:mb-section-v-desktop">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className="md:col-span-7 order-2 md:order-1">
              <img
                className="w-full h-[400px] md:h-[600px] object-cover rounded-sm border border-divider"
                alt={featuredProject.imageAlt}
                src={featuredProject.image}
              />
            </div>
            <div className="md:col-span-5 order-1 md:order-2">
              <div className="flex flex-wrap gap-2 mb-4">
                {featuredProject.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="font-label-caps text-label-caps text-secondary px-2 py-1 border border-divider rounded-sm text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="font-headline-md text-headline-md text-primary mb-6">
                {featuredProject.title}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 leading-relaxed">
                {featuredProject.description}
              </p>
              <button
                type="button"
                onClick={() => handleProjectDetailClick(featuredProject.title)}
                className="inline-flex items-center gap-2 font-nav-link text-nav-link text-primary font-medium hover:opacity-80 transition-opacity group cursor-pointer"
              >
                View Project Details
                <span
                  className="material-symbols-outlined transition-transform group-hover:translate-x-1"
                  data-icon="arrow_forward"
                >
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 4. Filtered Collection Grid */}
      <section className="px-gutter max-w-container-max mx-auto pb-section-v-mobile md:pb-section-v-desktop border-b border-divider">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {filteredCollection.map((project) => (
            <div key={project.id} id={project.id} className="scroll-mt-24 space-y-4">
              <div className="relative h-64 w-full overflow-hidden rounded-sm border border-divider">
                <img
                  className="w-full h-full object-cover"
                  alt={project.imageAlt}
                  src={project.image}
                />
              </div>
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-label-caps text-label-caps text-primary tracking-wider uppercase block">
                    {project.categoryTag}
                  </span>
                  <span className="font-label-caps text-[10px] text-secondary border border-divider px-1.5 py-0.5 rounded uppercase">
                    PROTOTYPE
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-background mb-2">
                  {project.title}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm line-clamp-3 leading-relaxed mb-3">
                  {project.description}
                </p>
                <button
                  type="button"
                  onClick={() => handleProjectDetailClick(project.title)}
                  className="text-xs font-nav-link text-primary hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Learn More
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Volunteer CTA Banner */}
      <section className="bg-surface-container-low py-16 px-gutter text-center border-t border-divider">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="font-headline-md text-headline-md text-on-background">
            Want to collaborate on a project?
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Join us as a volunteer or partner with us to bring meaningful initiatives to your local neighborhood.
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

      {/* Reusable Feature Notice Modal for project detail links */}
      <FeatureNoticeModal notice={notice} onClose={() => setNotice(null)} />
    </main>
  );
}

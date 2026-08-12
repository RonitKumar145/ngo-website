"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useVolunteer } from "@/components/context/VolunteerContext";

interface SubItem {
  name: string;
  href: string;
}

interface NavItem {
  name: string;
  href: string;
  subItems?: SubItem[];
}

const navLinks: NavItem[] = [
  { name: "Home", href: "/" },
  {
    name: "About",
    href: "/about",
    subItems: [
      { name: "Who We Are", href: "/about#who-we-are" },
      { name: "Our Mission", href: "/about#our-mission" },
      { name: "Our Approach", href: "/about#our-approach" },
      { name: "Our Team", href: "/about#our-team" },
    ],
  },
  {
    name: "Projects",
    href: "/projects",
    subItems: [
      { name: "Our Work", href: "/projects" },
      { name: "Education & Opportunity", href: "/projects#community-learning-initiative" },
      { name: "Community Support", href: "/projects#community-support-initiative" },
      { name: "Health & Awareness", href: "/projects#local-health-awareness-drive" },
      { name: "Skills & Opportunity", href: "/projects#skills-opportunity-program" },
    ],
  },
  {
    name: "Events",
    href: "/events",
    subItems: [
      { name: "Upcoming Events", href: "/events#upcoming" },
      { name: "Past Events", href: "/events#past" },
      { name: "Activities", href: "/events#activities" },
    ],
  },
  { name: "Volunteer", href: "/volunteer" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const { isVolunteerSelected, openModal } = useVolunteer();

  const toggleMobileSubmenu = (name: string) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <nav className="bg-navy text-white border-b border-white/10 sticky top-0 z-50 shadow-md">
      <div className="flex justify-between items-center w-full px-gutter max-w-container-max mx-auto h-20">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="font-headline-sm text-headline-sm font-semibold text-white">
            NGO Website
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8 items-center h-full">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && !link.href.startsWith("#") && pathname.startsWith(link.href));

            const baseLinkClasses = `font-nav-link text-nav-link transition-colors duration-200 h-full inline-flex items-center border-b-2 leading-none ${
              isActive
                ? "text-accent font-bold border-accent"
                : "text-white/90 font-medium border-transparent hover:text-accent"
            }`;

            if (link.subItems) {
              return (
                <div key={link.href} className="relative group h-full flex items-center">
                  <Link href={link.href} className={`${baseLinkClasses} gap-1`}>
                    <span>{link.name}</span>
                    <span className="material-symbols-outlined text-[18px] leading-none transition-transform duration-200 group-hover:rotate-180 select-none text-white/80 group-hover:text-accent">
                      expand_more
                    </span>
                  </Link>

                  {/* Dropdown Panel (Deep Navy with Gold Hover) */}
                  <div className="absolute top-full left-0 w-56 bg-navy border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 py-2">
                    {link.subItems.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        className="block px-4 py-2 text-white/90 font-medium hover:text-accent hover:bg-navy-light/60 transition-colors font-nav-link text-sm"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link key={link.href} href={link.href} className={baseLinkClasses}>
                <span>{link.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={openModal}
            aria-pressed={isVolunteerSelected}
            className="hidden md:flex items-center gap-2 bg-primary text-white px-6 py-3 rounded hover:bg-primary-dark transition-colors font-nav-link text-nav-link cursor-pointer shadow-md"
          >
            Volunteer With Us
            <span
              className={`material-symbols-outlined text-[20px] leading-none transition-all duration-300 ${
                isVolunteerSelected ? "scale-110" : ""
              }`}
              style={{
                fontVariationSettings: isVolunteerSelected
                  ? "'FILL' 1, 'wght' 600"
                  : "'FILL' 0, 'wght' 400",
              }}
              data-icon="favorite"
            >
              favorite
            </span>
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white hover:text-accent p-2 focus:outline-none cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined leading-none" data-icon={isMobileMenuOpen ? "close" : "menu"}>
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (Deep Navy) */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-navy text-white border-b border-white/10 px-gutter py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && !link.href.startsWith("#") && pathname.startsWith(link.href));

              if (link.subItems) {
                const isExpanded = !!mobileExpanded[link.name];
                return (
                  <div key={link.href} className="flex flex-col">
                    <div className="flex items-center justify-between py-2">
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`font-nav-link text-nav-link text-lg ${
                          isActive ? "text-accent font-bold" : "text-white/90 font-medium hover:text-accent"
                        }`}
                      >
                        {link.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleMobileSubmenu(link.name)}
                        className="p-1 text-white/70 hover:text-accent focus:outline-none cursor-pointer"
                        aria-label={`Toggle ${link.name} submenu`}
                      >
                        <span
                          className={`material-symbols-outlined text-[22px] transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        >
                          expand_more
                        </span>
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="pl-4 border-l-2 border-white/20 space-y-2 py-2">
                        {link.subItems.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block font-nav-link text-nav-link text-base text-white/80 hover:text-accent py-1"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-nav-link text-nav-link py-2 text-lg ${
                    isActive ? "text-accent font-bold" : "text-white/90 font-medium hover:text-accent"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                openModal();
                setIsMobileMenuOpen(false);
              }}
              aria-pressed={isVolunteerSelected}
              className="flex items-center justify-center gap-2 bg-primary text-white w-full py-3 rounded font-nav-link text-nav-link cursor-pointer hover:bg-primary-dark transition-colors shadow-md"
            >
              Volunteer With Us
              <span
                className={`material-symbols-outlined text-[20px] leading-none transition-all duration-300 ${
                  isVolunteerSelected ? "scale-110" : ""
                }`}
                style={{
                  fontVariationSettings: isVolunteerSelected
                    ? "'FILL' 1, 'wght' 600"
                    : "'FILL' 0, 'wght' 400",
                }}
              >
                favorite
              </span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

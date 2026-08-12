"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import VolunteerModal from "@/components/ui/VolunteerModal";

/**
 * Volunteer Context State Interface
 * Future developers: Use `useVolunteer()` hook in any component or button to trigger
 * the global volunteer modal (`openModal()`) or check if the volunteer heart state is active (`isVolunteerSelected`).
 */
interface VolunteerContextType {
  isVolunteerSelected: boolean;
  isModalOpen: boolean;
  selectVolunteer: () => void;
  toggleVolunteer: () => void;
  openModal: () => void;
  closeModal: () => void;
}

const VolunteerContext = createContext<VolunteerContextType | undefined>(undefined);

const STORAGE_KEY = "ngo_volunteer_selected";

export function VolunteerProvider({ children }: { children: React.ReactNode }) {
  const [isVolunteerSelected, setIsVolunteerSelected] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const pathname = usePathname();

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "true") {
        setIsVolunteerSelected(true);
      }
    } catch {
      // Handle private browsing or disabled localStorage gracefully
    }
  }, []);

  /**
   * Auto-close modal and reset volunteer heart indicator whenever the route/pathname changes
   * to ensure modal overlays never persist accidentally across page transitions.
   */
  useEffect(() => {
    setIsModalOpen(false);
    setIsVolunteerSelected(false);
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
  }, [pathname]);

  const selectVolunteer = () => {
    setIsVolunteerSelected(true);
    setIsModalOpen(true);
    if (typeof document !== "undefined") {
      document.body.style.overflow = "hidden";
    }
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Handle storage errors safely
    }
  };

  const openModal = () => {
    selectVolunteer();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsVolunteerSelected(false);
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Handle storage errors safely
    }
  };

  const toggleVolunteer = () => {
    if (isModalOpen) {
      closeModal();
    } else {
      openModal();
    }
  };

  return (
    <VolunteerContext.Provider
      value={{
        isVolunteerSelected,
        isModalOpen,
        selectVolunteer,
        toggleVolunteer,
        openModal,
        closeModal,
      }}
    >
      {children}
      {/* Global Volunteer Modal rendered via React Portal in document.body */}
      <VolunteerModal />
    </VolunteerContext.Provider>
  );
}

export function useVolunteer() {
  const context = useContext(VolunteerContext);
  if (!context) {
    throw new Error("useVolunteer must be used within a VolunteerProvider");
  }
  return context;
}

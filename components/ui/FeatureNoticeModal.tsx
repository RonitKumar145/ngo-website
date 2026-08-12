"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/**
 * NoticeContent Interface & FeatureNoticeModal Component
 * Future developers: Use this reusable portal modal to inform visitors about
 * unimplemented frontend prototype features (e.g. social channel links, newsletter signup,
 * FAQ pages, project/event details) to gracefully manage expectations without 404 errors.
 */
export interface NoticeContent {
  title: string;
  subtitle?: string;
  message: string;
  actionText?: string;
  onAction?: () => void;
}

interface FeatureNoticeModalProps {
  notice: NoticeContent | null;
  onClose: () => void;
}

export default function FeatureNoticeModal({ notice, onClose }: FeatureNoticeModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && notice) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [notice, onClose]);

  if (!mounted || !notice) return null;

  return createPortal(
    <>
      <div
        className="fixed top-20 left-0 right-0 bottom-0 z-40 bg-transparent pointer-events-auto"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed top-20 left-0 right-0 bottom-0 z-60 pointer-events-none overflow-y-auto p-4 flex items-center justify-center">
        <div
          className="pointer-events-auto bg-surface text-on-background border border-divider rounded-xl shadow-2xl max-w-md w-full p-6 md:p-8 relative my-auto animate-in fade-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-labelledby="notice-modal-title"
          aria-modal="true"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-secondary hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container"
            aria-label="Close notice"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>

          <div className="text-center py-2 space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <span className="material-symbols-outlined text-2xl">info</span>
            </div>
            {notice.subtitle && (
              <span className="font-label-caps text-label-caps text-primary tracking-widest block uppercase text-xs font-semibold">
                {notice.subtitle}
              </span>
            )}
            <h3 id="notice-modal-title" className="font-headline-sm text-headline-sm text-on-background">
              {notice.title}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm leading-relaxed max-w-xs mx-auto">
              {notice.message}
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={() => {
                  if (notice.onAction) notice.onAction();
                  onClose();
                }}
                className="bg-primary text-white font-nav-link text-nav-link px-6 py-2.5 rounded-md hover:bg-primary-dark transition-colors text-xs cursor-pointer shadow-sm"
              >
                {notice.actionText || "Got it"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}

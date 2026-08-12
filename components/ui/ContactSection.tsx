/**
 * ContactSection Component
 * Future developers: Contact functionality is intentionally built as an in-page anchor section (`#contact`)
 * integrated into the unified bottom Contact + Footer block. Do NOT create a dedicated `/contact` page route.
 * When real NGO contact info is verified, update the location, email, and phone strings below.
 */
export default function ContactSection() {
  return (
    <div id="contact" className="scroll-mt-24 flex flex-col justify-start gap-8 h-full bg-surface">
      {/* Header */}
      <div>
        <span className="font-label-caps text-label-caps text-primary tracking-widest block mb-2 uppercase font-semibold">
          CONTACT
        </span>
        <h2 className="font-headline-md text-headline-md text-on-background mb-2">
          Let&apos;s Start a Conversation.
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-3">
          Have a question, an idea or simply want to know more?
        </p>
        <p className="font-body-md text-body-md text-secondary text-xs italic">
          Official contact details will be added after verification.
        </p>
      </div>

      {/* Contact Information 3-Column Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Location */}
        <div className="flex flex-col items-start gap-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
            <span className="material-symbols-outlined text-[20px]">location_on</span>
          </div>
          <div>
            <h4 className="font-label-caps text-label-caps text-secondary uppercase mb-1">
              Location
            </h4>
            <p className="font-body-md text-body-md text-on-background text-sm leading-snug">
              Community organization / Location to be confirmed
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col items-start gap-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
            <span className="material-symbols-outlined text-[20px]">mail</span>
          </div>
          <div>
            <h4 className="font-label-caps text-label-caps text-secondary uppercase mb-1">
              Email
            </h4>
            <p className="font-body-md text-body-md text-on-background text-sm leading-snug">
              Official email to be confirmed
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex flex-col items-start gap-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
            <span className="material-symbols-outlined text-[20px]">call</span>
          </div>
          <div>
            <h4 className="font-label-caps text-label-caps text-secondary uppercase mb-1">
              Phone
            </h4>
            <p className="font-body-md text-body-md text-on-background text-sm leading-snug">
              Official phone number to be confirmed
            </p>
          </div>
        </div>
      </div>

      {/* Purpose Categories 3-Column Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-divider">
        {/* General Questions */}
        <div className="flex flex-col items-start">
          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent-dark mb-2">
            <span className="material-symbols-outlined text-[18px]">help_outline</span>
          </div>
          <h4 className="font-nav-link text-nav-link text-sm font-semibold text-on-background mb-1">
            General Questions
          </h4>
          <p className="font-body-md text-body-md text-on-surface-variant text-xs leading-relaxed">
            Inquiries regarding community activities or general information.
          </p>
        </div>

        {/* Volunteering */}
        <div className="flex flex-col items-start">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
            <span className="material-symbols-outlined text-[18px]">volunteer_activism</span>
          </div>
          <h4 className="font-nav-link text-nav-link text-sm font-semibold text-on-background mb-1">
            Volunteering
          </h4>
          <p className="font-body-md text-body-md text-on-surface-variant text-xs leading-relaxed">
            Questions about how to get involved or join local drives.
          </p>
        </div>

        {/* Partnerships */}
        <div className="flex flex-col items-start">
          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent-dark mb-2">
            <span className="material-symbols-outlined text-[18px]">handshake</span>
          </div>
          <h4 className="font-nav-link text-nav-link text-sm font-semibold text-on-background mb-1">
            Partnerships
          </h4>
          <p className="font-body-md text-body-md text-on-surface-variant text-xs leading-relaxed">
            Collaborating on community initiatives and local support.
          </p>
        </div>
      </div>
    </div>
  );
}

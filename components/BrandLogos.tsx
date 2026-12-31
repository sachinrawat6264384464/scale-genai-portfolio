import React from "react";

export function ScaleLogoMark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 3h18v18L13.5 13.5H19V5H5v14h7.5v2H3V3zm5.5 5.5H15v6.5L8.5 8.5z" />
    </svg>
  );
}

export function ScaleWordmark({
  light = false,
  showText = true,
}: {
  light?: boolean;
  showText?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 select-none ${
        light ? "text-black" : "text-white"
      }`}
    >
      <ScaleLogoMark className="w-[18px] h-[18px]" />
      {showText && (
        <span className="text-[19px] font-medium tracking-[-0.04em] leading-none">
          scale
        </span>
      )}
    </span>
  );
}

function RocketCompaniesLogo() {
  return (
    <div className="inline-flex items-center gap-1.5 opacity-60 hover:opacity-90 transition-opacity">
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M12 3a9 9 0 0 0-9 9h4a5 5 0 0 1 10 0v6h4v-6a9 9 0 0 0-9-9z" />
      </svg>
      <div className="leading-[0.95] text-left">
        <div className="text-[10px] font-semibold tracking-tight">Rocket</div>
        <div className="text-[10px] font-normal tracking-tight">Companies</div>
      </div>
    </div>
  );
}

function MayoClinicLogo() {
  return (
    <div className="inline-flex flex-col items-center opacity-60 hover:opacity-90 transition-opacity">
      <span className="text-[7px] font-semibold tracking-[0.06em] leading-none">
        MAYO
      </span>
      <span className="text-[7px] font-semibold tracking-[0.06em] leading-tight mb-0.5">
        CLINIC
      </span>
      <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="1.5">
        <path d="M5 4h14v9c0 5-7 8-7 8s-7-3-7-8V4z" />
        <path d="M9 8v6M12 7v7M15 8v6" />
      </svg>
    </div>
  );
}

function DlaPiperLogo() {
  return (
    <div className="inline-flex items-center gap-1 border border-current/40 rounded-[3px] px-1.5 py-1 opacity-60 hover:opacity-90 transition-opacity">
      <span className="text-[8px] font-bold tracking-[0.04em]">DLA PIPER</span>
    </div>
  );
}

function EyLogo() {
  return (
    <div className="inline-flex flex-col items-start opacity-60 hover:opacity-90 transition-opacity">
      <svg viewBox="0 0 36 8" className="w-6 h-1.5 fill-current mb-0.5">
        <polygon points="0,8 36,0 36,3 0,8" />
      </svg>
      <span className="text-[16px] font-extrabold leading-none tracking-tight">
        EY
      </span>
    </div>
  );
}

function ParamountLogo() {
  return (
    <div className="inline-flex flex-col items-center opacity-60 hover:opacity-90 transition-opacity">
      <svg viewBox="0 0 32 18" className="w-7 h-3.5 fill-current">
        <path d="M16 2L6 16h20L16 2zm0 4l4 8h-8l4-8z" />
      </svg>
      <span className="text-[8px] italic font-serif leading-none">
        Paramount
      </span>
    </div>
  );
}

function TimeLogo({ className = "text-[17px]" }: { className?: string }) {
  return (
    <span
      className={`font-serif tracking-[0.06em] font-normal select-none ${className}`}
    >
      TIME
    </span>
  );
}

function NvidiaLogo() {
  return (
    <div className="inline-flex flex-col items-center opacity-60 hover:opacity-90 transition-opacity">
      <svg viewBox="0 0 28 18" className="w-6 h-3.5 fill-current">
        <path d="M14 2C7 2 2 9 2 9s5 7 12 7 12-7 12-7-5-7-12-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" />
      </svg>
      <span className="text-[8px] font-bold tracking-[0.12em] leading-none mt-0.5">
        NVIDIA.
      </span>
    </div>
  );
}

export function PartnerLogoMarquee() {
  const logos = (
    <>
      <RocketCompaniesLogo />
      <MayoClinicLogo />
      <DlaPiperLogo />
      <EyLogo />
      <ParamountLogo />
      <div className="opacity-60 hover:opacity-90 transition-opacity">
        <TimeLogo className="text-[18px]" />
      </div>
      <NvidiaLogo />
    </>
  );

  return (
    <div
      className="relative w-full max-w-[460px] overflow-hidden py-2"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
      }}
    >
      <div className="animate-marquee items-center gap-10 text-neutral-200">
        <div className="flex items-center gap-10 shrink-0">{logos}</div>
        <div className="flex items-center gap-10 shrink-0" aria-hidden="true">
          {logos}
        </div>
      </div>
    </div>
  );
}

export function TestimonialBrandLogo({
  id,
  active,
}: {
  id: string;
  active: boolean;
}) {
  if (id === "time") {
    return (
      <TimeLogo
        className={`text-[24px] transition-colors duration-300 ${
          active ? "text-[#F5F5F4]" : "text-[#111111]"
        }`}
      />
    );
  }
  if (id === "global-atlantic") {
    return (
      <div
        className={`flex items-center gap-1.5 transition-colors duration-300 ${
          active ? "text-white" : "text-[#111111]"
        }`}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0">
          <path d="M12 3a9 9 0 1 0 7.8 13.5A7 7 0 1 1 12 5a6.9 6.9 0 0 1 4.9 2A9 9 0 0 0 12 3z" />
        </svg>
        <div className="text-left leading-[1.05]">
          <div className="text-[11px] font-medium tracking-tight">Global</div>
          <div className="text-[11px] font-medium tracking-tight">Atlantic</div>
        </div>
      </div>
    );
  }
  return (
    <span
      className={`text-[13px] italic font-serif tracking-tight transition-colors duration-300 ${
        active ? "text-white" : "text-[#111111]"
      }`}
    >
      Howard Hughes
    </span>
  );
}

export function DemoTrustedLogosGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-7 gap-x-6 items-center justify-items-center text-[#1B222A]">
      {/* US Air Force */}
      <div className="flex flex-col items-center gap-1">
        <svg viewBox="0 0 36 28" className="w-9 h-7 fill-current">
          <path d="M18 3l4 8 11-5-7 10 5 4-13 5-13-5 5-4-7-10 11 5 4-8z" />
        </svg>
        <span className="text-[7px] font-bold tracking-[0.06em] uppercase">
          U.S. AIR FORCE
        </span>
      </div>
      {/* US Army */}
      <div className="flex flex-col items-center gap-1">
        <div className="w-6 h-6 border-[1.5px] border-current flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
            <polygon points="12,2 15,9 22,9 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9 9,9" />
          </svg>
        </div>
        <span className="text-[6.5px] font-bold tracking-[0.06em] uppercase">
          U.S.ARMY
        </span>
      </div>
      {/* Adept */}
      <div className="text-[20px] font-semibold tracking-tight">Adept</div>
      {/* Meta */}
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 32 20" className="w-6 h-4 stroke-current fill-none" strokeWidth="2.4">
          <path d="M4 13c0-4 2.5-8 5.5-8 2.8 0 4.8 3.2 6.5 6 1.7-2.8 3.7-6 6.5-6C25.5 5 28 9 28 13c0 2.5-1.5 4-3.5 4-2.5 0-4.5-2.8-6.5-5.8-2 3-4 5.8-6.5 5.8C5.5 17 4 15.5 4 13z" />
        </svg>
        <span className="text-[17px] font-semibold tracking-tight">Meta</span>
      </div>
      {/* Cisco */}
      <div className="flex flex-col items-center gap-0.5">
        <svg viewBox="0 0 44 16" className="w-11 h-4 fill-current">
          <rect x="2" y="7" width="2.2" height="5" rx="1" />
          <rect x="7" y="4" width="2.2" height="8" rx="1" />
          <rect x="12" y="1" width="2.2" height="12" rx="1" />
          <rect x="17" y="4" width="2.2" height="8" rx="1" />
          <rect x="22" y="7" width="2.2" height="5" rx="1" />
          <rect x="27" y="4" width="2.2" height="8" rx="1" />
          <rect x="32" y="1" width="2.2" height="12" rx="1" />
          <rect x="37" y="4" width="2.2" height="8" rx="1" />
        </svg>
        <span className="text-[11px] font-bold tracking-[0.22em]">CISCO</span>
      </div>
      {/* TIME */}
      <TimeLogo className="text-[22px] text-[#1B222A]" />
      {/* Mayo Clinic */}
      <div className="flex flex-col items-center">
        <span className="text-[7px] font-bold tracking-[0.06em] leading-none">
          MAYO
        </span>
        <span className="text-[7px] font-bold tracking-[0.06em] leading-tight mb-0.5">
          CLINIC
        </span>
        <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none" strokeWidth="1.5">
          <path d="M5 4h14v9c0 5-7 8-7 8s-7-3-7-8V4z" />
          <path d="M9 8v6M12 7v7M15 8v6" />
        </svg>
      </div>
      {/* DLA Piper */}
      <div className="border-[1.5px] border-current rounded-[3px] px-2 py-1.5">
        <span className="text-[9px] font-bold tracking-[0.05em]">
          DLA PIPER
        </span>
      </div>
    </div>
  );
}

import React from 'react';
import { CAMPUS_IMAGES } from '../data/campusData';
import { CsuPinMark, CsuSeal } from './CsuSeal';

interface WelcomeScreenProps {
  onContinueGuest: (displayName?: string) => void;
  onOpenAdminLogin: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onContinueGuest,
  onOpenAdminLogin,
}) => {
  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    onContinueGuest();
  };

  return (
    <div className="min-h-screen md:h-screen bg-white flex flex-col justify-between relative overflow-x-hidden md:overflow-hidden text-[#0B1B50]">
      {/* Top Hero Banner */}
      <header className="relative w-full h-44 sm:h-52 md:h-56 bg-[#0B1B50] overflow-hidden shrink-0">
        <img
          src={CAMPUS_IMAGES.campusBanner}
          alt="Catanduanes State University Main Campus"
          decoding="sync"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-[50%_38%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#081C5A]/90 via-[#0C286E]/55 to-[#1E5096]/25"
          aria-hidden="true"
        />

        <div className="relative z-20 max-w-7xl mx-auto h-full px-5 sm:px-8 lg:px-12 pt-5 sm:pt-7 flex items-start justify-between gap-4">
          {/* Left: Seal + Hero Title Block */}
          <div className="flex items-center gap-3.5 sm:gap-5 pt-1 sm:pt-2">
            <CsuSeal className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 shrink-0" />
            <div className="text-white">
              <p className="text-xs sm:text-base md:text-lg font-normal leading-snug">
                Catanduanes State University
              </p>
              <h1 className="text-xl sm:text-3xl md:text-[2.25rem] font-bold tracking-tight leading-tight">
                CatSU Room Locator
              </h1>
              <p className="text-[11px] sm:text-sm md:text-base text-white/95 leading-snug">
                Find your way around the campus easily.
              </p>
            </div>
          </div>

          {/* Right: Admin Login Button */}
          <button
            type="button"
            onClick={onOpenAdminLogin}
            className="min-h-[42px] sm:min-h-[48px] px-4 sm:px-6 py-2 rounded-[12px] bg-white border border-[#DEDEDE] text-[#0B1B50] text-xs sm:text-base font-bold hover:bg-[#F0F1F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Admin Login
          </button>
        </div>

        {/* Yellow & White Wave Divider */}
        <svg
          viewBox="0 225 1672 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-10 sm:h-12 md:h-14 z-10 pointer-events-none"
          aria-hidden="true"
        >
          <path
            fill="#FFFFFF"
            d="M 0 281 L 47 271 L 94 266 L 166 265 L 224 268 L 400 286 L 714 327 L 775 333 L 849 333 L 902 329 L 972 320 L 1110 296 L 1235 282 L 1331 277 L 1397 278 L 1464 284 L 1540 297 L 1606 315 L 1635 325 L 1671 340 L 1672 346 L 0 346 Z"
          />
          <path
            fill="#FCD603"
            d="M 0 246 L 0 281 L 47 271 L 94 266 L 166 265 L 224 268 L 400 286 L 714 327 L 775 333 L 849 333 L 902 329 L 972 320 L 1110 296 L 1235 282 L 1331 277 L 1397 278 L 1464 284 L 1540 297 L 1606 315 L 1635 325 L 1671 340 L 1671 306 L 1657 300 L 1600 282 L 1541 268 L 1483 259 L 1417 253 L 1312 252 L 1234 257 L 1119 271 L 1090 277 L 1065 280 L 1011 292 L 932 305 L 871 311 L 829 312 L 789 310 L 738 304 L 392 255 L 279 241 L 204 234 L 152 231 L 91 232 L 50 236 Z"
          />
        </svg>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-start justify-center w-full max-w-6xl mx-auto px-6 sm:px-10 pt-1 sm:pt-2 pb-2 relative z-10">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-8">
          {/* Right: Hollow Navy Location Pin with Centered Seal */}
          <div className="md:col-span-5 md:order-2 flex items-center justify-center">
            <CsuPinMark className="w-36 h-44 sm:w-44 sm:h-56 md:w-52 md:h-64" />
          </div>

          {/* Left: Welcome Headline, Subtitle & Continue Pill CTA */}
          <div className="md:col-span-7 md:order-1 flex flex-col items-center text-center max-w-lg mx-auto w-full">
            <h2 className="text-3xl sm:text-5xl md:text-[2.85rem] font-bold text-[#0B1B50] tracking-tight leading-[1.08]">
              Welcome to
              <br />
              CatSU Room Locator
            </h2>
            <p className="mt-4 text-base sm:text-xl md:text-[1.25rem] font-normal text-[#454545] leading-snug max-w-md">
              Find your way around the campus easily.
            </p>

            <form onSubmit={handleContinue} className="w-full max-w-xs sm:max-w-md mt-4">
              <button
                type="submit"
                className="w-full min-h-[54px] sm:min-h-[64px] px-8 py-3 rounded-full border-[2.5px] border-[#21164F] bg-white text-[#0B1B50] hover:bg-[#21164F] hover:text-white font-bold text-xl sm:text-2xl transition-colors duration-150 flex items-center justify-center cursor-pointer"
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Bottom Wave Accent */}
      <div
        className="relative h-14 sm:h-16 md:h-20 w-full shrink-0 pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 775 960 166"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            fill="#FCD603"
            d="M 0 775 C 92 800, 196 839, 309 870 C 430 887, 560 899, 699 914 C 770 920, 850 929, 960 936 L 960 941 C 850 929, 770 920, 699 914 C 560 899, 430 887, 309 879 C 196 857, 92 824, 0 803 Z"
          />
          <path
            fill="#0B1E55"
            d="M 0 802.5 C 92 823.5, 196 856.5, 309 878.5 C 430 886.5, 560 898.5, 699 913.5 C 770 919.5, 850 928.5, 960 940.5 L 960 941 L 0 941 Z"
          />
        </svg>
      </div>
    </div>
  );
};
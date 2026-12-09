import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ROTATION_INTERVAL_MS = 4500;

export function AnnouncementBar() {
  const { homepageSections } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const messages = homepageSections.announcementMessages.filter(
    (msg) => msg.trim().length > 0
  );

  // Keep activeIndex in bounds when messages are edited or removed in Admin Panel
  useEffect(() => {
    if (messages.length === 0) {
      setActiveIndex(0);
      return;
    }
    if (activeIndex >= messages.length) {
      setActiveIndex(0);
    }
  }, [messages.length, activeIndex]);

  // Smooth auto-rotation across messages when more than one exists
  useEffect(() => {
    if (
      !homepageSections.showAnnouncementBar ||
      messages.length <= 1 ||
      isPaused
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % messages.length);
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [homepageSections.showAnnouncementBar, messages.length, isPaused]);

  if (!homepageSections.showAnnouncementBar || messages.length === 0) {
    return null;
  }

  const safeIndex = activeIndex % messages.length;
  const currentMessage = messages[safeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % messages.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + messages.length) % messages.length);
  };

  return (
    <div
      role="region"
      aria-label="شريط الإعلانات"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="border-b border-[#3A312E] bg-[#261F1D] text-[#FAF7F4]"
    >
      <div className="mx-auto flex min-h-9 max-w-7xl items-center justify-between gap-2 px-3 py-1.5 sm:px-6 lg:px-8">
        {messages.length > 1 ? (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="الإعلان السابق"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-[#E5DDD5]/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B]"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : (
          <span className="w-6 shrink-0" aria-hidden="true" />
        )}

        <div className="flex flex-1 items-center justify-center gap-2 overflow-hidden text-center">
          <p
            key={`${safeIndex}-${currentMessage}`}
            aria-live="polite"
            className="text-xs font-medium leading-relaxed tracking-normal text-[#FAF7F4] sm:text-[13px] transition-opacity duration-300"
          >
            {currentMessage}
          </p>
        </div>

        {messages.length > 1 ? (
          <div className="flex shrink-0 items-center gap-1.5">
            <span
              className="hidden text-[10px] font-medium tabular-nums text-[#E5DDD5]/70 sm:inline"
              aria-hidden="true"
            >
              {safeIndex + 1}/{messages.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="الإعلان التالي"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-[#E5DDD5]/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B]"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <span className="w-6 shrink-0" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}

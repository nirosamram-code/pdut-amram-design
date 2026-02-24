import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import preloaderLogo from "@/assets/preloader-logo.png";

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader = ({ onComplete }: PreloaderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    const logo = logoRef.current;

    if (!container || !logo) return;

    const tl = gsap.timeline();

    // Entrance animation
    tl.fromTo(
      logo,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: "power3.out" }
    );

    // Breathing/pulse effect
    const breathingTween = gsap.to(logo, {
      scale: 1.05,
      duration: 1,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
      paused: true,
    });

    tl.call(() => breathingTween.play());

    // Exit transition after minimum 2.5 seconds
    tl.to(
      container,
      {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          breathingTween.kill();
          setIsVisible(false);
          onComplete();
        },
      },
      ">=1" // This ensures at least 2.5s total (1.5s entrance + 1s delay)
    );

    return () => {
      tl.kill();
      breathingTween.kill();
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ backgroundColor: "#fdfaf7" }}
    >
      <img
        ref={logoRef}
        src={preloaderLogo}
        alt="Pdut Amram Logo"
        className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover"
        style={{ opacity: 0, transform: "scale(0.8)" }}
      />
    </div>
  );
};

"use client";

import { useLayoutEffect, useRef } from "react";

// Plays the clip, with sound if the visitor hasn't muted the site.
function play(clip: HTMLVideoElement) {
  const muted = document.documentElement.dataset.sound === "off";
  // Browsers block sound until the visitor has clicked or tapped something.
  const blocked = navigator.userActivation?.hasBeenActive === false;
  clip.muted = muted || blocked;

  clip.play().catch((error: DOMException) => {
    if (error.name !== "NotAllowedError" || clip.muted) return;
    clip.muted = true; // the browser still blocked the sound, so play silently
    clip.play().catch(() => {});
  });
}

type VideoClipProps = {
  src: string;
  poster: string; // the picture shown while the clip loads
  label: string; // describes the clip for people who can't see it
  shape: string; // width / height
  className: string;
};

// A clip that loops with sound. It only plays while its page is open.
// If the browser blocks the sound, clicking or tapping the clip turns it on.
export default function VideoClip({
  src,
  poster,
  label,
  shape,
  className,
}: VideoClipProps) {
  const video = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const clip = video.current;
    if (!clip) return;

    const update = () => (document.hidden ? clip.pause() : play(clip));
    update();

    // Pause in a hidden browser tab, and follow the speaker button.
    document.addEventListener("visibilitychange", update);
    const speaker = new MutationObserver(update);
    speaker.observe(document.documentElement, {
      attributeFilter: ["data-sound"],
    });

    // Runs when the visitor leaves the page.
    return () => {
      document.removeEventListener("visibilitychange", update);
      speaker.disconnect();
      clip.pause();
    };
  }, []);

  return (
    <video
      ref={video}
      src={src}
      poster={poster}
      aria-label={label}
      style={{ aspectRatio: shape }}
      className={className}
      onClick={(event) => play(event.currentTarget)}
      loop
      muted
      playsInline
    />
  );
}

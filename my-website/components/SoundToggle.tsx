"use client";

import { SoundOffIcon, SoundOnIcon } from "@/components/Icons";
import PopButton from "@/components/PopButton";

function switchSound() {
  const settings = document.documentElement.dataset;
  settings.sound = settings.sound === "off" ? "on" : "off";
  localStorage.setItem("sound", settings.sound);
}

// Speaker = sound on, speaker with an x = muted. Click to swap.
export default function SoundToggle() {
  return (
    <PopButton
      label="Turn sound on or off"
      onClick={switchSound}
      className="p-1.5"
    >
      <SoundOnIcon className="size-6.5 muted:hidden" />
      <SoundOffIcon className="hidden size-6.5 muted:block" />
    </PopButton>
  );
}

let audio: AudioContext | undefined;

// Plays a short "pop", unless the visitor has muted the site.
// The browser makes the sound itself, so there's no audio file.
export function playSound() {
  if (document.documentElement.dataset.sound === "off") return;
  // Browsers block sound until the visitor has clicked or tapped something.
  if (navigator.userActivation?.hasBeenActive === false) return;

  audio ??= new AudioContext();
  audio.resume(); // phones can pause a site's sound, so turn it back on
  const start = audio.currentTime;
  const end = start + 0.12; // length in seconds

  const tone = audio.createOscillator();
  tone.frequency.setValueAtTime(320, start); // starting pitch
  tone.frequency.exponentialRampToValueAtTime(760, end); // ending pitch

  const volume = audio.createGain();
  volume.gain.setValueAtTime(0.15, start); // loudness, from 0 to 1
  volume.gain.exponentialRampToValueAtTime(0.001, end); // fade out

  tone.connect(volume).connect(audio.destination);
  tone.start(start);
  tone.stop(end);
}

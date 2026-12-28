let audio: AudioContext | undefined;

// Plays a short "pop", unless the visitor has muted the site.
// The browser makes the sound itself, so there's no audio file.
export function playSound() {
  if (document.documentElement.dataset.sound === "off") return;

  audio ??= new AudioContext();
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

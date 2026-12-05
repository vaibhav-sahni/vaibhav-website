// A short, soft click made on the fly with Web Audio: a burst of filtered noise, no sound file.
let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

export const playClick = () => {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    if (!noise) {
      const length = Math.floor(ctx.sampleRate * 0.025);
      noise = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 4;
    }
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const tone = ctx.createBiquadFilter();
    tone.type = 'bandpass';
    tone.frequency.value = 2200;
    tone.Q.value = 1.4;
    const gain = ctx.createGain();
    gain.gain.value = 0.35;
    src.connect(tone).connect(gain).connect(ctx.destination);
    src.start();
  } catch {
    // No Web Audio: stay silent.
  }
};

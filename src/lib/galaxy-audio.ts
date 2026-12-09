export type SynthTrackId = "rain" | "nebula" | "lofi";

export interface SynthTrack {
  id: SynthTrackId;
  title: string;
  subtitle: string;
  bpm: number;
}

export const SYNTH_TRACKS: SynthTrack[] = [
  { id: "rain", title: "1. RAIN SYNTH", subtitle: "Cosmic rain + warm pad", bpm: 72 },
  { id: "nebula", title: "2. NEBULA DRIFT", subtitle: "Deep space harmonic drone", bpm: 60 },
  { id: "lofi", title: "3. LOFI CRATER", subtitle: "Midnight arpeggio loop", bpm: 84 },
];

class GalaxyAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqBuffer: Uint8Array<ArrayBuffer> | null = null;
  private stopCurrentNodes: (() => void) | null = null;
  private stepTimer: number | null = null;
  private playing = false;
  private volume = 0.45;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 32;
      this.freqBuffer = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getVisualizerBands(count = 5): number[] {
    if (!this.playing || !this.analyser || !this.freqBuffer) {
      return Array.from({ length: count }, () => 18);
    }
    this.analyser.getByteFrequencyData(this.freqBuffer);
    const bands: number[] = [];
    for (let i = 0; i < count; i += 1) {
      const raw = this.freqBuffer[i] ?? 0;
      bands.push(Math.max(18, Math.min(100, Math.round((raw / 255) * 100))));
    }
    return bands;
  }

  public setVolume(value: number) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.04
      );
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.04
      );
    }
  }

  public playUiClick(pitch = 660) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(pitch, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.25, ctx.currentTime + 0.045);

    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(ctx.currentTime + 0.065);
  }

  public playCompleteChime() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startAt = ctx.currentTime + idx * 0.11;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, startAt);
      gain.gain.setValueAtTime(0.14, startAt);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.35);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(startAt);
      osc.stop(startAt + 0.36);
    });
  }

  public startTrack(trackId: SynthTrackId) {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.playing = true;
    const cleanups: Array<() => void> = [];

    if (trackId === "rain" || trackId === "lofi") {
      // Synthesized brown/pink rain noise buffer
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i += 1) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = data[i];
        data[i] *= 2.8;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = trackId === "rain" ? 950 : 620;
      filter.Q.value = 0.7;

      const noiseGain = ctx.createGain();
      noiseGain.gain.value = trackId === "rain" ? 0.24 : 0.08;

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.masterGain);
      noise.start();
      cleanups.push(() => {
        noise.stop();
        noise.disconnect();
      });
    }

    // Cosmic pad / arpeggio chords
    const chordProgression =
      trackId === "nebula"
        ? [
            [130.81, 196.0, 246.94],
            [116.54, 174.61, 220.0],
          ]
        : [
            [220.0, 261.63, 329.63, 392.0],
            [174.61, 220.0, 261.63, 329.63],
            [196.0, 246.94, 293.66, 392.0],
            [164.81, 196.0, 246.94, 329.63],
          ];

    let step = 0;
    const playStep = () => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      const chord = chordProgression[step % chordProgression.length];
      const now = this.ctx.currentTime;

      chord.forEach((freq, i) => {
        const osc = this.ctx!.createOscillator();
        const filter = this.ctx!.createBiquadFilter();
        const gain = this.ctx!.createGain();

        osc.type = trackId === "nebula" ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(trackId === "lofi" ? 1100 : 750, now);

        const noteDelay = trackId === "lofi" ? i * 0.16 : 0;
        const duration = trackId === "nebula" ? 3.8 : 2.2;

        gain.gain.setValueAtTime(0.001, now + noteDelay);
        gain.gain.linearRampToValueAtTime(
          trackId === "nebula" ? 0.08 : 0.055,
          now + noteDelay + 0.25
        );
        gain.gain.exponentialRampToValueAtTime(0.001, now + noteDelay + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain!);
        osc.start(now + noteDelay);
        osc.stop(now + noteDelay + duration + 0.05);
      });
      step += 1;
    };

    playStep();
    const intervalMs = trackId === "nebula" ? 3600 : 2100;
    this.stepTimer = window.setInterval(playStep, intervalMs);

    this.stopCurrentNodes = () => {
      cleanups.forEach((fn) => fn());
    };
  }

  public stop() {
    this.playing = false;
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.stopCurrentNodes) {
      this.stopCurrentNodes();
      this.stopCurrentNodes = null;
    }
  }
}

export const galaxyAudio = new GalaxyAudioEngine();

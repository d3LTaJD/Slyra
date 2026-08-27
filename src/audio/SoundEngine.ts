/**
 * Pure Web Audio API Sound Engine
 * Synthesizes rich, cinematic magical sounds, ambient drones, chimes,
 * and ceremony audio without relying on external MP3 downloads.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private ambientGain: GainNode | null = null;
  private holdOsc: OscillatorNode | null = null;
  private holdGain: GainNode | null = null;
  private holdFilter: BiquadFilterNode | null = null;
  private currentTrackAudio: HTMLAudioElement | null = null;

  public init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.startAmbience();
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.15, this.ctx.currentTime, 0.1);
    }
    if (this.currentTrackAudio) {
      this.currentTrackAudio.muted = this.isMuted;
    }
    return this.isMuted;
  }

  public playTrack(url: string, loop: boolean = true, volume: number = 0.7) {
    try {
      this.init();
      if (!this.currentTrackAudio || this.currentTrackAudio.src.indexOf(encodeURI(url)) === -1 && !this.currentTrackAudio.src.endsWith(url)) {
        if (this.currentTrackAudio) {
          this.currentTrackAudio.pause();
        }
        const audio = new Audio(url);
        audio.loop = loop;
        audio.volume = volume;
        audio.muted = this.isMuted;
        this.currentTrackAudio = audio;
      }
      this.currentTrackAudio.play().catch(() => {
        // audio play requires user gesture
      });
    } catch {
      // ignore
    }
  }

  public pauseTrack() {
    if (this.currentTrackAudio) {
      try {
        this.currentTrackAudio.pause();
      } catch {
        // ignore
      }
    }
  }

  public resumeTrack() {
    if (this.currentTrackAudio) {
      try {
        this.currentTrackAudio.play().catch(() => {});
      } catch {
        // ignore
      }
    }
  }

  public stopTrack() {
    if (this.currentTrackAudio) {
      try {
        this.currentTrackAudio.pause();
        this.currentTrackAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.currentTrackAudio = null;
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  private startAmbience() {
    if (!this.ctx || this.ambientGain) return;
    try {
      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.12, this.ctx.currentTime);
      masterGain.connect(this.ctx.destination);
      this.ambientGain = masterGain;

      // Low pass filter for warm mystic castle drone
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(280, this.ctx.currentTime);
      filter.Q.setValueAtTime(3, this.ctx.currentTime);
      filter.connect(masterGain);

      // Deep harmonic drone (D and A fifth)
      const osc1 = this.ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(73.42, this.ctx.currentTime); // D2
      osc1.connect(filter);
      osc1.start();

      const osc2 = this.ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(110.0, this.ctx.currentTime); // A2
      osc2.connect(filter);
      osc2.start();
    } catch {
      // Audio context might need user gesture
    }
  }

  /**
   * Sparkle / Chime arpeggio for magical interactions
   */
  public playChime(scale: number[] = [523.25, 659.25, 783.99, 1046.5, 1318.51]) {
    if (this.isMuted || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      scale.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.8);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.85);
      });
    } catch {
      // ignore
    }
  }

  /**
   * Deep rumbling castle gate opening
   */
  public playDoorOpen() {
    if (this.isMuted || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(45, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 1.8);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(120, now);
      filter.frequency.linearRampToValueAtTime(400, now + 1.2);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 2.3);

      // Add high bell overlay
      this.playChime([880, 1174.66, 1760]);
    } catch {
      // ignore
    }
  }

  /**
   * Continuous hold hum that rises in pitch and energy as hold progress increases (0.0 -> 1.0)
   */
  public startHoldHum() {
    if (this.isMuted || !this.ctx || this.holdOsc) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(200, now);
      filter.Q.setValueAtTime(6, now);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.1);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      this.holdOsc = osc;
      this.holdGain = gain;
      this.holdFilter = filter;
    } catch {
      // ignore
    }
  }

  public updateHoldHum(progress: number) {
    if (!this.ctx || !this.holdOsc || !this.holdFilter || !this.holdGain) return;
    try {
      const now = this.ctx.currentTime;
      const freq = 110 + progress * 330; // 110Hz -> 440Hz
      const cutoff = 200 + progress * 2400;
      const vol = 0.08 + progress * 0.15;

      this.holdOsc.frequency.setTargetAtTime(freq, now, 0.05);
      this.holdFilter.frequency.setTargetAtTime(cutoff, now, 0.05);
      this.holdGain.gain.setTargetAtTime(this.isMuted ? 0 : vol, now, 0.05);
    } catch {
      // ignore
    }
  }

  public stopHoldHum() {
    if (!this.ctx || !this.holdOsc || !this.holdGain) return;
    try {
      const now = this.ctx.currentTime;
      this.holdGain.gain.setTargetAtTime(0.0001, now, 0.08);
      setTimeout(() => {
        try {
          this.holdOsc?.stop();
          this.holdOsc?.disconnect();
          this.holdGain?.disconnect();
          this.holdFilter?.disconnect();
        } catch {
          // ignore
        }
        this.holdOsc = null;
        this.holdGain = null;
        this.holdFilter = null;
      }, 100);
    } catch {
      this.holdOsc = null;
    }
  }

  /**
   * Sacred Rakhi tied burst - triumphal magical chord with celestial chimes
   */
  public playRakhiBurst() {
    if (this.isMuted || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const chord = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.5]; // C Major ethereal
      chord.forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.04);

        gain.gain.setValueAtTime(0, now + i * 0.04);
        gain.gain.linearRampToValueAtTime(0.15 / chord.length, now + i * 0.04 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + i * 0.04);
        osc.stop(now + 2.6);
      });
    } catch {
      // ignore
    }
  }

  /**
   * Soft enchanted parchment / page flip sound
   */
  public playPageFlip() {
    if (this.isMuted || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      // White noise burst filtered as paper rustle
      const bufferSize = this.ctx.sampleRate * 0.15;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.Q.setValueAtTime(1.5, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      whiteNoise.start(now);
      this.playChime([1046.5, 1318.51]);
    } catch {
      // ignore
    }
  }

  /**
   * Note on star touch
   */
  public playStarNote(index: number = 0) {
    if (this.isMuted || !this.ctx) return;
    try {
      const pentatonic = [392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
      const freq = pentatonic[index % pentatonic.length];
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.65);
    } catch {
      // ignore
    }
  }
}

export const soundEngine = new SoundEngine();

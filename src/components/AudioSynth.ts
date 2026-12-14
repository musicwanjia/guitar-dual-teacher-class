// Guitar Audio Synthesizer utilizing Web Audio API
// Simulates acoustic steel string decay using physical pluck envelopes (fundamental + harmonics)

class AudioSynth {
  private ctx: AudioContext | null = null;

  // Standard Open String frequencies
  // Index 0: 6th string (E2, 82.41 Hz), Index 5: 1st string (E4, 329.63 Hz)
  private openFrequencies = [82.41, 110.00, 146.83, 196.00, 246.94, 329.63];

  constructor() {
    // Lazy initialize to bypass browser autoplay rules
  }

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public getContext(): AudioContext {
    this.init();
    return this.ctx!;
  }

  /**
   * Play a note on a specific string with specific fret
   * @param stringIndex 0-indexed string (0 is 6th, 5 is 1st)
   * @param fret fret number (0 is open string, etc)
   * @param pluckDelay delay in seconds before pluck triggered (for strums)
   */
  public playFret(stringIndex: number, fret: number, pluckDelay = 0) {
    this.init();
    if (!this.ctx) return;
    if (fret < 0) return; // Muted

    const baseFreq = this.openFrequencies[stringIndex];
    // Frequency formula: f = f0 * 2^(fret / 12)
    const frequency = baseFreq * Math.pow(2, fret / 12);
    this.playFrequency(frequency, pluckDelay);
  }

  /**
   * High performance string physical pluck simulation
   */
  public playFrequency(frequency: number, pluckDelay = 0) {
    this.init();
    const ctx = this.ctx;
    if (!ctx) return;

    const now = ctx.currentTime + pluckDelay;

    // Create dual oscillators for complex string timbre
    const osc1 = ctx.createOscillator(); // Warm fundamental
    const osc2 = ctx.createOscillator(); // Bright string harmonics (triangle)
    
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Setup types & frequencies
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(frequency, now);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(frequency * 2, now); // Second harmonic

    // Warm guitar resonant filter sweep
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2000, now);
    filter.frequency.exponentialRampToValueAtTime(120, now + 1.2);

    // Dynamic pluck exponential volume envelope
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.linearRampToValueAtTime(0.25, now + 0.01); // Quick attack
    gainNode.gain.exponentialRampToValueAtTime(0.05, now + 0.3); // Decay phase
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 2.0); // Natural release

    // Master connection
    osc1.connect(gainNode);
    osc2.connect(gainNode);
    
    // Add a tiny bit of string rattle
    const rattleAmp = ctx.createGain();
    rattleAmp.gain.setValueAtTime(0.05, now);
    osc2.connect(rattleAmp);
    rattleAmp.connect(gainNode);

    gainNode.connect(filter);
    filter.connect(ctx.destination);

    // Trigger Nodes start/stop
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.0);
    osc2.stop(now + 2.0);
  }

  /**
   * Arpeggiate (strum) a complete guitar chord from bottom string to top string
   * @param frets array of frets for the chord [6th, 5th, 4th, 3rd, 2nd, 1st]
   * @param duration total strumming time in seconds
   */
  public strumChord(frets: number[], duration = 0.25) {
    // Reverse array to strum bottom string to top string (index 0 to index 5)
    let triggeredCount = 0;
    
    for (let stringIdx = 0; stringIdx < frets.length; stringIdx++) {
      const fret = frets[stringIdx];
      if (fret !== -1) {
        // Small arpeggiate delay per string (strum direction)
        const delay = triggeredCount * (duration / 5);
        this.playFret(stringIdx, fret, delay);
        triggeredCount++;
      }
    }
  }
}

export const synth = new AudioSynth();

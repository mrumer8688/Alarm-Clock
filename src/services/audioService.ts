/**
 * High quality Web Audio API Synthesizer for Alarms, Timers, and Audio Feedback
 */

class AudioService {
  private ctx: AudioContext | null = null;
  private currentLoopInterval: number | null = null;
  private currentOscillators: OscillatorNode[] = [];
  private gainNode: GainNode | null = null;

  private getAudioContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  /**
   * Play a single sequence or pattern based on sound soundId
   */
  public playNoteSequence(soundId: string, volume: number = 80): void {
    try {
      const ctx = this.getAudioContext();
      const masterVol = Math.max(0.01, Math.min(1, volume / 100));

      const now = ctx.currentTime;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(masterVol * 0.5, now + 0.05);
      gain.connect(ctx.destination);

      if (soundId === 'celestial') {
        // Celestial Bell: harmonic crystalline notes
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.15);
          
          noteGain.gain.setValueAtTime(0, now + i * 0.15);
          noteGain.gain.linearRampToValueAtTime(masterVol * 0.3, now + i * 0.15 + 0.02);
          noteGain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.15 + 1.2);

          osc.connect(noteGain);
          noteGain.connect(gain);
          osc.start(now + i * 0.15);
          osc.stop(now + i * 0.15 + 1.25);
        });
      } else if (soundId === 'sunrise') {
        // Sunrise Synth: warm swell chord
        [261.63, 329.63, 392.00, 493.88].forEach((freq) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now);
          
          noteGain.gain.setValueAtTime(0, now);
          noteGain.gain.linearRampToValueAtTime(masterVol * 0.25, now + 0.4);
          noteGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

          osc.connect(noteGain);
          noteGain.connect(gain);
          osc.start(now);
          osc.stop(now + 1.55);
        });
      } else if (soundId === 'pulse') {
        // Digital Pulse: double ping
        [880, 1760].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(freq, now + i * 0.1);

          noteGain.gain.setValueAtTime(0, now + i * 0.1);
          noteGain.gain.linearRampToValueAtTime(masterVol * 0.15, now + i * 0.1 + 0.01);
          noteGain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.15);

          osc.connect(noteGain);
          noteGain.connect(gain);
          osc.start(now + i * 0.1);
          osc.stop(now + i * 0.1 + 0.18);
        });
      } else if (soundId === 'chime') {
        // Chime Symphony: Pentatonic melody
        [440, 493.88, 554.37, 659.25, 739.99].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.12);

          noteGain.gain.setValueAtTime(0, now + i * 0.12);
          noteGain.gain.linearRampToValueAtTime(masterVol * 0.3, now + i * 0.12 + 0.02);
          noteGain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 0.8);

          osc.connect(noteGain);
          noteGain.connect(gain);
          osc.start(now + i * 0.12);
          osc.stop(now + i * 0.12 + 0.85);
        });
      } else if (soundId === 'breeze') {
        // Calm Breeze: Deep gong + bell
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        
        noteGain.gain.setValueAtTime(0, now);
        noteGain.gain.linearRampToValueAtTime(masterVol * 0.4, now + 0.1);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);

        osc.connect(noteGain);
        noteGain.connect(gain);
        osc.start(now);
        osc.stop(now + 2.05);
      } else {
        // Energetic Beacon: Fast tri-tone
        [659.25, 880, 1046.50].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now + i * 0.08);

          noteGain.gain.setValueAtTime(0, now + i * 0.08);
          noteGain.gain.linearRampToValueAtTime(masterVol * 0.15, now + i * 0.08 + 0.01);
          noteGain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);

          osc.connect(noteGain);
          noteGain.connect(gain);
          osc.start(now + i * 0.08);
          osc.stop(now + i * 0.08 + 0.28);
        });
      }
    } catch (e) {
      console.warn('Audio synthesis error:', e);
    }
  }

  /**
   * Start continuously looping alarm sound until stopped
   */
  public startAlarmLoop(soundId: string, volume: number = 80): () => void {
    this.stopAlarmLoop();
    this.playNoteSequence(soundId, volume);

    const intervalTime = soundId === 'pulse' ? 1200 : soundId === 'beacon' ? 1000 : 2200;
    
    this.currentLoopInterval = window.setInterval(() => {
      this.playNoteSequence(soundId, volume);
    }, intervalTime);

    return () => this.stopAlarmLoop();
  }

  public stopAlarmLoop(): void {
    if (this.currentLoopInterval !== null) {
      clearInterval(this.currentLoopInterval);
      this.currentLoopInterval = null;
    }
    this.currentOscillators.forEach((osc) => {
      try {
        osc.stop();
      } catch {}
    });
    this.currentOscillators = [];
  }

  /**
   * Short preview sound
   */
  public previewSound(soundId: string, volume: number = 80): void {
    this.playNoteSequence(soundId, volume);
  }

  /**
   * Quick click / button tap / timer beep
   */
  public playClick(): void {
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch {}
  }
}

export const audioService = new AudioService();

/**
 * Audio Blitz — Web Audio API uniquement, sans fichiers ni dépendances.
 * Un seul AudioContext ; toute la surface est protégée par try/catch.
 */

export const BLITZ_SOUNDS_STORAGE_KEY = "lexiva.blitz.soundsEnabled";
export const BLITZ_MUSIC_STORAGE_KEY = "lexiva.blitz.musicEnabled";

const BASE_BPM = 120;
const MUSIC_LOOKAHEAD_MS = 25;
const MUSIC_SCHEDULE_AHEAD_SEC = 0.12;
const SFX_MASTER = 0.22;
const MUSIC_MASTER = 0.08;

/** Racine La3 — gamme pentatonique majeure (ratios) */
const PENTATONIC_RATIOS = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3] as const;
const ROOT_HZ = 220;

function parseBoolStorage(raw: string | null, defaultValue: boolean): boolean {
  if (raw === "true") return true;
  if (raw === "false") return false;
  return defaultValue;
}

export function readBlitzSoundsEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return parseBoolStorage(localStorage.getItem(BLITZ_SOUNDS_STORAGE_KEY), true);
  } catch {
    return true;
  }
}

export function writeBlitzSoundsEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(BLITZ_SOUNDS_STORAGE_KEY, String(enabled));
  } catch {
    /* quota / mode privé */
  }
}

export function readBlitzMusicEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return parseBoolStorage(localStorage.getItem(BLITZ_MUSIC_STORAGE_KEY), false);
  } catch {
    return false;
  }
}

export function writeBlitzMusicEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(BLITZ_MUSIC_STORAGE_KEY, String(enabled));
  } catch {
    /* quota / mode privé */
  }
}

type ComboLevel = 1 | 2 | 3 | 4;
type ComboMilestone = 2 | 3 | 4;

const CORRECT_BASE_HZ = [392, 440, 494, 523] as const;
const COMBO_JINGLE_OFFSETS = [0, 2, 4] as const;

class BlitzAudioController {
  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private soundsEnabled = true;
  private musicEnabled = false;
  private musicRunning = false;
  private musicPausedByVisibility = false;
  private musicSchedulerId: ReturnType<typeof setInterval> | null = null;
  private musicStepIndex = 0;
  private musicNextTime = 0;
  private gameTimeLeftSec = 30;
  private activeSfxCount = 0;
  private readonly maxConcurrentSfx = 6;

  setSoundsEnabled(enabled: boolean): void {
    this.soundsEnabled = enabled;
  }

  setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (!enabled) {
      this.stopMusicWithFade(0.15);
    }
  }

  async ensureRunning(): Promise<void> {
    try {
      if (typeof window === "undefined") return;
      if (!this.ctx) {
        const Ctx =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!Ctx) return;
        this.ctx = new Ctx();
        this.sfxGain = this.ctx.createGain();
        this.musicGain = this.ctx.createGain();
        this.sfxGain.gain.value = SFX_MASTER;
        this.musicGain.gain.value = 0;
        this.sfxGain.connect(this.ctx.destination);
        this.musicGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }
    } catch {
      /* audio indisponible */
    }
  }

  private pentatonicHz(degree: number, octave = 0): number {
    const len = PENTATONIC_RATIOS.length;
    const idx = ((degree % len) + len) % len;
    const oct = Math.floor(degree / len) + octave;
    return ROOT_HZ * PENTATONIC_RATIOS[idx]! * 2 ** oct;
  }

  private tempoFactor(): number {
    if (this.gameTimeLeftSec > 10) return 1;
    if (this.gameTimeLeftSec <= 0) return 1.15;
    const t = (10 - this.gameTimeLeftSec) / 10;
    return 1 + 0.15 * t;
  }

  private beatDurationSec(): number {
    return 60 / (BASE_BPM * this.tempoFactor());
  }

  setGameTimeLeft(seconds: number): void {
    this.gameTimeLeftSec = seconds;
  }

  private scheduleTone(
    frequency: number,
    start: number,
    duration: number,
    options: {
      type?: OscillatorType;
      peak: number;
      attack?: number;
      destination: GainNode;
    },
  ): void {
    const ctx = this.ctx;
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      const attack = options.attack ?? 0.008;
      const peak = options.peak;
      osc.type = options.type ?? "triangle";
      osc.frequency.setValueAtTime(frequency, start);
      env.gain.setValueAtTime(0.0001, start);
      env.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0001), start + attack);
      const releaseStart = start + Math.max(duration - 0.04, attack);
      env.gain.exponentialRampToValueAtTime(0.0001, releaseStart + 0.04);
      osc.connect(env);
      env.connect(options.destination);
      osc.start(start);
      osc.stop(releaseStart + 0.06);
    } catch {
      /* ignorer */
    }
  }

  private canPlaySfx(): boolean {
    return Boolean(this.ctx && this.sfxGain && this.soundsEnabled);
  }

  private playSfx(fn: (ctx: AudioContext, dest: GainNode, t: number) => void): void {
    if (!this.canPlaySfx()) return;
    if (this.activeSfxCount >= this.maxConcurrentSfx) return;
    const ctx = this.ctx;
    const dest = this.sfxGain;
    if (!ctx || !dest) return;
    try {
      this.activeSfxCount += 1;
      const t = ctx.currentTime;
      fn(ctx, dest, t);
      window.setTimeout(() => {
        this.activeSfxCount = Math.max(0, this.activeSfxCount - 1);
      }, 400);
    } catch {
      this.activeSfxCount = Math.max(0, this.activeSfxCount - 1);
    }
  }

  playCorrect(comboLevel: ComboLevel): void {
    const levelIdx = Math.min(4, Math.max(1, comboLevel)) - 1;
    const base = CORRECT_BASE_HZ[levelIdx]!;
    this.playSfx((_ctx, dest, t) => {
      const noteDur = 0.12;
      this.scheduleTone(base, t, noteDur, { peak: 0.35, type: "sine", destination: dest });
      this.scheduleTone(base * 1.25, t + noteDur * 0.85, noteDur, {
        peak: 0.3,
        type: "sine",
        destination: dest,
      });
    });
  }

  playWrong(): void {
    this.playSfx((_ctx, dest, t) => {
      const duration = 0.2;
      const osc = this.ctx!.createOscillator();
      const env = this.ctx!.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(180, t);
      osc.frequency.exponentialRampToValueAtTime(110, t + duration);
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(0.28, t + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(env);
      env.connect(dest);
      osc.start(t);
      osc.stop(t + duration + 0.05);
    });
  }

  playComboMilestone(level: ComboMilestone): void {
    const baseDegree = level === 2 ? 2 : level === 3 ? 4 : 6;
    this.playSfx((_ctx, dest, t) => {
      let offset = 0;
      for (const step of COMBO_JINGLE_OFFSETS) {
        const hz = this.pentatonicHz(baseDegree + step, 1);
        this.scheduleTone(hz, t + offset, 0.1, { peak: 0.32, type: "triangle", destination: dest });
        offset += 0.11;
      }
    });
  }

  playTick(): void {
    this.playSfx((_ctx, dest, t) => {
      this.scheduleTone(880, t, 0.04, { peak: 0.12, attack: 0.002, type: "sine", destination: dest });
    });
  }

  playGameEnd(): void {
    this.playSfx((_ctx, dest, t) => {
      const degrees = [0, 2, 4];
      let offset = 0;
      for (const d of degrees) {
        const hz = this.pentatonicHz(d, 1);
        this.scheduleTone(hz, t + offset, 0.14, { peak: 0.34, type: "triangle", destination: dest });
        offset += 0.13;
      }
    });
  }

  private scheduleMusicStep(time: number): void {
    const ctx = this.ctx;
    const dest = this.musicGain;
    if (!ctx || !dest || !this.musicRunning) return;
    try {
      const step = this.musicStepIndex;
      const beat = this.beatDurationSec();
      const barPos = step % 8;

      if (barPos === 0 || barPos === 4) {
        const bassDegree = barPos === 0 ? 0 : 3;
        const hz = this.pentatonicHz(bassDegree, -1);
        this.scheduleTone(hz, time, beat * 0.9, {
          peak: 0.45,
          type: "triangle",
          attack: 0.012,
          destination: dest,
        });
      }

      if (step % 2 === 0) {
        const arpDegree = 2 + (Math.floor(step / 2) % 5);
        const hz = this.pentatonicHz(arpDegree, 0);
        this.scheduleTone(hz, time, beat * 0.45, {
          peak: 0.28,
          type: "sine",
          attack: 0.006,
          destination: dest,
        });
      }

      this.musicStepIndex += 1;
      this.musicNextTime += beat / 2;
    } catch {
      /* ignorer */
    }
  }

  private runMusicScheduler(): void {
    const ctx = this.ctx;
    if (!ctx || !this.musicRunning || !this.musicGain) return;
    try {
      const horizon = ctx.currentTime + MUSIC_SCHEDULE_AHEAD_SEC;
      while (this.musicNextTime < horizon) {
        this.scheduleMusicStep(this.musicNextTime);
      }
    } catch {
      /* ignorer */
    }
  }

  private clearMusicScheduler(): void {
    if (this.musicSchedulerId !== null) {
      clearInterval(this.musicSchedulerId);
      this.musicSchedulerId = null;
    }
  }

  startMusic(): void {
    if (!this.musicEnabled) return;
    const ctx = this.ctx;
    const gain = this.musicGain;
    if (!ctx || !gain) return;
    try {
      this.stopMusicWithFade(0);
      this.musicRunning = true;
      this.musicPausedByVisibility = false;
      this.musicStepIndex = 0;
      this.musicNextTime = ctx.currentTime + 0.05;
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(MUSIC_MASTER, ctx.currentTime + 0.4);
      this.clearMusicScheduler();
      this.musicSchedulerId = setInterval(() => {
        this.runMusicScheduler();
      }, MUSIC_LOOKAHEAD_MS);
      this.runMusicScheduler();
    } catch {
      this.musicRunning = false;
      this.clearMusicScheduler();
    }
  }

  stopMusicWithFade(fadeSec = 0.5): void {
    this.musicRunning = false;
    this.clearMusicScheduler();
    const ctx = this.ctx;
    const gain = this.musicGain;
    if (!ctx || !gain) return;
    try {
      const t = ctx.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), t);
      if (fadeSec <= 0) {
        gain.gain.setValueAtTime(0.0001, t);
      } else {
        gain.gain.exponentialRampToValueAtTime(0.0001, t + fadeSec);
      }
    } catch {
      /* ignorer */
    }
  }

  pauseMusicForVisibility(): void {
    if (!this.musicRunning || this.musicPausedByVisibility) return;
    this.musicPausedByVisibility = true;
    this.clearMusicScheduler();
    const ctx = this.ctx;
    const gain = this.musicGain;
    if (!ctx || !gain) return;
    try {
      const t = ctx.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
    } catch {
      /* ignorer */
    }
  }

  resumeMusicFromVisibility(): void {
    if (!this.musicEnabled || !this.musicRunning || !this.musicPausedByVisibility) return;
    this.musicPausedByVisibility = false;
    void this.ensureRunning().then(() => {
      if (!this.musicRunning || !this.musicEnabled) return;
      const ctx = this.ctx;
      const gain = this.musicGain;
      if (!ctx || !gain) return;
      try {
        this.musicStepIndex = 0;
        this.musicNextTime = ctx.currentTime + 0.05;
        const t = ctx.currentTime;
        gain.gain.cancelScheduledValues(t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(MUSIC_MASTER, t + 0.25);
        this.clearMusicScheduler();
        this.musicSchedulerId = setInterval(() => {
          this.runMusicScheduler();
        }, MUSIC_LOOKAHEAD_MS);
        this.runMusicScheduler();
      } catch {
        /* ignorer */
      }
    });
  }

  dispose(): void {
    this.musicRunning = false;
    this.clearMusicScheduler();
    try {
      void this.ctx?.close();
    } catch {
      /* ignorer */
    }
    this.ctx = null;
    this.sfxGain = null;
    this.musicGain = null;
  }
}

let singleton: BlitzAudioController | null = null;

export function getBlitzAudio(): BlitzAudioController {
  if (!singleton) {
    singleton = new BlitzAudioController();
  }
  return singleton;
}

/** Palier combo atteint (×2 à 3 bonnes, ×3 à 6, ×4 à 10). */
export function blitzComboMilestoneForStreak(streak: number): ComboMilestone | null {
  if (streak === 3) return 2;
  if (streak === 6) return 3;
  if (streak === 10) return 4;
  return null;
}
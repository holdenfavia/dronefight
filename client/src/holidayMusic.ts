// Holiday music for the Christmas stages (ADR-0093): a bell arrangement of "Jingle Bells" (James Lord Pierpont,
// 1857, public domain), verse then chorus, over an oom-pah bass and sleigh bells. Synthesized like every other
// sound (ADR-0010). Scheduled a little ahead on the audio clock so it never stutters with the frame rate.

/** One bar of 4/4: its chord's bass root (MIDI) and the melody as [MIDI note, beats]. */
type Bar = [bass: number, notes: [number, number][]];

const C = 48, F = 41, G = 43, D = 50;
const G4 = 67, A4 = 69, B4 = 71, C5 = 72, D5 = 74, E5 = 76, F5 = 77, G5 = 79, A5 = 81;
const q = (...ns: number[]): [number, number][] => ns.map((n) => [n, 1]);

const VERSE: Bar[] = [
  [C, q(G4, E5, D5, C5)], [C, [[G4, 3], [G4, 0.5], [G4, 0.5]]],
  [C, q(G4, E5, D5, C5)], [F, [[A4, 4]]],
  [F, q(A4, F5, E5, D5)], [G, [[B4, 4]]],
  [G, q(G5, G5, F5, D5)], [C, [[E5, 4]]],
  [C, q(G4, E5, D5, C5)], [C, [[G4, 4]]],
  [C, q(G4, E5, D5, C5)], [F, [[A4, 3], [A4, 1]]],
  [F, q(A4, F5, E5, D5)], [G, q(G5, G5, G5, G5)],
  [G, q(A5, G5, F5, D5)], [C, [[C5, 2], [G5, 2]]],
];
const HALF: Bar[] = [
  [C, [[E5, 1], [E5, 1], [E5, 2]]], [C, [[E5, 1], [E5, 1], [E5, 2]]],
  [C, [[E5, 1], [G5, 1], [C5, 1.5], [D5, 0.5]]], [C, [[E5, 4]]],
  [F, [[F5, 1], [F5, 1], [F5, 1.5], [F5, 0.5]]], [C, [[F5, 1], [E5, 1], [E5, 1], [E5, 0.5], [E5, 0.5]]],
];
const CHORUS: Bar[] = [
  ...HALF, [D, q(E5, D5, D5, E5)], [G, [[D5, 2], [G5, 2]]],
  ...HALF, [G, q(G5, G5, F5, D5)], [C, [[C5, 4]]],
];
export const SONG: Bar[] = [...VERSE, ...CHORUS, ...CHORUS];

export const MUSIC = {
  /** Seconds per beat. */
  beat: 0.3,
  /** Loudness of the whole tune against the sound effects. */
  volume: 0.32,
  /** Beats of rest before the song loops. */
  gap: 4,
} as const;

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

export class HolidayMusic {
  private out: GainNode;
  private timer: number | null = null;
  private bar = 0;
  private next = 0;

  constructor(private ctx: AudioContext, dest: AudioNode, private noise: AudioBuffer) {
    this.out = ctx.createGain();
    this.out.gain.value = MUSIC.volume;
    this.out.connect(dest);
  }

  get playing(): boolean {
    return this.timer !== null;
  }

  start(): void {
    if (this.timer !== null) return;
    this.bar = 0;
    this.next = this.ctx.currentTime + 0.1;
    this.out.gain.cancelScheduledValues(this.ctx.currentTime);
    this.out.gain.setValueAtTime(MUSIC.volume, this.ctx.currentTime);
    this.timer = window.setInterval(() => this.schedule(), 50);
    this.schedule();
  }

  stop(): void {
    if (this.timer === null) return;
    window.clearInterval(this.timer);
    this.timer = null;
    // Fade out what is already scheduled.
    const t = this.ctx.currentTime;
    this.out.gain.setValueAtTime(this.out.gain.value, t);
    this.out.gain.linearRampToValueAtTime(0, t + 0.3);
  }

  /** Queue every bar that starts within the next half second. */
  private schedule(): void {
    while (this.next < this.ctx.currentTime + 0.5) {
      const bar = SONG[this.bar]!;
      const t0 = this.next;
      const b = MUSIC.beat;
      // Oom-pah: the root on beats 1 and 3, its fifth on 2 and 4; sleigh bells on every beat, softer off it.
      for (let i = 0; i < 4; i++) {
        this.bass(hz(bar[0] + (i % 2 ? 7 : 0)), t0 + i * b);
        this.shake(t0 + i * b, 1);
        this.shake(t0 + (i + 0.5) * b, 0.45);
      }
      let t = t0;
      for (const [note, beats] of bar[1]) {
        this.bell(hz(note), t, beats * b);
        t += beats * b;
      }
      this.next += 4 * b;
      this.bar++;
      if (this.bar >= SONG.length) {
        this.bar = 0;
        this.next += MUSIC.gap * b;
      }
    }
  }

  /** A bell: a pure tone with a bright tine on top, ringing out. */
  private bell(f: number, t: number, len: number): void {
    const ring = Math.min(1.2, len + 0.35);
    for (const [mul, vol, dur] of [[1, 0.22, ring], [2, 0.08, ring * 0.6], [4.2, 0.05, 0.12]] as const) {
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f * mul;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(this.out);
      o.start(t);
      o.stop(t + dur + 0.02);
    }
  }

  private bass(f: number, t: number): void {
    const o = this.ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = f;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.28, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + MUSIC.beat * 0.9);
    o.connect(g).connect(this.out);
    o.start(t);
    o.stop(t + MUSIC.beat);
  }

  /** Sleigh bells: a short bright rattle of high noise. */
  private shake(t: number, vol: number): void {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 7500;
    f.Q.value = 3;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18 * vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    src.connect(f).connect(g).connect(this.out);
    src.start(t, (t * 7.31) % 0.8);
    src.stop(t + 0.1);
  }
}

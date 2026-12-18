/* ==========================================================================
   Foley engine — every sound is synthesized with Web Audio, so the page
   ships zero audio files and zero music. Effects only:
     · room tone          low filtered noise, rises with scroll speed
     · city air           distant band-passed hush, daytime scenes
     · keystrokes         short clicks whose rate follows scroll velocity
                          during the coding scenes (scrolling *types*)
     · commit tick        soft mechanical tick each time HEAD passes a commit
     · call chime         two-note chime when the client call lands
     · marker squeak      felt-tip on glass at the blueprint
     · deploy bell        bright bell when v1.0 ships
   Starts muted; only a user gesture (the sound toggle) creates the context.
   ========================================================================== */

type Ctx = AudioContext;

export class Foley {
  private ctx: Ctx | null = null;
  private master: GainNode | null = null;
  private roomGain: GainNode | null = null;
  private cityGain: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private lastKey = 0;
  enabled = false;

  async enable() {
    if (!this.ctx) this.build();
    const ctx = this.ctx!;
    if (ctx.state === 'suspended') await ctx.resume();
    this.enabled = true;
    this.master!.gain.setTargetAtTime(0.9, ctx.currentTime, 0.4);
  }

  disable() {
    this.enabled = false;
    if (this.ctx && this.master) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
  }

  private build() {
    const AC: typeof AudioContext =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    this.master = master;

    // 2 s of brown-ish noise, reused by every noisy source.
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.5;
    }
    this.noise = buf;

    // Room tone: a constant, very quiet low hush.
    const room = ctx.createBufferSource();
    room.buffer = buf;
    room.loop = true;
    const roomLp = ctx.createBiquadFilter();
    roomLp.type = 'lowpass';
    roomLp.frequency.value = 380;
    const roomGain = ctx.createGain();
    roomGain.gain.value = 0.05;
    room.connect(roomLp).connect(roomGain).connect(master);
    room.start();
    this.roomGain = roomGain;

    // City air: distant hush that is louder in daylight scenes.
    const city = ctx.createBufferSource();
    city.buffer = buf;
    city.loop = true;
    city.playbackRate.value = 1.7;
    const cityBp = ctx.createBiquadFilter();
    cityBp.type = 'bandpass';
    cityBp.frequency.value = 900;
    cityBp.Q.value = 0.4;
    const cityGain = ctx.createGain();
    cityGain.gain.value = 0;
    city.connect(cityBp).connect(cityGain).connect(master);
    city.start();
    this.cityGain = cityGain;
  }

  /** Called every frame with scroll velocity (px/frame) and the current film position. */
  update(velocity: number, sceneFloat: number) {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    const speed = Math.min(1, Math.abs(velocity) / 40);
    this.roomGain!.gain.setTargetAtTime(0.04 + speed * 0.05, t, 0.2);
    // Daylight for scenes 0–2, night after. City breathes more when moving.
    const day = sceneFloat < 2.6 ? 1 : Math.max(0, 1 - (sceneFloat - 2.6) * 2);
    this.cityGain!.gain.setTargetAtTime((0.025 + speed * 0.05) * (0.35 + day * 0.65), t, 0.3);

    // Keystrokes: during the backend and interface scenes, scrolling types.
    const coding = sceneFloat > 2.55 && sceneFloat < 4.6;
    if (coding && speed > 0.04) {
      const now = performance.now();
      const interval = 140 - speed * 100; // faster scroll, faster typing
      if (now - this.lastKey > interval * (0.6 + Math.random() * 0.8)) {
        this.lastKey = now;
        this.key();
      }
    }
  }

  private burst(freq: number, q: number, dur: number, gain: number, when = 0) {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.playbackRate.value = 2.5;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq;
    bp.Q.value = q;
    const g = ctx.createGain();
    const t = ctx.currentTime + when;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp).connect(g).connect(this.master!);
    src.start(t, Math.random() * 1.5, dur + 0.05);
  }

  private tone(freq: number, dur: number, gain: number, when = 0, type: OscillatorType = 'sine') {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const g = ctx.createGain();
    const t = ctx.currentTime + when;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master!);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  key() {
    if (!this.enabled || !this.ctx) return;
    const f = 1800 + Math.random() * 1600;
    this.burst(f, 6, 0.035, 0.22);
    this.burst(f * 0.45, 3, 0.05, 0.08, 0.012);
  }

  tick() {
    if (!this.enabled || !this.ctx) return;
    this.burst(3200, 10, 0.03, 0.18);
    this.tone(1250, 0.06, 0.03, 0, 'triangle');
  }

  cue(kind: 'chime' | 'marker' | 'deploy') {
    if (!this.enabled || !this.ctx) return;
    if (kind === 'chime') {
      this.tone(784, 0.6, 0.07);
      this.tone(1175, 0.9, 0.06, 0.16);
    } else if (kind === 'marker') {
      for (let i = 0; i < 5; i++) this.burst(2600 + i * 180, 14, 0.07, 0.05, i * 0.06);
    } else {
      [1046.5, 1318.5, 1568, 2093].forEach((f, i) => this.tone(f, 1.6 - i * 0.2, 0.05, i * 0.07));
      this.tone(523.25, 1.8, 0.04, 0);
    }
  }
}

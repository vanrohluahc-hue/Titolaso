// ---------------------------------------------------------------------------
// Procedural medieval soundscape: orchestral score + spatial battlefield SFX.
// No external audio files: every drum, choir, clash and horn is synthesised live.
// ---------------------------------------------------------------------------

const NOTE = {};
(() => {
  const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  for (let oct = 1; oct <= 7; oct++) for (let i = 0; i < 12; i++) NOTE[names[i] + oct] = 440 * Math.pow(2, (i - 9) / 12 + (oct - 4));
})();

const MODES = {
  menu: {
    bpm: 72, drums: 'none', bars: [
      { chord: ['D2', 'D3', 'A3', 'F4'], pad: 'choir', bass: 'D2', arp: ['D4', 'F4', 'A4', 'D5', 'A4', 'F4'] },
      { chord: ['A2', 'A3', 'E4', 'C5'], pad: 'choir', bass: 'A1', arp: ['A3', 'C4', 'E4', 'A4', 'E4', 'C4'] },
      { chord: ['Bb1', 'Bb2', 'F3', 'D4'], pad: 'choir', bass: 'Bb1', arp: ['Bb3', 'D4', 'F4', 'Bb4', 'F4', 'D4'] },
      { chord: ['F2', 'F3', 'C4', 'A4'], pad: 'choir', bass: 'F1', arp: ['F3', 'A3', 'C4', 'F4', 'C4', 'A3'] },
    ],
    melody: ['D5', 'F5', 'E5', 'D5', 'C5', 'A4', 'Bb4', 'A4'],
  },
  campaign: {
    bpm: 84, drums: 'soft', bars: [
      { chord: ['D2', 'A2', 'D3', 'F3'], pad: 'strings', bass: 'D2', arp: ['D4', 'A4', 'F4', 'A4', 'D5', 'A4', 'F4', 'E4'] },
      { chord: ['Bb1', 'F2', 'Bb2', 'D3'], pad: 'strings', bass: 'Bb1', arp: ['Bb3', 'F4', 'D4', 'F4', 'Bb4', 'F4', 'D4', 'C4'] },
      { chord: ['F2', 'C3', 'F3', 'A3'], pad: 'strings', bass: 'F2', arp: ['F4', 'C5', 'A4', 'C5', 'F5', 'C5', 'A4', 'G4'] },
      { chord: ['C2', 'G2', 'C3', 'E3'], pad: 'strings', bass: 'C2', arp: ['C4', 'G4', 'E4', 'G4', 'C5', 'G4', 'E4', 'D4'] },
    ],
    melody: ['A4', 'D5', 'C5', 'A4', 'Bb4', 'D5', 'C5', 'G4'],
  },
  battle: {
    bpm: 100, drums: 'war', bars: [
      { chord: ['D2', 'D3', 'A3', 'D4', 'F4'], pad: 'choir', bass: 'D2', arp: ['D2', 'D2', 'A2', 'D2', 'F2', 'D2', 'A2', 'C3'] },
      { chord: ['Bb1', 'Bb2', 'F3', 'Bb3', 'D4'], pad: 'choir', bass: 'Bb1', arp: ['Bb1', 'Bb1', 'F2', 'Bb1', 'D2', 'Bb1', 'F2', 'A2'] },
      { chord: ['C2', 'C3', 'G3', 'C4', 'E4'], pad: 'choir', bass: 'C2', arp: ['C2', 'C2', 'G2', 'C2', 'E2', 'C2', 'G2', 'Bb2'] },
      { chord: ['A1', 'A2', 'E3', 'A3', 'C4'], pad: 'choir', bass: 'A1', arp: ['A1', 'A1', 'E2', 'A1', 'C2', 'A1', 'E2', 'G2'] },
    ],
    melody: ['D5', 'D5', 'F5', 'E5', 'D5', 'C5', 'Bb4', 'A4', 'C5', 'D5', 'E5', 'F5', 'G5', 'F5', 'E5', 'D5'],
  },
  victory: {
    bpm: 96, drums: 'victory', bars: [
      { chord: ['D2', 'A2', 'D3', 'F#3', 'A3'], pad: 'choir', bass: 'D2', arp: ['D4', 'F#4', 'A4', 'D5', 'A4', 'F#4'] },
      { chord: ['G2', 'D3', 'G3', 'B3', 'D4'], pad: 'choir', bass: 'G2', arp: ['G3', 'B3', 'D4', 'G4', 'D4', 'B3'] },
      { chord: ['B1', 'B2', 'F#3', 'B3', 'D4'], pad: 'choir', bass: 'B1', arp: ['B3', 'D4', 'F#4', 'B4', 'F#4', 'D4'] },
      { chord: ['A2', 'E3', 'A3', 'C#4', 'E4'], pad: 'choir', bass: 'A2', arp: ['A3', 'C#4', 'E4', 'A4', 'E4', 'C#4'] },
    ],
    melody: ['D5', 'F#5', 'A5', 'F#5', 'G5', 'B5', 'A5', 'F#5', 'B5', 'D6', 'C#6', 'A5', 'E5', 'A5', 'C#6', 'D6'],
  },
  defeat: {
    bpm: 60, drums: 'toll', bars: [
      { chord: ['D2', 'A2', 'D3', 'F3'], pad: 'choir', bass: 'D2', arp: ['D3', 'F3', 'A3', 'D4'] },
      { chord: ['C2', 'G2', 'C3', 'Eb3'], pad: 'choir', bass: 'C2', arp: ['C3', 'Eb3', 'G3', 'C4'] },
      { chord: ['Bb1', 'F2', 'Bb2', 'D3'], pad: 'choir', bass: 'Bb1', arp: ['Bb2', 'D3', 'F3', 'Bb3'] },
      { chord: ['A1', 'E2', 'A2', 'C#3'], pad: 'choir', bass: 'A1', arp: ['A2', 'C#3', 'E3', 'A3'] },
    ],
    melody: ['D4', 'F4', 'E4', 'D4', 'C4', 'Bb3', 'A3', 'A3'],
  },
};

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.mode = null;
    this.musicVolume = 0.55;
    this.sfxVolume = 0.75;
    this.muted = false;
    this.step = 0;
    this.nextStepTime = 0;
    this.timer = null;
    this.noiseBuf = null;
    this.brownBuf = null;
    this.ambient = null;
    this.ambientGain = null;
    this.lastSfx = {};
    this.musicGain = null; this.sfxGain = null; this.master = null;
  }

  init() {
    if (this.ready) { if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 1;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 22; comp.ratio.value = 5; comp.attack.value = 0.005; comp.release.value = 0.25;
      this.master.connect(comp); comp.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain(); this.musicGain.gain.value = this.musicVolume * 0.62; this.musicGain.connect(this.master);
      this.sfxGain = this.ctx.createGain(); this.sfxGain.gain.value = this.sfxVolume * 0.9; this.sfxGain.connect(this.master);
      // reverb
      this.reverb = this.ctx.createConvolver();
      const len = this.ctx.sampleRate * 3.2; const imp = this.ctx.createBuffer(2, len, this.ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const d = imp.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.7); }
      this.reverb.buffer = imp;
      this.reverbGain = this.ctx.createGain(); this.reverbGain.gain.value = 0.36;
      this.reverb.connect(this.reverbGain); this.reverbGain.connect(this.master);
      // noise buffers
      const sr = this.ctx.sampleRate;
      const nb = this.ctx.createBuffer(1, sr * 2, sr); const nd = nb.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
      this.noiseBuf = nb;
      const bb = this.ctx.createBuffer(1, sr * 4, sr); const bd = bb.getChannelData(0);
      let last = 0;
      for (let i = 0; i < bd.length; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; bd[i] = last * 3.2; }
      this.brownBuf = bb;
      this.ready = true;
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      if (this.mode) { const m = this.mode; this.mode = null; this.setMusicMode(m); }
    } catch (e) { console.warn('Audio unavailable', e); this.ready = false; }
  }

  setVolumes(music, sfx) {
    this.musicVolume = music; this.sfxVolume = sfx;
    if (!this.ready) return;
    this.musicGain.gain.setTargetAtTime(this.muted ? 0 : music * 0.62, this.ctx.currentTime, 0.05);
    this.sfxGain.gain.setTargetAtTime(this.muted ? 0 : sfx * 0.9, this.ctx.currentTime, 0.05);
  }
  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.04);
  }

  // ------------------------------------------------------------------ music
  setMusicMode(mode) {
    if (this.mode === mode) return;
    this.mode = mode;
    if (!this.ready) return;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (!mode) return;
    this.step = 0;
    this.nextStepTime = this.ctx.currentTime + 0.12;
    // fade in new layer via gain
    this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicGain.gain.setTargetAtTime(this.muted ? 0 : this.musicVolume * 0.62, this.ctx.currentTime, 0.2);
    this.timer = setInterval(() => this._scheduler(), 70);
  }

  _scheduler() {
    if (!this.ready || !this.mode) return;
    const cfg = MODES[this.mode]; if (!cfg) return;
    const stepDur = 60 / cfg.bpm / 4;
    const now = this.ctx.currentTime;
    if (this.nextStepTime < now - 0.5) this.nextStepTime = now + 0.05;
    let guard = 0;
    while (this.nextStepTime < now + 0.22 && guard++ < 16) {
      this._scheduleStep(this.step, this.nextStepTime, cfg, stepDur);
      this.nextStepTime += stepDur;
      this.step++;
    }
  }

  _scheduleStep(step, t, cfg, stepDur) {
    const barLen = 16;
    const barIdx = Math.floor(step / barLen) % cfg.bars.length;
    const s = step % barLen;
    const bar = cfg.bars[barIdx];
    const mode = this.mode;
    // Pads / choir at bar start
    if (s === 0) {
      if (bar.pad === 'choir') {
        this._choir(t, bar.chord, stepDur * barLen * 0.98, mode === 'menu' ? 0.16 : 0.2);
        this._strings(t, bar.chord.slice(0, 3), stepDur * barLen, 0.055, 0.45);
      } else {
        this._strings(t, bar.chord, stepDur * barLen, mode === 'defeat' ? 0.1 : 0.075, 0.5);
        if (s === 0) this._softPad(t, bar.chord[0], stepDur * barLen, 0.07);
      }
      if (mode === 'battle' || mode === 'victory') {
        // war horn fanfare every 4 bars
        if (Math.floor(step / barLen) % 2 === 0) this._hornCall(t + stepDur * 0.5, bar.chord[0], stepDur * 4.2, 0.12);
      }
      if (mode === 'menu') {
        this._hornCall(t, bar.chord[0], stepDur * 10, 0.085);
        this._softPad(t, bar.chord[0], stepDur * 16, 0.11);
      }
      if (mode === 'defeat') {
        this._bell(t + stepDur * 0, bar.chord[0], 0.16);
        this._bell(t + stepDur * 8, bar.chord[0], 0.11);
      }
    }
    // Arpeggio / lute
    const arp = bar.arp;
    const arpEvery = mode === 'campaign' ? 2 : mode === 'battle' ? 2 : mode === 'defeat' ? 4 : 3;
    if (s % arpEvery === 0) {
      const idx = Math.floor(s / arpEvery) % arp.length;
      const n = arp[idx];
      if (mode === 'campaign') this._pluck(t, n, 0.12, 0.65);
      else if (mode === 'menu') this._pluck(t, n, 0.07, 0.7);
      else if (mode === 'battle') this._lowString(t, n, stepDur * 1.8, 0.085);
      else if (mode === 'victory') { this._pluck(t, n, 0.1, 0.65); this._lowString(t, n, stepDur * 1.8, 0.05); }
      else this._pluck(t, n, 0.06, 0.7);
    }
    // Lead melody sparse
    if (mode === 'battle' && (s === 0 || s === 6 || s === 10) && barIdx % 2 === 0) {
      const mel = cfg.melody[((Math.floor(step / barLen)) * 3 + (s === 0 ? 0 : s === 6 ? 1 : 2)) % cfg.melody.length];
      this._brass(t, mel, stepDur * 3.2, 0.06);
    }
    if ((mode === 'victory' || mode === 'menu') && (s === 0 || s === 8)) {
      const mel = cfg.melody[((Math.floor(step / barLen)) * 2 + (s === 0 ? 0 : 1)) % cfg.melody.length];
      if (mode === 'victory') this._brass(t, mel, stepDur * 4.5, 0.085);
      else this._hornCall(t, mel, stepDur * 5, 0.045);
    }
    if (mode === 'campaign' && (s === 0 || s === 10)) {
      const mel = cfg.melody[(Math.floor(step / barLen) * 2 + (s === 0 ? 0 : 1)) % cfg.melody.length];
      this._flute(t, mel, stepDur * 5.5, 0.065);
    }
    // Drums
    if (cfg.drums === 'war') {
      if (s === 0 || s === 8) this._drum(t, 0, 0.58, 0.55);
      if (s === 3 || s === 11) this._drum(t, 1, 0.36, 0.42);
      if (s === 6 || s === 14) this._drum(t, 2, 0.28, 0.36);
      if (s === 12) this._drum(t, 1, 0.3, 0.36);
      if (s % 2 === 0) this._tick(t, 0.035);
      if (s === 4 || s === 12) this._tomFill(t, 0.12);
    } else if (cfg.drums === 'victory') {
      if (s === 0 || s === 8) this._drum(t, 0, 0.5, 0.5);
      if (s === 4 || s === 12) this._drum(t, 1, 0.3, 0.4);
      if (s === 14) this._drum(t, 2, 0.22, 0.32);
    } else if (cfg.drums === 'soft') {
      if (s === 0) this._frameDrum(t, 0.24);
      if (s === 8) this._frameDrum(t, 0.16);
      if (s === 6 || s === 14) this._shaker(t, 0.035);
    } else if (cfg.drums === 'toll') {
      if (s === 0) this._softPad(t, bar.chord[0], stepDur * 16, 0.1);
    }
  }

  // ------------------------------------------------------------- instruments
  _env(g, t, a, d, peak, sustain = 0.0001) {
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, sustain), t + a + d);
  }
  _noise(t, dur, { type = 'bandpass', freq = 1000, q = 1, gain = 0.3, pan = 0, sweep = null, attack = 0.005, brown = false, wet = 0.12 } = {}) {
    const c = this.ctx; if (!c) return;
    const src = c.createBufferSource(); src.buffer = brown ? this.brownBuf : this.noiseBuf; src.loop = true;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweep) f.frequency.exponentialRampToValueAtTime(Math.max(40, sweep), t + dur);
    const g = c.createGain(); this._env(g, t, attack, dur, gain, 0.0001);
    const p = c.createStereoPanner(); p.pan.value = pan;
    src.connect(f); f.connect(g); g.connect(p); p.connect(this.sfxGain);
    if (wet) { const w = c.createGain(); w.gain.value = wet; g.connect(w); w.connect(this.reverb); }
    src.start(t, Math.random() * 1.2); src.stop(t + dur + attack + 0.05);
  }
  _tone(t, { type = 'sine', freq = 440, freqEnd = null, dur = 0.3, gain = 0.2, pan = 0, attack = 0.005, wet = 0.15, dest = null, detune = 0 } = {}) {
    const c = this.ctx; if (!c) return;
    const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t); o.detune.value = detune;
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    const g = c.createGain(); this._env(g, t, attack, dur, gain, 0.0001);
    const p = c.createStereoPanner(); p.pan.value = pan;
    o.connect(g); g.connect(p); p.connect(dest || this.sfxGain);
    if (wet) { const w = c.createGain(); w.gain.value = wet; g.connect(w); w.connect(this.reverb); }
    o.start(t); o.stop(t + dur + attack + 0.05);
  }
  _drum(t, kind, gain, pitch = 0.5) {
    const c = this.ctx;
    const f = [62, 92, 140][kind] * (0.9 + Math.random() * 0.2) * (pitch + 0.5);
    this._tone(t, { type: 'sine', freq: f * 1.7, freqEnd: f * 0.45, dur: 0.36 + kind * 0.05, gain, attack: 0.004, wet: 0.35 });
    this._tone(t, { type: 'triangle', freq: f * 1.1, freqEnd: f * 0.5, dur: 0.22, gain: gain * 0.5, attack: 0.003, wet: 0.2 });
    this._noise(t, 0.09, { type: 'lowpass', freq: 650, gain: gain * 0.35, wet: 0.25 });
  }
  _tomFill(t, gain) {
    for (let i = 0; i < 3; i++) this._tone(t + i * 0.075, { type: 'sine', freq: 150 - i * 22, freqEnd: 74 - i * 8, dur: 0.18, gain: gain * (0.8 + i * 0.25), wet: 0.2 });
  }
  _tick(t, gain) { this._noise(t, 0.035, { type: 'highpass', freq: 5600, gain, wet: 0.05 }); }
  _shaker(t, gain) { this._noise(t, 0.08, { type: 'highpass', freq: 4800, gain, wet: 0.1 }); }
  _frameDrum(t, gain) {
    this._tone(t, { type: 'sine', freq: 120, freqEnd: 68, dur: 0.32, gain, attack: 0.004, wet: 0.3 });
    this._noise(t, 0.1, { type: 'bandpass', freq: 320, q: 0.8, gain: gain * 0.4, wet: 0.2 });
  }
  _bell(t, note, gain) {
    const f = typeof note === 'string' ? NOTE[note] : 146.8;
    for (const [mul, g] of [[0.5, 0.8], [1, 1], [1.5, 0.5], [2.01, 0.35], [2.67, 0.22], [4.1, 0.12]]) {
      this._tone(t, { type: 'sine', freq: f * mul, dur: 4.2 / (mul * 0.6 + 0.4), gain: gain * g * 0.4, attack: 0.01, wet: 0.6, dest: this.musicGain });
    }
  }
  _choir(t, notes, dur, gain) {
    const c = this.ctx;
    const bus = c.createGain(); bus.gain.value = gain;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = 0.4;
    const form1 = c.createBiquadFilter(); form1.type = 'peaking'; form1.frequency.value = 700; form1.Q.value = 3; form1.gain.value = 7;
    const form2 = c.createBiquadFilter(); form2.type = 'peaking'; form2.frequency.value = 1150; form2.Q.value = 4; form2.gain.value = 5;
    // envelope swell
    bus.gain.setValueAtTime(0.0001, t);
    bus.gain.linearRampToValueAtTime(gain, t + Math.min(1.1, dur * 0.35));
    bus.gain.setValueAtTime(gain, t + dur * 0.72);
    bus.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    bus.connect(lp); lp.connect(form1); form1.connect(form2); form2.connect(this.musicGain);
    const wet = c.createGain(); wet.gain.value = 0.8; form2.connect(wet); wet.connect(this.reverb);
    for (const n of notes) {
      const f = NOTE[n] || parseFloat(n); if (!f) continue;
      for (let v = 0; v < 3; v++) {
        const o = c.createOscillator(); o.type = v === 0 ? 'sawtooth' : 'triangle';
        o.frequency.value = f * (v === 0 ? 1 : v === 1 ? 2 : 0.5) * 1.0; o.detune.value = (v - 1) * 7 + (Math.random() - 0.5) * 6;
        const g = c.createGain(); g.gain.value = v === 0 ? 0.16 : v === 1 ? 0.1 : 0.14;
        const lfo = c.createOscillator(); lfo.frequency.value = 4.6 + Math.random() * 1.2; const lg = c.createGain(); lg.gain.value = 4.5; lfo.connect(lg); lg.connect(o.detune); lfo.start(t); lfo.stop(t + dur + 0.1);
        o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.15);
      }
    }
  }
  _strings(t, notes, dur, gain, cutoff = 0.5) {
    const c = this.ctx;
    const bus = c.createGain(); bus.gain.value = gain;
    bus.gain.setValueAtTime(0.0001, t); bus.gain.linearRampToValueAtTime(gain, t + 0.7); bus.gain.setValueAtTime(gain, t + dur * 0.7); bus.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500 + cutoff * 1000; lp.Q.value = 0.5;
    bus.connect(lp); lp.connect(this.musicGain);
    const w = c.createGain(); w.gain.value = 0.5; lp.connect(w); w.connect(this.reverb);
    for (const n of notes) {
      const f = NOTE[n] || parseFloat(n); if (!f) continue;
      for (let v = 0; v < 2; v++) {
        const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = v === 0 ? -6 : 7;
        const g = c.createGain(); g.gain.value = 0.12;
        const trem = c.createOscillator(); trem.frequency.value = 5; const tg = c.createGain(); tg.gain.value = 0.02; trem.connect(tg); tg.connect(g.gain); trem.start(t); trem.stop(t + dur + 0.05);
        o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.1);
      }
    }
  }
  _softPad(t, note, dur, gain) {
    const f = NOTE[note] || 73.4;
    this._tone(t, { type: 'sine', freq: f, dur, gain, attack: Math.min(1.6, dur * 0.3), wet: 0.2, dest: this.musicGain });
    this._tone(t, { type: 'triangle', freq: f * 2, dur, gain: gain * 0.3, attack: Math.min(1.6, dur * 0.3), wet: 0.2, dest: this.musicGain });
  }
  _pluck(t, note, dur, gain) {
    const c = this.ctx; const f = NOTE[note] || 293.6;
    const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
    const o2 = c.createOscillator(); o2.type = 'sawtooth'; o2.frequency.value = f * 2.005;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.25);
    const g2 = c.createGain(); g2.gain.value = 0.18;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(3200, t); lp.frequency.exponentialRampToValueAtTime(700, t + 0.8);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp); lp.connect(this.musicGain);
    const w = c.createGain(); w.gain.value = 0.3; lp.connect(w); w.connect(this.reverb);
    o.start(t); o2.start(t); o.stop(t + 1.4); o2.stop(t + 1.4);
  }
  _lowString(t, note, dur, gain) {
    const c = this.ctx; const f = NOTE[note] || 73.4;
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
    const o2 = c.createOscillator(); o2.type = 'sawtooth'; o2.frequency.value = f * 1.005;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(720, t); lp.frequency.exponentialRampToValueAtTime(280, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.025); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(this.musicGain);
    o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  _hornCall(t, note, dur, gain) {
    const c = this.ctx; const f = NOTE[note] || 73.4;
    for (const [mul, vol] of [[1, 1], [1.5, 0.5], [2, 0.42], [3, 0.16]]) {
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * mul * 0.985, t); o.frequency.linearRampToValueAtTime(f * mul, t + 0.25);
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 680 + f * 2; lp.Q.value = 1.2;
      const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain * vol, t + Math.min(0.35, dur * 0.3)); g.gain.setValueAtTime(gain * vol, t + dur * 0.72); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(lp); lp.connect(g); g.connect(this.musicGain);
      const w = c.createGain(); w.gain.value = 0.55; g.connect(w); w.connect(this.reverb);
      o.start(t); o.stop(t + dur + 0.1);
    }
  }
  _brass(t, note, dur, gain) {
    const f = NOTE[note] || 440;
    for (const [mul, vol] of [[1, 1], [2, 0.5], [3, 0.2]]) {
      const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f * mul;
      const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(600, t); lp.frequency.linearRampToValueAtTime(2300, t + 0.08); lp.frequency.exponentialRampToValueAtTime(800, t + dur);
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain * vol, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(lp); lp.connect(g); g.connect(this.musicGain);
      const w = this.ctx.createGain(); w.gain.value = 0.5; g.connect(w); w.connect(this.reverb);
      o.start(t); o.stop(t + dur + 0.1);
    }
  }
  _flute(t, note, dur, gain) {
    const f = NOTE[note] || 440;
    this._tone(t, { type: 'sine', freq: f, dur, gain, attack: 0.12, wet: 0.55, dest: this.musicGain });
    this._tone(t, { type: 'triangle', freq: f * 2, dur, gain: gain * 0.18, attack: 0.15, wet: 0.55, dest: this.musicGain });
  }

  // ------------------------------------------------------------------- SFX
  playSfx(name, opts = {}) {
    if (!this.ready) return;
    const ctx = this.ctx; const now = ctx.currentTime + 0.005;
    const pan = Math.max(-0.85, Math.min(0.85, opts.pan || 0));
    const gain = (opts.gain ?? 1) * (opts.dist != null ? Math.max(0.08, 1 / (1 + opts.dist / 26)) : 1);
    // throttle repeated sounds
    const throttle = { swordClash: 0.045, shieldBlock: 0.05, swordHit: 0.05, arrowWhoosh: 0.06, arrowImpact: 0.05, bowShot: 0.08, battleCry: 0.2, cheer: 0.3, horseGallop: 0.07, fireCrackle: 0.15, drumHit: 0.06, step: 0.12 }[name] || 0.02;
    if (this.lastSfx[name] && now - this.lastSfx[name] < throttle) return;
    this.lastSfx[name] = now;
    const helper = { ...opts, pan };
    switch (name) {
      case 'swordClash': {
        const base = 1800 + Math.random() * 1600;
        for (const [mul, g] of [[1, 0.18], [1.48, 0.14], [2.07, 0.11], [2.91, 0.07], [3.6, 0.05]]) {
          this._tone(now, { type: 'triangle', freq: base * mul, freqEnd: base * mul * 0.985, dur: 0.16 + Math.random() * 0.12, gain: g * gain, pan, wet: 0.35 });
        }
        this._noise(now, 0.07, { type: 'bandpass', freq: 3600, q: 1.2, gain: 0.28 * gain, pan, wet: 0.3 });
        break;
      }
      case 'swordHit':
        this._noise(now, 0.08, { type: 'lowpass', freq: 700, q: 0.8, gain: 0.3 * gain, pan, wet: 0.15 });
        this._tone(now, { type: 'triangle', freq: 900 + Math.random() * 500, dur: 0.12, gain: 0.1 * gain, pan, wet: 0.2 });
        this._tone(now, { type: 'sine', freq: 130, freqEnd: 70, dur: 0.12, gain: 0.22 * gain, pan, wet: 0.1 });
        break;
      case 'shieldBlock':
        this._noise(now, 0.11, { type: 'lowpass', freq: 420, q: 1.5, gain: 0.42 * gain, pan, wet: 0.1 });
        this._tone(now, { type: 'sine', freq: 165, freqEnd: 95, dur: 0.14, gain: 0.35 * gain, pan, wet: 0.1 });
        this._tone(now, { type: 'triangle', freq: 1400, dur: 0.05, gain: 0.05 * gain, pan, wet: 0.2 });
        break;
      case 'hitFlesh':
        this._noise(now, 0.09, { type: 'lowpass', freq: 320, gain: 0.36 * gain, pan, wet: 0.05 });
        break;
      case 'bowShot':
        this._noise(now, 0.14, { type: 'bandpass', freq: 1400, sweep: 500, q: 1.4, gain: 0.32 * gain, pan, wet: 0.2 });
        this._tone(now, { type: 'triangle', freq: 220, freqEnd: 110, dur: 0.12, gain: 0.18 * gain, pan, wet: 0.15 });
        break;
      case 'arrowWhoosh':
        this._noise(now, 0.22, { type: 'bandpass', freq: 900, sweep: 3200, q: 2.4, gain: 0.16 * gain, pan, wet: 0.15, attack: 0.04 });
        break;
      case 'arrowImpact':
        this._noise(now, 0.06, { type: 'bandpass', freq: 900, q: 2, gain: 0.25 * gain, pan, wet: 0.1 });
        this._tone(now, { type: 'sine', freq: 190, freqEnd: 90, dur: 0.08, gain: 0.2 * gain, pan, wet: 0.05 });
        break;
      case 'crowdRoar':
      case 'chargeCry': {
        this._crowdVoice(now, gain, pan, name === 'chargeCry' ? 1.15 : 0.95, 1.6);
        break;
      }
      case 'battleCry': {
        this._crowdVoice(now, gain * 0.9, pan, 0.8 + Math.random() * 0.35, 1.0);
        break;
      }
      case 'cheer': {
        this._cheer(now, gain, pan);
        break;
      }
      case 'horn': {
        for (const [mul, vol] of [[1, 1], [1.5, 0.55], [2, 0.42], [3, 0.18]]) {
          this._tone(now, { type: 'sawtooth', freq: 98 * mul, dur: 1.8, gain: 0.16 * gain * vol, pan, attack: 0.16, wet: 0.5, attackCurve: true });
        }
        const lp = null;
        break;
      }
      case 'trebuchetFire': {
        for (let i = 0; i < 5; i++) this._noise(now + i * 0.06, 0.12, { type: 'bandpass', freq: 240 + i * 40, q: 2.6, gain: 0.1 * gain, pan, wet: 0.2 });
        this._noise(now + 0.32, 0.4, { type: 'bandpass', freq: 500, sweep: 1400, q: 0.9, gain: 0.36 * gain, pan, wet: 0.35 });
        this._tone(now + 0.3, { type: 'sine', freq: 95, freqEnd: 42, dur: 0.4, gain: 0.4 * gain, pan, wet: 0.25 });
        break;
      }
      case 'trebuchetCreak': {
        for (let i = 0; i < 4; i++) this._noise(now + i * 0.11, 0.1, { type: 'bandpass', freq: 190 + i * 26, q: 4, gain: 0.16 * gain, pan, wet: 0.3 });
        break;
      }
      case 'stoneImpact':
      case 'explosion': {
        this._tone(now, { type: 'sine', freq: 88, freqEnd: 28, dur: 0.75, gain: 0.65 * gain, pan, wet: 0.45 });
        this._noise(now, 0.85, { type: 'lowpass', freq: 900, sweep: 140, q: 0.7, gain: 0.65 * gain, pan, wet: 0.45, brown: true });
        this._noise(now + 0.02, 0.35, { type: 'bandpass', freq: 1800, q: 0.8, gain: 0.28 * gain, pan, wet: 0.4 });
        for (let i = 0; i < 6; i++) this._noise(now + 0.25 + Math.random() * 0.9, 0.06, { type: 'bandpass', freq: 500 + Math.random() * 1500, q: 2, gain: 0.12 * gain, pan, wet: 0.2 });
        break;
      }
      case 'gateHit': {
        this._tone(now, { type: 'sine', freq: 76, freqEnd: 34, dur: 0.5, gain: 0.62 * gain, pan, wet: 0.35 });
        this._noise(now, 0.35, { type: 'lowpass', freq: 480, gain: 0.5 * gain, pan, wet: 0.25, brown: true });
        for (let i = 0; i < 3; i++) this._noise(now + 0.02 + i * 0.045, 0.08, { type: 'bandpass', freq: 900 + i * 300, q: 2.5, gain: 0.2 * gain, pan, wet: 0.3 });
        break;
      }
      case 'gateBreak': {
        this._tone(now, { type: 'sine', freq: 70, freqEnd: 26, dur: 1.1, gain: 0.8 * gain, pan, wet: 0.5 });
        this._noise(now, 1.3, { type: 'lowpass', freq: 1400, sweep: 120, q: 0.8, gain: 0.7 * gain, pan, wet: 0.5, brown: true });
        for (let i = 0; i < 9; i++) this._noise(now + 0.05 + Math.random() * 0.8, 0.09, { type: 'bandpass', freq: 500 + Math.random() * 1700, q: 2, gain: 0.25 * gain, pan, wet: 0.3 });
        break;
      }
      case 'oilPour': {
        this._noise(now, 1.1, { type: 'bandpass', freq: 420, sweep: 260, q: 1.1, gain: 0.3 * gain, pan, wet: 0.25, brown: true, attack: 0.15 });
        this._noise(now + 0.45, 1.2, { type: 'highpass', freq: 2800, gain: 0.14 * gain, pan, wet: 0.2, attack: 0.1 });
        break;
      }
      case 'fireCrackle': {
        for (let i = 0; i < 4; i++) this._noise(now + Math.random() * 0.3, 0.025 + Math.random() * 0.03, { type: 'bandpass', freq: 1500 + Math.random() * 2500, q: 1.5, gain: 0.22 * gain, pan, wet: 0.1 });
        this._noise(now, 0.5, { type: 'bandpass', freq: 500, q: 0.8, gain: 0.08 * gain, pan, wet: 0.2, brown: true, attack: 0.1 });
        break;
      }
      case 'ladderClatter':
        this._noise(now, 0.18, { type: 'bandpass', freq: 520, q: 2.2, gain: 0.3 * gain, pan, wet: 0.25 });
        this._tone(now, { type: 'triangle', freq: 240, freqEnd: 180, dur: 0.14, gain: 0.15 * gain, pan, wet: 0.2 });
        break;
      case 'horseGallop':
        this._tone(now, { type: 'sine', freq: 105, freqEnd: 55, dur: 0.1, gain: 0.22 * gain, pan, wet: 0.15 });
        this._noise(now, 0.06, { type: 'lowpass', freq: 500, gain: 0.16 * gain, pan, wet: 0.15 });
        break;
      case 'hoofBeat':
        this._tone(now, { type: 'sine', freq: 120, freqEnd: 60, dur: 0.09, gain: 0.24 * gain, pan, wet: 0.12 });
        this._noise(now, 0.05, { type: 'lowpass', freq: 600, gain: 0.2 * gain, pan, wet: 0.1 });
        break;
      case 'step':
        this._noise(now, 0.05, { type: 'lowpass', freq: 380, gain: 0.14 * gain, pan, wet: 0.05 });
        break;
      case 'drumHit':
        this._drum(now, 0, 0.5 * gain, 0.5);
        break;
      case 'hornCall':
        for (const [mul, vol] of [[1, 1], [1.5, 0.55], [2, 0.42], [3, 0.16]]) {
          this._tone(now, { type: 'sawtooth', freq: 110 * mul, dur: 1.9, gain: 0.22 * gain * vol, pan, attack: 0.18, wet: 0.55 });
        }
        break;
      case 'uiClick': this._tone(now, { type: 'triangle', freq: 420, freqEnd: 320, dur: 0.06, gain: 0.12, wet: 0.1, dest: this.musicGain }); break;
      case 'uiOpen':
        this._tone(now, { type: 'triangle', freq: 260, freqEnd: 390, dur: 0.12, gain: 0.09, wet: 0.2, dest: this.musicGain });
        this._noise(now, 0.12, { type: 'bandpass', freq: 1500, q: 1, gain: 0.045, wet: 0.15 });
        break;
      case 'uiDeny': this._tone(now, { type: 'sawtooth', freq: 150, freqEnd: 100, dur: 0.14, gain: 0.1, wet: 0.05 }); break;
      case 'thunder':
        this._noise(now, 0.5, { type: 'bandpass', freq: 2600, q: 0.8, gain: 0.22 * gain, wet: 0.3 });
        this._noise(now + 0.12, 3.2, { type: 'lowpass', freq: 240, q: 0.6, gain: 0.55 * gain, wet: 0.6, brown: true, attack: 0.1 });
        break;
      default: break;
    }
  }

  _crowdVoice(t, gain, pan, pitch, dur) {
    const c = this.ctx;
    // layered formant "HAAA" shouts
    for (let v = 0; v < 4; v++) {
      const start = t + v * 0.035 + Math.random() * 0.03;
      const base = (90 + Math.random() * 42) * pitch;
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(base * 0.82, start); o.frequency.linearRampToValueAtTime(base * 1.14, start + 0.14); o.frequency.exponentialRampToValueAtTime(base * 0.72, start + dur);
      const f1 = c.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 620 + Math.random() * 180; f1.Q.value = 2.6;
      const f2 = c.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 1100 + Math.random() * 300; f2.Q.value = 3.2;
      const g = c.createGain(); g.gain.setValueAtTime(0.0001, start); g.gain.linearRampToValueAtTime(0.16 * gain * (0.54 + Math.random() * 0.1) * 3, start + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      const p = c.createStereoPanner(); p.pan.value = Math.max(-0.9, Math.min(0.9, pan + (Math.random() - 0.5) * 0.35));
      o.connect(f1); o.connect(f2); f1.connect(g); f2.connect(g); g.connect(p); p.connect(this.sfxGain);
      const w = c.createGain(); w.gain.value = 0.45; g.connect(w); w.connect(this.reverb);
      o.start(start); o.stop(start + dur + 0.05);
      const n = c.createBufferSource(); n.buffer = this.noiseBuf; n.loop = true;
      const nf = c.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 900 + Math.random() * 500; nf.Q.value = 1.4;
      const ng = c.createGain(); ng.gain.setValueAtTime(0.0001, start); ng.gain.linearRampToValueAtTime(0.035 * gain, start + 0.06); ng.gain.exponentialRampToValueAtTime(0.0001, start + dur * 0.8);
      n.connect(nf); nf.connect(ng); ng.connect(p); n.start(start, Math.random()); n.stop(start + dur);
    }
  }
  _cheer(t, gain, pan) {
    const c = this.ctx;
    for (let v = 0; v < 7; v++) {
      const start = t + Math.random() * 0.25 - 0.1; const dur = 1.6 + Math.random() * 1.2;
      const base = 130 + Math.random() * 150;
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(base, start); o.frequency.linearRampToValueAtTime(base * (1.15 + Math.random() * 0.35), start + 0.35); o.frequency.linearRampToValueAtTime(base * 1.0, start + dur);
      const f1 = c.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 700 + Math.random() * 500; f1.Q.value = 1.8;
      const g = c.createGain(); g.gain.setValueAtTime(0.0001, start); g.gain.linearRampToValueAtTime(0.09 * gain, start + 0.22); g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      const p = c.createStereoPanner(); p.pan.value = Math.max(-0.9, Math.min(0.9, pan + (Math.random() - 0.5) * 0.6));
      o.connect(f1); f1.connect(g); g.connect(p); p.connect(this.sfxGain);
      const w = c.createGain(); w.gain.value = 0.6; g.connect(w); w.connect(this.reverb);
      o.start(start); o.stop(start + dur + 0.05);
    }
    this._noise(t, 2.2, { type: 'bandpass', freq: 850, q: 0.7, gain: 0.12 * gain, pan, attack: 0.3, wet: 0.5 });
  }

  // ----------------------------------------------------------- battle ambience
  startAmbience(kind = 'battle') {
    if (!this.ready) return;
    this.stopAmbience();
    const c = this.ctx, now = c.currentTime;
    const g = c.createGain(); g.gain.value = 0.0001; g.connect(this.sfxGain);
    const src = c.createBufferSource(); src.buffer = this.brownBuf; src.loop = true;
    const f = c.createBiquadFilter(); f.type = kind === 'battle' ? 'bandpass' : 'lowpass'; f.frequency.value = kind === 'battle' ? 420 : 600; f.Q.value = 0.45;
    const wind = c.createBufferSource(); wind.buffer = this.noiseBuf; wind.loop = true;
    const wf = c.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 480; wf.Q.value = 0.6;
    const wg = c.createGain(); wg.gain.value = 0.035;
    // slow swell for crowd bed
    const lfo = c.createOscillator(); lfo.frequency.value = 0.13; const lg = c.createGain(); lg.gain.value = 0.045;
    const base = kind === 'battle' ? 0.11 : 0.035;
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(base, now + 1.6);
    lfo.connect(lg); lg.connect(g.gain);
    src.connect(f); f.connect(g); g.connect(this.sfxGain);
    wind.connect(wf); wf.connect(wg); wg.connect(this.sfxGain);
    if (kind === 'battle') { f.connect(g); } // no-op
    src.start(now); wind.start(now); lfo.start(now);
    this.ambient = { g, src, wind, lfo, wf, wg };
    this.ambientGain = g;
  }
  setAmbienceLevel(level) {
    if (!this.ambient) return;
    this.ambient.g.gain.setTargetAtTime(level, this.ctx.currentTime, 0.4);
  }
  stopAmbience() {
    if (!this.ambient) return;
    try { const now = this.ctx.currentTime; this.ambient.g.gain.setTargetAtTime(0.0001, now, 0.15); this.ambient.src.stop(now + 0.8); this.ambient.wind.stop(now + 0.8); this.ambient.lfo.stop(now + 0.8); } catch { /* ignore */ }
    this.ambient = null;
  }

  // Position helper: compute pan/gain from a 3D source relative to listener yaw.
  spatial(x, z, listener, range = 55) {
    const dx = x - listener.x, dz = z - listener.z;
    const dist = Math.hypot(dx, dz);
    // camera right vector for yaw (Three.js convention: forward = (-sin(yaw), -cos(yaw)))
    const rx = Math.cos(listener.yaw || 0), rz = -Math.sin(listener.yaw || 0);
    const pan = dist > 0.01 ? ((dx * rx + dz * rz) / dist) * Math.min(1, dist / 10) : 0;
    return { pan: pan * 0.85, dist: Math.min(dist, range), gain: 1 };
  }
}

export const audio = new AudioEngine();

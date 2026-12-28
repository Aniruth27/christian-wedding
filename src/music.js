// Gentle, original instrumental generated in the browser with the Web Audio API.
// Harmony follows the classic public-domain "Canon in D" chord cycle
// (D – A – Bm – F#m – G – D – G – A), played as soft harp-like arpeggios over a warm pad.

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

// bass, triad (mid-range), melody note
const BARS = [
    { bass: 38, triad: [62, 66, 69], melody: 78 }, // D
    { bass: 45, triad: [61, 64, 69], melody: 76 }, // A
    { bass: 47, triad: [62, 66, 71], melody: 74 }, // Bm
    { bass: 42, triad: [61, 66, 69], melody: 73 }, // F#m
    { bass: 43, triad: [62, 67, 71], melody: 71 }, // G
    { bass: 38, triad: [62, 66, 69], melody: 69 }, // D
    { bass: 43, triad: [62, 67, 71], melody: 71 }, // G
    { bass: 45, triad: [61, 64, 69], melody: 73 }, // A
];
const BAR_SECONDS = 4.8;
const ARP_PATTERN = [0, 1, 2, 3, 2, 1, 2, 1];

export function createMusic() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return { play: () => Promise.reject(new Error('no audio')), pause: () => {}, dispose: () => {} };

    let ctx = null;
    let master = null;
    let reverb = null;
    let timer = null;
    let barIndex = 0;
    let nextBarTime = 0;
    let running = false;

    const makeReverb = () => {
        const len = ctx.sampleRate * 3.2;
        const buf = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let c = 0; c < 2; c++) {
            const d = buf.getChannelData(c);
            for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
        }
        const conv = ctx.createConvolver();
        conv.buffer = buf;
        return conv;
    };

    const tone = (freq, start, dur, { type = 'sine', gain = 0.1, attack = 0.01, release = dur } = {}) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.exponentialRampToValueAtTime(gain, start + attack);
        g.gain.exponentialRampToValueAtTime(0.0001, start + release);
        osc.connect(g);
        g.connect(master);
        g.connect(reverb);
        osc.start(start);
        osc.stop(start + dur + 0.1);
    };

    const scheduleBar = (bar, t) => {
        const notes = [bar.triad[0], bar.triad[1], bar.triad[2], bar.triad[0] + 12];
        const step = BAR_SECONDS / ARP_PATTERN.length;
        ARP_PATTERN.forEach((p, i) => {
            const f = midi(notes[p]);
            tone(f, t + i * step, 2.2, { type: 'triangle', gain: 0.09, release: 2.2 });
            tone(f * 2, t + i * step, 1.2, { type: 'sine', gain: 0.025, release: 1.2 });
        });
        // warm pad + bass
        bar.triad.forEach(n => tone(midi(n - 12), t, BAR_SECONDS + 1.2, { type: 'sine', gain: 0.035, attack: 1.4, release: BAR_SECONDS + 1.2 }));
        tone(midi(bar.bass), t, BAR_SECONDS, { type: 'sine', gain: 0.12, attack: 0.08, release: BAR_SECONDS });
        // singing melody line
        tone(midi(bar.melody), t + 0.05, BAR_SECONDS * 0.9, { type: 'sine', gain: 0.05, attack: 0.5, release: BAR_SECONDS * 0.9 });
    };

    const tick = () => {
        if (!running) return;
        while (nextBarTime < ctx.currentTime + 2) {
            scheduleBar(BARS[barIndex % BARS.length], nextBarTime);
            barIndex += 1;
            nextBarTime += BAR_SECONDS;
        }
    };

    return {
        async play() {
            if (!ctx) {
                ctx = new Ctx();
                master = ctx.createGain();
                master.gain.value = 0.9;
                master.connect(ctx.destination);
                reverb = makeReverb();
                const wet = ctx.createGain();
                wet.gain.value = 0.55;
                reverb.connect(wet);
                wet.connect(ctx.destination);
                nextBarTime = ctx.currentTime + 0.2;
            }
            await ctx.resume();
            running = true;
            tick();
            clearInterval(timer);
            timer = setInterval(tick, 500);
        },
        pause() {
            running = false;
            clearInterval(timer);
            if (ctx) ctx.suspend();
        },
        dispose() {
            running = false;
            clearInterval(timer);
            if (ctx) ctx.close();
        },
    };
}

class SoundEngine {
    constructor() {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.3; // Prevent clipping
        this.masterGain.connect(this.ctx.destination);

        // Track active nodes to stop them
        this.activeNodes = {};
    }

    resume() {
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    // --- Generators ---

    createNoiseBuffer() {
        const bufferSize = this.ctx.sampleRate * 2; // 2 seconds
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        return buffer;
    }

    playRain() {
        this.stop('rain');
        this.resume();

        const buffer = this.createNoiseBuffer();
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        // Filter for "rain" sound (Lowpass)
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 800;

        noise.connect(filter);
        filter.connect(this.masterGain);

        noise.start();
        this.activeNodes['rain'] = noise;
    }

    playWind(type = 'cold') {
        this.stop('wind');
        this.resume();

        const buffer = this.createNoiseBuffer();
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = this.ctx.createBiquadFilter();

        if (type === 'cold') {
            // High-pitched howling wind
            filter.type = 'highpass';
            filter.frequency.value = 600;
            filter.Q.value = 5; // Resonant
        } else {
            // Warm desert wind
            filter.type = 'bandpass';
            filter.frequency.value = 400;
            filter.Q.value = 1;
        }

        // Modulate filter for movement
        const lfo = this.ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = 0.2; // Slow sweep
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 500;

        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();

        noise.connect(filter);
        filter.connect(this.masterGain);
        noise.start();

        this.activeNodes['wind'] = { stop: () => { noise.stop(); lfo.stop(); } };
    }

    playScent() {
        // Ethereal chord for "smell"
        this.resume();

        const freqs = [330, 440, 554, 660]; // E major 7ish
        const oscillators = [];
        const now = this.ctx.currentTime;

        freqs.forEach((f, i) => {
            const osc = this.ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.value = f;

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.05, now + 1);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 4);

            osc.connect(gain);
            gain.connect(this.masterGain);

            osc.start(now);
            osc.stop(now + 4.5);
            oscillators.push(osc);
        });
    }

    stop(type) {
        if (this.activeNodes[type]) {
            try {
                if (this.activeNodes[type].stop) this.activeNodes[type].stop();
                else this.activeNodes[type].disconnect();
            } catch (e) { console.error(e); }
            delete this.activeNodes[type];
        }
    }

    stopAll() {
        Object.keys(this.activeNodes).forEach(key => this.stop(key));
    }
}

export const soundEngine = new SoundEngine();

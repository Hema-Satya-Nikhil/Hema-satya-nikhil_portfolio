(() => {
    const section = document.querySelector('#education');
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;

    if (!section || !('IntersectionObserver' in window)) return;
    if (!AudioContextClass) {
        console.warn('Train horn sound is unavailable because Web Audio is not supported.');
        return;
    }

    let audioContext;
    let isSectionVisible = false;
    let hasPlayed = false;
    let resumeRequested = false;

    const stopListening = () => {
        document.removeEventListener('pointerdown', unlockAudio);
        document.removeEventListener('keydown', unlockAudio);
        observer.disconnect();
    };

    const reportResumeError = (error) => {
        if (error.name !== 'NotAllowedError') {
            console.warn('Train horn audio could not be resumed.', error);
        }
    };

    const playHorn = () => {
        if (hasPlayed || !isSectionVisible) return;

        try {
            audioContext = audioContext || new AudioContextClass();
        } catch (error) {
            console.warn('Train horn audio could not be initialized.', error);
            return;
        }

        if (audioContext.state !== 'running') {
            if (!resumeRequested) {
                resumeRequested = true;
                audioContext.resume().then(() => {
                    resumeRequested = false;
                    if (audioContext.state === 'running') playHorn();
                }).catch((error) => {
                    resumeRequested = false;
                    reportResumeError(error);
                });
            }
            return;
        }

        hasPlayed = true;
        stopListening();

        const now = audioContext.currentTime;
        const filter = audioContext.createBiquadFilter();
        const masterGain = audioContext.createGain();
        const endTime = now + 0.62;

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1050, now);
        filter.Q.setValueAtTime(0.7, now);
        masterGain.gain.setValueAtTime(0.0001, now);
        masterGain.gain.exponentialRampToValueAtTime(0.09, now + 0.04);
        masterGain.gain.setValueAtTime(0.09, now + 0.38);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, endTime);
        filter.connect(masterGain);
        masterGain.connect(audioContext.destination);

        const hornVoices = [
            { frequency: 220, type: 'sawtooth', level: 0.42 },
            { frequency: 277.18, type: 'sawtooth', level: 0.42 },
            { frequency: 440, type: 'sine', level: 0.1 },
            { frequency: 554.36, type: 'sine', level: 0.1 }
        ];
        let voicesRemaining = hornVoices.length;

        hornVoices.forEach(({ frequency, type, level }) => {
            const oscillator = audioContext.createOscillator();
            const voiceGain = audioContext.createGain();

            oscillator.type = type;
            oscillator.frequency.setValueAtTime(frequency, now);
            voiceGain.gain.setValueAtTime(level, now);
            oscillator.connect(voiceGain);
            voiceGain.connect(filter);
            oscillator.onended = () => {
                oscillator.disconnect();
                voiceGain.disconnect();
                voicesRemaining -= 1;
                if (voicesRemaining === 0) {
                    filter.disconnect();
                    masterGain.disconnect();
                }
            };
            oscillator.start(now);
            oscillator.stop(endTime);
        });
    };

    const unlockAudio = () => {
        if (hasPlayed) return;

        try {
            audioContext = audioContext || new AudioContextClass();
        } catch (error) {
            console.warn('Train horn audio could not be initialized.', error);
            return;
        }

        if (audioContext.state === 'running') {
            if (isSectionVisible) playHorn();
            return;
        }

        if (!resumeRequested) {
            resumeRequested = true;
            audioContext.resume().then(() => {
                resumeRequested = false;
                if (isSectionVisible) playHorn();
            }).catch((error) => {
                resumeRequested = false;
                reportResumeError(error);
            });
        }
    };

    document.addEventListener('pointerdown', unlockAudio, { passive: true });
    document.addEventListener('keydown', unlockAudio);

    const observer = new IntersectionObserver(([entry]) => {
        isSectionVisible = entry.isIntersecting;
        if (isSectionVisible) playHorn();
    }, { threshold: 0.15 });

    observer.observe(section);
})();

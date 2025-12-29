export const canVibrate = () => {
    return typeof navigator !== 'undefined' && !!navigator.vibrate;
};

export const triggerHaptic = (type) => {
    if (!canVibrate()) return;

    switch (type) {
        case 'rain':
            // Random droplets: short 5ms-20ms pulses
            const pattern = [];
            for (let i = 0; i < 10; i++) {
                pattern.push(Math.random() * 20 + 5); // vibrate
                pattern.push(Math.random() * 50 + 20); // pause
            }
            navigator.vibrate(pattern);
            break;

        case 'heat':
            // Continuous low intense buzz simulation (long pulses)
            navigator.vibrate([100, 30, 100, 30, 200]);
            break;

        case 'cold':
            // Sharp, staccato shivers
            navigator.vibrate([20, 50, 20, 50, 20, 50, 20, 300, 20]);
            break;

        case 'scent':
            // Slow "swell" effect (simulated by increasing frequency of pulses)
            navigator.vibrate([50, 50, 70, 40, 100, 30, 150]);
            break;

        case 'click':
            navigator.vibrate(10);
            break;

        default:
            navigator.vibrate(50);
    }
};

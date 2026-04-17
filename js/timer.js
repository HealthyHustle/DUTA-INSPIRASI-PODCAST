const GlobalTimer = {
    element: document.getElementById('timer-countdown'),
    container: document.getElementById('global-timer-container'),
    interval: null,
    endTime: null,
    onTimeEnd: null,

    start: function(timerData, onEndCallback) {
        if (!timerData) return;
        
        this.onTimeEnd = onEndCallback;
        this.container.classList.remove('hidden');
        
        // Calculate end time based on Firebase start time + duration
        // We use Date.now() but in a real app we should account for server time skew
        const serverStartTime = timerData.startTime;
        const duration = timerData.duration;
        this.endTime = serverStartTime + duration;

        if (this.interval) clearInterval(this.interval);
        
        this.interval = setInterval(() => {
            this.update();
        }, 1000);
        
        this.update();
    },

    update: function() {
        const now = Date.now();
        const remaining = this.endTime - now;

        if (remaining <= 0) {
            this.element.innerText = "00:00";
            this.stop();
            if (this.onTimeEnd) this.onTimeEnd();
            return;
        }

        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

        this.element.innerText = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
        // Visual warning when time is low
        if (remaining < 30000) {
            this.element.style.color = "#ff4444";
            this.element.classList.add('pulse');
        } else {
            this.element.style.color = "var(--accent-color)";
        }
    },

    stop: function() {
        clearInterval(this.interval);
        this.interval = null;
    }
};

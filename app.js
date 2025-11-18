class CountdownTimer {
    constructor({ selector, targetDate }) {
      this.selector = document.querySelector(selector);
      this.targetDate = targetDate;
  
      this.daysRef = this.selector.querySelector('[data-value="days"]');
      this.hoursRef = this.selector.querySelector('[data-value="hours"]');
      this.minsRef = this.selector.querySelector('[data-value="mins"]');
      this.secsRef = this.selector.querySelector('[data-value="secs"]');
  
      this.start();
    }
  
    start() {
      this.intervalId = setInterval(() => {
        const currentTime = Date.now();
        const time = this.targetDate - currentTime;
  
        if (time <= 0) {
          clearInterval(this.intervalId);
          this.updateClock(0, 0, 0, 0);
          return;
        }
  
        const days = Math.floor(time / (1000 * 60 * 60 * 24));
        const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((time % (1000 * 60)) / 1000);
  
        this.updateClock(days, hours, mins, secs);
      }, 1000);
    }
  
    updateClock(days, hours, mins, secs) {
      this.daysRef.textContent = days;
      this.hoursRef.textContent = this.pad(hours);
      this.minsRef.textContent = this.pad(mins);
      this.secsRef.textContent = this.pad(secs);
    }
  
    pad(value) {
      return String(value).padStart(2, "0");
    }
  }


  new CountdownTimer({
    selector: '#timer-1',
    targetDate: new Date('Januar 1, 2026'),
  });
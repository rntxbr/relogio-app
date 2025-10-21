class Clock {
  constructor() {
    [this.hourHand, this.minuteHand, this.secondHand] = [
      ".hour-hand",
      ".minute-hand",
      ".second-hand",
    ].map((selector) => document.querySelector(selector));

    this.init();
  }

  init = () => {
    this.getCurrentTime();
    setInterval(this.getCurrentTime, 1000);
  };

  getCurrentTime = async () => {
    try {
      const { datetime } = await fetch(
        "https://worldtimeapi.org/api/timezone/America/Sao_Paulo"
      ).then((r) => r.json());
      this.updateClock(new Date(datetime));
    } catch {
      this.updateClock(new Date());
    }
  };

  updateClock = (time) => {
    const [hours, minutes, seconds] = [
      time.getHours(),
      time.getMinutes(),
      time.getSeconds(),
    ];
    const angles = [
      (hours % 12) * 30 + minutes * 0.5,
      minutes * 6,
      seconds * 6,
    ];

    [this.hourHand, this.minuteHand, this.secondHand].forEach((hand, i) => {
      hand.style.transform = `translateX(-50%) rotate(${angles[i]}deg)`;
    });
  };
}

document.addEventListener("DOMContentLoaded", () => new Clock());

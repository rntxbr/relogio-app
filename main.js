class Clock {
  constructor() {
    this.hourHand = document.querySelector(".hour-hand");
    this.minuteHand = document.querySelector(".minute-hand");
    this.secondHand = document.querySelector(".second-hand");

    this.init();
  }

  init() {
    this.getCurrentTime();
    // Atualiza a cada segundo
    setInterval(() => this.getCurrentTime(), 1000);
  }

  async getCurrentTime() {
    try {
      // Usando a API WorldTime para obter o horário atual
      const response = await fetch(
        "https://worldtimeapi.org/api/timezone/America/Sao_Paulo"
      );
      const data = await response.json();

      // Extraindo a data/hora da resposta
      const currentTime = new Date(data.datetime);
      this.updateClock(currentTime);
    } catch (error) {
      console.warn(
        "Erro ao obter horário da API, usando horário local:",
        error
      );
      // Fallback para horário local se a API falhar
      const currentTime = new Date();
      this.updateClock(currentTime);
    }
  }

  updateClock(time) {
    const hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();

    // Calculando os ângulos dos ponteiros
    const hourAngle = (hours % 12) * 30 + minutes * 0.5; // 30 graus por hora + movimento dos minutos
    const minuteAngle = minutes * 6; // 6 graus por minuto
    const secondAngle = seconds * 6; // 6 graus por segundo

    // Aplicando as rotações aos ponteiros
    this.hourHand.style.transform = `translateX(-50%) rotate(${hourAngle}deg)`;
    this.minuteHand.style.transform = `translateX(-50%) rotate(${minuteAngle}deg)`;
    this.secondHand.style.transform = `translateX(-50%) rotate(${secondAngle}deg)`;
  }
}

// Inicializar o relógio quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", () => {
  new Clock();
});

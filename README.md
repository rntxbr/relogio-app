# Relógio Digital Analógico

Uma aplicação web que exibe um relógio analógico com ponteiros que se movem dinamicamente, mostrando o horário atual em tempo real.

## Estrutura do Projeto

A aplicação é composta por três arquivos principais:

- `index.html` - Estrutura HTML do relógio
- `style.css` - Estilos e animações visuais
- `main.js` - Lógica JavaScript para controle dos ponteiros

## Lógica da Aplicação

### Estrutura HTML

O relógio é construído com elementos HTML semânticos:

- **Container principal**: `.page-background` centraliza o relógio na tela
- **Face do relógio**: `.clock-face` representa o círculo principal
- **Marcadores**: 12 elementos `.marker` posicionados a cada 30 graus
- **Números**: 12 elementos `.number` com os números de 1 a 12
- **Ponteiros**: Três elementos `.hand` para horas, minutos e segundos
- **Centro**: `.center-pin` fixa os ponteiros no centro

### Sistema de Posicionamento CSS

O posicionamento dos elementos segue a matemática do círculo trigonométrico:

- **Marcadores**: Cada marcador é rotacionado em incrementos de 30 graus (360 / 12)
- **Números**: Posicionados da mesma forma, mas com rotação inversa no texto para manter legibilidade
- **Centro de rotação**: Todos os ponteiros usam `transform-origin: bottom center`

### Lógica JavaScript - Classe Clock

A classe `Clock` gerencia todo o comportamento dinâmico:

#### Inicialização

```javascript
constructor() {
  this.hourHand = document.querySelector(".hour-hand");
  this.minuteHand = document.querySelector(".minute-hand");
  this.secondHand = document.querySelector(".second-hand");
  this.init();
}
```

#### Obtenção do Horário

A aplicação usa a API WorldTime para obter o horário preciso:

- **Fonte principal**: `https://worldtimeapi.org/api/timezone/America/Sao_Paulo`
- **Fallback**: Horário local do sistema caso a API falhe
- **Atualização**: Executa a cada 1000ms (1 segundo)

#### Cálculo dos Ângulos

A rotação dos ponteiros segue fórmulas matemáticas específicas:

1. **Ponteiro dos segundos**: `segundos * 6 graus`

   - 60 segundos = 360 graus (6 graus por segundo)

2. **Ponteiro dos minutos**: `minutos * 6 graus`

   - 60 minutos = 360 graus (6 graus por minuto)

3. **Ponteiro das horas**: `(horas % 12) * 30 + minutos * 0.5 graus`
   - 12 horas = 360 graus (30 graus por hora)
   - Movimento suave baseado nos minutos (0.5 grau por minuto)

#### Aplicação das Rotações

```javascript
this.hourHand.style.transform = `translateX(-50%) rotate(${hourAngle}deg)`;
this.minuteHand.style.transform = `translateX(-50%) rotate(${minuteAngle}deg)`;
this.secondHand.style.transform = `translateX(-50%) rotate(${secondAngle}deg)`;
```

### Estilo Visual

O design utiliza o conceito de "neomorphism":

- **Sombras externas**: Criam profundidade (box-shadow positiva)
- **Sombras internas**: Simulam reentrâncias (box-shadow: inset)
- **Cores neutras**: Paleta baseada em tons de cinza
- **Gradientes sutis**: Criados através de múltiplas sombras

### Tratamento de Erros

A aplicação implementa fallback robusto:

- Se a API externa falhar, usa `new Date()` local
- Logs de warning informam sobre problemas de conectividade
- Continua funcionando mesmo offline

### Performance

Otimizações implementadas:

- **Transições CSS**: Movimento suave dos ponteiros
- **setInterval eficiente**: Atualização mínima necessária (1 segundo)
- **Seletores DOM reutilizados**: Evita busca repetida dos elementos

## Arquitetura

A aplicação segue o padrão de separação de responsabilidades:

- **HTML**: Estrutura semântica
- **CSS**: Apresentação visual e posicionamento
- **JavaScript**: Lógica de negócio e manipulação dinâmica

Esta arquitetura permite fácil manutenção e extensão do código.

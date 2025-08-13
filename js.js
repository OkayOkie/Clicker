let timeLeft = 10;
let clickCount = 0;
let timer;

const startButton = document.querySelector('.gamestart');
const clickButton = document.querySelector('.click_button');
const timeDisplay = document.querySelector('p span');
const clickDisplay = document.querySelectorAll('p span')[1];


clickButton.style.display = 'none';
startButton.addEventListener('click', () => {
    startButton.style.display = 'none';     
    clickButton.style.display = 'inline'; 
    clickButton.disabled = false;
    
    clickButton.addEventListener('click', () => {
        if (!clickButton.disabled && timeLeft > 0) {
          clickCount++;
          clickDisplay.textContent = clickCount;
          clickButton.classList.add('glow-effect');  
          setTimeout(() => {
            clickButton.classList.remove('glow-effect');
          }, 500);
        }
      });
      
    timeLeft = 10;
  clickCount = 0;
  timeDisplay.textContent = timeLeft;
  clickDisplay.textContent = clickCount;

  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
        clearInterval(timer);
        clickButton.disabled = true;
        clickButton.textContent = 'Время вышло!';
      }
    }, 1000);
  });

  clickButton.addEventListener('click', () => {
    if (!clickButton.disabled && timeLeft > 0) {
      clickCount++;
      clickDisplay.textContent = clickCount;
    }
  });
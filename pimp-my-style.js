import { styles } from './pimp-my-style.data.js';

let currentIndex = 0;
let isPimping = true;

export const pimp = () => {
  const button = document.querySelector('.button');
  
  if (isPimping) {
    // Adding styles phase
    button.classList.add(styles[currentIndex]);
    currentIndex++;
    
    // Check if we've added all styles
    if (currentIndex === styles.length) {
      isPimping = false;
      button.classList.add('unpimp');
      currentIndex--;
    }
  } else {
    // Removing styles phase
    button.classList.remove(styles[currentIndex]);
    currentIndex--;
    
    // Check if we've removed all styles
    if (currentIndex < 0) {
      isPimping = true;
      button.classList.remove('unpimp');
      currentIndex = 0;
    }
  }
};

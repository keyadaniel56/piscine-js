export const generateLetters = () => {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  
  for (let i = 1; i <= 120; i++) {
    const div = document.createElement('div');
    
    // Random uppercase letter
    const randomLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
    div.textContent = randomLetter;
    
    // Calculate font-size: from 11px to 130px (linear progression)
    const fontSize = 11 + (i - 1) * (130 - 11) / 119;
    div.style.fontSize = `${fontSize}px`;
    
    // Calculate font-weight based on position
    let fontWeight;
    if (i <= 40) {
      fontWeight = 300;
    } else if (i <= 80) {
      fontWeight = 400;
    } else {
      fontWeight = 600;
    }
    div.style.fontWeight = fontWeight;
    
    document.body.appendChild(div);
  }
};

import { gossips } from './gossip-grid.data.js';

export const grid = () => {
  // Create ranges container
  const rangesDiv = document.createElement('div');
  rangesDiv.className = 'ranges';
  
  // Create width range
  const widthRange = document.createElement('input');
  widthRange.type = 'range';
  widthRange.id = 'width';
  widthRange.className = 'range';
  widthRange.min = '200';
  widthRange.max = '800';
  widthRange.value = '500';
  rangesDiv.appendChild(widthRange);
  
  // Create fontSize range
  const fontSizeRange = document.createElement('input');
  fontSizeRange.type = 'range';
  fontSizeRange.id = 'fontSize';
  fontSizeRange.className = 'range';
  fontSizeRange.min = '20';
  fontSizeRange.max = '40';
  fontSizeRange.value = '30';
  rangesDiv.appendChild(fontSizeRange);
  
  // Create background range
  const backgroundRange = document.createElement('input');
  backgroundRange.type = 'range';
  backgroundRange.id = 'background';
  backgroundRange.className = 'range';
  backgroundRange.min = '20';
  backgroundRange.max = '75';
  backgroundRange.value = '50';
  rangesDiv.appendChild(backgroundRange);
  
  document.body.appendChild(rangesDiv);
  
  // Create form gossip (first card)
  const form = document.createElement('form');
  form.className = 'gossip';
  
  const textarea = document.createElement('textarea');
  form.appendChild(textarea);
  
  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Share gossip!';
  form.appendChild(button);
  
  document.body.appendChild(form);
  
  // Create gossip cards from data
  gossips.forEach(gossip => {
    const gossipDiv = document.createElement('div');
    gossipDiv.className = 'gossip';
    gossipDiv.textContent = gossip;
    document.body.appendChild(gossipDiv);
  });
  
  // Function to update all gossip styles
  const updateStyles = () => {
    const allGossips = document.querySelectorAll('.gossip');
    const width = widthRange.value;
    const fontSize = fontSizeRange.value;
    const background = backgroundRange.value;
    
    allGossips.forEach(gossip => {
      gossip.style.width = `${width}px`;
      gossip.style.fontSize = `${fontSize}px`;
      gossip.style.background = `hsl(280, 50%, ${background}%)`;
    });
  };
  
  // Add event listeners to ranges
  widthRange.addEventListener('input', updateStyles);
  fontSizeRange.addEventListener('input', updateStyles);
  backgroundRange.addEventListener('input', updateStyles);
  
  // Initialize styles
  updateStyles();
  
  // Handle form submission
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const newGossip = textarea.value.trim();
    
    if (newGossip) {
      const gossipDiv = document.createElement('div');
      gossipDiv.className = 'gossip';
      gossipDiv.textContent = newGossip;
      
      // Insert new gossip right after the form
      form.insertAdjacentElement('afterend', gossipDiv);
      
      // Apply current styles to new gossip
      updateStyles();
      
      // Clear textarea
      textarea.value = '';
    }
  });
};

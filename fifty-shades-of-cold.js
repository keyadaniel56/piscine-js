import { colors } from './fifty-shades-of-cold.data.js';

export const generateClasses = () => {
  const style = document.createElement('style');
  let cssRules = '';
  
  colors.forEach(color => {
    cssRules += `.${color} {\n  background: ${color};\n}\n`;
  });
  
  style.textContent = cssRules;
  document.head.appendChild(style);
};

export const generateColdShades = () => {
  const coldColors = colors.filter(color => 
    color.includes('aqua') || 
    color.includes('blue') || 
    color.includes('turquoise') || 
    color.includes('green') || 
    color.includes('cyan') || 
    color.includes('navy') || 
    color.includes('purple')
  );
  
  coldColors.forEach(color => {
    const div = document.createElement('div');
    div.className = color;
    div.textContent = color;
    document.body.appendChild(div);
  });
};

export const choseShade = (shade) => {
  const allDivs = document.querySelectorAll('div');
  allDivs.forEach(div => {
    div.className = shade;
  });
};

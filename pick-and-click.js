export const pick = () => {
  // Create display elements
  const hslDiv = document.createElement('div');
  hslDiv.className = 'hsl';
  document.body.appendChild(hslDiv);
  
  const hueDiv = document.createElement('div');
  hueDiv.className = 'hue text';
  document.body.appendChild(hueDiv);
  
  const luminosityDiv = document.createElement('div');
  luminosityDiv.className = 'luminosity text';
  document.body.appendChild(luminosityDiv);
  
  // Create SVG with crosshair lines
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.style.position = 'fixed';
  svg.style.top = '0';
  svg.style.left = '0';
  svg.style.width = '100%';
  svg.style.height = '100%';
  svg.style.pointerEvents = 'none';
  document.body.appendChild(svg);
  
  const axisX = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  axisX.id = 'axisX';
  axisX.setAttribute('y1', '0');
  axisX.setAttribute('y2', '100%');
  svg.appendChild(axisX);
  
  const axisY = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  axisY.id = 'axisY';
  axisY.setAttribute('x1', '0');
  axisY.setAttribute('x2', '100%');
  svg.appendChild(axisY);
  
  let currentHSL = '';
  
  // Mouse move handler
  document.addEventListener('mousemove', (event) => {
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    
    // Calculate hue (0-360) based on X position
    const hue = Math.round((event.clientX / width) * 360);
    
    // Calculate luminosity (0-100) based on Y position
    const luminosity = Math.round((event.clientY / height) * 100);
    
    // Create HSL color string
    currentHSL = `hsl(${hue}, 50%, ${luminosity}%)`;
    
    // Update background color
    document.body.style.background = currentHSL;
    
    // Update displayed values
    hslDiv.textContent = currentHSL;
    hueDiv.textContent = `Hue: ${hue}`;
    luminosityDiv.textContent = `Luminosity: ${luminosity}`;
    
    // Update crosshair lines
    axisX.setAttribute('x1', event.clientX);
    axisX.setAttribute('x2', event.clientX);
    axisY.setAttribute('y1', event.clientY);
    axisY.setAttribute('y2', event.clientY);
  });
  
  // Click handler to copy to clipboard
  document.addEventListener('click', () => {
    navigator.clipboard.writeText(currentHSL);
  });
};

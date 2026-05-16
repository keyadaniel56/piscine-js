let lastCircle = null;
let isTrapped = false;

export const createCircle = () => {
  document.addEventListener('click', (event) => {
    const circle = document.createElement('div');
    circle.className = 'circle';
    circle.style.background = 'white';
    circle.style.position = 'absolute';
    circle.style.left = `${event.clientX}px`;
    circle.style.top = `${event.clientY}px`;
    
    document.body.appendChild(circle);
    lastCircle = circle;
    isTrapped = false;
  });
};

export const moveCircle = () => {
  document.addEventListener('mousemove', (event) => {
    if (lastCircle && !isTrapped) {
      lastCircle.style.left = `${event.clientX}px`;
      lastCircle.style.top = `${event.clientY}px`;
      
      // Check if circle is inside the box
      const box = document.querySelector('.box');
      if (box) {
        const circleRect = lastCircle.getBoundingClientRect();
        const boxRect = box.getBoundingClientRect();
        
        // Check if circle is entirely inside the box (not touching borders)
        if (
          circleRect.left > boxRect.left &&
          circleRect.right < boxRect.right &&
          circleRect.top > boxRect.top &&
          circleRect.bottom < boxRect.bottom
        ) {
          lastCircle.style.background = 'var(--purple)';
          isTrapped = true;
        }
      }
    }
  });
};

export const setBox = () => {
  const box = document.createElement('div');
  box.className = 'box';
  document.body.appendChild(box);
};

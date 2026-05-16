let lastCircle = null;
let isTrapped = false;

export const createCircle = () => {
  document.addEventListener('click', (event) => {
    const circle = document.createElement('div');
    circle.className = 'circle';
    circle.style.background = 'white';
    circle.style.position = 'absolute';
    
    document.body.appendChild(circle);
    
    // Get circle dimensions to center it on click point
    const circleRect = circle.getBoundingClientRect();
    circle.style.left = `${event.clientX - circleRect.width / 2}px`;
    circle.style.top = `${event.clientY - circleRect.height / 2}px`;
    
    lastCircle = circle;
    isTrapped = false;
  });
};

export const moveCircle = () => {
  document.addEventListener('mousemove', (event) => {
    if (lastCircle) {
      const box = document.querySelector('.box');
      
      if (!isTrapped) {
        const circleRect = lastCircle.getBoundingClientRect();
        lastCircle.style.left = `${event.clientX - circleRect.width / 2}px`;
        lastCircle.style.top = `${event.clientY - circleRect.height / 2}px`;
        
        // Check if circle is inside the box
        if (box) {
          const updatedCircleRect = lastCircle.getBoundingClientRect();
          const boxRect = box.getBoundingClientRect();
          
          // Check if circle is entirely inside the box (not touching borders)
          if (
            updatedCircleRect.left > boxRect.left &&
            updatedCircleRect.right < boxRect.right &&
            updatedCircleRect.top > boxRect.top &&
            updatedCircleRect.bottom < boxRect.bottom
          ) {
            lastCircle.style.background = 'var(--purple)';
            isTrapped = true;
          }
        }
      } else if (box) {
        // Circle is trapped - constrain movement within box boundaries
        const circleRect = lastCircle.getBoundingClientRect();
        const boxRect = box.getBoundingClientRect();
        const radius = circleRect.width / 2;
        
        let newX = event.clientX;
        let newY = event.clientY;
        
        // Constrain X within box boundaries
        if (newX - radius < boxRect.left) {
          newX = boxRect.left + radius;
        } else if (newX + radius > boxRect.right) {
          newX = boxRect.right - radius;
        }
        
        // Constrain Y within box boundaries
        if (newY - radius < boxRect.top) {
          newY = boxRect.top + radius;
        } else if (newY + radius > boxRect.bottom) {
          newY = boxRect.bottom - radius;
        }
        
        lastCircle.style.left = `${newX - radius}px`;
        lastCircle.style.top = `${newY - radius}px`;
      }
    }
  });
};

export const setBox = () => {
  const box = document.createElement('div');
  box.className = 'box';
  document.body.appendChild(box);
};

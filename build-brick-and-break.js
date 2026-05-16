export const build = (count) => {
  let brickNumber = 1;
  
  const interval = setInterval(() => {
    const brick = document.createElement('div');
    brick.id = `brick-${brickNumber}`;
    
    // Every third brick is in the middle column (foundation)
    if (brickNumber % 3 === 2) {
      brick.setAttribute('data-foundation', 'true');
    }
    
    document.body.appendChild(brick);
    brickNumber++;
    
    if (brickNumber > count) {
      clearInterval(interval);
    }
  }, 100);
};

export const repair = (...ids) => {
  ids.forEach(id => {
    const brick = document.getElementById(id);
    if (brick) {
      if (brick.hasAttribute('data-foundation') && brick.getAttribute('data-foundation') === 'true') {
        brick.setAttribute('data-repaired', 'in progress');
      } else {
        brick.setAttribute('data-repaired', 'true');
      }
    }
  });
};

export const destroy = () => {
  const allBricks = document.querySelectorAll('[id^="brick-"]');
  if (allBricks.length > 0) {
    allBricks[allBricks.length - 1].remove();
  }
};

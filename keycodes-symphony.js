export const compose = () => {
  document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    // Check if it's a lowercase letter (a-z)
    if (key.length === 1 && key >= 'a' && key <= 'z') {
      const note = document.createElement('div');
      note.className = 'note';
      note.textContent = key;
      
      // Generate unique color based on the key
      const charCode = key.charCodeAt(0);
      const hue = ((charCode - 97) * 360) / 26; // Map a-z to 0-360 degrees
      note.style.backgroundColor = `hsl(${hue}, 70%, 60%)`;
      
      document.body.appendChild(note);
    }
    
    // Backspace: remove last note
    else if (key === 'Backspace') {
      const notes = document.querySelectorAll('.note');
      if (notes.length > 0) {
        notes[notes.length - 1].remove();
      }
    }
    
    // Escape: clear all notes
    else if (key === 'Escape') {
      const notes = document.querySelectorAll('.note');
      notes.forEach(note => note.remove());
    }
  });
};

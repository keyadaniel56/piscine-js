import { places } from './where-do-we-go.data.js';

export const explore = () => {
  // Sort places from north to south (higher latitude first)
  const sortedPlaces = [...places].sort((a, b) => {
    const latA = parseFloat(a.coordinates.split(',')[0]);
    const latB = parseFloat(b.coordinates.split(',')[0]);
    return latB - latA;
  });
  
  // Create sections for each place
  sortedPlaces.forEach(place => {
    const section = document.createElement('section');
    const imageName = place.name.toLowerCase().replace(/[\s,]+/g, '-').replace(/-+/g, '-');
    section.style.background = `url("./where-do-we-go_images/${imageName}.jpg")`;
    section.style.backgroundSize = 'cover';
    section.style.backgroundPosition = 'center';
    section.style.height = '100vh';
    document.body.appendChild(section);
  });
  
  // Create location indicator
  const locationLink = document.createElement('a');
  locationLink.className = 'location';
  locationLink.target = '_blank';
  document.body.appendChild(locationLink);
  
  // Create compass direction indicator
  const directionDiv = document.createElement('div');
  directionDiv.className = 'direction';
  directionDiv.textContent = 'N';
  document.body.appendChild(directionDiv);
  
  let lastScrollY = window.scrollY;
  
  // Function to update location based on scroll position
  const updateLocation = () => {
    const viewportCenter = window.scrollY + window.innerHeight / 2;
    const sectionHeight = window.innerHeight;
    const currentIndex = Math.floor(viewportCenter / sectionHeight);
    
    if (currentIndex >= 0 && currentIndex < sortedPlaces.length) {
      const currentPlace = sortedPlaces[currentIndex];
      const [lat, lon] = currentPlace.coordinates.split(',');
      
      locationLink.textContent = `${currentPlace.name}\n${lat}°N, ${lon}°E`;
      locationLink.style.color = currentPlace.color;
      locationLink.href = `https://www.google.com/maps/place/${lat},${lon}`;
    }
    
    // Update direction based on scroll
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY) {
      directionDiv.textContent = 'S';
    } else if (currentScrollY < lastScrollY) {
      directionDiv.textContent = 'N';
    }
    lastScrollY = currentScrollY;
  };
  
  // Initial update
  updateLocation();
  
  // Listen to scroll events
  window.addEventListener('scroll', updateLocation);
};

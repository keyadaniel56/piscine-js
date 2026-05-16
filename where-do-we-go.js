function explore() {
  // Sort places from north to south (highest latitude first)
  places.sort((a, b) => b.coordinates[0] - a.coordinates[0]);

  // Build a section for each place
  places.forEach((place) => {
    const section = document.createElement("section");
    const imageName = place.name.toLowerCase().replace(/\s+/g, "-");
    section.style.background = `url('./where-do-we-go_images/${imageName}.jpg')`;
    section.style.backgroundSize = "cover";
    section.style.backgroundPosition = "center";
    section.style.width = "100vw";
    section.style.height = "100vh";
    section.style.display = "block";
    document.body.appendChild(section);
  });

  // Create the location anchor element
  const locationEl = document.createElement("a");
  locationEl.classList.add("location");
  locationEl.target = "_blank";
  document.body.appendChild(locationEl);

  // Create the compass direction element
  const directionEl = document.createElement("div");
  directionEl.classList.add("direction");
  directionEl.textContent = "S";
  document.body.appendChild(directionEl);

  // Helper: update location display for a given place
  function updateLocation(place) {
    const [lat, lon] = place.coordinates;
    locationEl.textContent = `${place.name}\n${lat}, ${lon}`;
    locationEl.style.color = place.color;
    locationEl.href = `https://www.google.com/maps?q=${lat},${lon}`;
  }

  // Set initial location to the first (northernmost) place
  updateLocation(places[0]);

  // Track scroll direction and active section
  let lastScrollY = window.scrollY;
  let currentIndex = 0;

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const viewportMidpoint = scrollY + window.innerHeight / 2;

    // Determine scroll direction
    directionEl.textContent = scrollY > lastScrollY ? "S" : "N";
    lastScrollY = scrollY;

    // Find which section's midpoint the viewport center is in
    const sections = document.querySelectorAll("section");
    sections.forEach((section, index) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;

      if (viewportMidpoint >= top && viewportMidpoint < bottom) {
        if (index !== currentIndex) {
          currentIndex = index;
          updateLocation(places[index]);
        }
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", explore);
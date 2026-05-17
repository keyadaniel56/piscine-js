function explore() {
  // Sort places from north to south (highest latitude first)
  places.sort((a, b) => b.coordinates[0] - a.coordinates[0]);

  // Create a fullscreen <section> for each place
  places.forEach((place) => {
    const section = document.createElement("section");
    // Image filename: lowercase name, spaces replaced with hyphens
    const imageName = place.name.toLowerCase().replace(/\s+/g, "-");
    section.style.background = `url("./where-do-we-go_images/${imageName}.jpg")`;
    section.style.height = "100vh";
    document.body.appendChild(section);
  });

  // Create the location <a> tag
  const locationEl = document.createElement("a");
  locationEl.classList.add("location");
  locationEl.target = "_blank";
  document.body.appendChild(locationEl);

  // Create the compass direction <div>
  const directionEl = document.createElement("div");
  directionEl.classList.add("direction");
  directionEl.textContent = "N";
  document.body.appendChild(directionEl);

  // Update the location element for a given place
  function updateLocation(place) {
    const [lat, lon] = place.coordinates;
    locationEl.textContent = `${place.name}\n${lat}, ${lon}`;
    locationEl.style.color = place.color;
    locationEl.href = `https://www.google.com/maps?q=${lat},${lon}`;
  }

  // Determine which place index is at the vertical center of the viewport
  function getActiveIndex() {
    const sections = document.querySelectorAll("section");
    const mid = window.scrollY + window.innerHeight / 2;
    let activeIndex = 0;
    sections.forEach((section, i) => {
      if (section.offsetTop <= mid) {
        activeIndex = i;
      }
    });
    return activeIndex;
  }

  // Initialise with the first (northernmost) place
  updateLocation(places[0]);

  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Compass direction
    if (currentScrollY > lastScrollY) {
      directionEl.textContent = "S";
    } else if (currentScrollY < lastScrollY) {
      directionEl.textContent = "N";
    }
    lastScrollY = currentScrollY;

    // Update location based on which section is at the viewport centre
    const activeIndex = getActiveIndex();
    updateLocation(places[activeIndex]);
  });
}

explore();
import { places } from './where-do-we-go.data.js'

var scroll = window.scrollY

const location = document.createElement('a')
location.classList.add('location')
document.body.appendChild(location)

document.addEventListener('DOMContentLoaded', () => selectPlace())
document.addEventListener('scroll', () => {
  selectPlace()
  // update compass needle based on scroll direction
  document.querySelector('.direction').innerHTML = scroll > window.scrollY ? 'N' : 'S'
  scroll = window.scrollY
})

function explore() {
  places.sort(compareCoordinates)
  places.forEach(createSection)
  createCompass()
}

function createSection(place) {
  const section = document.createElement('section')
  const imageName = place.name.toLowerCase().replaceAll(/ /g, '-').split(',')[0]
  section.style.background = `url('./where-do-we-go_images/${imageName}.jpg')`
  section.style.backgroundSize = 'cover'
  section.style.backgroundPosition = 'center'
  section.style.backgroundRepeat = 'no-repeat'
  section.style.width = '100%'
  section.style.height = '100vh'
  document.body.appendChild(section)
}

function createCompass() {
  const compass = document.createElement('div')
  compass.classList.add('direction')
  document.body.appendChild(compass)
}

function selectPlace() {
  const sectionHeight = window.innerHeight
  const sectionIndex = Math.floor((window.scrollY + sectionHeight / 2) / sectionHeight)
  const place = places[sectionIndex]

  location.textContent = `${place.name}\n${place.coordinates}`
  location.href = `https://www.google.com/maps/place/${urlEncodeCoordinates(place.coordinates)}/`
  location.target = '_blank'
  location.style.color = place.color
}

function urlEncodeCoordinates(coordinates) {
  return coordinates
    .replaceAll(' ', '%20')
    .replaceAll('°', '%C2%B0')
    .replaceAll('"', '%22')
}

// sort places from northernmost to southernmost latitude
function compareCoordinates(a, b) {
  const aLat = parseLatitude(a.coordinates)
  const bLat = parseLatitude(b.coordinates)

  if (aLat.deg !== bLat.deg) return aLat.deg > bLat.deg ? -1 : 1
  if (aLat.min !== bLat.min) return aLat.min > bLat.min ? -1 : 1
  if (aLat.sec !== bLat.sec) return aLat.sec > bLat.sec ? 1 : -1
  return 0
}

// parse the latitude portion of a coordinate string into signed deg/min/sec
function parseLatitude(coordinates) {
  const latStr = coordinates.split(' ')[0]
  const direction = latStr.split('"')[1]
  const sign = direction === 'S' ? -1 : 1

  const deg = sign * parseInt(latStr.split('°')[0])
  const min = sign * parseInt(latStr.split('°')[1].split("'")[0])
  const sec = sign * parseInt(latStr.split('°')[1].split("'")[1].split('"')[0])

  return { deg, min, sec }
}

export { explore }

import Globe from 'globe.gl';
import { feature } from 'topojson-client';
import countriesTopology from 'world-atlas/countries-110m.json';
import './style.css';

const states = [
  { name: 'New South Wales', short: 'NSW', lat: -32.2, lng: 147.0, city: 'Sydney' },
  { name: 'Victoria', short: 'VIC', lat: -36.8, lng: 144.2, city: 'Melbourne' },
  { name: 'Queensland', short: 'QLD', lat: -20.5, lng:  pollLng(), city: 'Brisbane' },
  { name: 'South Australia', short: 'SA', lat: -30.0, lng: 136.0, city: 'Adelaide' },
  { name: 'Western Australia', short: 'WA', lat: -25.5, lng: 121.0, city: 'Perth' },
  { name: 'Tasmania', short: 'TAS', lat: -42.0, lng: 147.0, city: 'Hobart' },
  { name: 'Northern Territory', short: 'NT', lat: -19.0, lng: 133.0, city: 'Darwin' },
  { name: 'Australian Capital Territory', short: 'ACT', lat: -35.3, lng: 149.1, city: 'Canberra' }
];
function pollLng() { return 146.5; }

const places = [
  { name: 'Brisbane', type: 'CITY', lat: -27.4698, lng: 153.0251, state: 'QLD', note: 'River city' },
  { name: 'Gold Coast', type: 'COAST', lat: -28.0167, lng: 153.4, state: 'QLD', note: 'Coastal escape' },
  { name: 'Sydney', type: 'CITY', lat: -33.8688, lng: 151.2093, state: 'NSW', note: 'Harbour life' },
  { name: 'Melbourne', type: 'CITY', lat: -37.8136, lng: 144.9631, state: 'VIC', note: 'Culture & laneways' },
  { name: 'Perth', type: 'CITY', lat: -31.9505, lng: 115.8605, state: 'WA', note: 'West coast' },
  { name: 'Adelaide', type: 'CITY', lat: -34.9285, lng: 138.6007, state: 'SA', note: 'Food & wine' }
];

const $ = (selector) => document.querySelector(selector);
const stateList = $('#stateList');
const cityList = $('#cityList');
const toast = $('#toast');
let activeState = null;
let mapMode = 'world';
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2400);
}

const features = feature(countriesTopology, countriesTopology.objects.countries).features;
const countryFeatures = features.map((f) => {
  f.properties = { ...(f.properties || {}), name: String(f.id).padStart(3, '0') === '036' ? 'Australia' : 'World' };
  return f;
});

const globe = Globe()(document.getElementById('globeViz'))
  .backgroundColor('rgba(0,0,0,0)')
  .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
  .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
  .showAtmosphere(true)
  .atmosphereColor('#7cb8d5')
  .atmosphereAltitude(0.16)
  .polygonsData(countryFeatures)
  .polygonAltitude((d) => String(d.id).padStart(3, '0') === '036' ? 0.018 : 0.001)
  .polygonCapColor((d) => String(d.id).padStart(3, '0') === '036' ? 'rgba(94, 192, 171, 0.30)' : 'rgba(12, 28, 39, 0.04)')
  .polygonSideColor(() => 'rgba(30, 80, 94, 0.12)')
  .polygonStrokeColor((d) => String(d.id).padStart(3, '0') === '036' ? '#8ce2c9' : 'rgba(157, 190, 203, 0.18)')
  .polygonLabel((d) => String(d.id).padStart(3, '0') === '036' ? '<b>Australia</b><br/>First LIFEVERSE launch market' : '')
  .onPolygonClick((d) => {
    if (String(d.id).padStart(3, '0') === '036') focusAustralia();
    else notify('Australia is the first launch market. Global exploration comes next.');
  })
  .pointsData(places)
  .pointLat('lat')
  .pointLng('lng')
  .pointColor(() => '#a5f0d9')
  .pointAltitude(0.025)
  .pointRadius(0.22)
  .pointResolution(12)
  .pointLabel((d) => `<div class="map-tooltip"><strong>${d.name}</strong><span>${d.note}</span></div>`)
  .onPointClick((d) => {
    focusPlace(d);
    notify(`${d.name} · ${d.state} · Sample location`);
  });

globe.controls().autoRotate = true;
globe.controls().autoRotateSpeed = 0.34;
globe.controls().enableDamping = true;
globe.controls().minDistance = 115;
globe.controls().maxDistance = 520;
globe.pointOfView({ lat: -25, lng: 133, altitude: 1.75 }, 0);
window.addEventListener('resize', () => globe.width(document.getElementById('globeViz').clientWidth).height(document.getElementById('globeViz').clientHeight));

function focusAustralia() {
  activeState = null;
  $('#focusTitle').textContent = 'AUSTRALIA';
  $('#focusSubtitle').textContent = 'The world's open frontier';
  globe.pointOfView({ lat: -25, lng: 133, altitude: 1.55 }, 1000);
  renderStates();
  renderPlaces();
}
function focusState(state) {
  activeState = state.short;
  $('#focusTitle').textContent = state.name.toUpperCase();
  $('#focusSubtitle').textContent = `Explore ${state.city} and beyond`;
  globe.pointOfView({ lat: state.lat, lng: state.lng, altitude: 0.82 }, 1000);
  renderStates();
  renderPlaces();
}
function focusPlace(place) {
  $('#focusTitle').textContent = place.name.toUpperCase();
  $('#focusSubtitle').textContent = `${place.state} · ${place.note}`;
  globe.pointOfView({ lat: place.lat, lng: place.lng, altitude: 0.55 }, 900);
}
function renderStates() {
  stateList.innerHTML = states.map((s) => `
    <button class="state-card ${activeState === s.short ? 'selected' : ''}" data-state="${s.short}">
      <span class="state-code">${s.short}</span><span class="state-name">${s.name}</span><span class="state-arrow">↗</span>
    </button>`).join('');
  stateList.querySelectorAll('[data-state]').forEach((button) => {
    button.addEventListener('click', () => focusState(states.find((s) => s.short === button.dataset.state)));
  });
}
function renderPlaces() {
  const visible = activeState ? places.filter((p) => p.state === activeState) : places;
  $('#placeCount').textContent = String(visible.length).padStart(2, '0');
  cityList.innerHTML = visible.length ? visible.map((p) => `
    <button class="place-row" data-place="${p.name}">
      <span class="place-pin"></span><span class="place-main"><strong>${p.name}</strong><small>${p.note}</small></span><span class="place-state">${p.state}</span>
    </button>`).join('') : '<div class="empty-state">No sample places in this region yet.</div>';
  cityList.querySelectorAll('[data-place]').forEach((button) => {
    button.addEventListener('click', () => focusPlace(places.find((p) => p.name === button.dataset.place)));
  });
}
function setMode(mode) {
  mapMode = mode;
  document.querySelectorAll('.map-tab').forEach((tab) => {
    const active = tab.dataset.mode === mode;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  if (mode === 'my') {
    $('#modeDescription').textContent = 'Your personal map is a private-first space. Sample visited places are shown for this prototype.';
    notify('My Map preview · Your real travel history is not connected yet.');
  } else {
    $('#modeDescription').textContent = 'Discover places and stories shared by explorers across Australia.';
  }
}
document.querySelectorAll('.map-tab').forEach((tab) => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
$('#zoomIn').addEventListener('click', () => {
  const pov = globe.pointOfView();
  globe.pointOfView({ ...pov, altitude: Math.max(0.35, pov.altitude * 0.78) }, 350);
});
$('#zoomOut').addEventListener('click', () => {
  const pov = globe.pointOfView();
  globe.pointOfView({ ...pov, altitude: Math.min(4.2, pov.altitude * 1.28) }, 350);
});
$('#resetView').addEventListener('click', focusAustralia);

renderStates();
renderPlaces();

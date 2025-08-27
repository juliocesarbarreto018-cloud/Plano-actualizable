const map = document.getElementById('map');
const statuses = ['free', 'reserved', 'sold'];
let markers = [];

function saveMarkers() {
  localStorage.setItem('markers', JSON.stringify(markers));
}

function loadMarkers() {
  const data = localStorage.getItem('markers');
  if (data) {
    markers = JSON.parse(data);
    markers.forEach(addMarkerElement);
  }
}

function addMarkerElement(marker) {
  const el = document.createElement('div');
  el.className = `marker ${marker.status}`;
  el.style.left = marker.x + 'px';
  el.style.top = marker.y + 'px';
  el.title = marker.status;
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    cycleStatus(marker, el);
  });
  map.appendChild(el);
  marker.el = el;
}

function cycleStatus(marker, el) {
  let idx = statuses.indexOf(marker.status);
  idx = (idx + 1) % statuses.length;
  marker.status = statuses[idx];
  el.className = `marker ${marker.status}`;
  el.title = marker.status;
  saveMarkers();
}

map.addEventListener('click', (e) => {
  const rect = map.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const marker = {x, y, status: 'free'};
  markers.push(marker);
  addMarkerElement(marker);
  saveMarkers();
});

loadMarkers();

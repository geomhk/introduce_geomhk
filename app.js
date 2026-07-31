const intro = '워라밸을 놓치고 있는 지리교사';

const places = [
  {
    name: '부산대학교',
    category: '대학',
    emoji: '🎓',
    lat: 35.2338,
    lng: 129.0830,
  },
  {
    name: '증산고등학교 (경남 양산)',
    category: '고등학교',
    emoji: '🏫',
    lat: 35.3350,
    lng: 129.0280,
  },
  {
    name: '아마레타 (경남 양산)',
    category: '파스타집',
    emoji: '🍝',
    lat: 35.3380,
    lng: 129.0250,
  },
  {
    name: '화명생태공원',
    category: '공원',
    emoji: '🌳',
    lat: 35.2330,
    lng: 129.0120,
  },
  {
    name: '그랜드블랑 (부산 해운대구)',
    category: '웨딩홀',
    emoji: '💍',
    lat: 35.1630,
    lng: 129.1630,
  },
];

const map = L.map('map').setView([35.25, 129.05], 11);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

places.forEach((place) => {
  const icon = L.divIcon({
    className: 'emoji-marker',
    html: `<span role="img" aria-label="${place.name}">${place.emoji}</span>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  });

  const popupContent = `
    <span class="popup-name">${place.name}</span>
    <span class="popup-category">${place.category}</span>
    <p class="popup-intro">${intro}</p>
  `;

  L.marker([place.lat, place.lng], { icon })
    .addTo(map)
    .bindPopup(popupContent);
});

map.fitBounds(
  L.latLngBounds(places.map((place) => [place.lat, place.lng])),
  { padding: [40, 40] }
);

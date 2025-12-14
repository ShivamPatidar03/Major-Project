mapboxgl.accessToken = mapToken;       // Use the token passed from server (show.ejs)

const map = new mapboxgl.Map({
    container: 'map',             // container ID 
    center: listing.geometry.coordinates,          // starting position [lng, lat].   // coordinates passed from server (show.ejs)
    style: 'mapbox://styles/mapbox/streets-v12',   // style URL
    zoom: 9                        // starting zoom
});

const marker = new mapboxgl.Marker({color : 'red'})
  .setLngLat(listing.geometry.coordinates)        
  .setPopup(new mapboxgl.Popup({ offset: 25}).setHTML(`<h4>${listing.title}</h4><p>Exact locaton will be provided after booking</p>`))   // add popup
  .addTo(map);

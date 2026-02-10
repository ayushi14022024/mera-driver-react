/*
LocationMap.jsx
React component that:
 - Gets user's current location (via navigator.geolocation)
 - Searches for "spa" places within 3 km
 - Shows a clickable list of results — clicking opens the spa in Google Maps

Two search options are included:
 1) Google Places (recommended for accuracy & POI data) — requires a Google Maps JavaScript API key with Places enabled.
 2) Overpass (OpenStreetMap) fallback — does not require an API key but results may be less consistent.

HOW TO USE (Google Places - recommended):
 1) Get an API key and enable Maps JavaScript API + Places API.
 2) In your app, call the component like <LocationMap googleApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY} />
 3) Make sure your app is served over HTTPS (geolocation often requires secure context).

Notes:
 - The component attempts Google Places if a googleApiKey prop is provided. If not, it uses Overpass.
 - Overpass is a public API; heavy usage may be rate-limited. For production use a backend proxy.
 - This file uses Tailwind classes for simple styling — you can swap them for your preferred CSS.
*/

import React, { useEffect, useState, useRef } from 'react';

// Utility: distance (meters) between two lat/lng using Haversine
function haversineDistance([lat1, lon1], [lat2, lon2]) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371000; // meters
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function LocationMap({ googleApiKey }) {
  const [position, setPosition] = useState(null); // {lat, lng}
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [places, setPlaces] = useState([]);
  const mapRef = useRef(null); // dummy map div for PlacesService

  // Get user location
  const getLocation = () => {
    setError('');
    setPlaces([]);
    setLoading(true);
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setPosition(coords);
        setLoading(false);
      },
      (err) => {
        setError('Failed to get location: ' + err.message);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  // Load Google Maps script dynamically
  const loadGoogleScript = (key) => {
    return new Promise((resolve, reject) => {
      if (window.google && window.google.maps && window.google.maps.places) return resolve();
      const existing = document.getElementById('google-maps-script');
      if (existing) {
        existing.addEventListener('load', () => resolve());
        return;
      }
      const script = document.createElement('script');
      script.id = 'google-maps-script';
      script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = (e) => reject(e);
      document.head.appendChild(script);
    });
  };

  // Search with Google Places (client-side)
  const searchWithGoogle = async (coords) => {
    try {
      await loadGoogleScript(googleApiKey);
      // create a fake map node (PlacesService requires an HTML element)
      if (!mapRef.current) {
        const div = document.createElement('div');
        div.style.display = 'none';
        document.body.appendChild(div);
        mapRef.current = div;
      }
      const map = new window.google.maps.Map(mapRef.current);
      const service = new window.google.maps.places.PlacesService(map);

      return new Promise((resolve, reject) => {
        const request = {
          location: new window.google.maps.LatLng(coords.lat, coords.lng),
          radius: 10000, // 10 km
          type: ['spa'], // looking for 'spa' type
          keyword: 'spa'
        };
        service.nearbySearch(request, (results, status) => {
          if (status === window.google.maps.places.PlacesServiceStatus.OK && Array.isArray(results)) {
            const formatted = results.map((r) => ({
              id: r.place_id,
              name: r.name,
              address: r.vicinity || r.formatted_address || '',
              lat: r.geometry?.location?.lat && r.geometry.location.lat(),
              lng: r.geometry?.location?.lng && r.geometry.location.lng(),
              distance: haversineDistance([coords.lat, coords.lng], [r.geometry.location.lat(), r.geometry.location.lng()])
            })).filter(p => p.distance <= 10000);
            resolve(formatted);
          } else {
            // no results or error
            resolve([]);
          }
        });
      });
    } catch (e) {
      console.error('Google Places error', e);
      return [];
    }
  };

  // Search with Overpass (OpenStreetMap) fallback
  const searchWithOverpass = async (coords) => {
    // Overpass QL: search nodes/ways/rels with tags likely matching spas within 10km
    const lat = coords.lat;
    const lon = coords.lng;
    const radius = 10000;
    const q = `[
  out:json][timeout:25];
(
  node(around:${radius},${lat},${lon})["leisure"~"spa|sauna|wellness"];
  way(around:${radius},${lat},${lon})["leisure"~"spa|sauna|wellness"];
  relation(around:${radius},${lat},${lon})["leisure"~"spa|sauna|wellness"];
  node(around:${radius},${lat},${lon})["shop"~"beauty|spa|cosmetics"];
  way(around:${radius},${lat},${lon})["shop"~"beauty|spa|cosmetics"];
  relation(around:${radius},${lat},${lon})["shop"~"beauty|spa|cosmetics"];
);
out center;`;

    try {
      const resp = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ data: q }),
      });
      if (!resp.ok) return [];
      const data = await resp.json();
      if (!data.elements) return [];
      const items = data.elements.map((el) => {
        const latc = el.lat ?? (el.center && el.center.lat);
        const lonc = el.lon ?? (el.center && el.center.lon);
        const name = el.tags && (el.tags.name || el.tags['operator'] || 'Unnamed');
        const addr = el.tags && (el.tags['addr:full'] || el.tags['addr:street'] || '');
        return {
          id: `${el.type}/${el.id}`,
          name: name || 'Spa',
          address: addr,
          lat: latc,
          lng: lonc,
          distance: latc && lonc ? haversineDistance([lat, lon], [latc, lonc]) : Infinity
        };
      }).filter(p => p.lat && p.lng && p.distance <= radius);
      return items;
    } catch (e) {
      console.error('Overpass error', e);
      return [];
    }
  };

  // When we have position, search for spas
  useEffect(() => {
    if (!position) return;
    let cancelled = false;
    const doSearch = async () => {
      setLoading(true);
      setError('');
      try {
        let results = [];
        if (googleApiKey) {
          results = await searchWithGoogle(position);
        }
        // if google gave no results, try overpass as fallback
        if ((!results || results.length === 0)) {
          const over = await searchWithOverpass(position);
          results = (results || []).concat(over);
        }
        if (!cancelled) {
          // sort by distance
          results.sort((a, b) => (a.distance || 0) - (b.distance || 0));
          setPlaces(results);
        }
      } catch (e) {
        setError('Failed to search nearby spas');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    doSearch();
    return () => { cancelled = true; };
  }, [position, googleApiKey]);

  // Open place in Google Maps (new tab). If we have place id, use place_id query.
  const openInMaps = (p) => {
    if (!p) return;
    if (p.id && p.id.startsWith('ChI')) {
      // Google place_id usually starts with ChI; use place_id URL
      const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name)}&query_place_id=${p.id}`;
      window.open(url, '_blank');
    } else if (p.lat && p.lng) {
      const url = `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`;
      window.open(url, '_blank');
    } else {
      // fallback: search by name
      const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name)}`;
      window.open(url, '_blank');
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h2 className="text-lg font-semibold mb-2">Nearby Spas (within 10 km)</h2>

      {!position && (
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Click the button to share your location and find nearby spas.</p>
          <div className="flex gap-2">
            <button onClick={getLocation} className="px-3 py-2 bg-blue-600 text-white rounded">Share my location</button>
            <button onClick={() => { setError(''); setPlaces([]); setPosition(null); }} className="px-3 py-2 border rounded">Reset</button>
          </div>
          {error && <p className="text-red-600 mt-2">{error}</p>}
        </div>
      )}

      {position && (
        <div className="mt-3">
          <div className="mb-2 text-sm text-gray-700">Your location: {position.lat.toFixed(5)}, {position.lng.toFixed(5)}</div>
          <div className="flex items-center gap-2 mb-3">
            <button onClick={() => { setPosition(null); setPlaces([]); }} className="px-2 py-1 border rounded">Change location</button>
            <button onClick={() => { if (position) { setLoading(true); /* re-run effect by setting position to same value */ setPosition({ ...position }); } }} className="px-2 py-1 border rounded">Refresh</button>
          </div>

          {loading && <div className="text-sm text-gray-600">Searching nearby spas…</div>}
          {!loading && places.length === 0 && <div className="text-sm text-gray-600">No spas found within 10 km.</div>}

          <ul className="space-y-2 mt-2">
            {places.map((p) => (
              <li key={p.id} className="p-3 border rounded hover:shadow cursor-pointer" onClick={() => openInMaps(p)}>
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-gray-600">{p.address}</div>
                <div className="text-xs text-gray-500">{p.distance ? `${Math.round(p.distance)} m` : ''}</div>
              </li>
            ))}
          </ul>

        </div>
      )}

      {error && <p className="text-red-600 mt-3">{error}</p>}

      {/* Hidden map container used only by Google Places */}
      <div id="map-for-places" style={{ display: 'none' }} />
    </div>
  );
}

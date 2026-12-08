/**
 * Meiktila City Explorer — Attraction Details, Gallery Lightbox & Leaflet Map
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', async () => {
    try {
      const mode = await MeiktilaData.init();
      if (mode.mode === 'local') MeiktilaUI.showLocalDataNotice();
    } catch (error) {
      MeiktilaUI.showDataError(error);
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    const allAttractions = MeiktilaData.getAttractions();
    const attraction = idParam
      ? MeiktilaData.getAttractionById(idParam)
      : allAttractions[0] || null;

    const container = document.getElementById('detail-container');
    if (!attraction) {
      document.getElementById('detail-title').textContent = 'Attraction Not Found';
      document.getElementById('detail-subtitle').textContent =
        'The requested landmark could not be located in the directory.';
      container.innerHTML = `
        <div class="empty-state">
          <h3>Landmark unavailable</h3>
          <p>Return to the attractions directory to pick another destination in Meiktila.</p>
          <a href="attractions.html" class="btn btn-teal">Back to Directory</a>
        </div>
      `;
      return;
    }

    const localizedName = MeiktilaUI.localizedPlaceName(attraction);
    const localizedShort = MeiktilaUI.localizedPlaceText(attraction, 'short_description');
    const localizedFull = MeiktilaUI.localizedPlaceText(attraction, 'full_description');
    const localizedHistory = MeiktilaUI.localizedPlaceText(attraction, 'historical_info');
    document.title = `${localizedName} — Meiktila City Explorer`;
    document.getElementById('detail-title').textContent = localizedName;
    document.getElementById('detail-subtitle').textContent = localizedShort;
    document.getElementById('detail-category-badge').textContent = attraction.category_name;
    document.getElementById('detail-full-description').textContent = localizedFull;
    document.getElementById('detail-historical-info').textContent =
      localizedHistory || 'Historical notes are currently being curated for this site.';

    const mainImg = document.getElementById('detail-main-image');
    mainImg.src = attraction.main_image;
    mainImg.alt = localizedName;
    MeiktilaUI.bindAllImageFallbacks(document);

    const lat = Number(attraction.latitude);
    const lng = Number(attraction.longitude);
    const hasVerifiedPin =
      Boolean(attraction.coordinate_source) &&
      attraction.latitude !== null &&
      attraction.latitude !== undefined &&
      String(attraction.latitude).trim() !== '' &&
      attraction.longitude !== null &&
      attraction.longitude !== undefined &&
      String(attraction.longitude).trim() !== '' &&
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 &&
      lat <= 90 &&
      lng >= -180 &&
      lng <= 180;
    document.getElementById('detail-address-row').innerHTML = `
      ${MeiktilaUI.icon('bi-geo-alt')}
      <span>${MeiktilaUI.escapeHtml(attraction.address)}</span>
    `;
    const coordsLabel = document.getElementById('detail-coords-label');
    coordsLabel.textContent = hasVerifiedPin
      ? `Coordinates: ${lat.toFixed(5)}° N, ${lng.toFixed(5)}° E`
      : attraction.location_note || 'Exact visitor location has not been independently confirmed.';
    const sourceLink = document.getElementById('detail-coordinate-source');
    if (attraction.coordinate_source) {
      sourceLink.href = attraction.coordinate_source;
      sourceLink.hidden = false;
    } else {
      sourceLink.hidden = true;
    }

    const directionsLink = document.getElementById('google-directions-link');
    directionsLink.href = hasVerifiedPin
      ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(lat + ',' + lng)}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          [attraction.name, attraction.address, 'Meiktila, Myanmar'].filter(Boolean).join(', ')
        )}`;
    directionsLink.textContent = hasVerifiedPin ? 'Get Google Maps Directions' : 'Search this name in Google Maps';

    // Gallery & Lightbox
    const galleryEl = document.getElementById('detail-gallery');
    const photos = MeiktilaData.getPhotosByAttraction(attraction.attraction_id);
    const galleryItems = photos.length
      ? photos
      : [{ image_url: attraction.main_image, caption: attraction.name }];

    const modal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    function openLightbox(src, caption) {
      lightboxImg.dataset.fallbackApplied = '';
      lightboxImg.src = src;
      lightboxImg.alt = caption || attraction.name;
      lightboxCaption.textContent = caption || attraction.name;
      modal.classList.add('open');
      MeiktilaUI.bindAllImageFallbacks(modal);
    }

    function closeLightbox() {
      modal.classList.remove('open');
    }

    lightboxClose.addEventListener('click', closeLightbox);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeLightbox();
      }
    });

    galleryEl.innerHTML = galleryItems
      .map(
        (photo, idx) => `
        <button type="button" class="gallery-item" data-index="${idx}">
          <img src="${MeiktilaUI.escapeHtml(photo.image_url)}" alt="${MeiktilaUI.escapeHtml(photo.caption || attraction.name)}">
          <div class="gallery-caption">${MeiktilaUI.escapeHtml(photo.caption || attraction.name)}</div>
        </button>
      `
      )
      .join('');

    galleryEl.querySelectorAll('.gallery-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = galleryItems[Number(btn.dataset.index)];
        if (item) {
          openLightbox(item.image_url, item.caption);
        }
      });
    });

    MeiktilaUI.bindAllImageFallbacks(galleryEl);

    // Leaflet 1.9.4 Map Initialization
    const mapContainer = document.getElementById('attraction-map');
    if (hasVerifiedPin && typeof window.L !== 'undefined') {
      const map = window.L.map(mapContainer).setView([lat, lng], 16);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      window.L.marker([lat, lng])
        .addTo(map)
        .bindPopup(
          `<strong>${MeiktilaUI.escapeHtml(attraction.name)}</strong><br>${MeiktilaUI.escapeHtml(attraction.address)}`
        )
        .openPopup();
    } else {
      mapContainer.innerHTML = `
        <div class="map-fallback">
          ${MeiktilaUI.icon('bi-geo-alt')}
          <p style="margin-top:0.5rem; margin-bottom:0.25rem;"><strong>${
            hasVerifiedPin ? 'Interactive Map Unavailable Offline' : 'No verified GPS pin is available for this place.'
          }</strong></p>
          <p style="font-size:0.85rem; margin:0;">${
            hasVerifiedPin
              ? `GPS Pin: ${lat.toFixed(5)}° N, ${lng.toFixed(5)}° E`
              : 'Use Google Maps search below to find this place.'
          }</p>
        </div>
      `;
    }
  });
})();

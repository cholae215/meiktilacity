/**
 * Meiktila City Explorer — Nearby Places Pill Filter & Cards Renderer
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

    const pillsHost = document.getElementById('nearby-pills');
    const grid = document.getElementById('nearby-grid');
    let activeType = 'All';

    function render() {
      const allPlaces = MeiktilaData.getNearbyPlaces();
      const filtered =
        activeType === 'All'
          ? allPlaces
          : allPlaces.filter((p) => p.place_type === activeType);

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <h3>No ${MeiktilaUI.escapeHtml(activeType)} listings yet</h3>
            <p>Add new nearby services via the Admin Dashboard or select another category pill.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered
        .map((place) => {
          const lat = Number(place.latitude);
          const lng = Number(place.longitude);
          const hasVerifiedPin =
            Boolean(place.coordinate_source) &&
            place.latitude !== null &&
            place.latitude !== undefined &&
            String(place.latitude).trim() !== '' &&
            place.longitude !== null &&
            place.longitude !== undefined &&
            String(place.longitude).trim() !== '' &&
            Number.isFinite(lat) &&
            Number.isFinite(lng) &&
            lat >= -90 &&
            lat <= 90 &&
            lng >= -180 &&
            lng <= 180;
          const mapUrl = hasVerifiedPin
            ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(lat + ',' + lng)}`
            : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                [place.name, place.address, 'Meiktila, Myanmar'].filter(Boolean).join(', ')
              )}`;
          return `
            <article class="card card-hover">
              <div class="card-media">
                ${
                  place.image_url
                    ? `<img src="${MeiktilaUI.escapeHtml(place.image_url)}" alt="${MeiktilaUI.escapeHtml(MeiktilaUI.localizedPlaceName(place))}">`
                    : `<div class="card-media-placeholder">${MeiktilaUI.icon('bi-geo-alt')}</div>`
                }
                <span class="badge card-badge-float">${MeiktilaUI.escapeHtml(place.place_type)}</span>
              </div>
              <div class="card-body">
                <h3 class="card-title">${MeiktilaUI.escapeHtml(MeiktilaUI.localizedPlaceName(place))}</h3>
                <p class="card-text">${MeiktilaUI.escapeHtml(MeiktilaUI.localizedPlaceText(place, 'description'))}</p>
                <div class="card-meta">
                  ${MeiktilaUI.icon('bi-geo-alt')}
                  <span>${MeiktilaUI.escapeHtml(place.address)}</span>
                </div>
                ${
                  place.coordinate_source
                    ? `<div class="card-meta"><a href="${MeiktilaUI.escapeHtml(place.coordinate_source)}" target="_blank" rel="noopener noreferrer">Location source: OpenStreetMap</a></div>`
                    : '<p class="location-help">Exact location not independently confirmed.</p>'
                }
                ${
                  place.phone
                    ? `<div class="card-meta" style="margin-bottom:0;">
                        ${MeiktilaUI.icon('bi-telephone')}
                        <a href="tel:${MeiktilaUI.escapeHtml(place.phone)}">${MeiktilaUI.escapeHtml(place.phone)}</a>
                      </div>`
                    : ''
                }
              </div>
              <div class="card-footer">
                <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">
                  ${hasVerifiedPin ? 'Directions' : 'Search Google Maps'} ${MeiktilaUI.icon('bi-arrow-right')}
                </a>
              </div>
            </article>
          `;
        })
        .join('');

      MeiktilaUI.bindAllImageFallbacks(grid);
    }

    pillsHost.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        pillsHost.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeType = btn.dataset.type || 'All';
        render();
      });
    });

    render();
  });
})();

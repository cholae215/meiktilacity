/**
 * Meiktila City Explorer — Attractions Directory Search & URL-Synced Filtering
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

    const searchInput = document.getElementById('search-input');
    const categorySelect = document.getElementById('category-select');
    const resetBtn = document.getElementById('reset-filters-btn');
    const grid = document.getElementById('attractions-grid');
    const countEl = document.getElementById('results-count');

    const categories = MeiktilaData.getCategories();
    categories.forEach((cat) => {
      const option = document.createElement('option');
      option.value = String(cat.category_id);
      option.textContent = cat.category_name;
      categorySelect.appendChild(option);
    });

    // Hydrate initial filters from URL query params
    const params = new URLSearchParams(window.location.search);
    if (params.has('category')) {
      categorySelect.value = params.get('category');
    }
    if (params.has('q')) {
      searchInput.value = params.get('q');
    }

    function syncUrl(query, categoryId) {
      const next = new URLSearchParams();
      if (categoryId) next.set('category', categoryId);
      if (query) next.set('q', query);
      const qs = next.toString();
      const targetUrl = window.location.pathname + (qs ? '?' + qs : '');
      window.history.replaceState(null, '', targetUrl);
    }

    function render() {
      const query = searchInput.value.trim().toLowerCase();
      const selectedCategory = categorySelect.value;
      syncUrl(searchInput.value.trim(), selectedCategory);

      const allAttractions = MeiktilaData.getAttractions();
      const filtered = allAttractions.filter((item) => {
        const matchesCategory =
          !selectedCategory || String(item.category_id) === String(selectedCategory);
        const haystack = [
          item.name,
          item.short_description,
          item.full_description,
          item.historical_info,
          item.address,
          item.category_name
        ]
          .join(' ')
          .toLowerCase();
        const matchesQuery = !query || haystack.includes(query);
        return matchesCategory && matchesQuery;
      });

      countEl.textContent = `Showing ${filtered.length} of ${allAttractions.length} attractions`;

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <h3>No attractions matched your filter</h3>
            <p>Try clearing your search keyword or switching back to all categories.</p>
            <button type="button" class="btn btn-teal btn-sm" id="empty-reset-btn">Show All Attractions</button>
          </div>
        `;
        const emptyReset = document.getElementById('empty-reset-btn');
        if (emptyReset) {
          emptyReset.addEventListener('click', resetFilters);
        }
        return;
      }

      grid.innerHTML = filtered
        .map(
          (item) => `
          <article class="card card-hover">
            <div class="card-media">
              <img src="${MeiktilaUI.escapeHtml(item.main_image)}" alt="${MeiktilaUI.escapeHtml(MeiktilaUI.localizedPlaceName(item))}">
              <span class="badge card-badge-float">${MeiktilaUI.escapeHtml(item.category_name)}</span>
              ${item.is_featured ? '<span class="badge card-badge-featured">Featured</span>' : ''}
            </div>
            <div class="card-body">
              <h3 class="card-title">${MeiktilaUI.escapeHtml(MeiktilaUI.localizedPlaceName(item))}</h3>
              <p class="card-text">${MeiktilaUI.escapeHtml(MeiktilaUI.localizedPlaceText(item, 'short_description'))}</p>
              <div class="card-meta">
                ${MeiktilaUI.icon('bi-geo-alt')}
                <span>${MeiktilaUI.escapeHtml(item.address)}</span>
              </div>
            </div>
            <div class="card-footer">
              <a href="attraction-details.html?id=${item.attraction_id}" class="btn btn-teal btn-sm">
                Explore &amp; Map ${MeiktilaUI.icon('bi-arrow-right')}
              </a>
            </div>
          </article>
        `
        )
        .join('');

      MeiktilaUI.bindAllImageFallbacks(grid);
    }

    function resetFilters() {
      searchInput.value = '';
      categorySelect.value = '';
      render();
    }

    searchInput.addEventListener('input', render);
    categorySelect.addEventListener('change', render);
    resetBtn.addEventListener('click', resetFilters);

    render();
  });
})();

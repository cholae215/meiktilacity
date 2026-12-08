/**
 * Meiktila City Explorer — Admin Authentication, KPI Counters & Full CRUD Modals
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

    const loginView = document.getElementById('admin-login-view');
    const dashboardView = document.getElementById('admin-dashboard-view');
    const sessionActions = document.getElementById('admin-session-actions');
    const userBadge = document.getElementById('admin-user-badge');
    const loginForm = document.getElementById('admin-login-form');
    const loginError = document.getElementById('login-error');
    const loginPassword = document.getElementById('login-password');
    const confirmPasswordGroup = document.getElementById('confirm-password-group');
    const confirmPassword = document.getElementById('login-password-confirm');
    const loginSubmitButton = document.getElementById('login-submit-btn');
    loginForm.querySelectorAll('.password-toggle').forEach((toggle) => {
      toggle.addEventListener('click', () => {
        const input = toggle.parentElement.querySelector('input');
        const isVisible = input.type === 'text';
        input.type = isVisible ? 'password' : 'text';
        toggle.setAttribute('aria-pressed', String(!isVisible));
        toggle.setAttribute('aria-label', isVisible ? 'Show password' : 'Hide password');
      });
    });
    const logoutBtn = document.getElementById('logout-btn');
    const resetDemoBtn = document.getElementById('reset-demo-btn');
    const supabaseMode = MeiktilaData.isSupabaseEnabled();
    document.getElementById('login-mode-note').textContent = supabaseMode
      ? 'Sign in with an administrator account created in Supabase Auth and added to the site allowlist.'
      : 'Local demo mode: this administrator account is stored only on this device. Configure Supabase before publishing.';
    if (supabaseMode) {
      document.querySelector('label[for="login-username"]').textContent = 'Administrator Email';
      document.getElementById('login-username').type = 'email';
      document.getElementById('login-username').autocomplete = 'email';
      resetDemoBtn.style.display = 'none';
    }

    const tabsContainer = document.getElementById('admin-tabs');
    const actionHost = document.getElementById('tab-primary-action');
    const tabContent = document.getElementById('admin-tab-content');

    const modal = document.getElementById('crud-modal');
    const modalTitle = document.getElementById('crud-modal-title');
    const modalBody = document.getElementById('crud-modal-body');
    const modalForm = document.getElementById('crud-modal-form');
    const modalClose = document.getElementById('crud-modal-close');
    const modalCancel = document.getElementById('crud-modal-cancel');

    let activeTab = 'attractions';
    let modalSubmitHandler = null;

    // Populate KPI Icons
    document.getElementById('kpi-icon-attractions').innerHTML = MeiktilaUI.icon('bi-compass');
    document.getElementById('kpi-icon-categories').innerHTML = MeiktilaUI.icon('bi-stars');
    document.getElementById('kpi-icon-nearby').innerHTML = MeiktilaUI.icon('bi-geo-alt');
    document.getElementById('kpi-icon-messages').innerHTML = MeiktilaUI.icon('bi-envelope');

    function openModal(title, bodyHtml, onSubmit) {
      modalTitle.textContent = title;
      modalBody.innerHTML = bodyHtml;
      modalSubmitHandler = onSubmit;
      modal.classList.add('open');
      MeiktilaUI.bindAllImageFallbacks(modalBody);
    }

    function closeModal() {
      modal.classList.remove('open');
      modalSubmitHandler = null;
    }

    modalClose.addEventListener('click', closeModal);
    modalCancel.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    modalForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!modalForm.reportValidity()) return;
      if (typeof modalSubmitHandler === 'function') {
        try {
          await modalSubmitHandler();
        } catch (err) {
          MeiktilaUI.showToast(err.message || 'Unable to save this record.', 'error');
        }
      }
    });

    function refreshKPIs() {
      const stats = MeiktilaData.getStats();
      document.getElementById('kpi-attractions').textContent = stats.attractions;
      document.getElementById('kpi-categories').textContent = stats.categories;
      document.getElementById('kpi-nearby').textContent = stats.nearby;
      document.getElementById('kpi-messages').textContent = stats.messages;
    }

    function wireImageUploadPreview(fileInputId, urlInputId, previewImgId) {
      const fileInput = document.getElementById(fileInputId);
      const urlInput = document.getElementById(urlInputId);
      const previewImg = document.getElementById(previewImgId);
      if (!urlInput || !previewImg) return;

      urlInput.addEventListener('input', () => {
        previewImg.dataset.fallbackApplied = '';
        previewImg.src = urlInput.value.trim() || 'images/sn.jpg';
      });

      if (fileInput) {
        fileInput.addEventListener('change', () => {
          const file = fileInput.files && fileInput.files[0];
          if (!file) return;
          if (MeiktilaData.isSupabaseEnabled()) {
            if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
              fileInput.value = '';
              MeiktilaUI.showToast('Use a JPG, PNG, or WebP image.', 'error');
              return;
            }
            if (file.size > 5 * 1024 * 1024) {
              fileInput.value = '';
              MeiktilaUI.showToast('Images must be 5 MB or smaller.', 'error');
              return;
            }
          }
          const reader = new FileReader();
          reader.onload = (ev) => {
            urlInput.value = ev.target.result;
            previewImg.dataset.fallbackApplied = '';
            previewImg.src = ev.target.result;
          };
          reader.readAsDataURL(file);
        });
      }
    }

    // ==================== ATTRACTIONS CRUD ====================
    function openAttractionModal(existing) {
      const isEdit = Boolean(existing);
      const categories = MeiktilaData.getCategories();
      const catOptions = categories
        .map(
          (c) =>
            `<option value="${c.category_id}" ${
              existing && Number(existing.category_id) === Number(c.category_id) ? 'selected' : ''
            }>${MeiktilaUI.escapeHtml(c.category_name)}</option>`
        )
        .join('');

      const imgVal = existing ? existing.main_image : 'images/sn.jpg';

      openModal(
        isEdit ? 'Edit Attraction' : 'Add Attraction',
        `
          <div class="form-row">
            <div class="form-group">
              <label for="attr-name">Attraction Name</label>
              <input type="text" id="attr-name" class="form-control" required value="${MeiktilaUI.escapeHtml(existing ? existing.name : '')}">
            </div>
            <div class="form-group">
              <label for="attr-category">Category</label>
              <select id="attr-category" class="form-control" required>${catOptions}</select>
            </div>
          </div>
          <div class="form-group">
            <label for="attr-short">Short Description</label>
            <input type="text" id="attr-short" class="form-control" required value="${MeiktilaUI.escapeHtml(existing ? existing.short_description : '')}">
          </div>
          <div class="form-group">
            <label for="attr-full">Full Description</label>
            <textarea id="attr-full" class="form-control" required>${MeiktilaUI.escapeHtml(existing ? existing.full_description : '')}</textarea>
          </div>
          <div class="form-group">
            <label for="attr-history">Historical Information</label>
            <textarea id="attr-history" class="form-control">${MeiktilaUI.escapeHtml(existing ? existing.historical_info : '')}</textarea>
          </div>
          <div class="form-group">
            <label for="attr-address">Address</label>
            <input type="text" id="attr-address" class="form-control" required value="${MeiktilaUI.escapeHtml(existing ? existing.address : '')}">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="attr-lat">Latitude</label>
              <input type="number" step="any" min="-90" max="90" id="attr-lat" class="form-control" value="${existing && existing.latitude != null ? existing.latitude : ''}">
            </div>
            <div class="form-group">
              <label for="attr-lng">Longitude</label>
              <input type="number" step="any" min="-180" max="180" id="attr-lng" class="form-control" value="${existing && existing.longitude != null ? existing.longitude : ''}">
            </div>
            <div class="form-group">
              <label for="attr-coordinate-source">Coordinate source URL</label>
              <input type="url" id="attr-coordinate-source" class="form-control" value="${MeiktilaUI.escapeHtml(existing ? existing.coordinate_source || '' : '')}" placeholder="https://...">
            </div>
            <p class="section-subtitle location-help">Leave both coordinates blank if the exact pin is unknown. If you enter coordinates, add the map source URL.</p>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="attr-image-url">Main Image Path / Data URL</label>
              <input type="text" id="attr-image-url" class="form-control" value="${MeiktilaUI.escapeHtml(imgVal)}">
            </div>
            <div class="form-group">
              <label for="attr-image-file">Or Upload Image Preview</label>
              <input type="file" id="attr-image-file" class="form-control" accept="image/*">
            </div>
          </div>
          <div class="preview-box">
            <img id="attr-image-preview" src="${MeiktilaUI.escapeHtml(imgVal)}" alt="Image preview">
          </div>
          <div class="form-group" style="margin-top:1rem; margin-bottom:0;">
            <label class="form-check">
              <input type="checkbox" id="attr-featured" ${existing && existing.is_featured ? 'checked' : ''}>
              <span>Feature this attraction on Home page</span>
            </label>
          </div>
        `,
        async () => {
          await MeiktilaData.saveAttraction({
            attraction_id: existing ? existing.attraction_id : undefined,
            name: document.getElementById('attr-name').value.trim(),
            category_id: document.getElementById('attr-category').value,
            short_description: document.getElementById('attr-short').value.trim(),
            full_description: document.getElementById('attr-full').value.trim(),
            historical_info: document.getElementById('attr-history').value.trim(),
            address: document.getElementById('attr-address').value.trim(),
            latitude: document.getElementById('attr-lat').value,
            longitude: document.getElementById('attr-lng').value,
            coordinate_source: document.getElementById('attr-coordinate-source').value.trim(),
            main_image: document.getElementById('attr-image-url').value.trim(),
            is_featured: document.getElementById('attr-featured').checked
          });
          closeModal();
          renderActiveTab();
          MeiktilaUI.showToast(isEdit ? 'Attraction updated.' : 'Attraction added.', 'success');
        }
      );

      wireImageUploadPreview('attr-image-file', 'attr-image-url', 'attr-image-preview');
    }

    function renderAttractionsTab() {
      actionHost.innerHTML = `<button type="button" class="btn btn-gold btn-sm" id="add-attraction-btn">+ Add Attraction</button>`;
      document.getElementById('add-attraction-btn').addEventListener('click', () => openAttractionModal(null));

      const items = MeiktilaData.getAttractions();
      if (!items.length) {
        tabContent.innerHTML = `<div class="empty-state"><h3>No attractions found</h3></div>`;
        return;
      }

      tabContent.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Category</th>
                <th>Featured</th>
                <th>Coordinates</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${items
                .map(
                  (a) => {
                    const latitude = Number(a.latitude);
                    const longitude = Number(a.longitude);
                    const hasVerifiedCoordinates =
                      Boolean(a.coordinate_source) &&
                      a.latitude !== null &&
                      a.latitude !== undefined &&
                      String(a.latitude).trim() !== '' &&
                      a.longitude !== null &&
                      a.longitude !== undefined &&
                      String(a.longitude).trim() !== '' &&
                      Number.isFinite(latitude) &&
                      latitude >= -90 &&
                      latitude <= 90 &&
                      Number.isFinite(longitude) &&
                      longitude >= -180 &&
                      longitude <= 180;
                    return `
                <tr>
                  <td><img class="thumb-sm" src="${MeiktilaUI.escapeHtml(a.main_image)}" alt="${MeiktilaUI.escapeHtml(a.name)}"></td>
                  <td>
                    <strong>${MeiktilaUI.escapeHtml(a.name)}</strong><br>
                    <small style="color:var(--text-muted);">${MeiktilaUI.escapeHtml(a.address)}</small>
                  </td>
                  <td><span class="badge badge-teal">${MeiktilaUI.escapeHtml(a.category_name)}</span></td>
                  <td>${a.is_featured ? '<span class="badge badge-gold">Featured</span>' : '&mdash;'}</td>
                  <td>${hasVerifiedCoordinates ? `${latitude.toFixed(4)}, ${longitude.toFixed(4)}` : 'Not verified'}</td>
                  <td style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-sm edit-attr" data-id="${a.attraction_id}">Edit</button>
                    <button type="button" class="btn btn-danger btn-sm del-attr" data-id="${a.attraction_id}">Delete</button>
                  </td>
                </tr>
              `;
                  }
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;

      tabContent.querySelectorAll('.edit-attr').forEach((btn) => {
        btn.addEventListener('click', () => {
          const record = MeiktilaData.getAttractionById(btn.dataset.id);
          if (record) openAttractionModal(record);
        });
      });

      tabContent.querySelectorAll('.del-attr').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try {
            await MeiktilaData.deleteAttraction(btn.dataset.id);
            renderActiveTab();
            MeiktilaUI.showToast('Attraction deleted.');
          } catch (error) {
            MeiktilaUI.showToast(error.message || 'Unable to delete attraction.', 'error');
          }
        });
      });

      MeiktilaUI.bindAllImageFallbacks(tabContent);
    }

    // ==================== CATEGORIES CRUD ====================
    function openCategoryModal(existing) {
      const isEdit = Boolean(existing);
      const iconChoices = ['bi-water', 'bi-building', 'bi-clock-history', 'bi-stars', 'bi-compass'];
      const currentIcon = existing ? existing.icon_class : 'bi-compass';

      openModal(
        isEdit ? 'Edit Category' : 'Add Category',
        `
          <div class="form-row">
            <div class="form-group">
              <label for="cat-name">Category Name</label>
              <input type="text" id="cat-name" class="form-control" required value="${MeiktilaUI.escapeHtml(existing ? existing.category_name : '')}">
            </div>
            <div class="form-group">
              <label for="cat-icon">Icon Class</label>
              <select id="cat-icon" class="form-control">
                ${iconChoices
                  .map(
                    (ic) =>
                      `<option value="${ic}" ${ic === currentIcon ? 'selected' : ''}>${ic}</option>`
                  )
                  .join('')}
              </select>
            </div>
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <label for="cat-desc">Description</label>
            <textarea id="cat-desc" class="form-control" required>${MeiktilaUI.escapeHtml(existing ? existing.description : '')}</textarea>
          </div>
        `,
        async () => {
          await MeiktilaData.saveCategory({
            category_id: existing ? existing.category_id : undefined,
            category_name: document.getElementById('cat-name').value.trim(),
            icon_class: document.getElementById('cat-icon').value,
            description: document.getElementById('cat-desc').value.trim()
          });
          closeModal();
          renderActiveTab();
          MeiktilaUI.showToast(isEdit ? 'Category updated.' : 'Category created.', 'success');
        }
      );
    }

    function renderCategoriesTab() {
      actionHost.innerHTML = `<button type="button" class="btn btn-gold btn-sm" id="add-cat-btn">+ Add Category</button>`;
      document.getElementById('add-cat-btn').addEventListener('click', () => openCategoryModal(null));

      const categories = MeiktilaData.getCategories();
      tabContent.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Icon</th>
                <th>Category Name</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${categories
                .map(
                  (c) => `
                <tr>
                  <td><span class="category-icon" style="width:36px;height:36px;">${MeiktilaUI.icon(c.icon_class)}</span></td>
                  <td><strong>${MeiktilaUI.escapeHtml(c.category_name)}</strong></td>
                  <td>${MeiktilaUI.escapeHtml(c.description)}</td>
                  <td style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-sm edit-cat" data-id="${c.category_id}">Edit</button>
                    <button type="button" class="btn btn-danger btn-sm del-cat" data-id="${c.category_id}">Delete</button>
                  </td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;

      tabContent.querySelectorAll('.edit-cat').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rec = MeiktilaData.getCategoryById(btn.dataset.id);
          if (rec) openCategoryModal(rec);
        });
      });

      tabContent.querySelectorAll('.del-cat').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try {
            await MeiktilaData.deleteCategory(btn.dataset.id);
            renderActiveTab();
            MeiktilaUI.showToast('Category deleted.');
          } catch (error) {
            MeiktilaUI.showToast(error.message || 'Unable to delete category.', 'error');
          }
        });
      });
    }

    // ==================== NEARBY PLACES CRUD ====================
    function openNearbyModal(existing) {
      const isEdit = Boolean(existing);
      const types = ['Hotel', 'Restaurant', 'Cafe', 'Transit'];
      const currentType = existing ? existing.place_type : 'Hotel';
      const imgVal = existing ? existing.image_url : '';

      openModal(
        isEdit ? 'Edit Nearby Place' : 'Add Nearby Place',
        `
          <div class="form-row">
            <div class="form-group">
              <label for="nb-name">Business / Place Name</label>
              <input type="text" id="nb-name" class="form-control" required value="${MeiktilaUI.escapeHtml(existing ? existing.name : '')}">
            </div>
            <div class="form-group">
              <label for="nb-type">Place Type</label>
              <select id="nb-type" class="form-control">
                ${types
                  .map(
                    (t) => `<option value="${t}" ${t === currentType ? 'selected' : ''}>${t}</option>`
                  )
                  .join('')}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="nb-desc">Description</label>
            <textarea id="nb-desc" class="form-control" required>${MeiktilaUI.escapeHtml(existing ? existing.description : '')}</textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="nb-address">Address</label>
              <input type="text" id="nb-address" class="form-control" required value="${MeiktilaUI.escapeHtml(existing ? existing.address : '')}">
            </div>
            <div class="form-group">
              <label for="nb-phone">Phone</label>
              <input type="text" id="nb-phone" class="form-control" value="${MeiktilaUI.escapeHtml(existing ? existing.phone : '')}">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="nb-lat">Latitude</label>
              <input type="number" step="any" min="-90" max="90" id="nb-lat" class="form-control" value="${existing && existing.latitude != null ? existing.latitude : ''}">
            </div>
            <div class="form-group">
              <label for="nb-lng">Longitude</label>
              <input type="number" step="any" min="-180" max="180" id="nb-lng" class="form-control" value="${existing && existing.longitude != null ? existing.longitude : ''}">
            </div>
            <div class="form-group">
              <label for="nb-coordinate-source">Coordinate source URL</label>
              <input type="url" id="nb-coordinate-source" class="form-control" value="${MeiktilaUI.escapeHtml(existing ? existing.coordinate_source || '' : '')}" placeholder="https://...">
            </div>
            <p class="section-subtitle location-help">Leave both coordinates blank if the exact pin is unknown. If you enter coordinates, add the map source URL.</p>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="nb-image-url">Image Path / Data URL</label>
              <input type="text" id="nb-image-url" class="form-control" value="${MeiktilaUI.escapeHtml(imgVal)}">
            </div>
            <div class="form-group">
              <label for="nb-image-file">Or Upload Image Preview</label>
              <input type="file" id="nb-image-file" class="form-control" accept="image/*">
            </div>
          </div>
          <div class="preview-box">
            <img id="nb-image-preview" src="${MeiktilaUI.escapeHtml(imgVal)}" alt="Nearby preview">
          </div>
        `,
        async () => {
          await MeiktilaData.saveNearbyPlace({
            nearby_id: existing ? existing.nearby_id : undefined,
            name: document.getElementById('nb-name').value.trim(),
            place_type: document.getElementById('nb-type').value,
            description: document.getElementById('nb-desc').value.trim(),
            address: document.getElementById('nb-address').value.trim(),
            phone: document.getElementById('nb-phone').value.trim(),
            latitude: document.getElementById('nb-lat').value,
            longitude: document.getElementById('nb-lng').value,
            coordinate_source: document.getElementById('nb-coordinate-source').value.trim(),
            image_url: document.getElementById('nb-image-url').value.trim()
          });
          closeModal();
          renderActiveTab();
          MeiktilaUI.showToast(isEdit ? 'Nearby place updated.' : 'Nearby place added.', 'success');
        }
      );

      wireImageUploadPreview('nb-image-file', 'nb-image-url', 'nb-image-preview');
    }

    function renderNearbyTab() {
      actionHost.innerHTML = `<button type="button" class="btn btn-gold btn-sm" id="add-nearby-btn">+ Add Nearby Place</button>`;
      document.getElementById('add-nearby-btn').addEventListener('click', () => openNearbyModal(null));

      const places = MeiktilaData.getNearbyPlaces();
      tabContent.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Type</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${places
                .map(
                  (p) => `
                <tr>
                  <td><img class="thumb-sm" src="${MeiktilaUI.escapeHtml(p.image_url)}" alt="${MeiktilaUI.escapeHtml(p.name)}"></td>
                  <td>
                    <strong>${MeiktilaUI.escapeHtml(p.name)}</strong><br>
                    <small style="color:var(--text-muted);">${MeiktilaUI.escapeHtml(p.address)}</small>
                  </td>
                  <td><span class="badge badge-teal">${MeiktilaUI.escapeHtml(p.place_type)}</span></td>
                  <td>${MeiktilaUI.escapeHtml(p.phone || '—')}</td>
                  <td style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-sm edit-nb" data-id="${p.nearby_id}">Edit</button>
                    <button type="button" class="btn btn-danger btn-sm del-nb" data-id="${p.nearby_id}">Delete</button>
                  </td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;

      tabContent.querySelectorAll('.edit-nb').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rec = MeiktilaData.getNearbyPlaces().find(
            (n) => Number(n.nearby_id) === Number(btn.dataset.id)
          );
          if (rec) openNearbyModal(rec);
        });
      });

      tabContent.querySelectorAll('.del-nb').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try {
            await MeiktilaData.deleteNearbyPlace(btn.dataset.id);
            renderActiveTab();
            MeiktilaUI.showToast('Nearby place removed.');
          } catch (error) {
            MeiktilaUI.showToast(error.message || 'Unable to delete nearby place.', 'error');
          }
        });
      });

      MeiktilaUI.bindAllImageFallbacks(tabContent);
    }

    // ==================== VISITOR INQUIRIES ====================
    function renderMessagesTab() {
      actionHost.innerHTML = '';
      const messages = MeiktilaData.getMessages();

      if (!messages.length) {
        tabContent.innerHTML = `
          <div class="empty-state">
            <h3>Inbox is empty</h3>
            <p>Visitor inquiries submitted on the Contact page will appear here.</p>
          </div>
        `;
        return;
      }

      tabContent.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Sender</th>
                <th>Subject &amp; Message</th>
                <th>Submitted</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${messages
                .map(
                  (m) => `
                <tr>
                  <td>
                    <strong>${MeiktilaUI.escapeHtml(m.sender_name)}</strong><br>
                    <small style="color:var(--text-muted);">${MeiktilaUI.escapeHtml(m.sender_email)}</small>
                  </td>
                  <td>
                    <strong>${MeiktilaUI.escapeHtml(m.subject)}</strong>
                    <p style="margin:0.25rem 0 0; color:var(--text-muted);">${MeiktilaUI.escapeHtml(m.message)}</p>
                  </td>
                  <td style="white-space:nowrap;">${new Date(m.submitted_at).toLocaleDateString()}</td>
                  <td>
                    <button type="button" class="btn btn-danger btn-sm del-msg" data-id="${m.message_id}">Delete</button>
                  </td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;

      tabContent.querySelectorAll('.del-msg').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try {
            await MeiktilaData.deleteMessage(btn.dataset.id);
            renderActiveTab();
            MeiktilaUI.showToast('Inquiry deleted.');
          } catch (error) {
            MeiktilaUI.showToast(error.message || 'Unable to delete inquiry.', 'error');
          }
        });
      });
    }

    function renderActiveTab() {
      refreshKPIs();
      if (activeTab === 'attractions') renderAttractionsTab();
      else if (activeTab === 'categories') renderCategoriesTab();
      else if (activeTab === 'nearby') renderNearbyTab();
      else renderMessagesTab();
    }

    function syncAuthUI() {
      const session = MeiktilaData.getAdminSession();
      const needsSetup = !MeiktilaData.hasAdminAccount();
      confirmPasswordGroup.style.display = needsSetup ? 'flex' : 'none';
      confirmPassword.required = needsSetup;
      loginPassword.autocomplete = needsSetup ? 'new-password' : 'current-password';
      loginSubmitButton.textContent = needsSetup ? 'Create Admin Account' : 'Sign In to Dashboard';
      loginPassword.value = '';
      confirmPassword.value = '';
      if (session) {
        loginView.style.display = 'none';
        dashboardView.style.display = 'block';
        sessionActions.style.display = 'flex';
        userBadge.textContent = session.username;
        renderActiveTab();
      } else {
        loginView.style.display = 'block';
        dashboardView.style.display = 'none';
        sessionActions.style.display = 'none';
      }
    }

    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!loginForm.reportValidity()) return;
      const username = document.getElementById('login-username').value.trim();
      const password = loginPassword.value;
      try {
        let session;
        if (!supabaseMode && !MeiktilaData.hasAdminAccount()) {
          if (password !== confirmPassword.value) {
            loginError.textContent = 'Passwords do not match.';
            loginError.style.display = 'block';
            return;
          }
          session = await MeiktilaData.createAdminAccount(username, password);
          MeiktilaUI.showToast('Admin account created on this device.', 'success');
        } else {
          session = await MeiktilaData.authenticate(username, password);
          if (!session) {
            loginError.textContent = 'Invalid credentials. Please check your username and password.';
            loginError.style.display = 'block';
            return;
          }
          MeiktilaUI.showToast('Welcome back, ' + session.full_name, 'success');
        }
        loginError.style.display = 'none';
        syncAuthUI();
      } catch (err) {
        loginError.textContent = err.message || 'Unable to verify admin credentials.';
        loginError.style.display = 'block';
      }
    });

    logoutBtn.addEventListener('click', async () => {
      try {
        await MeiktilaData.logoutAdmin();
        syncAuthUI();
        MeiktilaUI.showToast('Signed out of Admin Dashboard.');
      } catch (error) {
        MeiktilaUI.showToast(error.message || 'Unable to sign out.', 'error');
      }
    });

    resetDemoBtn.addEventListener('click', () => {
      try {
        MeiktilaData.resetToSeed();
        renderActiveTab();
        MeiktilaUI.showToast('Demo data restored to defaults.', 'success');
      } catch (error) {
        MeiktilaUI.showToast(error.message || 'Unable to reset demo data.', 'error');
      }
    });

    tabsContainer.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        tabsContainer.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeTab = btn.dataset.tab;
        renderActiveTab();
      });
    });

    syncAuthUI();
  });
})();

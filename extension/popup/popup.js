const API_URL = 'http://127.0.0.1:8000/api/v1';

document.addEventListener('DOMContentLoaded', async () => {
  const statusBadge = document.getElementById('status-badge');
  const profileSection = document.getElementById('profile-section');
  const profileSelect = document.getElementById('profile-select');
  const errorSection = document.getElementById('error-section');
  const actionsSection = document.getElementById('actions-section');
  const resultsSection = document.getElementById('results-section');
  const detectBtn = document.getElementById('detect-btn');
  const fillBtn = document.getElementById('fill-btn');
  const cancelBtn = document.getElementById('cancel-btn');
  const retryBtn = document.getElementById('retry-btn');
  const fieldsList = document.getElementById('fields-list');
  const loading = document.getElementById('loading');
  const currentProfileName = document.getElementById('current-profile-name');

  let profiles = [];
  let selectedProfile = null;
  let detectedFields = [];

  async function checkBackend() {
    try {
      statusBadge.textContent = 'Connecting...';
      statusBadge.className = 'badge status-pending';
      const res = await fetch('http://127.0.0.1:8000/health');
      if (!res.ok) throw new Error();

      statusBadge.textContent = 'Connected';
      statusBadge.className = 'badge status-connected';
      errorSection.classList.add('hidden');
      loadProfiles();
    } catch (e) {
      statusBadge.textContent = 'Disconnected';
      statusBadge.className = 'badge status-error';
      errorSection.classList.remove('hidden');
      profileSection.classList.add('hidden');
      actionsSection.classList.add('hidden');
    }
  }

  async function loadProfiles() {
    try {
      const res = await fetch(`${API_URL}/profiles/`);
      if (!res.ok) throw new Error();
      profiles = await res.json();

      profileSelect.innerHTML = '<option value="" disabled selected>Choose a profile</option>';
      profiles.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.full_name || p.email || p.id;
        profileSelect.appendChild(opt);
      });

      if (profiles.length > 0) {
        // Auto-select first profile or from storage
        chrome.storage.local.get(['selectedProfileId'], async (data) => {
          let pId = data.selectedProfileId;
          if (!pId || !profiles.some(p => p.id === pId)) {
            pId = profiles[0].id;
          }
          profileSelect.value = pId;
          await fetchProfileDetail(pId);
        });
      }

      profileSection.classList.remove('hidden');
    } catch (e) {
      console.error(e);
    }
  }

  async function fetchProfileDetail(pId) {
    try {
      const res = await fetch(`${API_URL}/profiles/${pId}`);
      if (!res.ok) throw new Error();
      selectedProfile = await res.json();
      currentProfileName.textContent = selectedProfile.full_name || 'Profile';
      actionsSection.classList.remove('hidden');
      chrome.storage.local.set({ selectedProfileId: pId });
    } catch (e) {
      console.error(e);
    }
  }

  profileSelect.addEventListener('change', (e) => {
    fetchProfileDetail(e.target.value);
  });

  retryBtn.addEventListener('click', checkBackend);

  detectBtn.addEventListener('click', async () => {
    if (!selectedProfile) return;
    loading.classList.remove('hidden');
    actionsSection.classList.add('hidden');

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      // Inject content script if not present
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['scripts/content.js']
      });

      // Send message to content script to scan form
      chrome.tabs.sendMessage(tab.id, { action: 'SCAN_FORM', profile: selectedProfile }, (response) => {
        loading.classList.add('hidden');
        if (chrome.runtime.lastError || !response) {
          alert('Could not scan page. Make sure you are on a valid web page with a form.');
          actionsSection.classList.remove('hidden');
          return;
        }

        detectedFields = response.fields || [];
        renderFieldsList();
        resultsSection.classList.remove('hidden');
      });
    } catch (e) {
      loading.classList.add('hidden');
      actionsSection.classList.remove('hidden');
      alert('Error scanning page: ' + e.message);
    }
  });

  function renderFieldsList() {
    fieldsList.innerHTML = '';
    if (detectedFields.length === 0) {
      fieldsList.innerHTML = '<p style="font-size:0.8rem; color:#a1a1aa; text-align:center;">No matchable fields detected.</p>';
      fillBtn.disabled = true;
      return;
    }

    fillBtn.disabled = false;
    detectedFields.forEach((field, index) => {
      const div = document.createElement('div');
      div.className = 'field-item';
      div.innerHTML = `
        <input type="checkbox" id="field-${index}" ${field.value ? 'checked' : ''} data-index="${index}">
        <div style="flex:1; overflow:hidden;">
          <div style="font-weight:600; font-size:0.75rem;">${field.label || field.name || 'Field'}</div>
          <div style="color:#a1a1aa; font-size:0.7rem; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">Value: ${field.value || '(empty)'}</div>
        </div>
        <span class="badge" style="background:#22c55e22; color:#22c55e;">${field.confidence}</span>
      `;
      fieldsList.appendChild(div);
    });
  }

  fillBtn.addEventListener('click', async () => {
    const checkboxes = fieldsList.querySelectorAll('input[type="checkbox"]');
    const selectedFields = [];
    checkboxes.forEach(cb => {
      if (cb.checked) {
        const idx = cb.getAttribute('data-index');
        selectedFields.push(detectedFields[idx]);
      }
    });

    if (selectedFields.length === 0) {
      alert('No fields selected.');
      return;
    }

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      chrome.tabs.sendMessage(tab.id, { action: 'FILL_FORM', fields: selectedFields }, (response) => {
        if (response && response.success) {
          alert(`Successfully filled ${response.filledCount} fields!`);
          resultsSection.classList.add('hidden');
          actionsSection.classList.remove('hidden');
        } else {
          alert('Failed to fill fields.');
        }
      });
    } catch (e) {
      alert('Error filling form: ' + e.message);
    }
  });

  cancelBtn.addEventListener('click', () => {
    resultsSection.classList.add('hidden');
    actionsSection.classList.remove('hidden');
  });

  checkBackend();
});

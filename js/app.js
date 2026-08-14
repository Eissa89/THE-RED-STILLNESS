// THE RED STILLNESS - Tactical Command Logic

// THE RED STILLNESS - SVG Icon Mapping Helper
function replaceIconsWithSVGs(rootElement = document) {
  const iconMap = {
    'crosshairs': `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2" opacity="0.4"/><circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><line x1="12" y1="1" x2="12" y2="5" stroke="currentColor" stroke-width="2"/><line x1="12" y1="19" x2="12" y2="23" stroke="currentColor" stroke-width="2"/><line x1="1" y1="12" x2="5" y2="12" stroke="currentColor" stroke-width="2"/><line x1="19" y1="12" x2="23" y2="12" stroke="currentColor" stroke-width="2"/></svg>`,
    'exclamation-triangle': `<svg viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" fill="currentColor"/></svg>`,
    'wifi': `<svg viewBox="0 0 24 24"><path d="M12 21a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm-6.36-6.36a9 9 0 0 1 12.72 0l-1.41 1.41a7 7 0 0 0-9.9 0l-1.41-1.41zm-2.83-2.83a13 13 0 0 1 18.38 0l-1.41 1.41a11 11 0 0 0-15.56 0l-1.41-1.41zM.05 9.05a17 17 0 0 1 23.9 0l-1.41 1.41a15 15 0 0 0-21.08 0L.05 9.05z" fill="currentColor"/></svg>`,
    'play-circle': `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8.5v7l6-3.5-6-3.5z" fill="currentColor"/></svg>`,
    'play': `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`,
    'save': `<svg viewBox="0 0 24 24"><path d="M17 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z" fill="currentColor"/></svg>`,
    'power-off': `<svg viewBox="0 0 24 24"><path d="M16.56 2.56a1 1 0 1 0-1.41 1.41 10 10 0 1 1-6.3 0 1 1 0 1 0-1.41-1.41 12 12 0 1 0 9.12 0zM12 2a1 1 0 0 0-1 1v9a1 1 0 0 0 2 0V3a1 1 0 0 0-1-1z" fill="currentColor"/></svg>`,
    'download': `<svg viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" fill="currentColor"/></svg>`,
    'list-ol': `<svg viewBox="0 0 24 24"><path d="M2 4h2v2H2V4zm0 6h2v2H2v-2zm0 6h2v2H2v-2zm5-12h14v2H7V4zm0 6h14v2H7v-2zm0 6h14v2H7v-2z" fill="currentColor"/></svg>`,
    'th': `<svg viewBox="0 0 24 24"><path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z" fill="currentColor"/></svg>`,
    'terminal': `<svg viewBox="0 0 24 24"><path d="M20 18H10v2h10v-2zm-12-2l6-6-6-6v12z" fill="currentColor"/></svg>`,
    'search': `<svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill="currentColor"/></svg>`,
    'clipboard-check': `<svg viewBox="0 0 24 24"><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" fill="currentColor"/></svg>`,
    'lock': `<svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" fill="currentColor"/></svg>`,
    'unlock-alt': `<svg viewBox="0 0 24 24"><path d="M12 13c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6-5h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v1h2V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z" fill="currentColor"/></svg>`,
    'question-circle': `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16h-2v-2h2v2zm1.07-7.75l-.9.92C12.45 11.9 12 12.5 12 14h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.25z" fill="currentColor"/></svg>`,
    'chevron-down': `<svg viewBox="0 0 24 24"><path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" fill="currentColor"/></svg>`,
    'shield-halved': `<svg viewBox="0 0 24 24"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm0 17.92c-.08 0-.15-.02-.21-.04l-.29-.08C8.17 18.8 5.8 14.8 5.8 11.09V6.36l6.2-2.33v15.89z" fill="currentColor"/></svg>`,
    'shield-alt': `<svg viewBox="0 0 24 24"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm6 9.09c0 4.02-2.5 7.78-6 8.79V4.12l6 2.25v4.72z" fill="currentColor"/></svg>`,
    'bolt': `<svg viewBox="0 0 24 24"><path d="M11.5 2H5v11h4v9l7.5-12h-4z" fill="currentColor"/></svg>`,
    'check-circle': `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor"/></svg>`,
    'hourglass-half': `<svg viewBox="0 0 24 24"><path d="M6 2v6h.01L6 8.01 10 12l-4 4 .01.01H6V22h12v-5.99h-.01L18 16l-4-4 4-3.99-.01-.01H18V2h-12zm10 14.5V20H8v-3.5l4-4 4 4zM12 11.5l-4-4V4h8v3.5l-4 4z" fill="currentColor"/></svg>`
  };

  const icons = rootElement.querySelectorAll('i[class*="fa-"]');
  icons.forEach(icon => {
    let iconName = "";
    icon.classList.forEach(cls => {
      if (cls.startsWith("fa-") && cls !== "fas" && cls !== "far" && cls !== "fab" && cls !== "fa") {
        iconName = cls.substring(3);
      }
    });

    if (iconName && iconMap[iconName]) {
      const svgStr = iconMap[iconName];
      const parser = new DOMParser();
      const svgDoc = parser.parseFromString(svgStr, "text/html");
      const svgEl = svgDoc.querySelector("svg");

      if (!svgEl) {
        console.error('Failed to parse SVG for', iconName);
        return;
      }

      // Copy attributes
      svgEl.setAttribute("class", icon.className);
      svgEl.setAttribute("style", icon.getAttribute("style") || "");
      svgEl.style.width = "1em";
      svgEl.style.height = "1em";
      svgEl.style.display = "inline-block";
      svgEl.style.verticalAlign = "-0.125em";
      svgEl.style.fill = "currentColor";

      icon.replaceWith(svgEl);
    }
  });
}

// DOM Elements
    const timelineContainer = document.getElementById('timelineContainer');
    const completedCount = document.getElementById('completedCount');
    const lockedCount = document.getElementById('lockedCount');
    const progressPercent = document.getElementById('progressPercent');
    const circularProgress = document.getElementById('circularProgress');

    const highlightDayLabel = document.getElementById('highlightDayLabel');
    const highlightMissionName = document.getElementById('highlightMissionName');
    const enterTodayMissionBtn = document.getElementById('enterTodayMissionBtn');

    const manualSaveBtn = document.getElementById('manualSaveBtn');
    const resetSystemBtn = document.getElementById('resetSystemBtn');
    const logoResetBtn = document.getElementById('logoResetBtn');

    const searchInput = document.getElementById('searchInput');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const installAppBtn = document.getElementById('installAppBtn');
    const toastNotification = document.getElementById('toastNotification');
    const offlineBar = document.getElementById('offlineBar');

    // State Variables
    let completedDays = [];
    let fieldNotes = {};
    let activeFilter = 'all';
    let searchQuery = '';
    let deferredPrompt;

    // Register Service Worker for offline PWA behavior
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js')
          .then(reg => console.log('Tactical Service Worker Active:', reg.scope))
          .catch(err => console.error('Service Worker Registration Blocked:', err));
      });
    }

    // Monitor connectivity status
    window.addEventListener('online', () => {
      offlineBar.classList.remove('show');
      showToast('الاتصال التكتيكي نشط الآن [ONLINE]', 'success');
    });

    window.addEventListener('offline', () => {
      offlineBar.classList.add('show');
      showToast('انقطاع الاتصال. العمل بنمط الأوفلاين التلقائي [OFFLINE]');
    });

    // Handle Toast alerts
    function showToast(message, type = 'danger') {
      const textSpan = toastNotification.querySelector('.toast-text');
      let icon = toastNotification.querySelector('i, svg');

      const newIcon = document.createElement('i');
      if (type === 'success') {
        toastNotification.classList.add('success');
        newIcon.className = 'fas fa-check-circle';
      } else {
        toastNotification.className = 'toast-notification';
        newIcon.className = 'fas fa-shield-alt';
      }
      if (icon) {
        icon.replaceWith(newIcon);
      } else {
        toastNotification.prepend(newIcon);
      }

      textSpan.textContent = message;
      replaceIconsWithSVGs(toastNotification);

      toastNotification.classList.add('show');
      setTimeout(() => {
        toastNotification.classList.remove('show');
      }, 3500);
    }

    // Load state from local storage
    function loadState() {
      const savedData = localStorage.getItem('warStrategyAppData');
      if (savedData) {
        try {
          const parsed = JSON.parse(savedData);
          completedDays = parsed.completedDays || [];
          fieldNotes = parsed.fieldNotes || {};
        } catch (e) {
          console.error('State extraction error:', e);
        }
      } else {
        // Fallback backward compatibility for older format
        const legacyCompleted = localStorage.getItem('completedDays');
        if (legacyCompleted) {
          try {
            completedDays = JSON.parse(legacyCompleted);
          } catch(e){}
        }
      }
    }

    // Save state to local storage
    function saveState(quiet = false) {
      const data = {
        completedDays: completedDays,
        fieldNotes: fieldNotes
      };
      localStorage.setItem('warStrategyAppData', JSON.stringify(data));
      if (!quiet) {
        showToast('تمت مزامنة البيانات وتحديث السجل التكتيكي بنجاح [SAVED]', 'success');
      }
    }

    // Calculate current day / target mission
    function getCurrentActiveDay() {
      // The current active mission is the first uncompleted day (1-based index)
      for (let i = 1; i <= 33; i++) {
        if (!completedDays.includes(i)) {
          return i;
        }
      }
      return 33; // Default to 33 if all are completed
    }

    // Update Overall Stats
    function updateStats() {
      const completed = completedDays.length;
      const total = 33;
      const locked = total - completed;
      const progress = Math.round((completed / total) * 100);

      if (completedCount) completedCount.textContent = completed.toString().padStart(2, '0');
      if (lockedCount) lockedCount.textContent = locked.toString().padStart(2, '0');
      if (progressPercent) progressPercent.textContent = `${progress}%`;

      // Draw the circular progress using conic-gradient
      // 100% corresponds to 360 degrees
      const degrees = (progress / 100) * 360;
      if (circularProgress) {
        circularProgress.style.background = `conic-gradient(var(--crimson) ${degrees}deg, var(--panel-border) ${degrees}deg)`;
      }

      // Update Current Active Mission Highlight Panel
      const currentDay = getCurrentActiveDay();
      const currentStrategy = strategicContent[currentDay - 1];

      if (highlightDayLabel) highlightDayLabel.textContent = `MISSION DAY ${currentDay.toString().padStart(2, '0')}`;
      if (highlightMissionName) highlightMissionName.textContent = currentStrategy.title;

      // Update PWA install prompt button state
      if (window.matchMedia('(display-mode: standalone)').matches) {
        if (installAppBtn) installAppBtn.classList.add('hidden');
      }

      // Sync summary view content
      updateSummaryView();
    }

    // Toggle day completion status
    function toggleMissionComplete(dayNum, btnElement) {
      const card = document.getElementById(`mission-card-${dayNum}`);
      const isCompletedNow = completedDays.includes(dayNum);

      if (isCompletedNow) {
        // Mark as Incomplete
        completedDays = completedDays.filter(d => d !== dayNum);
        btnElement.classList.remove('mission-done');
        btnElement.innerHTML = '<i class="fas fa-hourglass-half"></i> تمييز كمكتمل';

        // Update Card visual classes
        card.classList.remove('completed-state');

        // Reset status badge
        const badge = card.querySelector('.mission-status-badge');
        badge.className = 'mission-status-badge status-active';
        badge.innerHTML = '<i class="fas fa-crosshairs"></i> ACTIVE';

        showToast(`تمت إعادة تعيين اليوم ${dayNum.toString().padStart(2, '0')} إلى النشط.`);
      } else {
        // Mark as Completed
        if (!completedDays.includes(dayNum)) {
          completedDays.push(dayNum);
        }
        btnElement.classList.add('mission-done');
        btnElement.innerHTML = '<i class="fas fa-check-circle"></i> تم التطبيق [COMPLETED]';

        // Update Card visual classes
        card.classList.add('completed-state');

        // Success pulse trigger
        card.style.boxShadow = '0 0 25px rgba(177, 18, 38, 0.4)';
        setTimeout(() => {
          card.style.boxShadow = 'none';
        }, 800);

        // Update badge
        const badge = card.querySelector('.mission-status-badge');
        badge.className = 'mission-status-badge status-completed';
        badge.innerHTML = '<i class="fas fa-check-circle"></i> COMPLETED';

        showToast(`أحسنت! تم إكمال المهمة ${dayNum.toString().padStart(2, '0')} بنجاح!`, 'success');
      }

      saveState(true);
      updateStats();
      recalculateCardStates();
      filterMissions();
    }

    // Handle autosaving field notes
    function handleNoteInput(dayNum, text) {
      fieldNotes[dayNum] = text;
      saveState(true); // Quiet save to local storage

      const indicator = document.getElementById(`notes-indicator-${dayNum}`);
      if (indicator) {
        indicator.textContent = 'تم الحفظ تلقائياً...';
        indicator.style.color = 'var(--muted-gold)';
        setTimeout(() => {
          indicator.textContent = 'سجل تكتيكي نشط';
          indicator.style.color = 'var(--text-dark)';
        }, 1500);
      }
    }

    // Recalculate which missions are ACTIVE, COMPLETED, or LOCKED sequentially
    function recalculateCardStates() {
      const currentActiveDay = getCurrentActiveDay();

      for (let i = 1; i <= 33; i++) {
        const card = document.getElementById(`mission-card-${i}`);
        if (!card) continue;

        const badge = card.querySelector('.mission-status-badge');
        const completeBtn = card.querySelector('.complete-btn');

        // Remove old states
        card.classList.remove('active-state', 'completed-state', 'locked-state');

        if (completedDays.includes(i)) {
          card.classList.add('completed-state');
          if (badge) {
            badge.className = 'mission-status-badge status-completed';
            badge.innerHTML = '<i class="fas fa-check-circle"></i> COMPLETED';
          }
          if (completeBtn) {
            completeBtn.className = 'complete-btn mission-done';
            completeBtn.innerHTML = '<i class="fas fa-check-circle"></i> تم التطبيق [COMPLETED]';
          }
        } else if (i === currentActiveDay) {
          card.classList.add('active-state');
          if (badge) {
            badge.className = 'mission-status-badge status-active';
            badge.innerHTML = '<i class="fas fa-crosshairs"></i> ACTIVE';
          }
          if (completeBtn) {
            completeBtn.className = 'complete-btn';
            completeBtn.innerHTML = '<i class="fas fa-hourglass-half"></i> تمييز كمكتمل';
          }
        } else {
          card.classList.add('locked-state');
          if (badge) {
            badge.className = 'mission-status-badge status-locked';
            badge.innerHTML = '<i class="fas fa-lock"></i> LOCKED';
          }
          if (completeBtn) {
            completeBtn.className = 'complete-btn';
            completeBtn.innerHTML = '<i class="fas fa-lock"></i> مهمة مقفلة';
          }
        }
      }
      replaceIconsWithSVGs();
    }

    // Expand/Collapse card animation
    function toggleCard(dayNum) {
      const card = document.getElementById(`mission-card-${dayNum}`);
      if (!card) return;

      const isExpanded = card.classList.contains('expanded');

      // Collapse all other expanded cards to maintain focus and neat terminal layout
      document.querySelectorAll('.mission-card.expanded').forEach(c => {
        if (c.id !== `mission-card-${dayNum}`) {
          c.classList.remove('expanded');
        }
      });

      if (isExpanded) {
        card.classList.remove('expanded');
      } else {
        card.classList.add('expanded');
        // Scroll smoothly to this card view
        setTimeout(() => {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);
      }
    }

    // Filter and Search Engine
    function filterMissions() {
      const cards = document.querySelectorAll('.mission-card');
      const stageHeaders = document.querySelectorAll('.stage-header');
      const currentActiveDay = getCurrentActiveDay();

      cards.forEach(card => {
        const dayNum = parseInt(card.dataset.day);
        const isCompleted = completedDays.includes(dayNum);
        const isActive = (dayNum === currentActiveDay);
        const isLocked = (!isCompleted && !isActive);

        const titleText = card.querySelector('.mission-title').textContent.toLowerCase();
        const shortText = card.dataset.shortText.toLowerCase();

        // Match search query
        const matchesSearch = titleText.includes(searchQuery) || shortText.includes(searchQuery) || `day ${dayNum}`.includes(searchQuery) || `يوم ${dayNum}`.includes(searchQuery);

        // Match status filter
        let matchesFilter = false;
        if (activeFilter === 'all') {
          matchesFilter = true;
        } else if (activeFilter === 'completed' && isCompleted) {
          matchesFilter = true;
        } else if (activeFilter === 'active' && isActive) {
          matchesFilter = true;
        } else if (activeFilter === 'locked' && isLocked) {
          matchesFilter = true;
        }

        if (matchesSearch && matchesFilter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });

      // Hide Stage Headers if all of its days are hidden
      phases.forEach(phase => {
        const header = document.getElementById(`stage-header-${phase.id}`);
        if (!header) return;

        let hasVisibleCards = false;
        for (let d = phase.range[0]; d <= phase.range[1]; d++) {
          const card = document.getElementById(`mission-card-${d}`);
          if (card && card.style.display !== 'none') {
            hasVisibleCards = true;
            break;
          }
        }

        if (hasVisibleCards) {
          header.style.display = 'flex';
        } else {
          header.style.display = 'none';
        }
      });
    }

    // Generate Strategic Content Timeline
    function generateTimeline() {
      timelineContainer.innerHTML = '';

      phases.forEach(phase => {
        // Insert Stage Header
        const stageDiv = document.createElement('div');
        stageDiv.className = 'stage-header fade-in-section';
        stageDiv.id = `stage-header-${phase.id}`;
        stageDiv.innerHTML = `
          <span>${phase.name}</span>
          <span class="stage-tech-id">${phase.id} // SEC_STAGE</span>
        `;
        timelineContainer.appendChild(stageDiv);

        // Render days belonging to this stage
        for (let d = phase.range[0]; d <= phase.range[1]; d++) {
          const strat = strategicContent[d - 1];
          const isCompleted = completedDays.includes(d);
          const noteText = fieldNotes[d] || '';

          const card = document.createElement('div');
          card.className = 'mission-card fade-in-section';
          card.id = `mission-card-${d}`;
          card.dataset.day = d;
          card.dataset.shortText = strat.title + " " + strat.importance;

          card.innerHTML = `
            <div class="mission-header" onclick="toggleCard(${d})">
              <div class="mission-meta">
                <span class="mission-day-label">MISSION_DAY_${d.toString().padStart(2, '0')}</span>
                <span class="mission-title">${escapeHTML(strat.title)}</span>
              </div>
              <div style="display: flex; align-items: center; gap: 12px;">
                <span class="mission-status-badge">ACTIVE</span>
                <i class="fas fa-chevron-down toggle-icon"></i>
              </div>
            </div>

            <div class="mission-body">
              <div class="mission-content-inner">

                <div class="detail-section">
                  <div class="detail-label">
                    <i class="fas fa-shield-halved"></i> الأهمية النفسية والتكتيكية
                    <span>SEC_INTEL // IMPORTANCE</span>
                  </div>
                  <div class="detail-text">${escapeHTML(strat.importance)}</div>
                </div>

                <div class="detail-section">
                  <div class="detail-label">
                    <i class="fas fa-bolt"></i> التطبيق العملي والمهمة الميدانية
                    <span>FIELD_OP // ACTION</span>
                  </div>
                  <div class="detail-text">${escapeHTML(strat.practical)}</div>
                </div>

                <!-- FIELD NOTES AREA -->
                <div class="field-notes-box">
                  <div class="notes-header-row">
                    <span class="notes-title">
                      <i class="fas fa-terminal"></i> سجل الملاحظات الميدانية [FIELD NOTES]
                    </span>
                    <span class="notes-status-indicator" id="notes-indicator-${d}">سجل تكتيكي نشط</span>
                  </div>
                  <textarea
                    class="notes-textarea"
                    placeholder="ماذا لاحظت أثناء تطبيق هذه الاستراتيجية؟ اكتب تفاصيل عملياتك الميدانية هنا..."
                    oninput="handleNoteInput(${d}, this.value)">${escapeHTML(noteText)}</textarea>
                </div>

                <!-- Complete Action Trigger -->
                <div class="action-row">
                  <button class="complete-btn" onclick="event.stopPropagation(); toggleMissionComplete(${d}, this)">
                    <i class="fas fa-hourglass-half"></i> تمييز كمكتمل
                  </button>
                </div>

              </div>
            </div>
          `;
          timelineContainer.appendChild(card);
        }
      });
      replaceIconsWithSVGs(timelineContainer);
    }

    /* ==========================================================
       JULES / BOLT — TACTICAL COMMAND CENTER REDESIGN JAVASCRIPT
       ========================================================== */

    // Active View Status
    let activeView = 'protocol';

    // View switcher controller
    function switchView(viewName) {
      activeView = viewName;

      // Update tabs active class
      document.querySelectorAll('.view-tab').forEach(tab => {
        if (tab.dataset.view === viewName) {
          tab.classList.add('active');
        } else {
          tab.classList.remove('active');
        }
      });

      // Toggle view containers
      const protocolContainer = document.getElementById('protocolViewContainer');
      const matrixContainer = document.getElementById('matrixViewContainer');
      const summaryContainer = document.getElementById('summaryViewContainer');

      if (viewName === 'protocol') {
        if (protocolContainer) protocolContainer.style.display = 'block';
        if (matrixContainer) matrixContainer.style.display = 'none';
        if (summaryContainer) summaryContainer.style.display = 'none';
        document.title = "THE RED STILLNESS — البروتوكول";
      } else if (viewName === 'matrix') {
        if (protocolContainer) protocolContainer.style.display = 'none';
        if (matrixContainer) matrixContainer.style.display = 'block';
        if (summaryContainer) summaryContainer.style.display = 'none';
        document.title = "THE RED STILLNESS — المصفوفة";
        generateMatrixGrid();
      } else if (viewName === 'summary') {
        if (protocolContainer) protocolContainer.style.display = 'none';
        if (matrixContainer) matrixContainer.style.display = 'none';
        if (summaryContainer) summaryContainer.style.display = 'block';
        document.title = "THE RED STILLNESS — الملخص";
        updateSummaryView();
      }
    }

    // Dynamic Matrix grid generator
    function generateMatrixGrid() {
      const grid = document.getElementById('matrixGrid');
      if (!grid) return;
      grid.innerHTML = '';

      const currentDay = getCurrentActiveDay();

      for (let i = 1; i <= 33; i++) {
        const isCompleted = completedDays.includes(i);
        const isActive = (i === currentDay);

        const cell = document.createElement('div');
        cell.className = 'matrix-cell';
        if (isActive) cell.classList.add('active-day');
        if (isCompleted) cell.classList.add('completed-day');

        let statusText = 'INCOMPLETE';
        if (isCompleted) statusText = 'COMPLETED';
        else if (isActive) statusText = 'TARGET';

        cell.innerHTML = `
          <span class="matrix-cell-num">${i.toString().padStart(2, '0')}</span>
          <span class="matrix-cell-status">${statusText}</span>
        `;

        cell.addEventListener('click', () => {
          // Switch to protocol tab
          switchView('protocol');

          // Focus and scroll to the selected strategy
          const card = document.getElementById(`mission-card-${i}`);
          if (card) {
            if (!card.classList.contains('expanded')) {
              toggleCard(i);
            } else {
              card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }

            // Add focus highlight
            card.classList.add('focused-card-highlight');
            setTimeout(() => {
              card.classList.remove('focused-card-highlight');
            }, 3000);

            // Update URL hash
            window.location.hash = `day-${i}`;
            document.title = `THE RED STILLNESS — اليوم ${i.toString().padStart(2, '0')}`;
          }
        });

        grid.appendChild(cell);
      }
    }

    // Dynamic Summary view update
    function updateSummaryView() {
      const total = 33;
      const completed = completedDays.length;
      const remaining = total - completed;
      const pct = Math.round((completed / total) * 100);

      // Update metrics
      const sumCompletedPercent = document.getElementById('sumCompletedPercent');
      const sumCompletedCount = document.getElementById('sumCompletedCount');
      const sumRemainingCount = document.getElementById('sumRemainingCount');

      if (sumCompletedPercent) sumCompletedPercent.textContent = `${pct}%`;
      if (sumCompletedCount) sumCompletedCount.textContent = `${completed} / ${total}`;
      if (sumRemainingCount) sumRemainingCount.textContent = remaining;

      // Generate completed list
      const listContainer = document.getElementById('summaryCompletedList');
      if (!listContainer) return;
      listContainer.innerHTML = '';

      if (completed === 0) {
        listContainer.innerHTML = `
          <div class="summary-empty-msg">
            <i class="fas fa-terminal" style="font-size: 2rem; margin-bottom: 10px; display: block; color: var(--text-dark);"></i>
            بانتظار إنجاز أول مهمة تكتيكية لتسجيل البيانات...
          </div>
        `;
      } else {
        completedDays.forEach(dayNum => {
          const strat = strategicContent[dayNum - 1];
          const notes = fieldNotes[dayNum] || 'لا توجد ملاحظات تكتيكية مسجلة لهذا اليوم.';

          const item = document.createElement('div');
          item.className = 'summary-completed-item';
          item.innerHTML = `
            <div class="summary-completed-title">
              <span>${escapeHTML(strat.title)}</span>
              <span class="summary-completed-day">MISSION_DAY_${dayNum.toString().padStart(2, '0')}</span>
            </div>
            <div style="font-size: 0.85rem; color: var(--muted-gold); margin-top: 5px; font-family: var(--font-tech);">SEC_INTEL // FIELD_NOTES</div>
            <div class="summary-completed-notes">${escapeHTML(notes)}</div>
          `;
          listContainer.appendChild(item);
        });
        replaceIconsWithSVGs(listContainer);
      }

      // Update FINAL STATE Terminal status
      const finalTerminal = document.getElementById('finalStateTerminal');
      const lockedState = document.getElementById('terminalLockedState');
      const unlockedState = document.getElementById('terminalUnlockedState');

      if (finalTerminal && lockedState && unlockedState) {
        if (completed === total) {
          finalTerminal.classList.add('unlocked');
          lockedState.style.display = 'none';
          unlockedState.style.display = 'block';
        } else {
          finalTerminal.classList.remove('unlocked');
          lockedState.style.display = 'block';
          unlockedState.style.display = 'none';
        }
      }
    }

    // Toggle Collapsible HUD Archive Sections
    function toggleArchiveSection(sectionId) {
      const sec = document.getElementById(sectionId);
      if (sec) {
        sec.classList.toggle('expanded');
      }
    }

    // Mobile sticky CTA handler
    function handleMobileCtaClick() {
      const currentDay = getCurrentActiveDay();
      const total = 33;

      if (completedDays.length === total) {
        switchView('summary');
        const el = document.getElementById('finalStateTerminal');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      switchView('protocol');
      let targetDay = currentDay;
      if (!targetDay || completedDays.includes(targetDay)) {
        for (let i = 1; i <= total; i++) {
          if (!completedDays.includes(i)) {
            targetDay = i;
            break;
          }
        }
      }

      const card = document.getElementById(`mission-card-${targetDay}`);
      if (card) {
        if (!card.classList.contains('expanded')) {
          toggleCard(targetDay);
        } else {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        card.classList.add('focused-card-highlight');
        setTimeout(() => {
          card.classList.remove('focused-card-highlight');
        }, 3000);
      }
    }

    // Play hero video handler
    const heroVideo = document.getElementById('heroVideo');
    const heroVideoFallback = document.getElementById('heroVideoFallback');

    function playHeroVideo() {
      if (heroVideo) {
        heroVideo.play().then(() => {
          if (heroVideoFallback) heroVideoFallback.style.display = 'none';
        }).catch(err => {
          console.log('Autoplay blocked, user interaction required:', err);
          if (heroVideoFallback) heroVideoFallback.style.display = 'flex';
        });
      }
    }

    // Scroll reveal controller
    function handleScrollReveal() {
      const sections = document.querySelectorAll('.fade-in-section');
      const triggerBottom = window.innerHeight / 1.15;

      sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < triggerBottom) {
          sec.classList.add('is-visible');
        }
      });
    }

    // Setup interactive search and filter event listeners
    function setupInteractions() {
      // INTRO SCREEN DISMISS
      const introScreen = document.getElementById('introScreen');
      const enterProtocolBtn = document.getElementById('enterProtocolBtn');
      const skipIntroBtn = document.getElementById('skipIntroBtn');

      const dismissIntro = () => {
        if (introScreen) {
          introScreen.classList.add('fade-out');
          setTimeout(playHeroVideo, 400);
        }
      };

      if (enterProtocolBtn) enterProtocolBtn.addEventListener('click', dismissIntro);
      if (skipIntroBtn) {
        skipIntroBtn.addEventListener('click', (e) => {
          e.preventDefault();
          dismissIntro();
        });
      }

      // ESC key to dismiss intro
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && introScreen && !introScreen.classList.contains('fade-out')) {
          dismissIntro();
        }
      });

      // HERO VIDEO FALLBACK CLICK
      if (heroVideoFallback) {
        heroVideoFallback.addEventListener('click', () => {
          if (heroVideo) {
            heroVideo.play();
            heroVideoFallback.style.display = 'none';
          }
        });
      }

      // HERO CTAs
      const heroPrimaryCta = document.getElementById('heroPrimaryCta');
      const heroSecondaryCta = document.getElementById('heroSecondaryCta');

      if (heroPrimaryCta) {
        heroPrimaryCta.addEventListener('click', () => {
          switchView('protocol');
          document.querySelector('.command-center').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      if (heroSecondaryCta) {
        heroSecondaryCta.addEventListener('click', () => {
          switchView('protocol');
          document.getElementById('protocolViewContainer').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }

      // MAIN VIEW SWITCHER TABS
      document.querySelectorAll('.view-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          switchView(tab.dataset.view);
        });
      });

      // Manual Save Trigger
      manualSaveBtn.addEventListener('click', () => {
        saveState();
        showToast('تم إجراء الحفظ والمزامنة يدوياً [DATABASE_COMITTED]', 'success');
      });

      // Reset System Trigger
      const performReset = () => {
        if (!confirm('تحذير تكتيكي: هل أنت متأكد تماماً من تصفير قاعدة بيانات النظام بالكامل ومسح جميع المهام والملاحظات؟ لا يمكن التراجع عن هذا الإجراء.')) {
          return;
        }
        completedDays = [];
        fieldNotes = {};
        saveState(true);
        updateStats();

        // Re-generate and apply standard states
        generateTimeline();
        recalculateCardStates();
        handleScrollReveal();

        showToast('تم تهيئة وتصفير النظام بنجاح. تم مسح كافة السجلات.', 'success');
      };

      resetSystemBtn.addEventListener('click', performReset);
      logoResetBtn.addEventListener('click', performReset);

      // Scroll to Today's Current Mission button
      enterTodayMissionBtn.addEventListener('click', () => {
        const currentActive = getCurrentActiveDay();
        const card = document.getElementById(`mission-card-${currentActive}`);
        if (card) {
          // Open card if collapsed
          if (!card.classList.contains('expanded')) {
            toggleCard(currentActive);
          } else {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      });

      // Search field handler
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        filterMissions();
      });

      // Filter tabs handler
      filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          filterTabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          activeFilter = tab.dataset.filter;
          filterMissions();
        });
      });

      // Monitor scroll behavior for fading elements & scroll-reactive titles
      let lastScrollY = window.scrollY;
      window.addEventListener('scroll', () => {
        handleScrollReveal();

        // Parallax scroll direction titles (restrained -8px to 8px)
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const titles = document.querySelectorAll('.section-ambient-title, .stage-header, header');
          titles.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
              const progress = (rect.top / window.innerHeight) * 16 - 8;
              const offset = Math.max(-8, Math.min(8, progress));
              el.style.transform = `translateY(${offset}px)`;
            }
          });
        }

        lastScrollY = window.scrollY;
      });

      // Initial trigger
      setTimeout(handleScrollReveal, 100);
    }

    // Setup PWA Installation Handler
    function setupPWAInstaller() {
      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        installAppBtn.classList.remove('hidden');
      });

      installAppBtn.addEventListener('click', () => {
        if (!deferredPrompt) return;

        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((result) => {
          if (result.outcome === 'accepted') {
            console.log('User deployed the PWA Command Center');
            installAppBtn.classList.add('hidden');
          }
          deferredPrompt = null;
        });
      });
    }

    // Initialize the whole tactical app
    function initTacticalApp() {
      loadState();
      generateTimeline();
      updateStats();
      recalculateCardStates();
      setupInteractions();
      setupPWAInstaller();

      replaceIconsWithSVGs();

      // Initialize view
      switchView('protocol');
    }

    document.addEventListener('DOMContentLoaded', initTacticalApp);

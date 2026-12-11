/* Masti Masala Pro — Profile & Daily Welcome enhancements */
(() => {
  'use strict';
  const styleId = 'mmp-profile-welcome-style';
  const css = document.createElement('link');
  css.id = styleId;
  css.rel = 'stylesheet';
  css.href = './profile-welcome.css?v1';
  document.head.appendChild(css);

  const safeText = (value) => String(value || '').replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  let lastProfile = null;
  let welcomeShown = false;
  let refreshQueued = false;

  function decorateProfile() {
    const page = document.querySelector('#screen .video-me-page');
    if (!page) return;
    const accountLine = page.querySelector('#accountTypeLabel');
    const isHost = !!accountLine && /host account/i.test(accountLine.textContent || '');
    page.classList.toggle('mmp-host-profile', isHost);
    page.classList.toggle('mmp-user-profile', !isHost);
    const heading = page.querySelector('.video-me-heading > b');
    if (heading) heading.textContent = isHost ? 'Host Profile' : 'My Profile';
    const identity = page.querySelector('.video-me-identity');
    if (identity && !page.querySelector('.mmp-profile-tagline')) {
      const tagline = document.createElement('div');
      tagline.className = 'mmp-profile-tagline';
      tagline.textContent = isHost ? 'Your stage. Your sparkle. Your community. ✨' : 'A little space for your happy moments. ❤️';
      identity.insertAdjacentElement('afterend', tagline);
    }
    const stats = page.querySelector('.video-me-stats');
    if (stats) stats.classList.add('mmp-polished-stats');
    page.querySelectorAll('.video-me-wallet, .video-me-beans, .video-me-monthly, .video-me-services, .video-me-menu, .profile-public-gallery').forEach(el => el.classList.add('mmp-profile-card'));
    const name = page.querySelector('.user-name');
    if (name && !name.dataset.mmpDecorated) {
      name.dataset.mmpDecorated = '1';
      name.setAttribute('aria-label', name.textContent.trim() + ' profile');
    }
  }

  function closeWelcome() {
    const modal = document.getElementById('mmp-daily-welcome');
    if (modal) modal.remove();
  }

  async function showDailyWelcome() {
    if (welcomeShown || !window.mastiSupabase || document.getElementById('mmp-daily-welcome')) return;
    try {
      const { data: { user }, error } = await window.mastiSupabase.auth.getUser();
      if (error || !user) return;
      const now = new Date();
      const dayKey = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
      const storageKey = 'mmp-welcome-' + user.id;
      if (localStorage.getItem(storageKey) === dayKey) return;
      const [{ data: profile }, { data: hostApp }] = await Promise.all([
        window.mastiSupabase.from('profiles').select('display_name,account_type').eq('id', user.id).maybeSingle(),
        window.mastiSupabase.from('host_applications').select('application_status,verification_status').eq('user_id', user.id).maybeSingle()
      ]);
      const isHost = profile?.account_type === 'host' || (hostApp?.application_status === 'approved' && hostApp?.verification_status === 'verified');
      const name = safeText(profile?.display_name || user.user_metadata?.full_name || user.email?.split('@')[0] || 'Friend');
      const hour = now.getHours();
      const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : hour < 21 ? 'Good Evening' : 'Good Night';
      const title = isHost ? 'Hello, Star!' : 'Welcome Back';
      const message = isHost
        ? 'Your presence makes someone’s day brighter. Keep shining and sharing happiness!'
        : 'Your smile makes this place brighter. We’re happy to have you here today!';
      const buttonText = isHost ? 'Start Your Day' : 'Let’s Enjoy';
      const modal = document.createElement('section');
      modal.id = 'mmp-daily-welcome';
      modal.className = 'mmp-welcome-overlay';
      modal.setAttribute('role','dialog');
      modal.setAttribute('aria-modal','true');
      modal.setAttribute('aria-labelledby','mmp-welcome-title');
      modal.innerHTML = '<div class="mmp-welcome-card ' + (isHost ? 'is-host' : 'is-user') + '">' +
        '<div class="mmp-welcome-sparkle" aria-hidden="true">✦　✧　✦</div>' +
        '<div class="mmp-welcome-icon" aria-hidden="true">' + (isHost ? '🌸' : '☀️') + '</div>' +
        '<p class="mmp-welcome-eyebrow">' + greeting + '</p>' +
        '<h2 id="mmp-welcome-title">' + title + ', ' + name + ' ❤️</h2>' +
        '<p class="mmp-welcome-copy">' + message + '</p>' +
        '<p class="mmp-welcome-signoff">You are special to Masti Masala Pro ✨</p>' +
        '<button type="button" class="mmp-welcome-continue">' + buttonText + '　♥</button>' +
        '<button type="button" class="mmp-welcome-dismiss" aria-label="Close welcome message">Maybe later</button>' +
        '</div>';
      modal.addEventListener('click', event => { if (event.target === modal) closeWelcome(); });
      modal.querySelector('.mmp-welcome-continue').addEventListener('click', closeWelcome);
      modal.querySelector('.mmp-welcome-dismiss').addEventListener('click', closeWelcome);
      document.body.appendChild(modal);
      localStorage.setItem(storageKey, dayKey);
      welcomeShown = true;
    } catch (err) {
      console.warn('Daily welcome could not be shown:', err);
    }
  }

  function scheduleDecorate() {
    if (refreshQueued) return;
    refreshQueued = true;
    requestAnimationFrame(() => {
      refreshQueued = false;
      decorateProfile();
    });
  }

  const observer = new MutationObserver(scheduleDecorate);
  observer.observe(document.getElementById('screen') || document.body, { childList: true, subtree: true });
  document.addEventListener('click', event => {
    const tab = event.target.closest('[data-tab="me"]');
    if (tab) setTimeout(decorateProfile, 100);
  });

  async function init() {
    if (!window.mastiSupabase) return;
    try {
      const { data: { session } } = await window.mastiSupabase.auth.getSession();
      if (session?.user) setTimeout(showDailyWelcome, 700);
      window.mastiSupabase.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          welcomeShown = false;
          setTimeout(showDailyWelcome, 900);
        }
      });
    } catch (err) {
      console.warn('Profile welcome initialization skipped:', err);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

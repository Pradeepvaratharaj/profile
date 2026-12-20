const themeButton = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');

if (document.body.classList.contains('intro-page')) {
  const message = "Hello World! 👋";
  const field = document.getElementById('unlock-text');
  const arrow = document.getElementById('intro-enter');
  const cursor = document.querySelector('.login-cursor');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let entering = false;
  const enter = (skipAnimation = false) => {
    if (entering) return;
    entering = true;
    field.value = message;
    if (skipAnimation || reducedMotion) {
      window.location.assign('about.html?from=intro');
      return;
    }
    arrow.classList.add('clicked');
    document.body.classList.add('intro-exit');
    window.setTimeout(() => window.location.assign('about.html?from=intro'), 430);
  };
  arrow.addEventListener('click', () => enter());
  if (reducedMotion) {
    field.value = message;
    window.setTimeout(() => enter(true), 150);
  } else {
    [...message].forEach((character, index) => {
      window.setTimeout(() => { if (!entering) field.value += character; }, 180 + index * 40);
    });
    window.setTimeout(() => {
      if (entering) return;
      const arrowBox = arrow.getBoundingClientRect();
      const cursorBox = cursor.getBoundingClientRect();
      const dx = arrowBox.left + arrowBox.width / 2 - cursorBox.left - 5;
      const dy = arrowBox.top + arrowBox.height / 2 - cursorBox.top - 5;
      cursor.animate([{ transform: 'translate(0, 0)' }, { transform: `translate(${dx}px, ${dy}px)` }], { duration: 600, easing: 'cubic-bezier(.25,.75,.3,1)', fill: 'forwards' });
    }, 1350);
    window.setTimeout(() => { if (!entering) arrow.click(); }, 2050);
  }
}

if (!document.body.classList.contains('intro-page')) {
  const navigation = performance.getEntriesByType('navigation')[0];
  const arrival = new URLSearchParams(location.search).get('from');
  if (navigation?.type === 'reload' || (navigation?.type === 'navigate' && arrival !== 'intro' && arrival !== 'nav')) {
    window.location.replace('index.html');
  } else if (arrival === 'intro' || arrival === 'nav') {
    if (arrival === 'intro' && location.pathname.endsWith('/about.html')) document.body.classList.add('workspace-reveal');
    try { history.replaceState(null, '', location.href.split('?')[0]); } catch (error) { /* The page still works if URL cleanup is blocked. */ }
  }
  window.addEventListener('pageshow', event => {
    if (event.persisted) window.location.replace('index.html');
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (themeButton) themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  if (themeIcon) themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
}

applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
const profileTrigger = document.querySelector('.profile-trigger');
if (profileTrigger) {
  const profileDialog = document.createElement('dialog');
  profileDialog.className = 'profile-dialog';
  profileDialog.innerHTML = '<button class="profile-dialog-close" type="button" aria-label="Close profile photo">×</button><img src="assets/pradeep-portrait.png" alt="Pradeep Varatharaj wearing a blazer" width="866" height="1024">';
  document.body.appendChild(profileDialog);
  profileTrigger.addEventListener('click', () => profileDialog.showModal());
  profileDialog.querySelector('.profile-dialog-close').addEventListener('click', () => profileDialog.close());
  profileDialog.addEventListener('click', event => { if (event.target === profileDialog) profileDialog.close(); });
}
themeButton?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('portfolio-theme', next); } catch (error) { /* Theme still works for this visit. */ }
});

document.querySelectorAll('[data-year]').forEach(element => {
  element.textContent = new Date().getFullYear();
});

const pendingProject = document.querySelector('.project-card-pending[data-project-url]');
if (pendingProject?.dataset.projectUrl) {
  const projectLink = document.createElement('a');
  projectLink.className = 'project-card project-card-link';
  projectLink.href = pendingProject.dataset.projectUrl;
  projectLink.target = '_blank';
  projectLink.rel = 'noopener noreferrer';
  projectLink.setAttribute('aria-label', 'Open AI-Smart Employee Assignment Tool in a new tab');
  projectLink.innerHTML = pendingProject.innerHTML;
  projectLink.querySelector('.project-availability')?.remove();
  const externalIcon = document.createElement('span');
  externalIcon.className = 'project-external';
  externalIcon.setAttribute('aria-hidden', 'true');
  externalIcon.textContent = '↗';
  projectLink.querySelector('.project-art')?.appendChild(externalIcon);
  pendingProject.replaceWith(projectLink);
}

const copyButton = document.querySelector('[data-copy]');
copyButton?.addEventListener('click', async () => {
  const status = document.querySelector('.copy-status');
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
    } else {
      const field = document.createElement('textarea');
      field.value = copyButton.dataset.copy;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      if (!copied) throw new Error('Copy not supported');
    }
    status.textContent = 'Email address copied to clipboard.';
    copyButton.textContent = 'Copied!';
    setTimeout(() => { copyButton.textContent = 'Copy'; }, 2000);
  } catch (error) {
    status.textContent = 'Copy unavailable here. Select the email address above to copy it.';
  }
});

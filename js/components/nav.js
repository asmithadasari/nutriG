/**
 * Top desktop navigation, mobile bottom tab bar, and accessible <dialog> drawer.
 */

export const NAV_ITEMS = [
  { route: 'home', path: '#/home', label: 'Home', icon: '🏡' },
  { route: 'foods', path: '#/foods', label: 'Foods', icon: '🥣' },
  { route: 'recipes', path: '#/recipes', label: 'Recipes', icon: '🍳' },
  { route: 'meal-builder', path: '#/meal-builder', label: 'Build a meal', icon: '🥗', desktopCtaOnly: true },
  { route: 'favorites', path: '#/favorites', label: 'Saved', icon: '🤍' }
];

const MOBILE_PRIMARY_ROUTES = ['home', 'foods', 'recipes', 'meal-builder', 'favorites'];

let drawerBound = false;

export function renderNavigation(activeRoute) {
  const header = document.getElementById('site-header');
  const tabBar = document.getElementById('mobile-tab-bar');
  const drawer = document.getElementById('nav-drawer');
  const drawerLinks = document.getElementById('nav-drawer-links');
  const drawerClose = document.getElementById('nav-drawer-close');

  const normalizedRoute = activeRoute === 'recipe' ? 'recipes' : activeRoute;
  const desktopItems = NAV_ITEMS.filter((item) => !item.desktopCtaOnly);

  if (header) {
    header.innerHTML = `
      <div class="container header-inner">
        <a href="#/home" class="brand-link" aria-label="nutriG Home">
          <span class="brand-badge" aria-hidden="true">🌿</span>
          <span class="brand-name">nutriG</span>
        </a>

        <nav class="desktop-nav" aria-label="Primary">
          <ul>
            ${desktopItems.map((item) => `
              <li>
                <a
                  href="${item.path}"
                  class="nav-link"
                  ${normalizedRoute === item.route ? 'aria-current="page"' : ''}
                >
                  <span aria-hidden="true">${item.icon}</span>
                  <span>${item.label}</span>
                </a>
              </li>
            `).join('')}
          </ul>
        </nav>

        <div class="header-actions">
          <a
            href="#/meal-builder"
            class="btn btn-primary btn-sm header-cta"
            ${normalizedRoute === 'meal-builder' ? 'aria-current="page"' : ''}
          >Build a meal</a>
          <button
            type="button"
            class="mobile-menu-btn"
            id="mobile-menu-trigger"
            aria-expanded="false"
            aria-controls="nav-drawer"
          >
            <span aria-hidden="true">☰</span>
            <span>Menu</span>
          </button>
        </div>
      </div>
    `;
  }

  if (tabBar) {
    const mobileItems = NAV_ITEMS.filter((item) => MOBILE_PRIMARY_ROUTES.includes(item.route));
    tabBar.innerHTML = mobileItems.map((item) => `
      <a
        href="${item.path}"
        class="mobile-tab-link"
        ${normalizedRoute === item.route ? 'aria-current="page"' : ''}
      >
        <span class="tab-icon" aria-hidden="true">${item.icon}</span>
        <span>${item.route === 'meal-builder' ? 'Build Meal' : item.label}</span>
      </a>
    `).join('');
  }

  if (drawerLinks) {
    drawerLinks.innerHTML = `
      <ul class="drawer-nav-list">
        ${NAV_ITEMS.map((item) => `
          <li>
            <a
              href="${item.path}"
              ${normalizedRoute === item.route ? 'aria-current="page"' : ''}
            >
              <span aria-hidden="true">${item.icon}</span>
              <span>${item.label}</span>
            </a>
          </li>
        `).join('')}
      </ul>
    `;
  }

  const triggerBtn = document.getElementById('mobile-menu-trigger');
  if (triggerBtn && drawer) {
    triggerBtn.addEventListener('click', () => {
      if (!drawer.open) {
        drawer.showModal();
        triggerBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  if (!drawerBound && drawer && drawerClose) {
    drawerBound = true;
    drawerClose.addEventListener('click', () => drawer.close());
    drawer.addEventListener('close', () => {
      const btn = document.getElementById('mobile-menu-trigger');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        drawer.close();
      } else if (!('closedBy' in HTMLDialogElement.prototype)) {
        const rect = drawer.querySelector('.nav-drawer-inner')?.getBoundingClientRect();
        if (rect && (e.clientX < rect.left || e.clientX > rect.right)) {
          drawer.close();
        }
      }
    });
  }
}

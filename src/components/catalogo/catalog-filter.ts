function normalizeSearch(text: string) {
  return text.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

export function initCatalogFilter(root: HTMLElement) {
  const search = root.querySelector<HTMLInputElement>('[data-filter-search]');
  const count = root.querySelector<HTMLElement>('[data-filter-count]');
  const clear = root.querySelector<HTMLButtonElement>('[data-filter-clear]');
  const empty = root.querySelector<HTMLElement>('[data-filter-empty]');
  if (!search || !count || !clear || !empty) return;

  const categories = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-category]'));
  const powerOptions = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-power]'));
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-eq-card], [data-wh-card]'), (card) => ({
    element: card,
    category: card.dataset.category ?? card.dataset.department,
    power: card.dataset.power,
    searchText: normalizeSearch(card.textContent ?? ''),
  }));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compactView = window.matchMedia('(max-width: 620px)');
  const filterToggle = root.querySelector<HTMLButtonElement>('[data-filter-toggle]');
  const filterControls = root.querySelector<HTMLElement>('[data-filter-controls]');
  const selectedCount = root.querySelector<HTMLElement>('[data-filter-selected]');
  const showResults = root.querySelector<HTMLButtonElement>('[data-filter-show-results]');
  const easing = getComputedStyle(root).getPropertyValue('--ease-out').trim();

  let activeCategory = 'all';
  let activePower = 'all';
  let expanded = false;
  let animations: Animation[] = [];

  function syncPanel() {
    if (!filterToggle || !filterControls || !showResults) return;
    const compact = compactView.matches;
    filterToggle.hidden = showResults.hidden = !compact;
    filterControls.hidden = compact && !expanded;
    filterToggle.setAttribute('aria-expanded', String(!filterControls.hidden));
  }

  filterToggle?.addEventListener('click', () => {
    expanded = !expanded;
    syncPanel();
  });
  showResults?.addEventListener('click', () => {
    expanded = false;
    syncPanel();
    count.focus({ preventScroll: true });
    count.scrollIntoView({ block: 'start' });
  });
  compactView.addEventListener('change', syncPanel);
  syncPanel();

  const render = (animate = false) => {
    animations.forEach((animation) => animation.cancel());
    animations = [];

    const query = normalizeSearch(search.value.trim());
    const terms = query ? query.split(/\s+/) : [];
    const visible: HTMLElement[] = [];
    let changed = false;

    for (const card of cards) {
      const matchesCategory = activeCategory === 'all' || card.category === activeCategory;
      const matchesPower = activePower === 'all' || card.power === activePower
        || (activePower === '220v' && card.power === 'bivolt');
      const show = matchesCategory && matchesPower && terms.every((term) => card.searchText.includes(term));

      const hidden = !show;
      if (card.element.hidden !== hidden) {
        changed = true;
        card.element.hidden = hidden;
      }
      if (show) visible.push(card.element);
    }

    for (const button of categories) {
      button.setAttribute('aria-pressed', String(button.dataset.filterCategory === activeCategory));
    }
    for (const button of powerOptions) {
      button.setAttribute('aria-pressed', String(button.dataset.filterPower === activePower));
    }

    const noun = visible.length === 1 ? root.dataset.singular : root.dataset.plural;
    const status = `${visible.length} ${noun}`;
    if (count.textContent?.trim() !== status) count.textContent = status;
    const hasFilters = Boolean(query) || activeCategory !== 'all' || activePower !== 'all';
    const selected = Number(activeCategory !== 'all') + Number(activePower !== 'all');
    if (selectedCount) {
      selectedCount.textContent = selected === 1 ? '1 ativo' : `${selected} ativos`;
      selectedCount.hidden = selected === 0;
    }
    empty.hidden = visible.length > 0;
    clear.hidden = !hasFilters || !empty.hidden;

    if (!animate || !changed || reducedMotion.matches) return;

    animations = visible.slice(0, 6).map((card, index) => card.animate([
      { opacity: 0.45, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 240, delay: index * 14, easing, fill: 'backwards' }));
  };

  function readCorridor() {
    const hash = window.location.hash.slice(1);
    const matching = categories.find((button) => button.id && button.id === hash);
    activeCategory = matching?.dataset.filterCategory ?? 'all';
    render();
  }

  search.addEventListener('input', () => render());

  root.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('button') : null;
    if (!button) return;

    if (button.hasAttribute('data-filter-reset')) {
      activeCategory = 'all';
      activePower = 'all';
      search.value = '';
      search.focus();
    } else if (button.dataset.filterCategory) {
      activeCategory = button.dataset.filterCategory;
    } else if (button.dataset.filterPower) {
      activePower = button.dataset.filterPower;
    } else {
      return;
    }

    render(event.detail > 0);
  });

  readCorridor();
  if (categories.some((button) => button.id)) window.addEventListener('hashchange', readCorridor);
}

document.addEventListener('click', function (e) {

  const searchBtn  = e.target.closest('.appheader__searchbutton');
  const topicBtn   = e.target.closest('.appheader__categoriesbutton');
  const appBtn     = e.target.closest('.appheader__button--appswitcher');
  const notifBtn   = e.target.closest('[data-object-name="hint_button"]');
  const profileBtn = e.target.closest('.appheader__button--appusermenu'); // ✅ FIX

  const searchMenu  = document.querySelector('.appheader__searchmenu');
  const topicMenu   = document.querySelector('.categoriesmenu');
  const appMenu     = document.querySelector('#app-org-switcher .appusermenu'); // app switcher menu
  const profileMenu = document.querySelector('#usermenu'); // ✅ PROFILE MENU
  const notifMenu   = document.querySelector('.updatedrawer');

  if (!searchMenu || !topicMenu || !notifMenu) return;

  // =========================
  // 🔍 SEARCH
  // =========================
  if (searchBtn) {
    e.stopPropagation();

    searchMenu.classList.toggle('appheader__searchmenu--visible');
    searchBtn.classList.toggle('appheader__searchbutton--active');

    topicMenu.classList.remove('categoriesmenu--visible');
    appMenu?.classList.remove('navmenu__menu--visible');
    profileMenu?.classList.remove('navmenu__menu--visible');

    notifMenu.classList.add('updatedrawer--hidden');
    notifMenu.classList.remove('updatedrawer--visible');

    return;
  }

  // =========================
  // 📂 TOPICS
  // =========================
  if (topicBtn) {
    e.stopPropagation();

    topicMenu.classList.toggle('categoriesmenu--visible');
    topicBtn.classList.toggle('appheader__categoriesbutton--active');

    searchMenu.classList.remove('appheader__searchmenu--visible');
    appMenu?.classList.remove('navmenu__menu--visible');
    profileMenu?.classList.remove('navmenu__menu--visible');

    document.querySelector('.appheader__searchbutton')?.classList.remove('appheader__searchbutton--active');

    notifMenu.classList.add('updatedrawer--hidden');
    notifMenu.classList.remove('updatedrawer--visible');

    return;
  }

  // =========================
  // 🧩 APP SWITCHER
  // =========================
  if (appBtn) {
    e.stopPropagation();

    appMenu?.classList.toggle('navmenu__menu--visible');

    searchMenu.classList.remove('appheader__searchmenu--visible');
    topicMenu.classList.remove('categoriesmenu--visible');
    profileMenu?.classList.remove('navmenu__menu--visible');

    notifMenu.classList.add('updatedrawer--hidden');
    notifMenu.classList.remove('updatedrawer--visible');

    return;
  }

  // =========================
  // 👤 PROFILE MENU (FIXED)
  // =========================
  if (profileBtn) {
    e.stopPropagation();

    profileMenu?.classList.toggle('navmenu__menu--visible');

    searchMenu.classList.remove('appheader__searchmenu--visible');
    topicMenu.classList.remove('categoriesmenu--visible');
    appMenu?.classList.remove('navmenu__menu--visible');

    notifMenu.classList.add('updatedrawer--hidden');
    notifMenu.classList.remove('updatedrawer--visible');

    return;
  }

  // =========================
  // 🔔 NOTIFICATION
  // =========================
  if (notifBtn) {
    e.stopPropagation();

    const isHidden = notifMenu.classList.contains('updatedrawer--hidden');

    if (isHidden) {
      notifMenu.classList.remove('updatedrawer--hidden');
      notifMenu.classList.add('updatedrawer--visible');
    } else {
      notifMenu.classList.add('updatedrawer--hidden');
      notifMenu.classList.remove('updatedrawer--visible');
    }

    searchMenu.classList.remove('appheader__searchmenu--visible');
    topicMenu.classList.remove('categoriesmenu--visible');
    appMenu?.classList.remove('navmenu__menu--visible');
    profileMenu?.classList.remove('navmenu__menu--visible');

    return;
  }

  // =========================
  // ❌ OUTSIDE CLICK
  // =========================
  if (
    !searchMenu.contains(e.target) &&
    !topicMenu.contains(e.target) &&
    !notifMenu.contains(e.target) &&
    !appMenu?.contains(e.target) &&
    !profileMenu?.contains(e.target)
  ) {
    searchMenu.classList.remove('appheader__searchmenu--visible');
    topicMenu.classList.remove('categoriesmenu--visible');
    appMenu?.classList.remove('navmenu__menu--visible');
    profileMenu?.classList.remove('navmenu__menu--visible');

    notifMenu.classList.add('updatedrawer--hidden');
    notifMenu.classList.remove('updatedrawer--visible');

    document.querySelector('.appheader__searchbutton')?.classList.remove('appheader__searchbutton--active');
    document.querySelector('.appheader__categoriesbutton')?.classList.remove('appheader__categoriesbutton--active');
  }

}, true);
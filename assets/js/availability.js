// Availability is derived from the clock, not a weekly publishing job.
(() => {
  const policy = window.PatriceOrdering;
  const allMenus = [...(window.PATRICE_MENUS || [])];
  const aLaCarte = window.PATRICE_A_LA_CARTE;
  const menus = window.PATRICE_MENUS;
  let serverTime = null, serverTick = 0, allowed = null, timer;
  const now = () => serverTime === null ? Date.now() : serverTime + performance.now() - serverTick;
  function refresh() {
    const open = allMenus.filter(m => policy.isOpen(m.week, now()) && (!allowed || allowed.bundleWeeks.includes(m.week)));
    const changed = open.map(m=>m.week).join() !== menus.map(m=>m.week).join();
    menus.splice(0, menus.length, ...open);
    const alaOpen = !!aLaCarte && policy.isOpen(aLaCarte.week, now()) && (!allowed || allowed.aLaCarteWeeks.includes(aLaCarte.week));
    window.PATRICE_A_LA_CARTE = alaOpen ? aLaCarte : null;
    const ala = document.getElementById('a-la-carte'); if (ala) ala.hidden = !alaOpen;
    const empty = menus.length === 0;
    for (const id of ['bundleBuilder','mealFavorites','bundleMenuContent']) { const node = document.getElementById(id); if (node) node.hidden = empty; }
    const notice = document.getElementById('menuAvailability');
    if (notice) notice.textContent = empty ? 'New menus coming soon' : 'Order before Saturday at 2:00 p.m. Detroit time for each menu week.';
    const schedule = document.getElementById('menuSchedule');
    if (schedule) schedule.textContent = empty ? '' : 'Available menus: ' + menus.map(m=>m.label).join(' · ');
    if (empty) { const bag=document.getElementById('mobileBag'); if(bag) bag.hidden=true; }
    if (changed) window.dispatchEvent(new CustomEvent('patrice:availability'));
    clearTimeout(timer);
    const deadlines = [...allMenus.map(m=>m.week), ...(aLaCarte?[aLaCarte.week]:[])].map(policy.cutoffAt).filter(t=>t>now());
    timer = setTimeout(refresh, Math.max(1, Math.min(60000, ...deadlines.map(t=>t-now()))));
  }
  async function sync() {
    try {
      const response = await fetch('https://plated-by-patrice-requests.dariouswaters.chatgpt.site/api/availability', {cache:'no-store', signal:AbortSignal.timeout(4000)});
      if (!response.ok) return;
      const data = await response.json();
      if (!Number.isFinite(data.serverNow) || !Array.isArray(data.bundleWeeks) || !Array.isArray(data.aLaCarteWeeks)) return;
      serverTime = data.serverNow; serverTick = performance.now(); allowed = data;
    } catch { /* Local IANA-zone filtering remains active; the backend is authoritative. */ }
    finally { refresh(); }
  }
  window.PatriceAvailability = {now, refresh, menuVersion:JSON.stringify(allMenus), ready:null};
  refresh();
  window.PatriceAvailability.ready = sync();
  window.addEventListener('focus', () => {refresh(); void sync();});
  document.addEventListener('visibilitychange', () => {if(!document.hidden){refresh();void sync();}});
})();

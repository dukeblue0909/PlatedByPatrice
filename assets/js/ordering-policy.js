(() => {
// Permanent rule: Saturday 14:00 America/Detroit in the labeled Monday's week.
const TIME_ZONE = 'America/Detroit';
const partsFormatter = new Intl.DateTimeFormat('en-CA', {timeZone: TIME_ZONE, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'});
function localParts(now) {
  return Object.fromEntries(partsFormatter.formatToParts(new Date(now)).filter(p => p.type !== 'literal').map(p => [p.type, p.value]));
}
function saturdayDate(week) {
  if (typeof week !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(week)) return null;
  const d = new Date(week + 'T12:00:00Z');
  if (!Number.isFinite(+d) || d.toISOString().slice(0,10) !== week || d.getUTCDay() !== 1) return null;
  d.setUTCDate(d.getUTCDate() + 5);
  return d.toISOString().slice(0,10);
}
function cutoffAt(week) {
  const saturday = saturdayDate(week);
  if (!saturday) return NaN;
  const target = Date.parse(saturday + 'T14:00:00Z');
  let instant = target;
  // Resolve the IANA zone offset on the cutoff date, including EST/EDT transitions.
  for (let i=0; i<3; i++) {
    const p = localParts(instant);
    instant += target - Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}Z`);
  }
  return instant;
}
function isOpen(week, now = Date.now()) { const cutoff = cutoffAt(week); return Number.isFinite(cutoff) && Number(now) < cutoff; }
function weeksFromDetails(details) {
  if (typeof details !== 'string') return [];
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const matches = [...details.matchAll(/^Week of ([A-Za-z]+) (\d{1,2}), (\d{4})\s*$/gm)];
  return [...new Set(matches.map(m => `${m[3]}-${String(months.indexOf(m[1])+1).padStart(2,'0')}-${m[2].padStart(2,'0')}`))];
}
function validateMealRequest(order, catalog, now = Date.now()) {
  if (order?.type === 'Catering') return null;
  if (order?.type !== 'Bundle') return 'Invalid request type.';
  const parsed = weeksFromDetails(order.details);
  const supplied = order.menuWeeks;
  if (supplied !== undefined && (!Array.isArray(supplied) || supplied.length === 0 || supplied.length > 40 || supplied.some(w => typeof w !== 'string') || new Set(supplied).size !== supplied.length || [...supplied].sort().join() !== [...parsed].sort().join())) return 'Menu weeks do not match this request. Refresh the website and review your selections.';
  const weeks = supplied === undefined ? parsed : supplied;
  if (!weeks.length || weeks.some(w => !saturdayDate(w))) return 'A valid menu week is required. Refresh the website and review your selections.';
  // Check expiry before catalog membership so old, archived pages receive a useful error.
  if (weeks.some(w => !isOpen(w, now))) return 'Ordering for a selected week closed Saturday at 2:00 p.m. Detroit time. Remove that week and choose an available menu.';
  const isAla = /^A LA CARTE ONLY/m.test(order.details || '');
  const allowed = isAla ? catalog.aLaCarteWeeks : catalog.bundleWeeks;
  if (weeks.some(w => !allowed.includes(w))) return 'A selected menu is not available. Refresh the website and choose an available menu.';
  return null;
}
window.PatriceOrdering = {TIME_ZONE, cutoffAt, isOpen, weeksFromDetails, validateMealRequest};
})();

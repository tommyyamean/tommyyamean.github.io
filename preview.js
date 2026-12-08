// Calls a public, read-only database function (game_preview / crew_preview).
window.hooplinkRpc = function (fn, args) {
  var cfg = window.HOOPLINK || {};
  if (!cfg.supabaseUrl || cfg.supabaseUrl.indexOf('PASTE_') === 0) return Promise.resolve(null);
  return fetch(cfg.supabaseUrl.replace(/\/+$/, '').replace(/\/rest\/v1$/, '') + '/rest/v1/rpc/' + fn, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: cfg.publishableKey, Authorization: 'Bearer ' + cfg.publishableKey },
    body: JSON.stringify(args),
  }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
};
window.esc = function (s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
};

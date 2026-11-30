// Service worker mínimo: só torna o sistema instalável como app.
// Não guarda nada em cache — cada abertura carrega a versão mais nova do GitHub.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;   // dados do Supabase e demais arquivos seguem direto pela rede
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><title>Sem conexão</title><body style="font-family:Arial;padding:40px;color:#1A1F1C">' +
    '<h2>Sem conexão com a internet</h2><p>O sistema precisa de internet para funcionar. Verifique a conexão e tente de novo.</p>' +
    '<button onclick="location.reload()" style="padding:8px 16px">Tentar de novo</button></body>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});

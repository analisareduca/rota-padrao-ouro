/* Rota Padrão Ouro · app instalável. Não guarda nada: sempre busca a versão mais nova do jogo na internet. */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { });

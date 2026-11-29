/* Rota Padrão Ouro · app instalável e notificações (OneSignal). Não guarda nada: sempre busca a versão mais nova do jogo na internet. */
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyB6uwm9CWQ8AW_1HOM4VCWL5GySZaAfW_0',
  authDomain: 'chikoku-banana.firebaseapp.com',
  projectId: 'chikoku-banana',
  storageBucket: 'chikoku-banana.firebasestorage.app',
  messagingSenderId: '14907426812',
  appId: '1:14907426812:web:44376c6852b451db8f5479'
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage(payload => {
  const title = payload.notification?.title || 'バナナくんからのお知らせ';
  const options = {
    body: payload.notification?.body || 'そろそろ出発の時間だよ！',
    tag: 'morning-departure',
    data: { url: payload.fcmOptions?.link || 'https://saidaimo.github.io/chikoku-banana/' }
  };
  self.registration.showNotification(title, options);
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = event.notification.data?.url || 'https://saidaimo.github.io/chikoku-banana/';
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const client of list) if ('focus' in client) { client.navigate(url); return client.focus(); }
    return clients.openWindow(url);
  }));
});

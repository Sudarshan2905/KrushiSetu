if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/js/service-worker.js')
        .then(() => console.log('Service Worker Registered'))
        .catch(err => console.log('SW registration failed:', err));
}

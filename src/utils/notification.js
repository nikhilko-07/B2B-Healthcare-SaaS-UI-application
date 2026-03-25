export const showNotification = async (title, body) => {
  if (Notification.permission !== "granted") {
    await Notification.requestPermission();
  }

  if (navigator.serviceWorker.controller) {
    navigator.serviceWorker.controller.postMessage({
      type: "SHOW_NOTIFICATION",
      title,
      body,
    });
  }
};
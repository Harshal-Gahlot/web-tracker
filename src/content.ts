let hostname: string = window.location.hostname.replace(/www\.|\.com/g, "");
let startTimer: number = Date.now();
console.log("tracker is running");

function updateStorage() {
  const now = Date.now();
  const timePassed: number = now - startTimer;
  if (timePassed < 100) return;
  startTimer = now;
  const savedT = chrome.storage.local.get(
    [hostname],
    (res: { [key: string]: number }) => {
      const currTime = res[hostname] || 0;
      const totalTime = currTime + timePassed;
      chrome.storage.local.set({ [hostname]: totalTime });
    }
  );
}

const id = setInterval(() => {
  if (document.visibilityState === "visible") updateStorage();
}, 5000);

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") updateStorage();
  else startTimer = Date.now();
});

window.addEventListener("beforeunload", () => {
  clearInterval(id);
  updateStorage;
});

function requestResources(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Resources could not be loaded."));
        return;
      }
      resolve([
        { title: "JavaScript Events", minutes: 15 },
        { title: "Closures Practice", minutes: 20 },
        { title: "Promises and Await", minutes: 25 }
      ]);
    }, 1200);
  });
}

// Each factory call creates a separate private count.
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const nextAttempt = makeCounter();
const nextPing = makeCounter();

class Resource {
  constructor(title) { this.title = title; }
  describe() { return this.title; }
}
class TimedResource extends Resource {
  constructor(title, minutes) {
    super(title);
    this.minutes = minutes;
  }
  describe() { return `${super.describe()} | ${this.minutes} min`; }
}

const form = document.getElementById("resourceForm");
const failNext = document.getElementById("failNext");
const loadButton = document.getElementById("loadButton");
const attempts = document.getElementById("attempts");
const status = document.getElementById("status");
const list = document.getElementById("resourceList");
const pingButton = document.getElementById("pingButton");
const pings = document.getElementById("pings");
const trace = document.getElementById("trace");
let busy = false;
function log(message) { trace.textContent += message + "\n"; }

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (busy) return;
  busy = true;
  loadButton.disabled = true;
  // Capture the mode before waiting so later checkbox changes cannot affect this request.
  const capturedMode = failNext.checked;
  attempts.textContent = nextAttempt();
  status.textContent = "Loading...";
  list.textContent = "";
  trace.textContent = "";
  log("A: handler starts");
  setTimeout(() => log("D: timer task"), 0);
  Promise.resolve().then(() => log("C: promise microtask"));
  log("B: before await");
  try {
    const data = await requestResources(capturedMode);
    const resources = data.map(item => new TimedResource(item.title, item.minutes));
    for (const resource of resources) {
      const row = document.createElement("li");
      row.textContent = resource.describe();
      list.appendChild(row);
    }
    status.textContent = "Loaded 3 resources";
    log("E: success");
  } catch (error) {
    status.textContent = error.message;
    log("E: failure");
  } finally {
    // Both outcomes release the busy guard and enable another request.
    busy = false;
    loadButton.disabled = false;
    log("F: cleanup");
  }
});
pingButton.addEventListener("click", () => { pings.textContent = nextPing(); });

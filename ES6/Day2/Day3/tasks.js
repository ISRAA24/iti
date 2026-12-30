// Task 7: Search
const visibleText = document.getElementById("visible");
const traceBox = document.getElementById("trace");
const staleButton = document.getElementById("stale");
const fixedButton = document.getElementById("fixed");

let current;
function fakeSearch(text, signal) {
  const ms = text === "t" ? 600 : 100;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve("Results for " + text), ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

function show(text, result) {
  visibleText.textContent = result;
  traceBox.textContent += "Completed " + text + "\n";
}

async function searchStale(text) {
  const result = await fakeSearch(text);
  show(text, result);
}


async function search(text) {
  current?.abort();
  const mine = current = new AbortController();
  try {
    const result = await fakeSearch(text, mine.signal);
    if (mine === current) show(text, result);
  } catch (error) {
    traceBox.textContent += "Aborted " + text + "\n";
  }
}


function demo(searchFunction) {
  visibleText.textContent = "Searching...";
  traceBox.textContent = "";
  searchFunction("t");
  setTimeout(() => searchFunction("tea"), 40);
}

staleButton.addEventListener("click", () => demo(searchStale));
fixedButton.addEventListener("click", () => demo(search));

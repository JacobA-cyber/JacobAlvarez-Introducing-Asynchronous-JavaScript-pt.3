const nameInput = document.querySelector("#name");
const delayInput = document.querySelector("#delay");
const button = document.querySelector("#set-alarm");
const output = document.querySelector("#output");

// Promise-based alarm function
function alarm(person, delay) {
  return new Promise((resolve, reject) => {
    // If delay is negative, reject the promise
    if (delay < 0) {
      reject(new Error("Alarm delay must not be negative"));
      return;
    }

    // Otherwise, wait the given delay, then resolve
    setTimeout(() => {
      resolve(`Wake up, ${person}!`);
    }, delay);
  });
}

// Use the alarm() promise
button.addEventListener("click", () => {
  alarm(nameInput.value, delayInput.value)
    .then((message) => (output.textContent = message))
    .catch((error) => (output.textContent = `Couldn't set alarm: ${error}`));
});


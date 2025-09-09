// ===== Part 2: JavaScript Functions =====

// Global variable
let clickCount = 0;

// Function with parameters and return value
function calculateNewSize(baseSize, increment) {
  // Local variable inside function
  let newSize = baseSize + increment;
  return newSize;
}

// Function to update box size
function updateBoxSize(boxElement, increment) {
  const style = window.getComputedStyle(boxElement);
  const currentSize = parseInt(style.width);
  const newSize = calculateNewSize(currentSize, increment); // reuse function
  boxElement.style.width = newSize + "px";
  boxElement.style.height = newSize + "px";
}

// ===== Part 3: Combine JS + CSS Animations =====
const animateBtn = document.getElementById("animateBtn");
const jsBox = document.getElementById("jsBox");

animateBtn.addEventListener("click", () => {
  clickCount++;

  // Trigger CSS animation by adding class
  jsBox.classList.add("animate");

  // Update box size dynamically
  updateBoxSize(jsBox, 10);

  // Remove class after animation ends to allow retrigger
  jsBox.addEventListener(
    "animationend",
    () => {
      jsBox.classList.remove("animate");
    },
    { once: true } // ensures listener runs only once per click
  );

  console.log(`Box clicked ${clickCount} times!`);
});

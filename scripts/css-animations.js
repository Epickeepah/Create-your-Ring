function loadingAnimation(element, baseText = "Loading", speed = 600) {
  let dots = 0;

  const timer = setInterval(() => {
    dots = (dots + 1) % 4;
    element.placeholder = baseText + ".".repeat(dots);
  }, speed);

  // return a function so the caller can stop it later
  return () => clearInterval(timer);
}

function autoGrow(element) {
  element.style.height = "auto"; // reset so it can also shrink
  element.style.height = element.scrollHeight + "px"; // fit the content
}

const typingTexts = ["MERN Stack Developer", "AI Explorer", "Futuristic Thinker"];
let idx = 0, charIdx = 0;
const typingEl = document.getElementById("typing");

function typeEffect() {
  if (charIdx < typingTexts[idx].length) {
    typingEl.textContent += typingTexts[idx].charAt(charIdx);
    charIdx++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(() => {
      typingEl.textContent = "";
      idx = (idx + 1) % typingTexts.length;
      charIdx = 0;
      typeEffect();
    }, 2000);
  }
}
document.addEventListener("DOMContentLoaded", () => {
  typeEffect();
  const hour = new Date().getHours();
  let greetingText = "Hello";
  if (hour >= 5 && hour < 12) greetingText = "🌅 Good Morning!";
  else if (hour >= 12 && hour < 18) greetingText = "🌞 Good Afternoon!";
  else greetingText = "🌙 Good Evening!";
  document.getElementById("greeting").textContent = `${greetingText} I'm Akhsshara. Welcome to my portfolio!`;

  // Vanta.js Background
  if (window.VANTA) {
    VANTA.WAVES({
      el: ".hero",
      mouseControls: true,
      touchControls: true,
      minHeight: 500.00,
      minWidth: 200.00,
      scale: 1.0,
      scaleMobile: 1.0,
      color: 0x00f0ff,
      shininess: 50
    });
  }
});
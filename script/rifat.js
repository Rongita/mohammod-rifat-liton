const text = "Mohammod Refat Liton";
const typingElement = document.getElementById("typing-text");
let index = 0;

function type() {
  if (index < text.length) {
    typingElement.textContent += text.charAt(index);
    index++;
    setTimeout(type, 100); // typing speed
  } else {
    typingElement.style.borderRight = "none";
    typingElement.style.animation = "none";
  }
}

window.onload = type;

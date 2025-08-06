// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"

const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
const dropdown = document.querySelector(".dropdown > a");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Prevent dropdown from closing nav in mobile view
dropdown.addEventListener("click", (e) => {
  if (window.innerWidth <= 768) {
    e.preventDefault(); // prevent navigation
    const dropdownMenu = dropdown.nextElementSibling;
    dropdownMenu.classList.toggle("show");
  }
});

const chatContainer = document.querySelector(".chat-box");
if (chatContainer) {
  chatContainer.scrollTop = chatContainer.scrollHeight; // Scroll to the bottom on load
}

const messageBody = document.getElementById("message_content");
const messageForm = document.getElementById("message-form");

if (messageForm && messageBody) {
  messageForm.addEventListener("submit", (e) => {
    setTimeout(() => {
      messageBody.value = "";    
    }, 100);
  });
}



import "channels"



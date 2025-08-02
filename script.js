// Wait for page to load
document.addEventListener("DOMContentLoaded", function () {
  const music = document.getElementById("bgMusic");

  // Optional: Try to play on first user interaction
  function playMusic() {
    if (music) {
      music.play()
        .then(() => {
          console.log("Music is playing 🎶");
        })
        .catch(err => {
          console.warn("Music play was blocked:", err);
          alert("Please click again to enable background music 💙");
        });
    }

    // Remove listener after playing (optional)
    // document.removeEventListener("click", playMusic);
  }

  // Play music on first click anywhere (or use loveButton)
  document.getElementById("loveButton").addEventListener("click", playMusic);

  // --- Rest of your existing code (animations, modal, hearts) ---
  // (Keep all your message animations and modal code below)
  
  // Example: Animate messages
  const messages = document.querySelectorAll(".message.animate");
  messages.forEach((msg, index) => {
    setTimeout(() => {
      msg.style.opacity = 1;
      msg.style.transform = "translateY(0)";
    }, 500 + index * 300);
  });

  // Love Button click (already triggers music)
  document.getElementById("loveButton").addEventListener("click", function () {
    const loveMessages = [
      "I'm so proud of you, Bhaiya! 🌟",
      "You're stronger than you think! 💪",
      "I miss our talks... 😢",
      "Stay healthy, my hero! ❤️",
      "One day, we'll meet again — I know it. 🤍"
    ];

    const randomMsg = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    alert(randomMsg);

    // Create floating hearts
    for (let i = 0; i < 5; i++) {
      setTimeout(createHeart, i * 200);
    }

    // Optional: Show surprise modal
    if (Math.random() < 0.4) {
      setTimeout(() => {
        document.getElementById("surpriseModal").style.display = "block";
      }, 1000);
    }
  });

  // Close modal
  document.querySelector(".close").addEventListener("click", function () {
    document.getElementById("surpriseModal").style.display = "none";
  });

  window.addEventListener("click", function (e) {
    const modal = document.getElementById("surpriseModal");
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  // Floating hearts
  function createHeart() {
    const heart = document.createElement("div");
    heart.textContent = "💖";
    heart.style.position = "fixed";
    heart.style.top = Math.random() * 80 + "vh";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = "2rem";
    heart.style.pointerEvents = "none";
    heart.style.opacity = "0";
    heart.style.zIndex = "1000";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.style.transition = "all 4s ease-out";
      heart.style.transform = `translateY(-100px) rotate(360deg)`;
      heart.style.opacity = "1";
    }, 100);

    setTimeout(() => {
      heart.remove();
    }, 4100);
  }
});
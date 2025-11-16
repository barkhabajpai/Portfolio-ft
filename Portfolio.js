// ACTIVE NAVIGATION LINK ON SCROLL
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        document
          .querySelector('header nav a[href*=' + id + ']')
          .classList.add('active');
      });
    }
  });


let header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 100);
};

// ======== Responsive Menu Toggle ========
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

// ======== Remove menu when clicking a link ========
navLinks.forEach((link) => {
  link.onclick = () => {
    menuIcon.classList.remove("bx-x");
    navbar.classList.remove("active");
  };
});

// // ======== Typing Text Animation ========
// const roles = [
//   "Full Stack Developer",
//   "C++ Programmer",
//   "UI/UX Designer",
//   "Graphic Designer",
//   "Content Creator",
// ];

// let index = 0;
// let textIndex = 0;
// let currentText = "";
// let typingSpan = document.querySelector(".text-animation span");

// function typeEffect() {
//   if (index >= roles.length) index = 0;
//   currentText = roles[index];

//   typingSpan.textContent = currentText.slice(0, ++textIndex);

//   if (textIndex === currentText.length) {
//     setTimeout(() => {
//       textIndex = 0;
//       index++;
//       setTimeout(typeEffect, 700);
//     }, 1500);
//   } else {
//     setTimeout(typeEffect, 100);
//   }
// }

// typeEffect();

// ======== Contact Form Submission ========
document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    name: document.querySelector('input[placeholder="Full Name"]').value,
    email: document.querySelector('input[placeholder="Email"]').value,
    phone: document.querySelector('input[placeholder="Phone Number"]').value,
    subject: document.querySelector('input[placeholder="Subject"]').value,
    message: document.querySelector("textarea").value,
  };

  try {
    const response = await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await response.json();
    if (data.success) {
      alert("✅ Message sent successfully!");
      e.target.reset();
    } else {
      alert("⚠️ Failed to send message. Please try again later.");
    }
  } catch (error) {
    console.error(error);
    alert("❌ Something went wrong!");
  }
});
const navbar = document.querySelector(".navbar");
document.querySelector("#menu").onclick = () => {
  navbar.classList.toggle('active');
}

const closebtn = document.getElementById('close');
closebtn.addEventListener('click', () => {
  navbar.classList.remove('active');
});


let currentSlide = 0;
const slides = document.querySelectorAll('.slider-bg .slide');
const totalsSlides = slides.length;

function changeSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % totalsSlides;
  slides[currentSlide].classList.add('active');
}

setInterval(changeSlide, 3000); // Change every 4 seconds


var swiper = new Swiper(".productslider", {
  slidesPerView: 1,
  spaceBetween: 10,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  breakpoints: {
    460: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    850: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
    1366: {
      slidesPerView: 4,
      spaceBetween: 50,
    },
  },
});

let currentIndex = 0;
const slider = document.getElementById("slider");
const totalSlides = slider.children.length;
const pagination = document.getElementById("pagination");

// Create pagination dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("span");
  dot.classList.add("pagination-dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => {
    currentIndex = i;
    updateSlider();
  });
  pagination.appendChild(dot);
}

function updateSlider() {
  const width = slider.children[0].offsetWidth;
  slider.style.transform = `translateX(-${currentIndex * width}px)`;
  updatePagination();
}

function updatePagination() {
  const dots = document.querySelectorAll(".pagination-dot");
  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentIndex);
  });
}

// Auto-slide
setInterval(() => {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateSlider();
}, 5000);

window.addEventListener("resize", updateSlider);



const form = document.getElementById("newsletterForm");
const messageBox = document.getElementById("messageBox");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;

  if (email.trim() === "") {
    messageBox.textContent = "Please enter a valid email.";
    messageBox.style.color = "red";
    return;
  }

  messageBox.textContent = "Thank you for subscribing!";
  messageBox.style.color = "#4caf50";
  form.reset();
});


document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  const mainContent = document.getElementById("mainContent");

  loader.classList.add("slide-out");

  setTimeout(() => {
    loader.style.display = "none";
    mainContent.style.display = "block";
  }, 3000);
});

// Detect when the "Work" section is in the viewport
window.addEventListener('scroll', function () {
  const workSection = document.getElementById('footer');
  const icon = document.querySelector('.uppericon');

  const sectionPosition = workSection.getBoundingClientRect();

  // Check if the Work section is in view
  if (sectionPosition.top <= window.innerHeight && sectionPosition.bottom >= 0) {
    icon.style.display = 'block';  // Show the icon
  } else {
    icon.style.display = 'none';   // Hide the icon when out of view
  }
});
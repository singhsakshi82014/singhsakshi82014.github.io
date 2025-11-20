document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link, .search-btn');

    // --- 1. Hamburger Menu Toggle ---
    hamburger.addEventListener('click', () => {
        // Toggle the 'active' class on both the hamburger icon and the navbar
        hamburger.classList.toggle('active');
        navbar.classList.toggle('active');
        // Prevent body scrolling when the menu is open
        document.body.classList.toggle('no-scroll');
    });

    // Close the menu when a link is clicked (important for single-page sites)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbar.classList.contains('active')) {
                hamburger.classList.remove('active');
                navbar.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    });

    // --- 2. Scroll-Reveal Animation ---
    const elementsToAnimate = document.querySelectorAll('.animate-slide-up');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% of element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // When element enters viewport, add the 'visible' class
                entry.target.classList.add('visible');
                // Stop observing once the animation is triggered
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply the observer to all elements meant for scroll-reveal
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });

    // --- 3. Basic Search Button Placeholder ---
    const searchButton = document.querySelector('.search-btn');
    searchButton.addEventListener('click', () => {
        // A simple alert for demonstration, replace with a modal or search functionality
        alert('Search functionality coming soon!');
    });
});


let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls (dots)
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  
  // Wrap around from the last slide to the first
  if (n > slides.length) {
    slideIndex = 1;
  }
  
  // Wrap around from the first slide to the last
  if (n < 1) {
    slideIndex = slides.length;
  }
  
  // Hide all slides
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  
  // Remove the 'active' class from all dots
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  
  // Display the current slide and mark the current dot as active
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}

// OPTIONAL: Automatic slideshow (uncomment the lines below to enable)
/*
let autoSlideIndex = 0;
function autoShowSlides() {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  autoSlideIndex++;
  if (autoSlideIndex > slides.length) {autoSlideIndex = 1}
  slides[autoSlideIndex-1].style.display = "block";
  setTimeout(autoShowSlides, 5000); // Change image every 5 seconds
}
autoShowSlides();
*/
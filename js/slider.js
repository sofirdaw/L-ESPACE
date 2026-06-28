/* slider.js - Diaporama simple */

// Variables
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;

// Fonction pour afficher un slide
function showSlide(index) {
  // Enlever la classe active de tous les slides
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  
  // Ajouter la classe active au slide actuel
  slides[index].classList.add('active');
  dots[index].classList.add('active');
  
  currentSlide = index;
}

// Fonction pour aller au slide suivant
function nextSlide() {
  let next = currentSlide + 1;
  if (next >= totalSlides) {
    next = 0;
  }
  showSlide(next);
}

// Fonction pour aller au slide précédent
function prevSlide() {
  let prev = currentSlide - 1;
  if (prev < 0) {
    prev = totalSlides - 1;
  }
  showSlide(prev);
}

// Boutons précédent/suivant
function changeSlide(direction) {
  if (direction === 1) {
    nextSlide();
  } else {
    prevSlide();
  }
}

// Aller directement à un slide
function goToSlide(index) {
  showSlide(index);
}

// Défilement automatique toutes les 5 secondes
setInterval(nextSlide, 5000);

// Initialisation
showSlide(0);

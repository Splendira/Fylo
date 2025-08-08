function handleAnimElement(element, classNameToAdd, heightElementMesure) {
  const { clientHeight } = document.documentElement;
  /* topElement = Distance en pixel entre le haut de l'élément et le haut de la fenêtre */
  /* Si c'est positif, l'élément est encore en dessous*/
  /* Si c’est négatif, c’est que le haut de l’élément est déjà passé au-dessus de l’écran. */
  const topElement = element.getBoundingClientRect().top;

  /* La condition dit : Si on a scrollé assez pour que l’élément soit arrivé dans la zone de déclenchement, alors on lui met la classe */
  if (topElement < clientHeight * heightElementMesure) {
    element.classList.add(classNameToAdd);
  }
}

const cardsSection = document.querySelector(".card-section");
const cards = document.querySelectorAll(".card-presentation");

cards.forEach((element) => {
  window.addEventListener("scroll", () => {
    handleAnimElement(element, "animate", 0.8);
  });
});

const productiveSection = document.querySelector(".productive-section");
const productivAnimElements = document.querySelectorAll(".productiv-anim-element");

productivAnimElements.forEach((element) => {
  window.addEventListener("scroll", () => {
    handleAnimElement(element, "productive-anim", 0.6);
  });
});

const testimonialSection = document.querySelector(".testimonial-section");
const testimonalsCards = document.querySelectorAll(".card-testimonial");

testimonalsCards.forEach((element) => {
  window.addEventListener("scroll", () => {
    handleAnimElement(element, "testimonial-anim", 0.7);
  });
});

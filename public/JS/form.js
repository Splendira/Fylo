const form = document.querySelector("form");
const errorMessage = document.querySelector(".error-message");

const input = document.querySelector("input");

const emailregex =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+$/;

console.log(input.value);

//  functions
function messageIndication(element, message, e) {
  element.textContent = message;
  element.style.display = "block";
  e.preventDefault();
}

form.addEventListener("submit", handleForm);

function handleForm(e) {
  if (input.value == "") {
    messageIndication(errorMessage, "Email is required", e);
  } else if (!emailregex.test(input.value)) {
    messageIndication(errorMessage, "Please enter a valid email adresse", e);
  } else {
    alert("Votre email a été envoyé (pour de faux) avec succès 🙂");
  }
}

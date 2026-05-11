
// Execute Scripts
document.addEventListener('DOMContentLoaded', function() {
  accordion();
})

function accordion() {
  const accordionItems = document.querySelectorAll(".js-accordion-item");

  accordionItems.forEach((accordionItem) => {
    accordionItem.firstElementChild.addEventListener("click", () => {
      if (accordionItem.classList.contains("is-active")) {
        accordionItem.classList.remove("is-active");
      } else {
        accordionItem.classList.add("is-active");
      }
    });
  });
}
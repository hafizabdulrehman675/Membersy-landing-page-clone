const sectionToReveal = document.querySelectorAll(".cont-reveal");
// console.log(sectionToReveal);

const sectionReveal = function (entries, observer) {
  const [revealEntry] = entries;
  // console.log(revealEntry);
  // console.log(revealEntry.target);
  if (!revealEntry.isIntersecting) return;
  revealEntry.target.classList.remove("section--hidden");
  observer.unobserve(revealEntry.target);
};
const sectionObserver = new IntersectionObserver(sectionReveal, {
  root: null,
  threshold: 0.05,
});
sectionToReveal.forEach(function (section) {
  sectionObserver.observe(section);
  section.classList.add("section--hidden");
});
/////////////////////
/////////////////////
/////////////////////
/////////////////////
//cont4items reveal after one another
const cont4item = document.querySelectorAll(".cont4items");
const cont4 = document.querySelector(".cont4box1");
// console.log(cont4item);
// console.log(cont4);
const revealItems = function (entries, observer) {
  const [revealEntry] = entries;
  if (!revealEntry.isIntersecting) return;
  cont4item.forEach(function (item, index) {
    setTimeout(() => {
      item.classList.remove("section--hidden");
    }, 500 * index); // Adjust the delay (500ms) to your preference
  });
  observer.unobserve(revealEntry.target);
};
const cont4Observer = new IntersectionObserver(revealItems, {
  root: null,
  threshold: 0.15,
});
cont4Observer.observe(cont4);
cont4item.forEach((item) => {
  item.classList.add("section--hidden");
});
/////////////////////
/////////////////////
/////////////////////
/////////////////////
//Container 6 tabbed Elements
const cardContainer = document.querySelector(".seletions__card-container6");
const selectionsCard = document.querySelectorAll(".selections__cards");
const selectImage = document.querySelector(".select_img");
// console.log(cardContainer);
// console.log(selectionsCard);
// console.log(selectImage);
cardContainer.addEventListener("click", function (e) {
  const clicked = e.target.closest(".selections__cards");
  // console.log(clicked);
  if (!clicked) return;
  selectionsCard.forEach((c) => c.classList.remove("container6-cards--active"));
  clicked.classList.add("container6-cards--active");
  const changeImage = document.querySelector(
    `.select_img--${clicked.dataset.card}`
  );
  // console.log(changeImage);
  selectImage.src = changeImage.src;
});
/////////////////////
/////////////////////
/////////////////////
/////////////////////
// Sticky Navigation:
const container1 = document.querySelector(".container1");
const nav = document.querySelector(".nav");
const header = document.querySelector(".header");
const belowHeader = document.querySelector(".belowheadercolor");
console.log(header);
const headerHeight = header.getBoundingClientRect().height;
console.log(headerHeight);
console.log(container1);
const cont1Callback = function (entries) {
  const [entry] = entries;
  console.log(entry);

  if (!entry.isIntersecting) {
    header.classList.add("sticky-header");
    nav.classList.add("sticky-nav");
  } else {
    header.classList.remove("sticky-header");
    nav.classList.remove("sticky-nav");
  }
};
const container1Observer = new IntersectionObserver(cont1Callback, {
  root: null,
  threshold: 0,
  rootMargin: `${-headerHeight}px`,
});
container1Observer.observe(container1);

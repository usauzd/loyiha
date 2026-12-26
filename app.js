const focusElement = document.querySelectorAll(".menu");
const darkBtn = document.querySelector(".dark");
//
focusElement.forEach((item) => {
  item.addEventListener("click", () => {
    focusElement.forEach((itm) => {
      itm.classList.remove("focus");
    });
    item.classList.add("focus");
  });
});
//
darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

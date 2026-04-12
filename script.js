window.onload = function () {
  const loader = document.getElementById("loader");
  if (loader) {
    loader.style.display = "none";
  }
  window.scrollTo(0, 0);
};

const words = ["AI Creator", "Web Developer", "Content Creator"];
let i = 0;
let j = 0;
let current = "";
let isDeleting = false;

function type() {
  let el = document.querySelector(".typing");

  if (!isDeleting) {
    current = words[i].substring(0, j++);
    if (j > words[i].length) {
      isDeleting = true;
      setTimeout(type, 800);
      return;
    }
  } else {
    current = words[i].substring(0, j--);
    if (j < 0) {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
  }

  el.innerHTML = current;
  setTimeout(type, isDeleting ? 40 : 80);
}

type();

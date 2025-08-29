let home = document.querySelector(".hm");
let work = document.querySelector(".wr");
let blog = document.querySelector(".bo");
let aboutUs = document.querySelector(".au");

let firstImg = document.querySelector(".first_img");

let imgs = [
  "images/pexels-binyaminmellish-186077.jpg",
  "images/pexels-drew-williams-1285451-3098619.jpg",
  "images/pexels-jopwell-2422290.jpg",
  "images/pexels-olly-927022.jpg",
];

const buttons = [home, work, blog, aboutUs];

function setActive(index) {
  buttons.forEach((btn, i) => {
    if (i === index) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  firstImg.src = imgs[index];
}

home.addEventListener("click", () => setActive(0));
work.addEventListener("click", () => setActive(1));
blog.addEventListener("click", () => setActive(2));
aboutUs.addEventListener("click", () => setActive(3));

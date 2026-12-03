const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");

// let myAge = 30;
// myAge = 32;
// const myGender = "male";
// myGender = "female";

gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
  //alert("마우스 올라왔음");
});

gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("on");
  } else {
    header.classList.remove("on");
  }
});
const btnLanguage = document.querySelector(".btn-language");
const language = document.querySelector(".language");

btnLanguage.addEventListener("click", () => {
  language.classList.toggle("on");
});



// for (let i = 0; i < 3; i++) {
//   console.log(i);
// }
// for (let i = 0; i < 3; i++) {
//   console.log(i);
//   videos[i].addEventListener("mouseenter", () => {
//     videos[i].play();
//   });
//   videos[i].addEventListener("mouseleave", () => {
//     videos[i].pause();
//   });
// }

// videos[0].addEventListener("mouseenter", () => {
//   videos[0].play();
// });
// videos[1].addEventListener("mouseenter", () => {
//   videos[1].play();
// });
// videos[2].addEventListener("mouseenter", () => {
//   videos[2].play();
// });
// videos[0].addEventListener("mouseleave", () => {
//   videos[0].pause();
// });
// videos[1].addEventListener("mouseleave", () => {
//   videos[1].pause();
// });
// videos[2].addEventListener("mouseleave", () => {
//   videos[2].pause();
// });
// const videos = document.querySelectorAll(".video-box video");
// console.log(videos);
// console.log(videos[0]);

// function video01Play() {
//   videos[0].play();
// }
// function video02Play() {
//   videos[1].play();
// }
// function video03Play() {
//   videos[2].play();
// }

// videos[0].addEventListener("mouseenter", video01Play);
// videos[1].addEventListener("mouseenter", video02Play);
// videos[2].addEventListener("mouseenter", video03Play);
// 자바스크립트 내장 함수
// console.log ("나는 콘솔창에 출력됩니다.");

// function aaa() {
//   console.log("aaa");
// }
// function bbb() {
//   console.log("bbb");
// }
// 장성호.aaa();
// 황보라.aaa();
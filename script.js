
// 웹사이트가 정상적으로 실행되는지 확인
console.log("Welcome to My Portfolio!");

// 메뉴 클릭 시 부드럽게 이동
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    console.log("메뉴를 클릭했습니다!");
  });
});

// 메인 제목 애니메이션
const heroTitle = document.querySelector(".hero h1");

heroTitle.style.opacity = "0";

window.addEventListener("load", () => {
  heroTitle.style.transition = "opacity 1.5s";
  heroTitle.style.opacity = "1";
});

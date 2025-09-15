// 1.>
const para = document.querySelector(".text");
const btn = document.querySelector(".btn");

btn.addEventListener("click", function () {
  para.textContent = "Hello-World";
});
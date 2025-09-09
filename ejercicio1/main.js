document.addEventListener("DOMContentLoaded", () => {
  console.log("1.1", document.querySelector(".showme"));
  console.log("1.2", document.querySelector("#pillado"));
  console.log("1.3", document.querySelectorAll("p"));
  console.log("1.4", document.querySelectorAll(".pokemon"));
  console.log("1.5", document.querySelectorAll('span[data-function="testMe"]'));
  console.log(
    "1.5",
    document.querySelectorAll('span[data-function="testMe"]')[2]
  );
});

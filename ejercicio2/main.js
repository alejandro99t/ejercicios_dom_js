document.addEventListener("DOMContentLoaded", () => {
  const body = document.querySelector("body");

  //2.1
  const newDiv = document.createElement("div");

  //2.2
  const newP = document.createElement("p");
  newDiv.appendChild(newP);

  //2.3
  for (let i = 0; i < 6; i++) {
    const loopP = document.createElement("p");
    newDiv.appendChild(loopP);
  }

  //2.4
  const pWithText = document.createElement("p");
  pWithText.innerText = "Soy dinámico!";
  newDiv.appendChild(pWithText);

  //2.5
  const h2 = document.querySelector("h2.fn-insert-here");
  h2.innerText = "Wubba Lubba dub dub";

  body.appendChild(newDiv);

  //2.6
  const ul = document.createElement("ul");
  const apps = ["Facebook", "Netflix", "Instagram", "Snapchat", "Twitter"];

  apps.forEach((app) => {
    const li = document.createElement("li");
    li.innerText = app;
    ul.appendChild(li);
  });
  body.appendChild(ul);

  //2.7
  const elementsToRemove = document.querySelectorAll(".fn-remove-me");
  elementsToRemove.forEach((elementToRemove) => {
    elementToRemove.remove();
  });

  //2.8
  const div = document.querySelector("div");
  const pInMiddle = document.createElement("p");
  pInMiddle.innerText = "Voy en medio!";

  div.append(pInMiddle);

  //2.9
  const insertHereElements = document.querySelectorAll(".fn-insert-here");
  insertHereElements.forEach((insertHereElement) => {
    const pInside = document.createElement("p");
    pInside.innerText = "Voy dentro!";
    insertHereElement.append(pInside);
  });
});

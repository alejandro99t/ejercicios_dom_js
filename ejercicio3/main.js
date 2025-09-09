document.addEventListener("DOMContentLoaded", () => {
  const body = document.querySelector("body");
  //3.1
  const countriesUl = document.createElement("ul");
  const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];

  countries.forEach((countrie) => {
    const li = document.createElement("li");
    li.innerText = countrie;
    countriesUl.append(li);
  });

  body.appendChild(countriesUl);

  //3.2
  const elementToRemove = document.querySelector("p.fn-remove-me");
  elementToRemove.remove();

  //3.3
  const printHereElement = document.querySelector(
    'div[data-function="printHere"]'
  );
  const carsUl = document.createElement("ul");
  const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];

  cars.forEach((car) => {
    const li = document.createElement("li");
    li.innerText = car;
    carsUl.append(li);
  });

  printHereElement.append(carsUl);

  //3.4
  const pictures = [
    { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=1" },
    { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=2" },
    { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=3" },
    { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=4" },
    { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=5" },
  ];

  pictures.forEach((picture) => {
    const div = document.createElement("div");

    const pictureTitle = document.createElement("h4");
    pictureTitle.innerText = picture.title;

    const pictureImage = document.createElement("img");
    pictureImage.src = picture.imgUrl;

    div.append(pictureTitle);
    div.append(pictureImage);

    body.appendChild(div);
  });

  //3.5
  const deleteButton = document.createElement("button");
  deleteButton.innerText = "Borrar última foto";

  countriesUl.after(deleteButton); // Inserto el boton después de la lista de paises
  const picturesToDelete = body.querySelectorAll(
    'div:not([data-function="printHere"])'
  );

  deleteButton.addEventListener("click", () => {
    if (picturesToDelete[picturesToDelete.length - 1]) {
      picturesToDelete[picturesToDelete.length - 1].remove();
    }
  });

  //3.6
  picturesToDelete.forEach((pictureToDelete) => {
    const deleteButtonCurrentPicture = document.createElement("button");
    deleteButtonCurrentPicture.innerText = "Borrar foto";

    pictureToDelete.appendChild(deleteButtonCurrentPicture);

    deleteButtonCurrentPicture.addEventListener("click", (e) => {
      e.target.parentNode.remove();
    });
  });
});

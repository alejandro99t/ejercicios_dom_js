document.addEventListener("DOMContentLoaded", () => {
  //4.1
  const btnToClick = document.querySelector("#btnToClick");
  btnToClick.addEventListener("click", (e) => {
    console.log(e);
  });

  //4.2
  const focusInput = document.querySelector("input.focus");

  focusInput.addEventListener("focus", (e) => {
    console.log(e);
  });

  //4.3
  const valueInput = document.querySelector("input.value");

  valueInput.addEventListener("input", (e) => {
    console.log(e);
  });

  //4.4
  const body = document.querySelector("body");
  const albumsUl = document.createElement("ul");
  const albums = [
    "De Mysteriis Dom Sathanas",
    "Reign of Blood",
    "Ride the Lightning",
    "Painkiller",
    "Iron Fist",
  ];

  albums.forEach((album) => {
    const li = document.createElement("li");
    li.innerText = album;
    albumsUl.append(li);
  });

  body.appendChild(albumsUl);
});

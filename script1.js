//exercice1
let div = document.querySelector("#changeColorDiv");
let changeColorBtn = document.querySelector("#changeColorBtn");
let colors = ["blue", "red", "yellow", "green"];
let i = 0;

changeColorBtn.addEventListener("click", function () {
  div.style.backgroundColor = colors[i];
  i++;
  if (i >= colors.length) {
    i = 0;
  }
});

//exercice 2
let text = document.querySelector("#appearingText");
let maskBtn = document.querySelector("#maskBtn");

maskBtn.addEventListener("click", function () {
  if (maskBtn.textContent === "Mask") {
    text.style.display = "none";
    maskBtn.textContent = "Afficher";
  } else {
    text.style.display = "block";
    maskBtn.textContent = "Mask";
  }
});

//exercice 3
let form = document.querySelector("#form1");
let submitBtn = document.querySelector("#submitBtn1");
let msgForm1 = document.querySelector("#msgForm1");

form.addEventListener("submit", function (e) {
  let name = document.querySelector("#name").value;
  let email = document.querySelector("#email").value;
  e.preventDefault();
  if (name === "" || email === "") {
    msgForm1.textContent = "Les deux champs sont obligatoires!";
    return;
  }
  if (!email.includes("@")) {
    msgForm1.textContent = "Email invalide!";
    return;
  }
  msgForm1.textContent = "Formulaire soumis!";
});

//exercice 4
let opererBtn = document.querySelector("#operer");
let result = document.querySelector("#result");

opererBtn.addEventListener("click", function () {
  let number1 = Number(document.querySelector("#nb1").value);
  let number2 = Number(document.querySelector("#nb2").value);
  let operation = document.querySelector("#operation").value;

  if (operation === "addition") {
    result.textContent = number1 + number2;
  } else if (operation === "soustraction") {
    result.textContent = number1 - number2;
  } else if (operation === "multiplication") {
    result.textContent = number1 * number2;
  } else if (operation === "division") {
    if (number1 === 0 && number2 === 0) {
      result.textContent = "Indefini";
    } else if (number2 === 0) {
      result.textContent = "Impossible de diviser par 0";
    } else {
      result.textContent = number1 / number2;
    }
  }
});

//exercice 5
let operationEnCours = false;

let btn0 = document.querySelector("#btn0");
let btn1 = document.querySelector("#btn1");
let btn2 = document.querySelector("#btn2");
let btn3 = document.querySelector("#btn3");
let btn4 = document.querySelector("#btn4");
let btn5 = document.querySelector("#btn5");
let btn6 = document.querySelector("#btn6");
let btn7 = document.querySelector("#btn7");
let btn8 = document.querySelector("#btn8");
let btn9 = document.querySelector("#btn9");

let btnAdd = document.querySelector("#btnAddition");
let btnSub = document.querySelector("#sub");
let btnMul = document.querySelector("#mul");
let btnDiv = document.querySelector("#div");
let btnMod = document.querySelector("#mod");
let btnEqual = document.querySelector("#equal");

let btnC = document.querySelector("#btnC");
let btnAC = document.querySelector("#btnAC");
let deleteBtn = document.querySelector("#del");

let virgule = document.querySelector("#virgule");

let editText = document.querySelector("#editText");
let textText = document.querySelector("#textText");

btn1.addEventListener("click", function () {
  if (editText.textContent == "0") {
    editText.textContent = "1";
  } else {
    editText.textContent = editText.textContent + "1";
  }
});
btn2.addEventListener("click", function () {
  if (editText.textContent == "0") {
    editText.textContent = "2";
  } else {
    editText.textContent = editText.textContent + "2";
  }
});
btn3.addEventListener("click", function () {
  if (editText.textContent == "0") {
    editText.textContent = "3";
  } else {
    editText.textContent = editText.textContent + "3";
  }
});
btn4.addEventListener("click", function () {
  if (editText.textContent == "0") {
    editText.textContent = "4";
  } else {
    editText.textContent = editText.textContent + "4";
  }
});
btn5.addEventListener("click", function () {
  if (editText.textContent == "0") {
    editText.textContent = "5";
  } else {
    editText.textContent = editText.textContent + "5";
  }
});
btn6.addEventListener("click", function () {
  if (editText.textContent == "0") {
    editText.textContent = "6";
  } else {
    editText.textContent = editText.textContent + "6";
  }
});
btn7.addEventListener("click", function () {
  if (editText.textContent == "0") {
    editText.textContent = "7";
  } else {
    editText.textContent = editText.textContent + "7";
  }
});
btn8.addEventListener("click", function () {
  if (editText.textContent == "0") {
    editText.textContent = "8";
  } else {
    editText.textContent = editText.textContent + "8";
  }
});
btn9.addEventListener("click", function () {
  if (editText.textContent == "0") {
    editText.textContent = "9";
  } else {
    editText.textContent = editText.textContent + "9";
  }
});
btn0.addEventListener("click", function () {
  if (editText.textContent == "0") {
    editText.textContent = "0";
  } else {
    editText.textContent = editText.textContent + "0";
  }
});
virgule.addEventListener("click", function () {
  if (!editText.textContent.includes(".")) {
    editText.textContent = editText.textContent + ".";
  }
});

btnAdd.addEventListener("click", function () {
  if (operationEnCours === false) {
    textText.textContent = editText.textContent + "+";
    editText.textContent = "0";
    operationEnCours = true;
  }
});
btnSub.addEventListener("click", function () {
  if (operationEnCours === false) {
    textText.textContent = editText.textContent + "-";
    editText.textContent = "0";
    operationEnCours = true;
  }
});
btnMul.addEventListener("click", function () {
  if (operationEnCours === false) {
    textText.textContent = editText.textContent + "*";
    editText.textContent = "0";
    operationEnCours = true;
  }
});
btnMod.addEventListener("click", function () {
  if (operationEnCours === false) {
    textText.textContent = editText.textContent + "%";
    editText.textContent = "0";
    operationEnCours = true;
  }
});
btnDiv.addEventListener("click", function () {
  if (operationEnCours === false) {
    textText.textContent = editText.textContent + "/";
    editText.textContent = "0";
    operationEnCours = true;
  }
});

btnEqual.addEventListener("click", function () {
  let number1 = Number(
    textText.textContent.slice(0, textText.textContent.length - 1)
  );
  let number2 = Number(editText.textContent);
  let operation = textText.textContent.slice(textText.textContent.length - 1);

  let result = 0;

  textText.textContent = textText.textContent + editText.textContent;
  switch (operation) {
    case "+":
      result = number1 + number2;
      break;
    case "-":
      result = number1 - number2;
      break;
    case "*":
      result = number1 * number2;
      break;
    case "/":
      result = number1 / number2;
      break;
    case "%":
      result = number1 % number2;
  }
  editText.textContent = result.toString();
  operationEnCours = false;
});

btnAC.addEventListener("click", function () {
  textText.textContent = "0";
  editText.textContent = "0";
});
btnC.addEventListener("click", function () {
  editText.textContent = "0";
});
deleteBtn.addEventListener("click", function () {
  if (editText.textContent.length > 1) {
    editText.textContent = editText.textContent.slice(
      0,
      editText.textContent.length - 1
    );
  } else {
    editText.textContent = "0";
  }
});

//exercice 6
let prevBtn = document.querySelector("#previous");
let nextBtn = document.querySelector("#next");
let image = document.querySelector("#image");
let carouselImg = [
  "carousel/img2.png",
  "carousel/img3.png",
  "carousel/img4.png",
  "carousel/img5.png",
  "carousel/img1.png",
];
let index = 0;
nextBtn.addEventListener("click", function () {
  index++;
  if (index >= carouselImg.length) {
    index = 0;
  }
  image.src = carouselImg[index];
});
prevBtn.addEventListener("click", function () {
  index--;
  if (index < 0) {
    index = carouselImg.length - 1;
  }
  image.src = carouselImg[index];
});

//exercice7
function toggleMenu() {
  document.getElementById("myDropdown").classList.toggle("show");
}

window.onclick = function (event) {
  if (!event.target.matches(".dropbtn")) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    for (var i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains("show")) {
        openDropdown.classList.remove("show");
      }
    }
  }
};

// exercice 8
const affichage = document.getElementById("chrono");
let secondes = 0;

setInterval(function () {
  secondes++;
  affichage.innerText = "Temps écoulé : " + secondes + " secondes";
}, 1000);

//exercice 9
const boite = document.getElementById("maBoite");

boite.addEventListener("mouseover", function () {
  boite.style.backgroundColor = "#3498db";
});

boite.addEventListener("mouseout", function () {
  boite.style.backgroundColor = "pink";
});

// exercice 10
function ajouterTache() {
  const input = document.getElementById("tacheInput");
  const texteTache = input.value;

  if (texteTache === "") {
    alert("Vous devez écrire quelque chose !");
    return;
  }

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.innerText = texteTache;

  span.onclick = function () {
    li.classList.toggle("checked");
  };

  const boutonSuppr = document.createElement("button");
  boutonSuppr.innerText = "X";
  boutonSuppr.className = "btn-delete";

  boutonSuppr.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(boutonSuppr);
  document.getElementById("maListe").appendChild(li);
  input.value = "";
}

// exercice 11
const modal = document.getElementById("maModale");
const btnOuvrir = document.getElementById("btnOuvrir");
const btnFermer = document.getElementById("btnFermer");
const croix = document.querySelector(".close-cross");

btnOuvrir.onclick = function () {
  modal.style.display = "block";
};

btnFermer.onclick = function () {
  modal.style.display = "none";
};

croix.onclick = function () {
  modal.style.display = "none";
};

window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

// exercice 12
const inputSearch = document.getElementById("barreRecherche");

inputSearch.addEventListener("keyup", function () {
  const filtre = inputSearch.value.toLowerCase();
  const liste = document.getElementById("listeProduits");
  const elements = liste.getElementsByTagName("li");

  for (let i = 0; i < elements.length; i++) {
    let li = elements[i];
    let texte = li.textContent || li.innerText;

    if (texte.toLowerCase().indexOf(filtre) > -1) {
      li.style.display = "";
    } else {
      li.style.display = "none";
    }
  }
});

// exercice 13
function adapterLayout() {
  const largeurEcran = window.innerWidth;
  const conteneur = document.getElementById("monConteneur");

  if (largeurEcran < 600) {
    conteneur.classList.remove("mode-desktop");
    conteneur.classList.add("mode-mobile");
    console.log("Mode Mobile activé");
  } else {
    conteneur.classList.remove("mode-mobile");
    conteneur.classList.add("mode-desktop");
    console.log("Mode Desktop activé");
  }
}

window.addEventListener("resize", adapterLayout);
adapterLayout();

//exercice 14
let estEnCours = false;

function bougerBarre() {
  if (estEnCours) return;

  estEnCours = true;
  const element = document.getElementById("maBarre");
  let largeur = 1;

  const id = setInterval(frame, 10);

  function frame() {
    if (largeur >= 100) {
      clearInterval(id);
      estEnCours = false;
      element.innerText = "Terminé !";
    } else {
      largeur++;
      element.style.width = largeur + "%";
      element.innerText = largeur + "%";
    }
  }
}

//exercice 15
function commencerGlisser(event) {
  event.dataTransfer.setData("text", event.target.id);
}

function autoriserDepot(event) {
  event.preventDefault();
}

function deposer(event) {
  event.preventDefault();
  var data = event.dataTransfer.getData("text");
  var elementDeplace = document.getElementById(data);

  if (event.target.classList.contains("box-containerEx14")) {
    event.target.appendChild(elementDeplace);
  } else {
    event.target.closest(".box-containerEx14").appendChild(elementDeplace);
  }
}

//exercice 16 - Theme Toggle (appliqué uniquement à la section)
// Variable en mémoire pour stocker la préférence pendant la session
let currentTheme = "light";

const themeToggleBtn = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");
const exercice16Section = document.getElementById("exercice16");

// Fonction pour appliquer le thème UNIQUEMENT à la section
function applyTheme(theme) {
  if (theme === "dark") {
    exercice16Section.classList.add("dark-theme");
    themeIcon.textContent = "☀️";
    themeText.textContent = "Mode Clair";
    currentTheme = "dark";
  } else {
    exercice16Section.classList.remove("dark-theme");
    themeIcon.textContent = "🌙";
    themeText.textContent = "Mode Sombre";
    currentTheme = "light";
  }
}

// Toggle le thème au clic
themeToggleBtn.addEventListener("click", function () {
  const newTheme = currentTheme === "light" ? "dark" : "light";
  applyTheme(newTheme);
});

// Initialiser avec le thème clair au chargement
applyTheme("light");

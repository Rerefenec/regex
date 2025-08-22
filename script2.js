// window.addEventListener("DOMContentLoaded", () => {
//   const input = document.querySelector("#regex-input");

//   input.addEventListener("input", () => {
//     const text = input.value;
//     console.log(text); // Affiche la valeur à chaque frappe
//     console.log("bouh");
//   });
// });

  let monTexte = ""; // variable accessible partout

  window.addEventListener("DOMContentLoaded", () => {
    const input = document.querySelector("#regex-input");

    input.addEventListener("input", () => {
      monTexte = input.value;
      console.log("Texte mis à jour :", monTexte);

      // Ici tu peux appeler une fonction ou déclencher une action
      faireQuelqueChoseAvec(monTexte);
    });
  });

  function faireQuelqueChoseAvec(texte) {
    console.log("Texte reçu dans la fonction :", texte);
    // Tu peux utiliser `texte` ici
  }
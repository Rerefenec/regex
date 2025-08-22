

//   let password= ""; // variable accessible partout

  window.addEventListener("DOMContentLoaded", () => {
    const input = document.querySelector("#regex-input");

    input.addEventListener("input", () => {
      password = input.value;
      console.log("Texte mis à jour :", password);

      // Ici je peux appeler une fonction ou déclencher une action
        regex(password);
    });
  });


function regex(password) {
    if (password.length < 8) {
        console.log("Chaîne trop courte");
        return; // On arrête ici
    }
    else {
    const tableau = stringToFrame(password);
    console.log("tableau", tableau);
     verifCanva(tableau)
    }
}
//transforme la string en tableau
function stringToFrame(password) {
    const canva = password.split("");
    for (let i = 0; i < canva.length; i++) {
        canva[i] = canva[i].charCodeAt(0);//donne le numéro d'un caractère
    }
    return canva;
}

function verifCanva(tableau){
    const isNumber =((elem) =>  elem >47 && elem <58  ); //verifie si on a affaire à un nombre en fonction de son numero de caractère
    const isMajuscule =((elem) =>  elem >64 && elem <91 ); //verifie si on a affaire à une majuscule
    const isMinuscule =((elem)=> elem  >96  && elem <123);  //verifie si on a affaire a une minuscule
    const specialChar = ((elem) => elem >32 && elem <48 ) || ((elem) => elem >57 && elem <65 )  || ((elem) => elem >90 && elem <97 ) || ((elem) => elem >122 && elem <127 ); //caractères speciaux
    if( (tableau.some(isNumber) ===true )  && (tableau.some(isMajuscule) ===true ) && (tableau.some(isMinuscule) ===true ) && (tableau.some(specialChar) ===true ) ) {
        console.log("mot de passe correcte");
        const input = document.querySelector("#regex-input");
        input.style.color="green";
        input.style.borderColor="green";

    }
    else {
        console.log("mot de passe incorrecte" )
    }
}

// pour connaitre le code numérique d'un caractère on peut faire console.log ("@".charCodeAt(0))  // renvoie 64 ou console.log("@".codePointAt(0)); // 64

// console.log(array.some(isNumber));//return true ou false

// regex("abc123");         
// regex("Rena@333kk"); 

function substrat(name){
    for (let i=0; i<name.length; i++){
        console.log("substrat",name.substr(i,1),name.charCodeAt(i))
    }
}
   
// substrat("ren123")
// substrat("@")
// console.log ("@".charCodeAt(0)) 



  
      




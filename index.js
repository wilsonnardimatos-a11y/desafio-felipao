let nivel = 10500;
let nome = "Wil";
let itemClassificador;

     if (nivel < 1000) {
    itemClassificador = "Ferro";
 
  } else if (nivel < 2000){
      itemClassificador = "Bronze";
 
  } else if (nivel < 5000) {
  itemClassificador = "Prata";

  } else if (nivel < 7000) {
  itemClassificador = "Ouro";

  } else if (nivel < 8000) {
  itemClassificador = "Platina";

  } else if (nivel < 9000) {
  itemClassificador = "Ascendente";

  } else if (nivel < 10000) {
  itemClassificador = "Imortal";

  } else {
  itemClassificador = "Radiante";

  }
  console.log ("O Herói de nome " + nome + " está no nível de " + itemClassificador)
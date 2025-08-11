 // variables iniciales desactivadas
 /*let titulo = document.querySelector ("h1");
 titulo.innerHTML = "Juego del número secreto"; */     //para reducir el codigo desactivamos las variable
                                                    // aplicamos la funtion asignartextoelemento, que se encargara de resumir el codigo 
                                                        //activamos los textos dando los parametros en h1 y p
 /*let parrafo = document.querySelector ("p");
 parrafo.innerHTML = "Indica un número entre el 1 al 10";*/


//Variables activas
let numeroSecreto = 0;
let intentos = 0;
let listaNumeroSorteado =[];
let numeroMaximo = 10;

console.log (numeroSecreto); 

// Desde aqui el orden va con las funciones
 function asignarTextoElemento (elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML. innerHTML = texto;
    return;

 }


 /*function intentoDeUsuario() {     // se emplea para activar el boton del juego y dar el alerta
    alert ("Clic desde el botón")         //Desativamos esta función y activamos la funcion de verificarUsuario
 }  */


function verificarIntento() {                  //permite activar y verificar los números que pone el usuario 
   let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);   //se le adiciona el parseint, para que el formato en los numeros de usuario y secreto se "número"
  /* console.log(typeof(numeroSecreto)); //permite saber si el resultado es string o número en este caso para número secreto
   console.log(numeroSecreto);  //Permite visualizar en la consola del navegador el numero random secreto
   console.log(typeof(numeroUsuario));    //permite saber si el resultado es string o número en este caso para número del usuario
   console.log(numeroUsuario);  //permite visualizar en la consola del navegador el numero que el usuario marca
   console.log(numeroUsuario===numeroSecreto);  //permite visualizar y hacer la comparacion en la consola del navegador del numero secreto y el del usuario*/
   if (numeroUsuario === numeroSecreto) {
      asignarTextoElemento ("p", `Acertaste el número en ${intentos} ${(intentos === 1) ? "vez" : "veces"}`); //se repite para cambiar en la pantalla el texto que aparece en el parrafo a medida que se juega.
      document.getElementById ("reiniciar").removeAttribute("disabled");  // se emplea para activar el boton de reiniciar juego, siempre que este ya haya finalizado.
   } else
      if(numeroUsuario > numeroSecreto) {
         asignarTextoElemento ("p", "El número secreto es menor");
      } else{
            asignarTextoElemento ("p", "El número secreto es mayor");
         }
      intentos++;
      limpiarCaja ();
         
   return;
}


/*function limpiarCaja() {                                      // primera forma para que se limpie automaticamente la caja donde se pone el número
   let valorCaja = document.querySelector("#valorUsuario");
   valorCaja.value= "";
}*/

function limpiarCaja() {                                      // Segunda forma para que se limpie automaticamente la caja donde se pone el número
document.querySelector("#valorUsuario"). value = "";
}

 function generarNumeroSecreto() {
   // return Math.floor(Math.random()*10) +1; 
   let numeroGenerado = Math.floor(Math.random()*numeroMaximo) +1; 

   console.log (numeroGenerado);
   console.log (listaNumeroSorteado);
 
   //si el numero sortedo esta en la lista y es igual al número maximo
   if (listaNumeroSorteado.length == numeroMaximo) {
         asignarTextoElemento ("p", "Ya se sortearón todos los números posibles");
      }else{
      if (listaNumeroSorteado.includes(numeroGenerado)) {
         return generarNumeroSecreto();
      }else {
         listaNumeroSorteado.push(numeroGenerado);
         return numeroGenerado;
      }
    }
}

 function condicionesIniciales(){
asignarTextoElemento("h1", "Juego del número secreto");
asignarTextoElemento ("p", `Indica un número entre el 1 al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto ();
intentos = 1;
 }


 function reiniciarJuego() {
   // limpiar caja
   limpiarCaja();
   //Indicar mensaje de intervalo de número
   // Generar el número aleatorio
   //Inicializar el número de intentos
   condicionesIniciales();
   //Deshabilitar el botón durante el juego
   document.querySelector("#reiniciar").setAttribute("disabled", "true");

 }

 condicionesIniciales();

 // Texto para relacionar la funcion de asignartextoelemento
/* asignarTextoElemento ("h1", "Juego del número secreto");
 asignarTextoElemento ("p", "Indica un número entre el 1 al 10");*/
 
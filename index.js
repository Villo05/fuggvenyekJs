import { afasArakFor, afasArakWhile, termekKiir } from "./fuggvenyek.js";



let arLista=[12344, 2345.3456,4567,5678];
const afa = 0.27;

let eredmeny= afasArakFor(arLista);
console.log(eredmeny);

/* hozz létre egy terméknév listást, terméknevekel. írj függvényt, ami megjelenití a termékeket az "uzenet" HTML elemben */

let termekLista=["cipő", "polo", "nadrág"]
let uzenetElem = document.getElementById("uzenet");

termekKiir(termekLista,uzenetElem);
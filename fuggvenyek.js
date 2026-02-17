

/* let, cont, var - ezzel dekraláljuk a változókat, nincsenek típusok hatókrt jelölnek ki
 */

const afa = 0.27;

let a = 2; //Number
let b = "3"; // String

let osszeg = Number(a) + Number(b);

console.log(osszeg);
let hanyados = a / b;
console.log(hanyados);

let fizetekEAfat=false;
let ar=1234;

/*  ha fizek áfát, akkor az áfás ár5a írja ki, ha nem fizetek, akkor áfátlan árat*/

if (fizetekEAfat){
    console.log(ar+ar*afa);
}else{
    console.log(ar);
}
/* összehasonlító operátor ===, mert azt a típust is ellenőrzi*/
if (2=="2"){
    console.log(true);
}else{
    console.log(false);
}






export function afasArakWhile(){
let index=0;
while (index<arLista.length){
    console.log(arLista[index]+arLista[index]*afa)
    index++;
}
}

export function afasArakFor(arLista){
    let afasArLista=[];
    for (let index=0; index<arLista.length; index++){
    afasArLista.push(arLista[index]+arLista[index]*afa);

    }
    return arLista
}

export function kiir(){
    let uzenetElem = document.getElementById("uezenet"); //típusa htmlDom elem
    console.log(typeof uzenetElem);
    uzenetElem.innerHTML = "<h1>Hurrá újra havazik!</h1>";
}

export function termekKiir(termekLista, szuloElem){
    let tartalom ="<ul>";
    
    for (let i=0; i<termekLista.length; i++){
        tartalom += "<li>" + termekLista[i] + "</li>";
        
    }
    tartalom += "</ul>";
    console.log(tartalom);
    szuloElem.innerHTML = tartalom;
}


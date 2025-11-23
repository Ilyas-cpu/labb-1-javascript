
// Uppgfit 2 variabler och scope



{
    // var, let och const deklareras i detta block
    var varTal = 1;       // Ignorera block finns i och utanför blocket
    let letTal = 2;      //  Blockscope finns bara här
    const constTal =3;   //  Också blockscope

    console.log("U2 - Inuti blocket:",varTal, letTal, constTal);
}

console.log("U2 - Före blocket: Koden har startat.");

// letTal och constTal funkar inte här 
console.log("U2 - Efter bocket, varTal:", varTal);


/* Reflektion uppgift 2
var, let och const beter sig på olika sätt när det gäller scope. var är inte blockscope 
så det går att använda både i och utanför blocket. let och const är blockscope och finns bara i blocket de har skapats i
därför fungerar varTal efter blocket men letTal och constTal gör inte det */




//  Uppgift 3 Jämföresler och värden 


// '3' == 3 gör typkonveteringen true
console.log("U3 - '3' == 3:", '3' ==3);

// '3' == 3 jämför både värde och typ
console.log("U3 - '3' === 3:", '3' === 3);

// NaN === NaN" alltid falskt detta är ett speciellt värde
console.log("U3 - NaN === NaN", NaN === NaN);

// Null och undefined är lika med == men inte med ===
console.log("U3 - null == undefined:", null == undefined);
console.log("U3 - null === undefined:", null === undefined);

// Undefined är falsy så ternary väljer falsy
let resultUndefined = undefined ? "truthy" : "falsy";
console.log("U3 - ÄR undefined truthy eller falsy?:", resultUndefined);


/* Reflektion uppgfit 3
"==" jämför värden och kan ändra typen automatiskt därför är "3" == 3 true.
'===' jämför värde och typ därför är "3" === 3 false. NaN är ett speciellt värde som är aldrig lika med sig själv.
Null och undefined är lika med == men inte med ===. Undefined räknas som falsy och när ternarny operatören testar värdet väljer
den därför delen efter : och då blir resultatet falsy */



// Uppgift 4 Funktioner och scope

let name = "Ilyas";   // Global variabel
console.log("U4 - Globalt name i början:", name);

function greet(name) {
    // Name gömmer global name
    return "Hej " + name;
}

// Anropar funktionen 
console.log ("U4 - greet ('Karl'):", greet ("Karl"));

function showLocalName () {
    let name = "Sara";
    console.log("U4 - Inuti showLocalName, name:", name);
}

showLocalName(); // Kör funktionen

function updateGlobalName(newName) {

    name = newName;
    console.log("U4 - Inuti updateGlobalName, name:", name);
}

// Ändrar global name till Lisa
updateGlobalName("Lisa");

console.log("U4 - Globalt name efter updateGlobalName:", name);



/* Reflektion uppgift 4
En parameter i en funktion t.ex name i greet påverkat inte det globala värdet med samma namn. 
Variabler som deklareras med let i en funktion är lokala och syns bara där. Den globala variabeln name kan dock fortfarande ändras 
om man skriv till den direkt i en funktion. */

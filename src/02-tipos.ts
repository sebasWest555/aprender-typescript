// definir variables. solo se usa let y const

let nombreC = "sebas west";

/*
lo que no se puedes hacer:
    nombre = 14;
    nombre = true;

    o sea cambiar de tipo va
*/

console.log(nombreC);
console.log(typeof nombreC);

//string

let pais: string = "puro pinche mexico we";

//number

let numbero: number = 53845

//boolean

let va: boolean = true;
let vas: string | number = "dwdwdwes";

//any

let anais: any = "te huele?"

console.log(anais);
console.log(typeof anais);

//arrays

let lenguajes: string[] = ["sexo", "esxo", "oxes"];

let decades: Array<number> = [23,43,54];
let horchata: Array<number | boolean > = [23,43,54,true];

//tipos especiales

let sindefinir: undefined = undefined;

let nnula: null;

//tipos presonalizado

type alfanunmerico = string | number;

let nombreYedad : alfanunmerico = 23;



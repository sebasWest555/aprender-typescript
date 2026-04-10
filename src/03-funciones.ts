function getnombre(mynombre: string= "sebas"){
    return "mi nombre es " + mynombre;
}

console.log(getnombre("sebas WEST"));

let mifuncion = (parametro: string): number =>{

    return parseInt(parametro);
}

mifuncion("11");
//decorador basico y decoradores con parametros

function DecoradorTurbo(target: Function){
    
    console.log("el coche tiene turbo weeeee", target.name);

}

function DecoradorConMensaje(mensaje: string){

    return function(target: any){
        console.log(`mi ${target.name} te manda este mensaje: ${mensaje}`);
    }
}

function AgregarMEtodo(target: any){
    target.prototype.acelerar = function(){
        console.log("acelerado desde otro metodo en un decorador");
    }
}

interface Coche{
    acelerar: () => void;
}

@AgregarMEtodo
class Coche{
    constructor(){
        console.log("el coche esta a toda maquina chaval");
    }
}

let micoche = new Coche();
micoche.acelerar()


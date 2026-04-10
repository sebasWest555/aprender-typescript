"use strict";
//decorador basico y decoradores con parametros
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function DecoradorTurbo(target) {
    console.log("el coche tiene turbo weeeee", target.name);
}
function DecoradorConMensaje(mensaje) {
    return function (target) {
        console.log(`mi ${target.name} te manda este mensaje: ${mensaje}`);
    };
}
function AgregarMEtodo(target) {
    target.prototype.acelerar = function () {
        console.log("acelerado desde otro metodo en un decorador");
    };
}
let Coche = class Coche {
    constructor() {
        console.log("el coche esta a toda maquina chaval");
    }
};
Coche = __decorate([
    AgregarMEtodo
], Coche);
let micoche = new Coche();
micoche.acelerar();
//# sourceMappingURL=05-decoradores.js.map
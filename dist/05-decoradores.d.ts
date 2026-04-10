declare function DecoradorTurbo(target: Function): void;
declare function DecoradorConMensaje(mensaje: string): (target: any) => void;
declare function AgregarMEtodo(target: any): void;
interface Coche {
    acelerar: () => void;
}
declare class Coche {
    constructor();
}
declare let micoche: Coche;
//# sourceMappingURL=05-decoradores.d.ts.map
export interface IntervencionModel{
    id:number,
    fechaHora: string,
    motivo: string,
    observacion: string,
    idTipoIntervencion: TipoIntervencionModal
    idEquipo: EquipoModel,
    idUsuario: UsuarioModel,
    estado: string

}
export interface TipoIntervencionModal{
    map(arg0: (tipo: TipoIntervencionModal) => import("react").JSX.Element): import("react").ReactNode;
    id: number,
    nombreTipo: string,
    estado: string
}

export interface PerfilModel {
    id: number;
    activa: boolean;
    nombrePerfil: string;
}

export interface ExtendedUser {
    token: string | null;
    id: string | null;
    nombreUsuario: string | null;
    nombre: string | null;
    mailPersonal: string | null;
    idPerfil: string | null;
    error?: string | null;
}

  // Extiende las interfaces de NextAuth
declare module 'next-auth' {
    interface Session {
       user: ExtendedUser;
    }

    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface User extends ExtendedUser {}
}

  export interface Token {
    id: string;
    nombreUsuario: string;
    nombre: string;
    mailPersonal: string;
    idPerfil: string;
  }

export  interface UsuarioModel {
    id: number;
    nombre: string;
    apellido: string;
    documento: string;
    nombreUsuario: string;
    fechaNacimiento: string;
    contrasena: string;
    telefono: string;
    mailPersonal: string;
    idPerfil: number;
    estado: EstadoUsuario
    deleteUser?: (id:number)=>void;
    activateUser?: (id: number) => void;
}


export enum EstadoUsuario {
    SIN_VALIDAR = 'SIN_VALIDAR',
    VALIDO = 'VALIDO',
    ELIMINADO = 'ELIMINADO',
  }

  //Equipo
export interface EquipoModel {
    cantMesesGarantia:number,
    estado:string,
    fechaAdquisicion:number,
    id: number,
    idModelo:ModeloModel,
    idMarca:MarcaModel,
    idPais:PaisModel,
    idProveedor:ProveedorModel,
    idTipoEquipo:TipoEquipoModel,
    idUbicacion:UbicacionModel,
    idetificacionInterna:string,
    nombreEquipo:string,
    numeroSerie:number,
    imagen:Blob
}


export interface BajaEquipo{
    razon:string,
    fecha:Date,
    comentario:string,
    idUsuario: UsuarioModel,
    idEquipo: EquipoModel
}

export interface UbicacionModel {
    id:number
    nombreUbicacion:string
    cama:string
    piso:number
    numero:number
    sector:string
    estado:string
    idInstitucion:InstitucionModel
}
export interface InstitucionModel{
    id:number;
    nombreInstitucion:string;
}

export interface ModeloModel{
    id:number;
    nombreModelo:string;
    idMarca:MarcaModel;
}

export interface MarcaModel{
    id:number;
    nombreMarca:string;
}

export interface PaisModel{
    id:number;
    nombrePais:string;
}

export interface ProveedorModel {
    id:number;
    nombreProveedor:string;
}

export interface TipoEquipoModel {
    id:number;
    nombreTipo:string;
}


export interface MovimientoModel {
    id: number;
    idUbicacion:UbicacionModel;
    idEquipo: EquipoModel;
    idUsuario: UsuarioModel;
    fechaSalida: string;
    observaciones: string;
}
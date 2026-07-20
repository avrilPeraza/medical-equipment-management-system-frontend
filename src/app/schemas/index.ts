import * as z from "zod"
import {validarCedulaUruguaya}  from '@/app/utils/validation'

export const LoginSchema = z.object({
    email: z.string().email({
        message: "Este campo es obligatorio."
    }),
    password: z.string().min(1, {
        message: "Este campo es obligatorio."
    } )
});


//Aca se hace la validación de los datos del usuarios al registrar
export const RegistreSchema = z.object({
    name: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    } ),
    lastName: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    } ),
    document: z
    .string()
    .min(8, {
        message: "Ingrese un número de documento válido."
    })
        .max(8, {
        message: "Ingrese un número de documento válido."
    })
    .refine((value) => validarCedulaUruguaya(value), {
        message: "Ingrese un número de documento válido."
    }),
    date: z.string().min(1, {
        message: "Este campo es obligatorio."
    }),
    email: z.string().email({
        message: "Por favor, ingrese una dirección de correo electrónico válida."
    }).min(1, {
        message: "Este campo es obligatorio."
    }),
    phone: z.string().min(9, "El teléfono debe tener al menos 8 caracteres").max(9, {
        message: "Por favor, ingrese un teléfono válido."
    }),
    password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres").regex(
        /^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+)$/,
        "La contraseña debe contener al menos una letra y un número"
    ),
    confirmPassword: z.string().min(8, "La contraseña debe tener al menos 8 caracteres")
    .regex(/^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+)$/,
        "La contraseña debe contener al menos una letra y un número"
    ),
    idPerfil: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
});


//Aca se hace la validación de los datos del usuarios al editar
export const UpdateSchema = z.object({
    nombre: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    } ),
    apellido: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    } ),
    nombreUsuario: z.string(),
    documento: z
    .string()
    .min(8, {
        message: "Ingrese un número de documento válido."
    })
        .max(8, {
        message: "Ingrese un número de documento válido."
    })
    .refine((value) => validarCedulaUruguaya(value), {
        message: "Ingrese un número de documento válido."
    }),
    fechaNacimiento: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
    mailPersonal: z.string().email({
        message: "Por favor, ingrese una dirección de correo electrónico válida."
    }).min(1, {
        message: "Este campo es obligatorio."
    }),
    telefono: z.string().min(9).max(9, {
        message: "Por favor, ingrese un teléfono válido."
    }),
    contrasena: z.string(),
    idPerfil: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
    estado: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
});


export const UpdatePasswordSchema = z.object({ 
    contrasena: z.string().min(8, "La contraseña debe tener al menos 8 caracteres").regex(
        /^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+)$/,
        "La contraseña debe contener al menos una letra y un número"
    ),
    contrasenaNueva: z.string().min(8, "La contraseña debe tener al menos 8 caracteres").regex(
        /^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+)$/,
        "La contraseña debe contener al menos una letra y un número"
    ),
    confirmaContrasena: z.string().min(8, "La contraseña debe tener al menos 8 caracteres").regex(
        /^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+)$/,
        "La contraseña debe contener al menos una letra y un número"
    ),
});


/*Validacion datos de ubicación*/
export const RegistroUbicacionSchema = z.object({
    numero: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    } ),
    cama: z.string(),
    nombreUbicacion: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
    piso: z.string().min(1, {message: "Este campo es obligatorio."}),
    sector: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
});

export const UbicacionSchema = z.object({
    id: z.string(),
    numero: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    } ),
    cama: z.string(),
    nombreUbicacion: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
    piso: z.string().min(1, {message: "Este campo es obligatorio."}),
    sector: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
});

export const BajaUbicacionSchema = z.object({
    ubicacion: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
    razon: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    } ),
    comentario: z.string().min(1, {
        message: "Este campo es obligatorio."
    } ),
});

export const MovimientoSchema = z.object({
    idEquipo: z.string(),    
    equipo: z.string(),
    idInterna: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
    idUbicacion: z.string(),    
    sector: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
    ubicacion: z.string() 
    .min(1, {
        message: "Este campo es obligatorio."
    }),
    numero: z.string() 
    .min(1, {
        message: "Este campo es obligatorio."
    }),
    piso: z.string() 
    .min(1, {
        message: "Este campo es obligatorio."
    }),
    cama: z.string(),
    observaciones: z.string().min(1, {
        message: "Este campo es obligatorio."
    } ),
});

export const IntervencionSchema = z.object({
    motivo: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    }),
    observacion: z.string()
    .min(1, {
        message: "Este campo es obligatorio."
    } ),
    idTipoIntervencion: z.number({
        message: "Este campo es obligatorio."
    })
});

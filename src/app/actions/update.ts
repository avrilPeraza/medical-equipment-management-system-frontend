"use client"

import * as z from "zod"
import { UpdatePasswordSchema, UpdateSchema } from "../schemas";
import { DateUtils } from "../utils/validation";

//Actualizar todos los datos
export const update = async (id: number, values: z.infer<typeof UpdateSchema>, token: string | null | undefined) => {

    const validatedFields = UpdateSchema.safeParse(values);

    if(!validatedFields.success){
        return { error: "Datos Inválidos!"};
    }

    const formattedValues = {
        ...values,
        id: id,
        idPerfil: Number(values.idPerfil),
        nombre: values.nombre,
        apellido: values.apellido,
        documento: values.documento,
        fechaNacimiento: DateUtils.formatDate(values.fechaNacimiento),
        telefono: values.telefono,
        mailPersonal: values.mailPersonal,
        estado: values.estado,
    };

    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/usuarios`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(formattedValues),
        });

        if (!response.ok) {
            const mensajeError = await response.text();
            console.log(mensajeError)
            return { error: mensajeError}
        }else{
            const mensajeExito = await response.text();
            return { success: mensajeExito}
        }

    } catch (error) {
        console.log("Error editando usuario: ", error);
    }
};

//Actualizar solo contraseña
export const updatePassword = async (id: number, values: z.infer<typeof UpdatePasswordSchema>, token: string | null | undefined) => {

    const validatedFields = UpdatePasswordSchema.safeParse(values);

    if(!validatedFields.success){
        return { error: "Campos Inválidos!"};
    }

    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/usuarios/${id}/contrasena`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
            contrasena: validatedFields.data.contrasena,
            contrasenaNueva: validatedFields.data.contrasenaNueva
            }),
        });


        if (response.ok) {
            const mensajeExito = await response.text();
            return { success: mensajeExito}
        } else {
            const mensajeError = await response.text();
            return { error: mensajeError}
        }
    
    } catch (error) {
    console.log("Error al cambiar la contraseña: ", error);
  }
};
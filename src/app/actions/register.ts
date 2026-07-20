"use client"

import * as z from "zod"
import { RegistreSchema } from "../schemas";
import { DateUtils } from "../utils/validation";

const register = async (values: z.infer<typeof RegistreSchema>) => {

    const validatedFields = RegistreSchema.safeParse(values);

    if(!validatedFields.success){
        return { error: "Campos inválidos"};
    }

    const formattedValues = {
        idPerfil: Number(values.idPerfil),
        nombre: values.name,
        apellido: values.lastName,
        documento: values.document,
        fechaNacimiento: DateUtils.formatDate(values.date),
        telefono: values.phone,
        contrasena: values.password,
        mailPersonal: values.email,
    };

    try {    
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/autenticacion/registrarUsuario`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formattedValues),
        });

        if (response.ok) {
            const mensajeExito = await response.text();
                return { success: mensajeExito}
        } else {
            const mensajeError = await response.text();
            return { error: mensajeError}
        }

    } catch (error) {
        console.log("Error creating user: ", error);
    }
};

export default register
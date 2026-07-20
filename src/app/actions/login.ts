"use server"

import * as z from "zod"
import { LoginSchema } from "../schemas";
import { signIn } from "../../../auth";
import { AuthError } from "next-auth";

export const login = async (values: z.infer<typeof LoginSchema>) => {

    const validatedFields = LoginSchema.safeParse(values);

    if(!validatedFields.success){
        return { error: "Campos inválidos"};
    }

    const { email, password } = validatedFields.data;

    const validar = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/validar`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
        mailPersonal: validatedFields.data.email,
        contrasena: validatedFields.data.password
        })
    })

    if(!validar.ok){
        const errorMessage = await validar.text();
        return {error: errorMessage}
    }

    try {
        const response = await signIn('credentials', { email, password, redirect: false });

        if(response.error){
            return { error: response.error}
        }

        return { success: "Inicio de session correcto"}

    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                default :
                    return {error: "Algo pasó!!"}
            }
        }
        throw error; 
    }
};


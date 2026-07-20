import { NextAuthConfig} from "next-auth";
import credentials from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { LoginSchema } from '@/app/schemas';

export default {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            authorization: {
                params: {
                    prompt: 'consent',
                    access_type: 'offline',
                    response_type: 'code',
                },
            },
        }),
        credentials({
            name: "credentials",
            credentials: {
                email: {label: "email", type:"email"},
                password: {label: "password", type:"password"} 
            },
            async authorize (credentials){
                try {
                    const validatedFields = LoginSchema.safeParse(credentials);

                    if (!validatedFields.success) {
                        throw new Error('Campos inválidos');
                    }

                    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/autenticacion/login`, {
                        method: 'POST',
                        headers: {'Content-Type': 'application/json'},
                        body: JSON.stringify({
                        mailPersonal: validatedFields.data.email,
                        contrasena: validatedFields.data.password
                        })
                    });

                    const user = await response.json();
                    const data = user.usuario;

                    if(response.ok && user.token){
                        return {
                            token: user.token, 
                            id: data.id,
                            nombreUsuario: data.nombreUsuario,
                            nombre: data.nombre + " " + data.apellido,
                            mailPersonal: data.mailPersonal,
                            idPerfil: data.idPerfil,
                            error: null
                        };
                    }else{
                    return null;
                    }
                } catch (error) {
                    console.error("Error en authorize:", error);
                    return null;
                }
            }
        })
    ], 
}satisfies NextAuthConfig
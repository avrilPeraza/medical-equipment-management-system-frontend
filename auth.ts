import NextAuth from 'next-auth';
import authConfig from './auth.config';

const PATH_BASE = "/api/auth"


export const {
    handlers: { GET, POST},
    auth,
    signIn,
    signOut,
} = NextAuth({
    callbacks: {
        async signIn({user, account}){
            if(account?.provider === 'google'){
                try{
                const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/autenticacion/login-google`, {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({
                        mailPersonal: user.email,
                    })
                });

                const userLogin = await response.json();
                const data = userLogin.usuario;

                if(response.ok && userLogin.token){

                    user.id = data.id;
                    user.token = userLogin.token; 
                    user.nombreUsuario = data.nombreUsuario;
                    user.nombre = data.nombre + " " + data.apellido;
                    user.mailPersonal = data.mailPersonal;
                    user.idPerfil = data.idPerfil;
                    user.error = null;

                    return true;
                }else{
                    console.error("Error en la verificación: Usuario no encontrado o inválido");
                    return false;
                }
            }catch(error){
                console.error("Error en signIn con Google:", error);
                return false;
            }
            }
            return true;
        },
        async session({ token, session }) {
        if (token.sub && session.user) {
            session.user = {
                id: token.id as string,
                nombreUsuario: token.nombreUsuario as string,
                nombre: token.nombre as string,
                email: token.mailPersonal as string,
                mailPersonal: token.mailPersonal as string,
                idPerfil: token.idPerfil as string,
                emailVerified: null,
                token: token.accessToken as string,
                error: null
            };
            session.sessionToken = token.accessToken as string;
        }
        return session;
    },
    async jwt({ token, user }) {
        if (user) {
            token.id = user.id;
            token.nombreUsuario = user.nombreUsuario;
            token.nombre = user.nombre;
            token.mailPersonal = user.mailPersonal;    
            token.idPerfil = user.idPerfil;
            token.accessToken = user.token;
        }
        return token;
    },
}, 
    secret: process.env.AUTH_SECRET,    
    basePath: PATH_BASE,
    ...authConfig,
    session: {
        strategy: "jwt"
    },
    pages:{
        signIn: '/'
    }
});


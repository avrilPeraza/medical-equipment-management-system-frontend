/**
 * Array de rutas publicas
 * No requieren autenticación
 */

export const publicRoutes = [
    "/"
];


/**
 * Array de rutas para autenticación
 * Esto redirige al usuario a la pagina principal
 */

export const authRoutes = [
    "/api/auth/login", 
    "/api/auth/register"
];

/**
 * rutas para autenticación
 * rutas que empiezan con este prefijo son de autenticación
 */

export const apiAuthPrefix = "/api/auth"

export const DEFAULT_LOGIN_REDIRECT = "/"
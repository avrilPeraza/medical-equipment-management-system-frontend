//*Esta clase obtiene los get para los select - para llenar los pages

import process from "process";


const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const fetchTipoIntervenciones = async (token: string | null | undefined) => {
    try {
        const response = await fetch(`${BACKEND_URL}/tipointervenciones/todosLosTiposIntervencion`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (response.ok) {
            const tipos = await response.json();
            return tipos;
        } else {
            console.error("Error al cargar los tipos de intervencion:", response.statusText);
            return [];
        }
    } catch (error) {
        console.error("Error fetching tipos:", error);
        return [];
    }
}

export const obtenerIntervencionPorTip = async (token: string | null | undefined) => {
    try {
        const response = await fetch(`${BACKEND_URL}/tipointervenciones/obtenerIntervencionPorTip`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (response.ok) {
            const tipos = await response.json();
            return tipos;
        } else {
            console.error("Error al cargar los tipos de intervencion:", response.statusText);
            return [];
        }
    } catch (error) {
        console.error("Error fetching tipos:", error);
        return [];
    }
}
export const fetchPerfiles = async (token: string | null | undefined) => {
    try {
        const response = await fetch(`${BACKEND_URL}/perfiles/todosLosPerfiles`, {
        method: 'GET',
         headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (response.ok) {
            const perfiles = await response.json();
            return perfiles;
        } else {
            return [];
        }
    } catch (error) {
        console.error("Error fetching profiles:", error);
        return [];
    }
}


    //Listado de usuario
export const fetchUsers = async (token: string | null | undefined) => {
    try {
        const response = await fetch(`${BACKEND_URL}/usuarios/todosLosUsuarios`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (response.ok) {
            const usuarios = await response.json();
            return usuarios;
        } else {
            console.error("Error al listar los Usuarios:", response.status, response.statusText);
            return [];
        }
    } catch (error) {
        console.error("Error fetching Usuarios:", error);
    }
};


    //Equipo
export const fetchEquipo = async(token: string | null | undefined) => {
    try {
        const response = await fetch(`${BACKEND_URL}/equipos/todosLosEquipos`,  {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
                }
        });
        if (response.ok) {
            const equipo = await response.json();
            return equipo;
        } else {
            console.error("Error al cargar los equipos:", response.statusText);
            return [];
        }
    } catch (error) {
        console.error("Error fetching equipos:", error);
        return [];
    }
}

export const fetchIdEquipo = async(id:string, token: string | null | undefined) => {
    try {
        const response = await fetch(`${BACKEND_URL}/equipos/${id}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
                }
        });
        if (response.ok) {
            const equipo = await response.json();
            return equipo;
        } else {
            console.error("Error al cargar el equipo:", response.statusText);
            return [];
        }
    } catch (error) {
        console.error("Error fetching equipo:", error);
        return [];
    }
}
    
export const fetchPaises = async (token: string | null | undefined) => {
    try {
        const response = await fetch(`${BACKEND_URL}/paises/todosLosPaises`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (response.ok) {
            const paises = await response.json();
            return paises;
        } else {
            console.error("Error al cargar los paises:", response.statusText);
            return [];
        }
    } catch (error) {
        console.error("Error fetching paises:", error);
        return [];
    }
}
    
export const fetchModelos = async (token: string | null | undefined) =>{
    try{
        const response = await fetch(`${BACKEND_URL}/modelos/todosLosModelos`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`
            }
        });
        if(response.ok){
            const modelo = await response.json()
            return modelo
        }else{
            console.error("Error al cargar los modelos:", response.statusText);
            return [];
        }
    }catch(error){
        console.error("Error fetching MODELOS:", error);
        return [];
    }
}
    
export const fetchMarcas = async (token: string | null | undefined) =>{
    try{
        const response = await fetch(`${BACKEND_URL}/marcas/todasLasMarcas`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        if(response.ok){
            const marca = await response.json()
            return marca
        }else{
            console.error("Error al cargar las marcas:", response.statusText);
            return [];
        }
    }catch(error){
        console.error("Error fetching MARCAS:", error);
        return [];
    }
}

export const fetchProveedores = async (token: string | null | undefined) =>{
    try{
        const response = await fetch(`${BACKEND_URL}/proveedores/todosLosProveedores`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if(response.ok){
            const proveedor = await response.json()
            return proveedor
        }else{
            console.error("Error al cargar los proveedores:", response.statusText);
            return [];
        }
    }catch(error){
        console.error("Error fetching PROVEEDORES:", error);
        return [];
    }
}
    
export const fetchUbicaciones = async (token: string | null | undefined) =>{
    try{
        const response = await fetch(`${BACKEND_URL}/ubicaciones/todosLasUbicaciones`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if(response.ok){
            const ubicacion = await response.json()
            return ubicacion
        }else{
            console.error("Error al cargar las ubicaciones:", response.statusText);
            return [];
        }
    }catch(error){
        console.error("Error fetching UBICACIONES:", error);
        return [];
    }
}
    
export const fetchTiposEquipos = async (token: string | null | undefined) =>{
    try{
        const response = await fetch(`${BACKEND_URL}/tiposEquipo/todosLosTiposEquipo`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if(response.ok){
            const tipoEquipo = await response.json()
            return tipoEquipo
        }else{
            console.error("Error al cargar los Tipos de Equipos:", response.statusText);
            return [];
        }
    }catch(error){
        console.error("Error fetching TIPOS DE EQUIPO:", error);
        return [];
    }
}

export const fetchUsuario = async (id:number, token: string | null | undefined) =>{
    try{
        const response = await fetch(`${BACKEND_URL}/usuarios/${id}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if(response.ok){
            const usuario = await response.json()
            return usuario
        }else{
            console.error("Error al cargar los Usuario:", response.statusText);
            return [];
        }
    }catch(error){
        console.error("Error fetching USUARIO:", error);
        return [];
    }
}

export const fetchMovimientos = async (token: string | null | undefined) =>{
    try{
        const response = await fetch(`${BACKEND_URL}/ubicaciones/todosMovimientos`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if(response.ok){
            const movimiento = await response.json()
            return movimiento
        }else{
            console.error("Error al cargar los movimiento:", response.statusText);
            return [];
        }
    }catch(error){
        console.error("Error fetching MOVIMIENTO:", error);
        return [];
    }
}

export const fetchInstitucion = async (token: string | null | undefined) =>{
    try{
        const response = await fetch(`${BACKEND_URL}/instituciones/todosLasInstituciones`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if(response.ok){
            const institucion = await response.json()
            return institucion
        }else{
            console.error("Error al cargar las instituciones:", response.statusText);
            return [];
        }
    }catch(error){
        console.error("Error fetching INSTITUCION:", error);
        return [];
    }
}



"use client"

import * as React from 'react';
import { EquipoModel, InstitucionModel, UbicacionModel, UsuarioModel} from '../types';
import { format } from 'date-fns';
import styleForm from '../styles/Tabla.module.css'
import { useEffect, useState } from 'react';
import { fetchEquipo, fetchInstitucion, fetchUbicaciones, fetchUsers } from '../services/api';
import { useCurrentUser } from '@/hooks/useCurrentUser';

const MovimientoListado = ({idEquipo, idUbicacion, idUsuario, fechaSalida, observaciones, index}: {idEquipo: EquipoModel, idUbicacion: UbicacionModel, idUsuario: UsuarioModel, fechaSalida: string, observaciones:string, index:number}) => {

    const user = useCurrentUser();
    
    const [equipos, setEquipos] = useState<EquipoModel[]>([]);
    const [ubicaciones, setUbicaciones] = useState<UbicacionModel[]>([]);
    const [usuarios, setUsuarios] = useState<UsuarioModel[]>([]);
    const [instituciones, setInstituciones] = useState<InstitucionModel[]>([]);

        useEffect(() => {
            const fetchData = async () => {
                try {
                    const [equipos, ubicaciones, usuarios, instituciones] = await Promise.all([
                        fetchEquipo(user?.token),
                        fetchUbicaciones(user?.token),
                        fetchUsers(user?.token),
                        fetchInstitucion(user?.token),
                    ]);
        
                    setEquipos(equipos);
                    setUbicaciones(ubicaciones);
                    setUsuarios(usuarios);
                    setInstituciones(instituciones);
                } catch (error) {
                    console.error("Error al obtener datos:", error);
                }
            };
        
            if (user?.token) {
                fetchData();
            }
        }, [user?.token]);

    const getInfoEquipo = (idEquipo: number) => {
        const equipo = equipos.find(equipo => equipo.id === idEquipo);
        return equipo 
        ? {nombreEquipo: equipo.nombreEquipo, idInterna: equipo.idetificacionInterna} 
        : {}
    }

    const getInfoUbicacion = (idUbicacion: number) => {
        const ubicacion = ubicaciones.find(ubi => ubi.id === idUbicacion);
        return ubicacion 
        ? {nombreUbicacion: ubicacion.nombreUbicacion, sector: ubicacion.sector, numero: ubicacion.numero, piso: ubicacion.piso, cama: ubicacion.cama, institucion: ubicacion.idInstitucion} 
        : {}
    }

    const getInfoUsuario = (idUsuario: number) => {
        const usuario = usuarios.find(usu => usu.id === idUsuario);
        return usuario 
        ? {nombreUsuario: usuario.nombre + " " + usuario.apellido} 
        : {}
    }

    const getInfoInstitucion = (idInstitucion: number) => {
        const institucion = instituciones.find(inst => inst.id === idInstitucion);
        return institucion 
        ? {nombreInstitucion: institucion.nombreInstitucion} 
        : {}
    }

    const formatDate = (date: number) => { 
        // Cambiar formato de fecha yyyy-MM-dd si hay una fecha válida
        const formattedDate = new Date(date);
    
        return format(formattedDate, 'dd/MM/yyyy');
    };

    const {nombreEquipo, idInterna} = getInfoEquipo(Number(idEquipo));
    const {nombreUbicacion, sector, numero, piso, cama, institucion} = getInfoUbicacion(Number(idUbicacion));
    const {nombreUsuario} = getInfoUsuario(Number(idUsuario))
    const {nombreInstitucion} = getInfoInstitucion(Number(institucion))


    return (
        <tr className={index % 2 === 0 ? 'bg-gray-100' : 'bg-white'}>
            <td className={styleForm.tableCellStyles}>{nombreEquipo}</td>
            <td className={styleForm.tableCellStyles}>{idInterna}</td>
            <td className={styleForm.tableCellStyles}>{nombreInstitucion}</td>
            <td className={styleForm.tableCellStyles}>{sector}</td>
            <td className={styleForm.tableCellStyles}>{nombreUbicacion}</td>
            <td className={styleForm.tableCellStyles}>{numero}</td>
            <td className={styleForm.tableCellStyles}>{piso}</td>
            <td className={styleForm.tableCellStyles}>{cama || 'N/A'}</td>
            <td className={styleForm.tableCellStyles}>{formatDate(Number(fechaSalida)) || 'N/A'}</td>
            <td className={styleForm.tableCellStyles}>{nombreUsuario}</td>
            <td className={styleForm.tableCellStyles}>{observaciones || 'N/A'}</td>
        </tr>
    );
};

export default MovimientoListado;
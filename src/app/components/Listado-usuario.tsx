import Link from "next/link";
import { EstadoUsuario, PerfilModel, UsuarioModel } from "../types";
import React, { useEffect, useState } from "react";
import { fetchPerfiles } from "../services/api";
import { Badge } from "@/components/ui/badge";
import { FaPen, FaUserLock } from "react-icons/fa";
import { format } from "date-fns";
import Image from "next/image";
import { useCurrentUser } from "@/hooks/useCurrentUser";


interface UserListProps extends UsuarioModel {
    deleteUser: (id: number) => void;
    activateUser: (id: number) => void;
    index: number;
}


const UserList: React.FC<UserListProps> = ({
    id,
    nombre,
    apellido,
    documento,
    nombreUsuario,
    estado,
    idPerfil,
    mailPersonal,
    telefono,
    fechaNacimiento,
    deleteUser,
    activateUser,
    index,
}) => {
    const user = useCurrentUser();




    const [perfiles, setPerfiles] = useState<PerfilModel[]>([]);
        useEffect(() => {
            const getPerfiles = async () => {
            const perfiles = await fetchPerfiles(user?.token);
            setPerfiles(perfiles);
        };
        getPerfiles();
    }, []);


    const getNombrePerfil = (idperfil: number) => {
        const perfil = perfiles.find(perfil => perfil.id === idperfil);
        return perfil ? perfil.nombrePerfil : "Perfil no encontrado"
    }




    let estadoUser = "";
    let color = "";
    let w = "";
    let estaEliminado;
    if(estado === EstadoUsuario.SIN_VALIDAR){
        estadoUser = "Sin Validar";
        color = 'bg-amber-600';
        w = "w-[84px]";
        estaEliminado = false;
    }else if(estado === EstadoUsuario.VALIDO){
        estadoUser = "Valido";
        color = 'bg-green-600';
        w = "w-18";
        estaEliminado = false;
    }else if(estado === EstadoUsuario.ELIMINADO){
        estadoUser = "Eliminado";
        color = 'bg-red-600';
        w = "w-18";
        estaEliminado = true;
    }




    const date = new Date(fechaNacimiento);


    const fechaFormateada = format(date, 'dd/MM/yyyy');


    return (
        <tr className={index % 2 === 0 ? 'bg-gray-100' : 'bg-white'}>
        <td className="text-sm py-2 px-4 border-b-2 border-gray-200"></td>
        <td className="text-sm py-2 px-4 border-b-2 border-gray-200">{nombre} {apellido}</td>
        <td className="text-sm py-2 px-6 border-b-2 border-gray-200"><Badge className={`${color} ${w}`}>{estadoUser}</Badge></td>
        <td className="text-sm py-2 px-4 border-b-2 border-gray-200">{documento}</td>
        <td className="text-sm py-2 px-4 border-b-2 border-gray-200">{nombreUsuario}</td>
        <td className="text-sm py-2 px-4 border-b-2 border-gray-200">{mailPersonal}</td>
        <td className="text-sm py-2 px-4 border-b-2 border-gray-200">{getNombrePerfil(idPerfil)}</td>
        <td className="text-sm py-2 px-4 border-b-2 border-gray-200">{fechaFormateada}</td>
        <td className="text-sm py-2 px-4 border-b-2 border-gray-200">{telefono}</td>
        <td className="text-sm py-2 px-4 border-b-2 border-gray-200">
            <div className="flex justify-between space-x-2">
            {estaEliminado ? (
                        <button onClick={() => activateUser(id)} className="text-green-500">
                            <Image src="/desbloquear.ico" alt="Desbloquear usuario" width={20} height={20} />
                    </button>
                    ) : (
                        <button onClick={() => deleteUser(id)} className="text-lg"><FaUserLock /></button>
                    )}
            <Link href={`/users/edit/${id}`}><FaPen /></Link>
            </div>
            </td>
        </tr>
    );
};


export default UserList;


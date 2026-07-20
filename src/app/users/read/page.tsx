"use client";


import AlertAction from "@/app/components/Alert";
import ButtonBack from "@/app/components/Button-back";
import ConfirmacionDialog from "@/app/components/Confirmar-accion";
import UserList from "@/app/components/Listado-usuario";
import { fetchPerfiles, fetchUsers } from "@/app/services/api";
import { EstadoUsuario, PerfilModel, UsuarioModel } from "@/app/types/index";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Separator } from "@radix-ui/react-separator";
import { useState, useEffect, useCallback } from "react";
import styleTable from '../../styles/Tabla.module.css'
import separator from '../../styles/Separator.module.css'
import { UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import Loading from "@/app/components/Loading";


const UserRead = () => {
    const user = useCurrentUser();
    const [users, setUsers] = useState<UsuarioModel[]>([]);
    const [filteredUsers, setFilteredUsers] = useState<UsuarioModel[]>([]);
    const [perfiles, setPerfiles] = useState<PerfilModel[]>([]);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [userIdToDelete, setUserIdToDelete] = useState<number | null>(null);
    const [userIdToActive, setUserIdToActive] = useState<number | null>(null);
    const [showSuccessAlertBaja, setShowSuccessAlertBaja] = useState<boolean>(false);
    const [showCancelAlertBaja, setShowCancelAlertBaja] = useState<boolean>(false);
    const [showSuccessAlertReactivo, setShowSuccessAlertReactivo] = useState<boolean>(false);
    const [showCancelAlertReactivo, setShowCancelAlertReactivo] = useState<boolean>(false);
    const [mensaje, setMensaje] = useState<string | null>(null);
    const [isDelete, setIsDelete] = useState<boolean>(false);


    const [paginaActual, setPaginaActual] = useState(1);
    const elementosPagina = 10;






    const [filters, setFilters] = useState({
        nombre: '',
        apellido: '',
        nombreUsuario: '',
        email: '',
        perfil: '',
        estado: ''
    });


    useEffect(() => {
        const getUsuarios = async () => {
        const usuarios = await fetchUsers(user?.token);
        setUsers(usuarios);
        setFilteredUsers(usuarios);
    };
        getUsuarios();
    }, [user?.token]);


    useEffect(() => {
        const getPerfiles = async () => {
        const perfiles = await fetchPerfiles(user?.token);
        setPerfiles(perfiles);
    };
        getPerfiles();
    }, []);


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters((prev) => ({
        ...prev,
        [name]: value
        }));
        filterUsers({...filters, [name]: value});
    };


    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filterUsers = (filters: any) => {


        if (
        !filters.nombre &&
        !filters.apellido &&
        !filters.nombreUsuario &&
        !filters.email &&
        !filters.perfil &&
        !filters.estado
        ) {
        setFilteredUsers(users);
        return;
        }


        const filtered = users.filter((user) => {
       
        if (filters.nombre && !user.nombre.toLowerCase().includes(filters.nombre.toLowerCase())) {
            return false;
        }


        if (filters.apellido && !user.apellido.toLowerCase().includes(filters.apellido.toLowerCase())) {
            return false;
        }
        if (filters.nombreUsuario && !user.nombreUsuario.toLowerCase().includes(filters.nombreUsuario.toLowerCase())) {
            return false;
        }
        if (filters.email && !user.mailPersonal.toLowerCase().includes(filters.email.toLowerCase())) {
            return false;
        }
        if (filters.perfil && user.idPerfil.toString() !== filters.perfil) {
            return false;
        }
        if (filters.estado && user.estado !== filters.estado) {
            return false;
        }
        return true;
        });


        setFilteredUsers(filtered);
    };


    const handleClearFilters = useCallback(() => {
        setFilters({
        nombre: '',
        apellido: '',
        nombreUsuario: '',
        email: '',
        perfil: '',
        estado: ''
        });
        setFilteredUsers(users)  
    }, [users]);


    const handleSiguientePagina = () => {
        if (paginaActual < Math.ceil(filteredUsers.length / elementosPagina)) {
        setPaginaActual(paginaActual + 1);
        }
    };
    const handlePaginaAnterior = () => {
        if (paginaActual > 1) {
        setPaginaActual(paginaActual - 1);
        }
    };


    const getElementosPaginaActual = () => {
        const comienzo = (paginaActual - 1) * elementosPagina;
        const fin = comienzo + elementosPagina;
        return filteredUsers.slice(comienzo, fin);
    };




    const deleteUser = async (id: number) => {
        try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/usuarios/bajarUsuario/${id}`, {
            method: 'PUT',
            headers:{
            'Authorization': `Bearer ${user?.token}`,
            }
        });
        if (response.ok) {
            const deleteUser = filteredUsers.map(user =>
            user.id === id ? {...user, estado: EstadoUsuario.ELIMINADO} : user
            );
            setUsers(deleteUser);
            setFilteredUsers(deleteUser)


       
            const mensajeSuccess = await response.text();
            setMensaje(mensajeSuccess);
            setShowSuccessAlertBaja(true); // Muestra la alerta de éxito después de actualizar el mensaje




        } else {
            console.error("Error al eliminar el usuario:", response.statusText);
        }
        } catch (error) {
        console.error("Error deleting usuario:", error);
        }
    };


    const activateUser = async (id: number) => {
        try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/usuarios/reactivarUsuario/${id}`, {
            method: 'PUT',
            headers:{
            'Authorization': `Bearer ${user?.token}`,
            }
        });
        if (response.ok) {
            const updateUser = filteredUsers.map(user =>
            user.id === id ? {...user, estado: EstadoUsuario.VALIDO} : user
            );
            setUsers(updateUser)
            setFilteredUsers(updateUser)


            const mensajeSuccess = await response.text();
            setMensaje(mensajeSuccess);
            setShowSuccessAlertReactivo(true);


        } else {
            console.error("Error al activar el usuario:", response.statusText);
        }
        } catch (error) {
        console.error("Error activando usuario:", error);
        }
    };


  //Activar Usuario
    const handleActiveUser = (id: number) => {
        setUserIdToActive(id);
        setDialogOpen(true);
        setIsDelete(false);
    };


    const handleContinueActive = () => {
        if (userIdToActive !== null) {
        activateUser(userIdToActive);
        setShowSuccessAlertReactivo(true);    
        }
        setDialogOpen(false)
    };


    const handleCancelDialogReactivo = () => {
        setDialogOpen(false);
        setUserIdToDelete(null);
        setUserIdToActive(null);
        setShowCancelAlertReactivo(true);    


        handleCloseDialog();
    };


    //Eliminar Usuario
    const handleDeleteUser = (id: number) => {
        setIsDelete(true)
        setUserIdToDelete(id);
        setDialogOpen(true);
    };
   
    const handleContinueDelete = () => {
        if (userIdToDelete !== null) {
        deleteUser(userIdToDelete);
        }
        setDialogOpen(false)
        handleCloseDialog();
    };


    const handleCloseDialog = () => {
        setDialogOpen(false);
        setUserIdToDelete(null);
        setUserIdToActive(null);
    };


    const handleCancelDialogBaja = () => {
        setDialogOpen(false);
        setUserIdToDelete(null);
        setUserIdToActive(null);
        setShowCancelAlertBaja(true);
    };


    return (
        <div className="mx-20">
        {isDelete ? (
            <ConfirmacionDialog
            open={dialogOpen}
            onClose={handleCancelDialogBaja}
            onContinue={handleContinueDelete}
            title="Confirmación"
            message="¿Estás seguro de que quieres dar de baja a este usuario?"
            /> ):
            (
            <ConfirmacionDialog
            open={dialogOpen}
            onClose={handleCancelDialogReactivo}
            onContinue={handleContinueActive}
            title="Confirmación"
            message="¿Estás seguro de que quieres reactivar a este usuario?"
            />
            )}


        <ButtonBack url="/"/>
        <AlertAction type="success" message={showSuccessAlertBaja ? mensaje : null} onClose={() => setShowSuccessAlertBaja(false)} />
        <AlertAction type="cancel" message={showCancelAlertBaja ? 'Operación cancelada: No se realizaron cambios.' : null} onClose={() => setShowCancelAlertBaja(false)} />          
        <AlertAction type="success" message={showSuccessAlertReactivo ? mensaje : ""} onClose={() => setShowSuccessAlertReactivo(false)} />
        <AlertAction type="cancel" message={showCancelAlertReactivo ? 'Operación cancelada: No se realizaron cambios.' : null} onClose={() => setShowCancelAlertReactivo(false)} />          
           
        <Card className={`${styleTable.card}`}>
            <CardHeader className="space-y-4">
            <CardTitle className={`${styleTable.cardTitle}`}>
                <UsersRound className="size-10 mr-3"/>
                Usuarios
            </CardTitle>
            <CardDescription className={`${styleTable.cardDescription}`}>Accede a la información de los usuarios</CardDescription>
            </CardHeader>
            <Separator className={`${separator.separator}`}/>
            <CardContent className="my-8 mx-auto">
            <h1 className={`${styleTable.h1}`}>Filtrar Usuarios...</h1>
            <section className={`${styleTable.section}`}>
            <input
                type="text"
                name="nombre"
                value={filters.nombre}
                onChange={handleInputChange}
                placeholder="Nombre"
                className={`${styleTable.input}`}/>
            <input
                type="text"
                name="apellido"
                value={filters.apellido}
                onChange={handleInputChange}
                placeholder="Apellido"
                className={`${styleTable.input}`}/>
            <input
                type="text"
                name="Email"
                value={filters.email}
                onChange={handleInputChange}
                placeholder="Correo Electrónico"
                className={`${styleTable.input}`}/>
            <input
                type="text"
                name="nombreUsuario"
                value={filters.nombreUsuario}
                onChange={handleInputChange}
                placeholder="Nombre de Usuario"
                className={`${styleTable.input}`}/>
            <select
                name="perfil"
                value={filters.perfil}
                onChange={handleInputChange}
                className={`${styleTable.input}`}>
                <option value="">Tipo de Usuario</option>
                {perfiles.map((perfil: PerfilModel )=> (
                    <option
                    key={perfil.id}
                    value={perfil.id.toString()}>{perfil.nombrePerfil}
                    </option>
                ))}  
                </select>
                <select
                name="estado"
                value={filters.estado}
                onChange={handleInputChange}
                className={`${styleTable.input}`}>
                <option value="">Estado</option>
                <option value={EstadoUsuario.SIN_VALIDAR}>Sin Validar</option>
                <option value={EstadoUsuario.VALIDO}>Valido</option>
                <option value={EstadoUsuario.ELIMINADO}>Eliminado</option>
                </select>
            </section>
            </CardContent>
            <Button className="px-4 py-2 rounded-md  ml-2 mb-4" onClick={handleClearFilters}>Limpiar Filtros</Button>
            <section className={`${styleTable.sectionTable}`}>
            <span className={`${styleTable.titleTable}`}><h2>Listado de Usuarios</h2><Badge className="ml-2 items-center h-5 mb-1">{filteredUsers.length}</Badge></span>
            <table className={`${styleTable.table}`}>
                <thead>
                <tr>
                    <th className={`${styleTable.th}`}></th>
                    <th className={`${styleTable.th}`}>Nombre Completo</th>
                    <th className={`${styleTable.th}`}>Estado</th>
                    <th className={`${styleTable.th}`}>Documento</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Nombre de Usuario</th>
                    <th className={`${styleTable.th}`}>Correo Electrónico</th>
                    <th className={`${styleTable.th}`}>Tipo de Usuario</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Fecha de Nacimiento</th>
                    <th className={`${styleTable.th}`}>Teléfono</th>
                    <th className={`${styleTable.th}`}></th>
                </tr>
                </thead>
                <tbody>
                {filteredUsers.length > 0 ? (
                    getElementosPaginaActual().map((user, index) => (
                    <UserList
                    key={user.id}
                    index={index}
                    {...user}
                    deleteUser={handleDeleteUser}
                    activateUser={handleActiveUser}
                    />
                    ))
                ) : (
                    <tr>
                    <td colSpan={13} className="text-center py-4">
                        <Loading/>
                    </td>
                    </tr>
                )}
                </tbody>
            </table>
            </section>
            <section className="flex justify-between items-center mt-4">
            <Button
            className={`${styleTable.button}`}
            onClick={handlePaginaAnterior}
            disabled={paginaActual === 1}>
                Atrás
            </Button>  
            <span className="mx-2 px-4 py-2 rounded-md bg-black text-white">
                Página {paginaActual} de {Math.ceil(filteredUsers.length / elementosPagina)}
            </span>
            <Button className={`${styleTable.button}`}
                onClick={handleSiguientePagina}
                disabled={paginaActual >= Math.ceil(filteredUsers.length / elementosPagina)}>
                Siguiente
            </Button>        
            </section>
        </Card>
        </div>
    );
};


export default UserRead;




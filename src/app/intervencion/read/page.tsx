"use client"


import ButtonBack from "@/app/components/Button-back";
import { IntervencionModel, TipoIntervencionModal } from "@/app/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ModalSubIntervencion, { SubIntervencionInput } from "@/app/components/ModalSubIntervencion";
import { Separator } from "@/components/ui/separator";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useCallback, useEffect, useState } from "react";
import { FaTools } from "react-icons/fa";
import styleTable from '../../styles/Tabla.module.css'
import separator from '../../styles/Separator.module.css';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import styleForm from '@/app/styles/Tabla.module.css';
import { fetchTipoIntervenciones } from "@/app/services/api";
import { FaTrash } from 'react-icons/fa';
import AlertAction from "@/app/components/Alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";


const ReporteIntervencion = () => {
    const user = useCurrentUser();
    const [intervenciones, setIntervenciones] = useState<IntervencionModel[]>([]);
    const [filteredIntervenciones, setFilteredIntervenciones] = useState<IntervencionModel[]>([]);
    const [tipointervencion, setTipoIntervencion] = useState<TipoIntervencionModal[]>([]);
    const [showSuccessAlertBaja, setShowSuccessAlertBaja] = useState<boolean>(false);
    const [showCancelAlertBaja, setShowCancelAlertBaja] = useState<boolean>(false);
    const [showSuccessAlertReactivo, setShowSuccessAlertReactivo] = useState<boolean>(false);
    const [showCancelAlertReactivo, setShowCancelAlertReactivo] = useState<boolean>(false);
    const [mensaje, setMensaje] = useState<string | null>(null);
    const [openSubModal, setOpenSubModal] = useState(false);
    const [intervencionSeleccionada, setIntervencionSeleccionada] = useState<IntervencionModel | null>(null);
    const [tipoAccionSubModal, setTipoAccionSubModal] = useState<"cerrar" | "en_proceso">("cerrar");


    const [paginaActual, setPaginaActual] = useState(1);
    const elementosPagina = 5;


    const fetchRelacion = useCallback(async (url: string) => {
        try {
            const res = await fetch(url, {
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${user?.token}`
                }
            });
            return await res.json();
        } catch (error) {
            console.error(`Error fetching ${url}:`, error);
            return null;
        }
    }, [user?.token]);


    useEffect(() => {
        const getTipoIntervenciones = async () => {
            const tipo = await fetchTipoIntervenciones(user?.token);
            setTipoIntervencion(tipo);
        };
        getTipoIntervenciones();
    }, [user?.token]);


    const [filters, setFilters] = useState({
        fechaHora: '',
        motivo: '',
        observacion: '',
        idTipoIntervencion: '',
        idEquipo: '',
        idUsuario: '',
        estado: '',
        fechaInicio: '',
        fechaFin: '',
    });




    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters((prevFilters) => ({
            ...prevFilters,
            [name]: value
        }));
        filterIntervenciones({ ...filters, [name]: value });
    };




    const filterIntervenciones = (filters: any) => {
        if (
            !filters.fechaHora &&
            !filters.motivo &&
            !filters.observacion &&
            !filters.idTipoIntervencion &&
            !filters.idEquipo &&
            !filters.idUsuario &&
            !filters.estado &&
            !filters.fechaInicio &&
            !filters.fechaFin
        ) {
            setFilteredIntervenciones(intervenciones);
            setPaginaActual(1);
            return;
        }




        const filtered = intervenciones.filter((i) => {
            if (filters.motivo && !i.motivo.toLowerCase().includes(filters.motivo.toLowerCase())) {
                return false;
            }


            if (filters.observacion && !i.observacion.toLowerCase().includes(filters.observacion.toLowerCase())) {
                return false;
            }


            if (filters.idTipoIntervencion && i.idTipoIntervencion.id.toString() !== filters.idTipoIntervencion) {
                return false;
            }




            const fecha = new Date(i.fechaHora);
            fecha.setUTCHours(0, 0, 0, 0);
            const fechaHString = fecha.toISOString().split('T')[0];


            if (filters.fechaInicio && filters.fechaFin) {
                const fechaInicio = new Date(filters.fechaInicio);
                const fechaFin = new Date(filters.fechaFin);


                // Asegurar que fechaFin incluya todo ese día
                fechaFin.setHours(23, 59, 59, 999);


                const fechaIntervencion = new Date(i.fechaHora);
                if (fechaIntervencion < fechaInicio || fechaIntervencion > fechaFin) {
                    return false;
                }
            }


            if (filters.idEquipo && !i.idEquipo.nombreEquipo.toString().toLowerCase().includes(filters.idEquipo.toLowerCase())) {
                return false;
            }


            if (filters.idUsuario && !i.idUsuario.nombreUsuario.toString().toLowerCase().includes(filters.idUsuario.toLowerCase())) {
                return false;
            }


            if (filters.estado && i.estado !== filters.estado) {
                return false;
            }


            return true;
        });


        setFilteredIntervenciones(filtered); // actualizar la lista de intervenciones filtradas
        setPaginaActual(1);


        const totalPages = Math.ceil(filtered.length / elementosPagina);
        if (paginaActual > totalPages) {
            setPaginaActual(totalPages);
        }
    };


    const handleSiguientePagina = () => {
        if (paginaActual < Math.ceil(filteredIntervenciones.length / elementosPagina)) {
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
        return filteredIntervenciones.slice(comienzo, fin);
    };


    const getInfoIntervencion = (id: number) => {
        const intervencion = intervenciones.find(i => i.id === id);
        if (!intervencion) {
            return null;
        }


        return {
            ...intervencion,
            idEquipo: intervencion.idEquipo?.id,
            idTipoIntervencion: intervencion.idTipoIntervencion?.id,
            idUsuario: intervencion.idUsuario?.id
        };
    };


    const updateIntervencionStatus = async (id: number, estado: string) => {
        try {
            const intervencionSeleccionada = getInfoIntervencion(id);
            if (!intervencionSeleccionada) {
                console.error("No se encontró la intervención seleccionada.");
                return;
            }


            intervencionSeleccionada.estado = estado;


            const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/intervenciones/`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user?.token}`,
                },
                body: JSON.stringify(intervencionSeleccionada),
            });


            if (response.ok) {
                const updatedIntervenciones = filteredIntervenciones.map((intervencion) =>
                    intervencion.id === id
                        ? { ...intervencion, estado }
                        : intervencion
                );
                setFilteredIntervenciones(updatedIntervenciones);
                setShowSuccessAlertReactivo(true);
                setMensaje("La intervención se actualizó correctamente a 'En Proceso'.");
            } else {
                console.error("Error al actualizar la intervención.");
            }
        } catch (error) {
            console.error("Error al procesar la solicitud:", error);
        }
    };


    const endIntervencionStatus = async (id: number, estado: string) => {
        try {
            const intervencionSeleccionada = getInfoIntervencion(id);
            if (!intervencionSeleccionada) {
                console.error("No se encontró la intervención seleccionada.");
                return;
            }


            // Actualizar el estado antes de enviarlo al backend
            intervencionSeleccionada.estado = estado;


            const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/intervenciones/terminar`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user?.token}`,
                },
                body: JSON.stringify(intervencionSeleccionada),
            });


            if (response.ok) {
                // Actualizar la lista local de intervenciones
                const updatedIntervenciones = filteredIntervenciones.map((intervencion) =>
                    intervencion.id === id
                        ? { ...intervencion, estado }
                        : intervencion
                );
                setFilteredIntervenciones(updatedIntervenciones);


                // Mostrar una alerta personalizada dependiendo del estado d la intervencion
                if (estado === "CERRADA") {
                    setShowSuccessAlertBaja(true);
                    setMensaje("La intervención se cerró correctamente.");
                } else {
                    setShowSuccessAlertReactivo(true);
                    setMensaje("La intervención se actualizó correctamente.");
                }
            } else {
                console.error("Error al cerrar la intervención.");
            }
        } catch (error) {
            console.error("Error al procesar la solicitud:", error);
        }
    };
    const handleRegistrarSubIntervencion = async (data: SubIntervencionInput, accion: "cerrar" | "en_proceso") => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/subintervenciones`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${user?.token}`,
                },
                body: JSON.stringify(data),
            });


            if (response.ok && intervencionSeleccionada) {
                if (accion === "en_proceso") {
                    await updateIntervencionStatus(intervencionSeleccionada.id, "EN_PROCESO");
                    setShowSuccessAlertReactivo(true);
                    setMensaje("La intervención se actualizó correctamente a 'EN PROCESO'.");
                } else if (accion === "cerrar") {
                    await endIntervencionStatus(intervencionSeleccionada.id, "CERRADA");
                    setShowSuccessAlertBaja(true);
                    setMensaje("La intervención se cerró correctamente.");
                }
            } else {
                console.error("Error al registrar la subintervención.", response.status, data);
            }


        } catch (error) {
            console.error("Error al hacer POST de subintervención:", error);
        }
    };






    const handleDeleteIntervencion = (id: number) => {
        const intervencion = intervenciones.find((i) => i.id === id);
        if (intervencion) {
            setIntervencionSeleccionada(intervencion);
            setTipoAccionSubModal("cerrar");
            setOpenSubModal(true);
        }
    };


    const handleProcessIntervencion = (id: number) => {
        const intervencion = intervenciones.find((i) => i.id === id);
        if (intervencion) {
            setIntervencionSeleccionada(intervencion);
            setTipoAccionSubModal("en_proceso");
            setOpenSubModal(true);
        }
    };


    const fetchIntervenciones = useCallback(async () => {
        const fetchRelaciones = async (intervenciones: IntervencionModel[]) => {
            const promises = intervenciones.map(async intervencion => {
                const [idTipoIntervencion, idEquipo, idUsuario,] = await Promise.all([
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/tipointervenciones/${intervencion.idTipoIntervencion}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos/${intervencion.idEquipo}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/usuarios/${intervencion.idUsuario}`),
                ]);


                return {
                    ...intervencion,
                    idTipoIntervencion: idTipoIntervencion,
                    idEquipo: idEquipo,
                    idUsuario: idUsuario,
                };
            });
            return await Promise.all(promises);
        };


        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/intervenciones/obtenerTodasIntervenciones`, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user?.token}`
                }
            });
            const result = await res.json();
            const sortedIntervenciones = result.sort((a: IntervencionModel, b: IntervencionModel) => a.id - b.id);
            const intervencionesWithRelaciones = await fetchRelaciones(sortedIntervenciones)
            setIntervenciones(intervencionesWithRelaciones)
            console.log(intervencionesWithRelaciones)
            setFilteredIntervenciones(intervencionesWithRelaciones)


        } catch (error) {
            console.error('Error fetching intervenciones:', error);
        }
    }, [user?.token, fetchRelacion]);


    const handleClearFilters = useCallback(() => {
        setFilters({
            fechaHora: '',
            motivo: '',
            observacion: '',
            idTipoIntervencion: '',
            idEquipo: '',
            idUsuario: '',
            estado: '',
            fechaInicio: '',
            fechaFin: '',
        });
        fetchIntervenciones();
    }, [fetchIntervenciones]);


    useEffect(() => {
        fetchIntervenciones();
    }, [fetchIntervenciones]);


    useEffect(() => {
        filterIntervenciones(filters);
    }, [filters, intervenciones]);


    const getEstadoClass = (estado: string) => {
        switch (estado) {
            case "ABIERTA":
                return "px-4 text-sm bg-green-600 border-b-2 border-gray-200";
            case "EN_PROCESO":
                return "px-4 text-sm bg-amber-600 border-b-2 border-gray-200";
            case "CERRADA":
                return "px-4 text-sm bg-red-600 border-b-2 border-gray-200";
            default:
                return "px-4 text-sm bg-blue-600 border-b-2 border-gray-200";
        }
    }


    return (
        <div className="mx-20">
            <ButtonBack url="/" />


            <AlertAction type="success" message={showSuccessAlertBaja ? mensaje : null} onClose={() => setShowSuccessAlertBaja(false)} />
            <AlertAction type="cancel" message={showCancelAlertBaja ? 'Operación cancelada: No se realizaron cambios.' : null} onClose={() => setShowCancelAlertBaja(false)} />
            <AlertAction type="success" message={showSuccessAlertReactivo ? mensaje : ""} onClose={() => setShowSuccessAlertReactivo(false)} />
            <AlertAction type="cancel" message={showCancelAlertReactivo ? 'Operación cancelada: No se realizaron cambios.' : null} onClose={() => setShowCancelAlertReactivo(false)} />


            <Card className={styleTable.card}>
                <CardHeader className="space-y-4 items-start">
                    <CardTitle className={styleTable.cardTitle}>
                        <FaTools className="text-6xl mr-4" />
                        Reporte de Intervenciones
                    </CardTitle>
                    <CardDescription className={styleTable.cardDescription}>
                        Accede a la información de las intervenciones en el sistema
                    </CardDescription>
                </CardHeader>
                <Separator className={separator.separator} />


                <CardContent className="my-8 mx-auto">
                    <h1 className={styleTable.h1}>
                        Filtrar intervenciones...
                    </h1>


                    <div className="flex flex-col lg:flex-row gap-6 mt-6 w-full">
                        <section className="flex-1 grid sm:grid-cols-2 gap-4">
                            <Input
                                type="text"
                                name="motivo"
                                placeholder="Motivo"
                                className={styleTable.input}
                                value={filters.motivo}
                                onChange={handleFilterChange} />


                            <Input
                                type="text"
                                name="observacion"
                                placeholder="Observacion"
                                className={styleTable.input}
                                value={filters.observacion}
                                onChange={handleFilterChange} />
                            <Input
                                type="text"
                                name="idEquipo"
                                placeholder="Equipo"
                                className={styleTable.input}
                                value={filters.idEquipo}
                                onChange={handleFilterChange} />


                            <Input
                                type="text"
                                name="idUsuario"
                                placeholder="Usuario"
                                className={styleTable.input}
                                value={filters.idUsuario}
                                onChange={handleFilterChange} />
                            <select
                                name="idTipoIntervencion"
                                className={styleTable.input}
                                value={filters.idTipoIntervencion}
                                onChange={handleFilterChange}>
                                <option
                                    value="">
                                    Tipo de Intervencion
                                </option>
                                {tipointervencion.map((tipo: TipoIntervencionModal) => (
                                    <option key={tipo.id} value={tipo.id.toString()}>{tipo.nombreTipo}</option>
                                ))}
                            </select>


                            <select
                                name="estado"
                                className={styleTable.input}
                                value={filters.estado}
                                onChange={handleFilterChange}>
                                <option value="">Estado</option>
                                <option value="ABIERTA">ABIETA</option>
                                <option value="EN_PROCESO">EN_PROCESO</option>
                                <option value="CERRADA">CERRADA</option>
                            </select>
                            <div className="">
                                    <Label htmlFor="fechaInicio" className="text-sm font-medium text-gray-600">
                                        Fecha de inicio
                                    </Label>
                                    <Input
                                        type="date"
                                        id="fechaInicio"
                                        name="fechaInicio"
                                        value={filters.fechaInicio}
                                        onChange={handleFilterChange}
                                        className={styleTable.input}
                                    />


                                    <Label htmlFor="fechaFin" className="text-sm font-medium text-gray-600">
                                        Fecha de fin
                                    </Label>
                                    <Input
                                        type="date"
                                        id="fechaFin"
                                        name="fechaFin"
                                        value={filters.fechaFin}
                                        onChange={handleFilterChange}
                                        className={styleTable.input}
                                    />
                            </div>
                        </section>
                    </div>


                    <div className="my-4">
                        <Button onClick={handleClearFilters}>Limpiar Filtros</Button>
                    </div>
                    <section className={`${styleTable.sectionTable}`}>
                        <span className={`${styleTable.titleTable}`}>
                            <h2>Listado de Intervenciones</h2>
                            <Badge className="ml-2 items-center h-5 mb-1">{filteredIntervenciones.length}</Badge>
                        </span>
                        <table className={`${styleTable.table}`}>
                            <thead>
                                <tr>
                                    <th className={`${styleTable.th}`}></th>
                                    <th className={`${styleTable.th} whitespace-nowrap`}>Fecha</th>
                                    <th className={`${styleTable.th} whitespace-nowrap`}>Motivo</th>
                                    <th className={`${styleTable.th} whitespace-nowrap`}>Observación</th>
                                    <th className={`${styleTable.th} whitespace-nowrap`}>Equipo</th>
                                    <th className={`${styleTable.th} whitespace-nowrap`}>Usuario</th>
                                    <th className={`${styleTable.th} whitespace-nowrap`}>Tipo de Intervencion</th>
                                    <th className={`${styleTable.th} whitespace-nowrap`}>Estado</th>
                                    <th className="p-2 text-left border-b-2 border-gray-200"></th>


                                </tr>
                            </thead>
                            <tbody className="bg-white">
                                {getElementosPaginaActual().map((intervencion, index) => (
                                    <tr className={index % 2 === 0 ? 'bg-gray-100' : 'bg-white'} key={intervencion.id}>
                                        <td className={styleForm.tableCellStyles}></td>
                                        <td className={styleForm.tableCellStyles}>{new Date(intervencion.fechaHora).toLocaleDateString()}</td>
                                        <td className={styleForm.tableCellStyles}>{intervencion.motivo}</td>
                                        <td className={styleForm.tableCellStyles}>{intervencion.observacion}</td>
                                        <td className={styleForm.tableCellStyles}>{intervencion.idEquipo?.nombreEquipo || 'No disponible'}</td>
                                        <td className={styleForm.tableCellStyles}>{intervencion.idUsuario?.nombre || 'No disponible'}</td>
                                        <td className={styleForm.tableCellStyles}>{intervencion.idTipoIntervencion?.nombreTipo || 'No disponible'}</td>
                                        <td className={`${styleForm.tableCellStyles} justify-center`}>
                                            <Badge className={getEstadoClass(intervencion.estado)}>{intervencion.estado}</Badge>
                                        </td>


                                        {intervencion.estado !== "CERRADA" ? (
                                            <>
                                                <td className="p-2 border-b">
                                                    <a onClick={() => handleDeleteIntervencion(intervencion.id)} className="ml-2 text-red-600 hover:text-red-900"><FaTrash /></a>
                                                </td>
                                                <td className="p-2 border-b">
                                                    <a onClick={() => handleProcessIntervencion(intervencion.id)} className="ml-2"><FaTools /></a>
                                                </td>
                                            </>
                                        ) : (
                                            <>
                                                <td className="p-2 border-b">
                                                    <span
                                                        className="ml-2 text-gray-400"
                                                        title="No se puede cerrar una intervención ya cerrada"
                                                    >
                                                        <FaTrash />
                                                    </span>
                                                </td>
                                                <td className="p-2 border-b">
                                                    <span
                                                        className="ml-2 text-gray-400"
                                                        title="No se puede marcar como 'En proceso' una intervención cerrada"
                                                    >
                                                        <FaTools />
                                                    </span>
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>


                    <ModalSubIntervencion
                        open={openSubModal}
                        onClose={() => setOpenSubModal(false)}
                        intervencion={intervencionSeleccionada}
                        tipoAccion={tipoAccionSubModal}
                        onSubmit={handleRegistrarSubIntervencion}
                    />


                    <section className="flex justify-between items-center mt-4">
                        <Button
                            className={`${styleTable.button}`}
                            onClick={handlePaginaAnterior}
                            disabled={paginaActual === 1}>
                            Atrás
                        </Button>
                        <span className="mx-2 px-4 py-2 rounded-md bg-black text-white">
                            Página {paginaActual} de {Math.ceil(filteredIntervenciones.length / elementosPagina)}
                        </span>
                        <Button className={`${styleTable.button}`}
                            onClick={handleSiguientePagina}
                            disabled={paginaActual >= Math.ceil(filteredIntervenciones.length / elementosPagina)}>
                            Siguiente
                        </Button>
                    </section>
                </CardContent>
            </Card>
        </div>
    );
};


export default ReporteIntervencion;




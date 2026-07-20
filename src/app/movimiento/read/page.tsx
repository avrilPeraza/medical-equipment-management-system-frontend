"use client";

import ButtonBack from "@/app/components/Button-back";
import { fetchEquipo, fetchInstitucion, fetchMovimientos, fetchUbicaciones, fetchUsers } from "@/app/services/api";
import { EquipoModel, InstitucionModel, MovimientoModel, UbicacionModel, UsuarioModel} from "@/app/types/index";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Separator } from "@radix-ui/react-separator";
import { useState, useEffect, useCallback } from "react";
import styleTable from '../../styles/Tabla.module.css'
import separator from '../../styles/Separator.module.css'
import { Button } from "@/components/ui/button";
import Loading from "@/app/components/Loading";
import { MdSwapHorizontalCircle } from "react-icons/md";
import MovimientoListado from "@/app/components/Listado-Movimiento";

const MovimientoRead = () => {
    const user = useCurrentUser();
    const [movimientos, setMovimientos] = useState<MovimientoModel[]>([]);
    const [filteredMovimientos, setFilteredMovimientos] = useState<MovimientoModel[]>([]); 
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

    const [paginaActual, setPaginaActual] = useState(1);
    const elementosPagina = 10; 

    const [filters, setFilters] = useState({
        equipo: '',
        idInterna: '',
        institucion: '',
        sector: '',
        usuario: '',
        fechaDesde: '',
        fechaHasta: '',
    });

    useEffect(() => {
        const getMovimiento = async () => {
        const movimientos = await fetchMovimientos(user?.token);
        setMovimientos(movimientos);
        setFilteredMovimientos(movimientos);
    };
        getMovimiento();
    }, [user?.token]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters((prev) => ({
        ...prev,
        [name]: value
        }));
        filterMovimiento({...filters, [name]: value});
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filterMovimiento = (filters: any) => {

        if (
        !filters.equipo &&
        !filters.idInterna &&
        !filters.institucion &&
        !filters.sector &&
        !filters.usuario &&
        !filters.fechaDesde &&
        !filters.fechaHasta 
        ) {
        setFilteredMovimientos(movimientos);
        return;
        }

        const filtered = movimientos.filter((movimiento) => {

        const equipo = equipos.find((e) => e.id === Number(movimiento.idEquipo));
        const ubicacion = ubicaciones.find((u) => u.id === Number(movimiento.idUbicacion));
        const usuario = usuarios.find((u) => u.id === Number(movimiento.idUsuario));
        const institucion = instituciones.find((i) => i.id === Number(ubicacion?.idInstitucion));
        
        const fechaSalida = new Date(movimiento.fechaSalida); 

        if (filters.fechaDesde) {
            const fechaDesdeForm = new Date(filters.fechaDesde);
            if (fechaSalida < fechaDesdeForm) {
                return false;
            }
        }


        const fechaSalidaDate = new Date(movimiento.fechaSalida);
        fechaSalidaDate.setUTCHours(0,0,0,0);
        const fechaSalidaString = fechaSalidaDate.toISOString().split('T')[0];


        if (filters.fechaHasta) {
            const fechaHasta = new Date(filters.fechaHasta);
            fechaHasta.setUTCHours(0, 0, 0, 0); 

            const fechaHastaString = fechaHasta.toISOString().split('T')[0];
            
            if (fechaSalidaString > fechaHastaString) {
                return false;
            }
        }

        if (filters.equipo && equipo && !equipo.nombreEquipo.toLowerCase().includes(filters.equipo.toLowerCase())) {
            return false;
        }

        if (filters.idInterna && equipo && !equipo.idetificacionInterna.toLowerCase().includes(filters.idInterna.toLowerCase())) {
            return false;
        }
        if (filters.institucion && institucion && !institucion.nombreInstitucion.toLowerCase().includes(filters.institucion.toLowerCase())) {
            return false;
        }

        console.log(ubicacion?.sector)
        console.log(filters.sector)
        if (filters.sector && ubicacion && ubicacion.sector !== filters.sector) {
            return false;
        }
        if (filters.usuario && usuario && !usuario.nombre.toLowerCase().includes(filters.usuario.toLowerCase())) {
            return false;
        }

        return true;
        });

        setFilteredMovimientos(filtered);
    };

    const handleClearFilters = useCallback(() => {
        setFilters({
            equipo: '',
            idInterna: '',
            institucion: '',
            sector: '',
            usuario: '',
            fechaDesde: '',
            fechaHasta: '',
        });
        setFilteredMovimientos(movimientos)   
    }, [movimientos]);

    const handleSiguientePagina = () => { 
        if (paginaActual < Math.ceil(filteredMovimientos.length / elementosPagina)) {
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
        return filteredMovimientos.slice(comienzo, fin);
    };


    return (
        <div className="mx-20">
        <ButtonBack url="/"/>     
        <Card className={`${styleTable.card}`}>
            <CardHeader className="space-y-4">
            <CardTitle className={`${styleTable.cardTitle}`}>
                <MdSwapHorizontalCircle className='size-10 mr-3'/> 
                Movimientos de Equipos
            </CardTitle>
            <CardDescription className={`${styleTable.cardDescription}`}>Accede a la información de movimientos de equipos</CardDescription>
            </CardHeader>
            <Separator className={`${separator.separator}`}/>
            <CardContent className="my-8 mx-auto">
            <h1 className={`${styleTable.h1}`}>Filtrar Movimiento...</h1>
            <section className={`${styleTable.section}`}>
            <input
                type="text"
                name="equipo"
                value={filters.equipo}
                onChange={handleInputChange}
                placeholder="Nombre de Equipo"
                className={`${styleTable.input}`}/>
            <input
                type="text"
                name="idInterna"
                value={filters.idInterna}
                onChange={handleInputChange}
                placeholder="Identificación Interna"
                className={`${styleTable.input}`}/>
            <input
                type="text"
                name="institucion"
                value={filters.institucion}
                onChange={handleInputChange}
                placeholder="Institución"
                className={`${styleTable.input}`}/>
            <select
                name="sector"
                value={filters.sector}
                onChange={handleInputChange}
                className={`${styleTable.input}`}>
                <option value="">Sector</option>
                <option value="Policlínico">Policlínico</option>  
                <option value="Internacion">Internación</option>  
                <option value="Emergencia">Emergencia</option>  
                <option value="CTI">CTI</option>  
                <option value="Otros">Otros</option>  
            </select>
            <input
                type="text"
                name="usuario"
                value={filters.usuario}
                onChange={handleInputChange}
                placeholder="Usuario"
                className={`${styleTable.input}`}/>
            <input
                type="date"
                name="fechaDesde"
                value={filters.fechaDesde}
                onChange={handleInputChange}
                placeholder="Fecha Desde"
                className={`${styleTable.input}`}/>
            <input
                type="date"
                name="fechaHasta"
                value={filters.fechaHasta}
                onChange={handleInputChange}
                placeholder="Fecha Hasta"
                className={`${styleTable.input}`}/>
            </section>

            </CardContent>
            <Button className="px-4 py-2 rounded-md  ml-2 mb-4" onClick={handleClearFilters}>Limpiar Filtros</Button>
            <section className={`${styleTable.sectionTable}`}>
            <span className={`${styleTable.titleTable}`}><h2>Listado de Movimientos</h2><Badge className="ml-2 items-center h-5 mb-1">{filteredMovimientos.length}</Badge></span>
            <table className={`${styleTable.table}`}>
                <thead>
                <tr>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Equipo</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Identificación Interna</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Institución</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Sector</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Nombre de Ubicación</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Número</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Piso</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Cama</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Fecha de Salida</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Usuario</th>
                    <th className={`${styleTable.th} whitespace-nowrap`}>Observaciones</th>
                </tr>
                </thead>
                <tbody>
                {filteredMovimientos.length > 0 ? ( 
                    getElementosPaginaActual().map((movimiento, index) => (
                    <MovimientoListado 
                        key={movimiento.id} 
                        index={index} 
                        idEquipo={movimiento.idEquipo}
                        idUbicacion={movimiento.idUbicacion}
                        idUsuario={movimiento.idUsuario}
                        fechaSalida={movimiento.fechaSalida}
                        observaciones={movimiento.observaciones}/>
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
                Página {paginaActual} de {Math.ceil(filteredMovimientos.length / elementosPagina)}
            </span>
            <Button className={`${styleTable.button}`}
                onClick={handleSiguientePagina}
                disabled={paginaActual >= Math.ceil(filteredMovimientos.length / elementosPagina)}>
                Siguiente
            </Button>        
            </section>
        </Card>
        </div>
    );
};

export default MovimientoRead;

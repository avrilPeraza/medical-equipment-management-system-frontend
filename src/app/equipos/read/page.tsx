"use client";


import React, { useCallback, useEffect, useState } from 'react';
import { EquipoModel, MarcaModel, ModeloModel, PaisModel, ProveedorModel, TipoEquipoModel, UbicacionModel } from '@/app/types';
import EquipoListado from '@/app/components/Listado-equipo';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { fetchMarcas, fetchModelos, fetchPaises, fetchProveedores, fetchTiposEquipos, fetchUbicaciones } from '@/app/services/api';
import { FaNotesMedical } from 'react-icons/fa';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import AlertAction from '@/app/components/Alert';
import ButtonBack from '@/app/components/Button-back';
import styleTable from '../../styles/Tabla.module.css'
import separator from '../../styles/Separator.module.css'
import Loading from '@/app/components/Loading';
import FormDetalleEquipo from '../details/page';
import BajaEquipoForm from '../delete/page';


const ReporteEquipos = () => {
    const user = useCurrentUser();


    const [equipos, setEquipos] = useState<EquipoModel[]>([]);
    const [filteredEquipos, setFilteredEquipos] = useState<EquipoModel[]>([]);


    const [paginaActual, setPaginaActual] = useState(1);
    const elementosPagina = 5;


    const [tipoEquipo, setTipoEquipo] = useState<TipoEquipoModel[]>([]);
    const [ubicacion, setUbicacion] = useState<UbicacionModel[]>([]);
    const [modelo, setModelo] = useState<ModeloModel[]>([]);
    const [pais, setPais] = useState<PaisModel[]>([]);
    const [proveedor, setProveedor] = useState<ProveedorModel[]>([]);
    const [marca, setMarca] = useState<MarcaModel[]>([]);
    const [successMessageBaja, setSuccessMessageBaja] = useState<string | null>(null);
    const [cancelMessageBaja, setCancelMessageBaja] = useState<string | null>(null);
    const [showModalDetalle, setShowModalDetalle] = useState(false);
    const [selectedEquipo, setSelectedEquipo] = useState<EquipoModel | null>(null);
    const [showModalBaja, setShowModalBaja] = useState(false);


    useEffect(() => {
        const getTipoEquipo = async () => {
            const tipoEquipo = await fetchTiposEquipos(user?.token);
            setTipoEquipo(tipoEquipo);
        };
        getTipoEquipo();
    }, [user?.token]);


    useEffect(() => {
        const getModelo = async () => {
            const modelo = await fetchModelos(user?.token);
            setModelo(modelo);
        };
        getModelo();
    }, [user?.token]);


    useEffect(() => {
        const getMarca = async () => {
            const marca = await fetchMarcas(user?.token);
            setMarca(marca);
        };
        getMarca();
    }, [user?.token]);


    useEffect(() => {
        const getUbicacion = async () => {
            const ubicacion = await fetchUbicaciones(user?.token);
            setUbicacion(ubicacion);
        };
        getUbicacion();
    }, [user?.token]);




    useEffect(() => {
        const getProveedor = async () => {
            const proveedor = await fetchProveedores(user?.token);
            setProveedor(proveedor);
        };
        getProveedor();
    }, [user?.token]);




    useEffect(() => {
        const getPais = async () => {
            const pais = await fetchPaises(user?.token);
            setPais(pais);
        };
        getPais();
    }, [user?.token]);




    const [filters, setFilters] = useState({
        nombre: '',
        tipo: '',
        garantia: '',
        fechaAdquisicion: '',
        identificacionInterna: '',
        modelo: '',
        marca: '',
        ubicacion: '',
        proveedor: '',
        paisOrigen: '',
        estado: '',
    });




    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters((prevFilters) => ({
            ...prevFilters,
            [name]: value
        }));
        filterEquipos({ ...filters, [name]: value });
    };


    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filterEquipos = (filters: any) => {


        if (
            !filters.nombre &&
            !filters.tipo &&
            !filters.garantia &&
            !filters.fechaAdquisicion &&
            !filters.identificacionInterna &&
            !filters.modelo &&
            !filters.marca &&
            !filters.ubicacion &&
            !filters.proveedor &&
            !filters.paisOrigen &&
            !filters.estado
        ) {
            setFilteredEquipos(equipos);
            return;
        }


        const filtered = equipos.filter((equipo) => {


            if (filters.nombre && !equipo.nombreEquipo.toLowerCase().includes(filters.nombre.toLowerCase())) {
                return false;
            }


            if (filters.tipo && equipo.idTipoEquipo.id.toString() !== filters.tipo) {
                return false;
            }


            if (filters.garantia && !equipo.cantMesesGarantia.toString().includes(filters.garantia.toLowerCase())) {
                return false;
            }


            const fechaAd = new Date(equipo.fechaAdquisicion);
            fechaAd.setUTCHours(0, 0, 0, 0);
            const fechaAdString = fechaAd.toISOString().split('T')[0];




            if (filters.fechaAdquisicion) {
                const fechaAdquisicion = new Date(filters.fechaAdquisicion)
                fechaAdquisicion.setUTCHours(0, 0, 0, 0);


                const fechaAdquisicionString = fechaAdquisicion.toISOString().split('T')[0];


                if (fechaAdString !== fechaAdquisicionString) {
                    return false;
                }
            }


            if (filters.identificacionInterna && !equipo.idetificacionInterna.toLowerCase().includes(filters.identificacionInterna.toLowerCase())) {
                return false;
            }


            if (filters.modelo && equipo.idModelo.id.toString() !== filters.modelo) {
                return false;
            }


            if (filters.marca && equipo.idMarca.id.toString() !== filters.marca) {
                return false;
            }


            if (filters.ubicacion && equipo.idUbicacion.id.toString() !== filters.ubicacion) {
                return false;
            }


            if (filters.proveedor && equipo.idProveedor.id.toString() !== filters.proveedor) {
                return false;
            }


            if (filters.paisOrigen && equipo.idPais.id.toString() !== filters.paisOrigen) {
                return false;
            }


            if (filters.estado && equipo.estado !== filters.estado) {
                return false;
            }
            return true;
        });


        setFilteredEquipos(filtered); // actualizar la lista de equipos filtrados
    };




    const router = useRouter();
    const handleCreate = () => {
        router.push(`/equipos/create`);
    };


    const handleSiguientePagina = () => {
        if (paginaActual < Math.ceil(filteredEquipos.length / elementosPagina)) {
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
        return filteredEquipos.slice(comienzo, fin);
    };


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




    const fetchEquipos = useCallback(async () => {
        const fetchRelaciones = async (equipos: EquipoModel[]) => {
            const promises = equipos.map(async equipo => {
                const [modelo, marca, pais, proveedor, tipoEquipo, ubicacion] = await Promise.all([
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/modelos/${equipo.idModelo}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/marcas/${equipo.idMarca}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/paises/${equipo.idPais}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/proveedores/${equipo.idProveedor}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/tiposEquipo/${equipo.idTipoEquipo}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/ubicaciones/${equipo.idUbicacion}`)
                ]);
                const imagenBlob = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos/${equipo.id}/imagen`).then(res => res.blob());


                return {
                    ...equipo,
                    idModelo: modelo,
                    idMarca: marca,
                    idPais: pais,
                    idProveedor: proveedor,
                    idTipoEquipo: tipoEquipo,
                    idUbicacion: ubicacion,
                    imagen: imagenBlob
                };
            });
            return await Promise.all(promises);
        };


        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos/todosLosEquipos`, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user?.token}`
                }
            });
            const result = await res.json();
            const sortedEquipos = result.sort((a: EquipoModel, b: EquipoModel) => a.id - b.id);
            const equiposWithRelaciones = await fetchRelaciones(sortedEquipos);
            setEquipos(equiposWithRelaciones);
            setFilteredEquipos(equiposWithRelaciones);


        } catch (error) {
            console.error('Error fetching equipos:', error);
        }
    }, [user?.token, fetchRelacion]);


    useEffect(() => {
        fetchEquipos();
    }, [fetchEquipos]);


    const handleClearFilters = useCallback(() => {
        setFilters({
            nombre: '',
            tipo: '',
            garantia: '',
            fechaAdquisicion: '',
            identificacionInterna: '',
            modelo: '',
            marca: '',
            ubicacion: '',
            proveedor: '',
            paisOrigen: '',
            estado: '',
        });
        fetchEquipos();
    }, [fetchEquipos]);




    const handleViewDetail = (equipo: EquipoModel | null) => {
        setSelectedEquipo(equipo);
        setShowModalDetalle(true);
    };


    const handleCloseModalDetail = () => {
        setShowModalDetalle(false);
        setSelectedEquipo(null);
    };


    const handleDelete = async (equipo: EquipoModel | null) => {
        try {
            setShowModalBaja(true);
            setSelectedEquipo(equipo);
        } catch (error) {
            console.error('Error al eliminar el equipo:', error);
        }
    };


    const handleBajaSuccess = (message: string) => {
        setSuccessMessageBaja(message);
        setShowModalBaja(false);
    };


    const handleBajaCancel = (message: string) => {
        setCancelMessageBaja(message);
        setShowModalBaja(false);
    };


    return (
        <div className="mx-20">
            <AlertAction type="success" message={successMessageBaja} onClose={() => setSuccessMessageBaja(null)} />
            <AlertAction type="cancel" message={cancelMessageBaja} onClose={() => setCancelMessageBaja(null)} />


            <ButtonBack url='/equipos/create' />


            <Card className={`${styleTable.card}`}>
                <CardHeader className="space-y-4 items-start">
                    <CardTitle className={`${styleTable.cardTitle}`}>
                        <FaNotesMedical className='text-6xl mr-4' />
                        Reporte de Equipos
                    </CardTitle>
                    <CardDescription className={`${styleTable.cardDescription}`}>
                        Accede a la información de los equipos disponibles en el sistema
                    </CardDescription>
                </CardHeader>
                <Separator className={`${separator.separator}`} />


                <CardContent className="my-8 mx-auto">
                    <h1 className={`${styleTable.h1}`}>
                        Filtrar Equipos...
                    </h1>


                    <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <input
                            type="text"
                            name="nombre"
                            placeholder="Nombre de Equipo"
                            className={`${styleTable.input}`}
                            value={filters.nombre}
                            onChange={handleFilterChange} />


                        <select
                            name="tipo"
                            className={`${styleTable.input}`}
                            value={filters.tipo}
                            onChange={handleFilterChange}>
                            <option
                                value="">
                                Tipo de Equipo
                            </option>
                            {tipoEquipo.map((tipo: TipoEquipoModel) => (
                                <option
                                    key={tipo.id}
                                    value={tipo.id.toString()}>{tipo.nombreTipo}
                                </option>
                            ))}
                        </select>


                        <input
                            type="text"
                            name="garantia"
                            placeholder="Garantía"
                            className={`${styleTable.input}`}
                            value={filters.garantia}
                            onChange={handleFilterChange} />


                        <input
                            type="text"
                            name="identificacionInterna"
                            placeholder="Identificación Interna"
                            className={`${styleTable.input}`}
                            value={filters.identificacionInterna}
                            onChange={handleFilterChange} />


                        <select
                            name="modelo"
                            className={`${styleTable.input}`}
                            value={filters.modelo}
                            onChange={handleFilterChange}>
                            <option
                                value="">
                                Modelo
                            </option>
                            {modelo.map((modelo: ModeloModel) => (
                                <option
                                    key={modelo.id}
                                    value={modelo.id.toString()}>
                                    {modelo.nombreModelo}
                                </option>
                            ))}
                        </select>


                        <select
                            name="marca"
                            className={`${styleTable.input}`}
                            value={filters.marca}
                            onChange={handleFilterChange}>
                            <option
                                value="">
                                Marca
                            </option>
                            {marca.map((marca: MarcaModel) => (
                                <option
                                    key={marca.id}
                                    value={marca.id.toString()}>
                                    {marca.nombreMarca}
                                </option>
                            ))}
                        </select>


                        <select
                            name="ubicacion"
                            className={`${styleTable.input}`}
                            value={filters.ubicacion}
                            onChange={handleFilterChange}>
                            <option
                                value="">
                                Ubicación
                            </option>
                            {ubicacion.map((ubicacion: UbicacionModel) => (
                                <option
                                    key={ubicacion.id}
                                    value={ubicacion.id.toString()}>
                                    {ubicacion.nombreUbicacion}
                                </option>
                            ))}
                        </select>
                        <select
                            name="proveedor"
                            className={`${styleTable.input}`}
                            value={filters.proveedor}
                            onChange={handleFilterChange}>
                            <option
                                value="">
                                Proveedor
                            </option>
                            {proveedor.map((proveedor: ProveedorModel) => (
                                <option
                                    key={proveedor.id}
                                    value={proveedor.id.toString()}>
                                    {proveedor.nombreProveedor}
                                </option>
                            ))}
                        </select>
                        <select
                            name="paisOrigen"
                            className={`${styleTable.input}`}
                            value={filters.paisOrigen}
                            onChange={handleFilterChange}>
                            <option
                                value="">
                                País de Origen
                            </option>
                            {pais.map((pais: PaisModel) => (
                                <option
                                    key={pais.id}
                                    value={pais.id.toString()}>
                                    {pais.nombrePais}
                                </option>
                            ))}
                        </select>
                        <input
                            type="date"
                            name="fechaAdquisicion"
                            placeholder="Fecha de Adquisición"
                            className={`${styleTable.input}`}
                            value={filters.fechaAdquisicion}
                            onChange={handleFilterChange} />
                    </section>
                </CardContent>
                <section className="flex justify-start items-center mb-4">
                    <select
                        name="estado"
                        value={filters.estado}
                        onChange={handleFilterChange}
                        className={`${styleTable.input}` + ' ml-2 border-2 hover:border-black'}
                    >
                        <option value="">Todos</option>
                        <option value="ACTIVO">ACTIVO</option>
                        <option value="INACTIVO">INACTIVO</option>
                    </select>


                    <Button className={`${styleTable.button}`} onClick={handleClearFilters}>Limpiar Filtros</Button>
                    <Button className={`${styleTable.button}`} onClick={handleCreate}>Agregar Equipo</Button>
                </section>
                <section className={`${styleTable.sectionTable}`}>
                    <span className={`${styleTable.titleTable}`}>
                        <h2>Listado de Equipos</h2>
                        <Badge className="ml-2 items-center h-5 mb-1">{filteredEquipos.length}</Badge>
                    </span>
                    <table className={`${styleTable.table}`}>
                        <thead>
                            <tr>
                                <th className={`${styleTable.th}`}></th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Nombre de Equipo</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Número de Serie</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Identificación Interna</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Ubicación</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Fecha de Adquisición</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Meses (Garantía)</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Tipo de Equipo</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Modelo</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Marca</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Proveedor</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>País de Origen</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Intervenciones</th>
                                <th className={`${styleTable.th} whitespace-nowrap`}>Estado</th>
                                <th className="p-2 text-left border-b-2 border-gray-200"></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white">
                            {filteredEquipos.length > 0 ? (
                                getElementosPaginaActual().map((equipo, index) => (
                                    <EquipoListado
                                        key={equipo.id}
                                        {...equipo}
                                        index={index}
                                        onOpenBajaModal={handleDelete}
                                        onOpenDetalleModal={handleViewDetail} />
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={13} className="text-center py-4">
                                        <Loading />
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    {showModalBaja && (
                        <BajaEquipoForm
                            equipo={selectedEquipo}
                            onClose={() => setShowModalBaja(false)}
                            onSuccess={handleBajaSuccess}
                            onCancel={handleBajaCancel} />
                    )}
                    {showModalDetalle && (
                        <FormDetalleEquipo
                            equipo={selectedEquipo}
                            onClose={handleCloseModalDetail} />
                    )}
                </section>
                <section className="flex justify-between items-center mt-4">
                    <Button
                        className={`${styleTable.button}`}
                        onClick={handlePaginaAnterior}
                        disabled={paginaActual === 1}>
                        Atrás
                    </Button>
                    <span className="mx-2 px-4 py-2 rounded-md bg-black text-white">
                        Página {paginaActual} de {Math.ceil(filteredEquipos.length / elementosPagina)}
                    </span>
                    <Button className={`${styleTable.button}`}
                        onClick={handleSiguientePagina}
                        disabled={paginaActual >= Math.ceil(filteredEquipos.length / elementosPagina)}>
                        Siguiente
                    </Button>
                </section>
            </Card>
        </div>
    );
};


export default ReporteEquipos;


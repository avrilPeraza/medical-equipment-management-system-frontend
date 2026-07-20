"use client"
import * as React from 'react';
import { ProveedorModel, ModeloModel, UbicacionModel, TipoEquipoModel, PaisModel, MarcaModel } from '@/app/types';
import { fetchPaises, fetchModelos, fetchProveedores, fetchUbicaciones, fetchTiposEquipos, fetchMarcas } from '@/app/services/api';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { HiOutlineDownload } from "react-icons/hi";
import { useCurrentUser } from '@/hooks/useCurrentUser';
import ButtonBack from '@/app/components/Button-back';
import separator from '../../styles/Separator.module.css';
import formStyle from '../../styles/FormEquipo.module.css';
import { FormError } from '@/app/components/Form-error';
import { FormSuccess } from '@/app/components/Form-success';
import AlertAction from '@/app/components/Alert';


const EquipoForm = () => {
    const user = useCurrentUser();

    //estados para los campos del formulario
    const [nombreEquipo, setNombreEquipo] = useState<string>("");
    const [idetificacionInterna, setIdInterna] = useState<string>("");
    const [fechaAdquisicion, setFechaAdq] = useState<Date | null>(null);
    const [numeroSerie, setNumSerie] = useState<string>("");
    const [cantMesesGarantia, setGarMeses] = useState<string>("");

    //estados para la selección de opciones
    const [idPais, setPaises] = useState<PaisModel[]>([]);
    const [selectedPaisId, setSelectedPaisId] = useState<number>(0);

    const [idTipoEquipo, setTiposEquipos] = useState<TipoEquipoModel[]>([]);
    const [selectedTipoEquipoId, setSelectedTipoEquipoId] = useState<number>(0);

    const [idProveedor, setProveedores] = useState<ProveedorModel[]>([]);
    const [selectedProveedorId, setSelectedProveedorId] = useState<number>(0);

    const [idModelo, setIdModelos] = useState<ModeloModel[]>([]);
    const [selectedModeloId, setSelectedModeloId] = useState<number>(0);
    const [modelos, setModelos] = useState<ModeloModel[]>([]);

    const [idMarca, setMarcas] = useState<MarcaModel[]>([]);
    const [selectedMarcaId, setSelectedMarcaId] = useState<number>(0);

    const [idUbicacion, setUbicaciones] = useState<UbicacionModel[]>([]);
    const [selectedUbicacionId, setSelectedUbicacionId] = useState<number>(0);

    const [imagenEquipo, setImagenEquipo] = useState<string | null>(null);
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);

    const [errorIdInterna, setErrorIdInterna] = useState<string | null>(null)
    const [errorNumeroSerie, setErrorNumeroSerie] = useState<string | null>(null)
    const [errorNombre, setErrorNombre] = useState<string | null>(null)
    const [errorGarantia, setErrorGarantia] = useState<string | null>(null)
    const [errorTipoEquipo, setErrorTipoEquipo] = useState<string | null>(null)
    const [errorModelo, setErrorModelo] = useState<string | null>(null)
    const [errorMarca, setErrorMarca] = useState<string | null>(null)
    const [errorProveedor, setErrorProveedor] = useState<string | null>(null)
    const [errorPais, setErrorPais] = useState<string | null>(null)
    const [errorUbicacion, setErrorUbicacion] = useState<string | null>(null)
    const [error, setError] = useState<string | undefined>("")
    const [mensaje, setMensaje] = useState<string | undefined>("")

    useEffect(() => {
        const fetchAllData = async () => {
            try{
                const [paises, modelos, marcas, proveedores, ubicaciones, tipos] =  await Promise.all([
                    fetchPaises(user?.token),
                    fetchModelos(user?.token),
                    fetchMarcas(user?.token),
                    fetchProveedores(user?.token),
                    fetchUbicaciones(user?.token),
                    fetchTiposEquipos(user?.token),
                ]);
                setPaises(paises);
                setIdModelos(modelos);
                setModelos(modelos);
                setMarcas(marcas);
                setProveedores(proveedores);
                setUbicaciones(ubicaciones);
                setTiposEquipos(tipos);

            }catch(error){
                console.error("Error al cargar datos: ", error );
            }
        };
        fetchAllData();
    },[user?.token]);

    useEffect(() => {
        const actualizarModelosFiltrados = () => {
            if(selectedMarcaId !== 0){            
                const modelosFiltrados = idModelo.filter(modelo => Number(modelo.idMarca) === selectedMarcaId);              
            setModelos(modelosFiltrados);
            }else{
                setModelos(idModelo)
            }
            setSelectedModeloId(0);
        };

        actualizarModelosFiltrados();

    },[selectedMarcaId, idModelo]);

    const handleFechaAdqChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedDate = e.target.value ? new Date(e.target.value) : null; 
        setFechaAdq(selectedDate);
    };

    const handleImagenEquipoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;
        if (file) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            if (typeof reader.result === 'string') {
            setImagenEquipo(reader.result); 
            }
        };
        reader.onerror = error => {
            console.log("ERROR:", error);
        };
        }
    };

    const validar = async () => {
        let formIsValid = true;
        const regex = /^[a-zA-Z0-9\s]+$/

        if (!cantMesesGarantia) {
        setErrorGarantia("Debes ingresar los meses de garantía del equipo");
        formIsValid = false;
        } else {
        setErrorGarantia(null);
        }

        if (selectedUbicacionId === 0) {
        setErrorUbicacion("Debes seleccionar una Ubicación");
        formIsValid = false;
        } else {
        setErrorUbicacion(null);
        }

        if (selectedProveedorId === 0) {
        setErrorProveedor("Debes seleccionar un Proveedor");
        formIsValid = false;
        } else {
        setErrorProveedor(null);
        }

        if (selectedPaisId === 0) {
        setErrorPais("Debes seleccionar un País de Origen");
        formIsValid = false;
        } else {
        setErrorPais(null);
        }

        if (selectedModeloId === 0) {
        setErrorModelo("Debes seleccionar un Modelo");
        formIsValid = false;
        } else {
        setErrorModelo(null);
        }

        if (selectedMarcaId === 0) {
        setErrorMarca("Debes seleccionar una Marca");
        formIsValid = false;
        } else {
        setErrorMarca(null);
        }

        if (selectedTipoEquipoId === 0) {
        setErrorTipoEquipo("Debes seleccionar un Tipo de Equipo");
        formIsValid = false;
        } else {
        setErrorTipoEquipo(null);
        }

        if (!nombreEquipo) {
        setErrorNombre("Debes ingresar un nombre de equipo");
        formIsValid = false;
        } else if (!regex.test(nombreEquipo)) {
        setErrorNombre("El nombre del equipo no puede contener signos especiales");
        formIsValid = false;
        } else {
        setErrorNombre(null);
        }

        if (!idetificacionInterna) {
        setErrorIdInterna("Debes ingresar el ID interno del equipo");
        formIsValid = false;
        } else if (!regex.test(idetificacionInterna)) {
        setErrorIdInterna("El ID interno no puede contener signos especiales");
        formIsValid = false;
        } else {
        setErrorIdInterna(null);
        }

        if (!numeroSerie) {
        setErrorNumeroSerie("Debes ingresar un número de serie");
        formIsValid = false;
        } else {
        setErrorNumeroSerie(null);
        }

        return formIsValid;
    };

    const addEquipo = async (e: React.FormEvent<HTMLFormElement>) => { 
        e.preventDefault();

        const formIsValid = await validar()

        if (formIsValid) {

        const formData = {
            nombreEquipo,
            idetificacionInterna,
            fechaAdquisicion,
            numeroSerie: Number(numeroSerie),
            cantMesesGarantia: Number(cantMesesGarantia),
            idPais: selectedPaisId,
            idTipoEquipo: selectedTipoEquipoId,
            idProveedor: selectedProveedorId,
            idModelo: selectedModeloId,
            idMarca: selectedMarcaId,
            idUbicacion: selectedUbicacionId,
            imagen: imagenEquipo ? imagenEquipo.split(',')[1] : null, // solo la parte Base64hgf
        };
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos`, {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            'Authorization': `Bearer ${user?.token}`
            },
            body: JSON.stringify(formData)
        });
        if (!response.ok) {
            const mensajeError = await response.text();
            setError(mensajeError);
            setMensaje(undefined)

        }

        if(response.ok){

            const mensaje = await response.text()
            setMensaje(mensaje)
            setShowSuccessAlert(true)
            setError(undefined)

            setNombreEquipo("");
            setIdInterna("");
            setNumSerie("");
            setGarMeses("");
            setSelectedPaisId(0);
            setSelectedTipoEquipoId(0);
            setSelectedProveedorId(0);
            setSelectedModeloId(0);
            setSelectedMarcaId(0);
            setSelectedUbicacionId(0);
            setImagenEquipo(null)
            setFechaAdq(null)
        }   
        }
    };

    return (
        <div className="mx-20">
            <ButtonBack url='/'/>
            <Card className={`${formStyle.card}`}>
                <CardHeader className={`${formStyle.cardHeader}`}>
                    <CardTitle className={`${formStyle.cardTitle}`}>
                    Registrar un Equipo
                    <Image src={"/electrocardiograma.png"} alt='ico' height={50} width={50} className='mr-6' />
                    </CardTitle>            
                    <CardDescription className={`${formStyle.cardDescription }`}>Aquí puedes agregar un nuevo equipo a nuestro sistema.</CardDescription>
                </CardHeader>
                <Separator className={`${separator.separator}`}/>
                <CardContent className={`${formStyle.CardContent}`}>
                    <h4 className="m-4 mb-8">Por favor, proporciona la información requerida para completar el registro.</h4>
                    <form onSubmit={addEquipo} className='space-y-8 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-8'>  
                        <div className='space-y-6'>
                        <section className={`${formStyle.section}`}>
                            <label className={`${formStyle.label}`}>Nombre de Equipo <strong className='text-red-900'>*</strong></label>
                            <input
                            type="text"
                            name="nombre"
                            className={`${formStyle.input} border-zinc-300`}
                            value={nombreEquipo}
                            onChange={(event) => setNombreEquipo(event.target.value)}
                            placeholder="Nombre de Equipo" />
                            {errorNombre && <p className={`${formStyle.errorMessage}`}>{errorNombre}</p>}
                        </section>

                        <section className={`${formStyle.section}`}>
                            <label className={`${formStyle.label}`}>Tipo de Equipo <strong className='text-red-900'>*</strong></label>
                            <select
                            className={`${formStyle.input} border-zinc-300`}
                            value={selectedTipoEquipoId}
                            onChange={(event) => setSelectedTipoEquipoId(Number(event.target.value))}>
                            <option value="">Seleccione un Tipo de Equipo</option>
                            {idTipoEquipo && idTipoEquipo.map((tipoEquipo) => (
                                <option key={tipoEquipo.id} value={tipoEquipo.id} title="Tipo Equipo">
                                {tipoEquipo.nombreTipo}
                                </option>
                            ))}
                            </select>
                            {errorTipoEquipo && <p className={`${formStyle.errorMessage}`}>{errorTipoEquipo}</p>}
                        </section>

                        <section className={`${formStyle.section}`}>
                            <label className={`${formStyle.label}`}>Marca <strong className='text-red-900'>*</strong></label>
                            <select
                            className={`${formStyle.input} border-zinc-300`}
                            value={selectedMarcaId}
                            onChange={(event) => setSelectedMarcaId(Number(event.target.value))}>
                            <option value="">Seleccione una Marca</option>
                            {idMarca && idMarca.map((marca) => (
                                <option key={marca.id} value={marca.id} title="Marca">
                                {marca.nombreMarca}
                                </option>
                            ))}
                            </select>
                            {errorMarca && <p className={`${formStyle.errorMessage}`}>{errorMarca}</p>}
                        </section>

                        <section className={`${formStyle.section}`}>
                            <label className={`${formStyle.label}`}>Modelo <strong className='text-red-900'>*</strong></label>
                            <select
                            className={`${formStyle.input} border-zinc-300`}
                            value={selectedModeloId}
                            onChange={(event) => setSelectedModeloId(Number(event.target.value))}>
                            <option value="">Seleccione un Modelo</option>
                            {modelos && modelos.map((modelo) => (
                                <option key={modelo.id} value={modelo.id} title="Modelo">
                                {modelo.nombreModelo}
                                </option>
                            ))}
                            </select>
                            {errorModelo && <p className={`${formStyle.errorMessage}`}>{errorModelo}</p>}
                        </section>

                        <section className={`${formStyle.section}`}>
                            <label className={`${formStyle.label}`}>Número de Serie <strong className='text-red-900'>*</strong></label>
                            <input
                            type="number"
                            className={`${formStyle.input} border-zinc-300`}
                            value={numeroSerie}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNumSerie(e.target.value)}
                            placeholder="Número de Serie" title="Numero de Serie"
                            />
                            {errorNumeroSerie && <p className={`${formStyle.errorMessage}`}>{errorNumeroSerie}</p>}

                        </section>

                        <section className={`${formStyle.section}`}>
                            <label className={`${formStyle.label}`}>Meses de Garantía <strong className='text-red-900'>*</strong></label>
                            <input
                            type="number"
                            className={`${formStyle.input} border-zinc-300`}
                            value={cantMesesGarantia}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGarMeses(e.target.value)}
                            placeholder="Meses de Garantia" title="Meses de garantia"
                            />
                            {errorGarantia && <p className={`${formStyle.errorMessage}`}>{errorGarantia}</p>}

                        </section>

                        <section className={`${formStyle.section}`}>
                            <label className={`${formStyle.label}`}>Fecha de Adquisición <strong className='text-red-900'>*</strong></label>
                            <input
                            type="date"
                            className={`${formStyle.input} border-zinc-300`}
                            value={fechaAdquisicion ? fechaAdquisicion.toISOString().split('T')[0] : ''}
                            onChange={handleFechaAdqChange}
                            placeholder="Fecha de Adquisición"
                            />
                        </section>

                        <section className={`${formStyle.section}`}>
                            <label className={`${formStyle.label}`}>País de Origen <strong className='text-red-900'>*</strong></label>
                            <select
                            className={`${formStyle.input} border-zinc-300`}
                            value={selectedPaisId}
                            onChange={(event) => setSelectedPaisId(Number(event.target.value))}
                            >
                            <option value="">Seleccione un País de Origen</option>
                            {idPais.map((pais) => (
                                <option key={pais.id} value={pais.id} title="Pais de Origen del Equipo">
                                {pais.nombrePais}
                                </option>
                            ))}
                            </select>
                            {errorPais && <p className={`${formStyle.errorMessage}`}>{errorPais}</p>}
                        </section>

                        <section className={`${formStyle.section}`}>
                            <label className={`${formStyle.label}`}>Proveedor <strong className='text-red-900'>*</strong></label>
                            <select
                            className={`${formStyle.input} border-zinc-300`}
                            value={selectedProveedorId}
                            onChange={(event) => setSelectedProveedorId(Number(event.target.value))}
                            >
                            <option value="">Seleccione un Proveedor</option>
                            {idProveedor.map((proveedor) => (
                                <option key={proveedor.id} value={proveedor.id} title="Proveedor del Equipo">
                                {proveedor.nombreProveedor}
                                </option>
                            ))}
                            </select>
                            {errorProveedor && <p className={`${formStyle.errorMessage}`}>{errorProveedor}</p>}
                        </section>

                        <section className={`${formStyle.section}`}>
                            <label className={`${formStyle.label}`}>Identificación Interna (12345ABCD) <strong className='text-red-900'>*</strong></label>
                            <input
                            type="text"
                            className={`${formStyle.input} border-zinc-300`}
                            value={idetificacionInterna}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIdInterna(e.target.value)}
                            placeholder="Identificación Interna"
                            title="Identificacion Interna" />
                            {errorIdInterna && <p className={`${formStyle.errorMessage}`}>{errorIdInterna}</p>}

                        </section>

                        <section className={`${formStyle.section}`}>
                            <label className={`${formStyle.label}`}>Ubicación <strong className='text-red-900'>*</strong></label>
                            <select
                            className={`${formStyle.input} border-zinc-300`}
                            value={selectedUbicacionId}
                            onChange={(event) => setSelectedUbicacionId(Number(event.target.value))}
                            >
                            <option value="">Seleccione una Ubicación</option>
                            {idUbicacion.map((ubicacion) => (
                                <option key={ubicacion.id} value={ubicacion.id} title="Ubicacion del equipo">
                                {ubicacion.nombreUbicacion}
                                </option>
                            ))}
                            </select>
                            {errorUbicacion && <p className={`${formStyle.errorMessage}`}>{errorUbicacion}</p>}
                        </section>
                        </div>

                        <section className="flex flex-col items-center justify-center">
                        <div className="relative border border-zinc-300 rounded-lg w-96 h-80 flex items-center justify-center mb-4 overflow-hidden">
                            {imagenEquipo && (
                            <Image
                                src={imagenEquipo}
                                alt="Imagen de Equipo"
                                width={10}
                                height={10}
                                className="absolute top-0 left-0 w-full h-full object-cover transition transform hover:scale-105"/>
                            )}
                            {!imagenEquipo && (
                            <span className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                                Imagen de Equipo  <strong className='text-red-900'>*</strong>
                            </span>
                            )}
                        </div>
                        <input
                            type="file"
                            onChange={handleImagenEquipoChange}
                            className="hidden"
                            id="input-imagen-equipo"/>
                        <label
                            htmlFor="input-imagen-equipo"
                            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:border-black hover:border-2 py-2 px-4 rounded-md cursor-pointer flex items-center">
                            <HiOutlineDownload className='mr-2' />
                            Seleccionar Imagen
                        </label>
                        </section>
                        <div className="flex flex-col items-center space-y-6">
                        <AlertAction type="success" message={showSuccessAlert ? mensaje ?? '' : ""} onClose={() => setShowSuccessAlert(false)} />
                        
                        <FormError message={error} />
                        <button type="submit" className={`${formStyle.button}`}>
                            Registrar Equipo
                        </button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}

export default EquipoForm

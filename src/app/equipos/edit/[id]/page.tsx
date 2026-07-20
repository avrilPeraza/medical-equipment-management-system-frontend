"use client"
import * as React from "react";
import { useState, useEffect } from "react";
import { ProveedorModel, ModeloModel, UbicacionModel, TipoEquipoModel, PaisModel, MarcaModel } from "@/app/types";
import { fetchPaises, fetchModelos, fetchProveedores, fetchUbicaciones, fetchTiposEquipos, fetchIdEquipo, fetchMarcas } from "@/app/services/api";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { HiOutlineDownload } from "react-icons/hi";
import { format } from "date-fns";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import ConfirmacionDialog from "@/app/components/Confirmar-accion";
import AlertAction from "@/app/components/Alert";
import ButtonBack from "@/app/components/Button-back";
import formStyle from '../../../styles/FormEquipo.module.css';
import separator from '../../../styles/Separator.module.css';
import { FormSuccess } from "@/app/components/Form-success";
import { FormError } from "@/app/components/Form-error";




const EquipoEditForm = () => {
    const router = useRouter();
    const user = useCurrentUser();
    const { id } = useParams()


    const [nombreEquipo, setNombreEquipo] = useState<string>("");
    const [idetificacionInterna, setIdInterna] = useState<string>("");
    const [fechaAdquisicion, setFechaAdq] = useState<Date | null>(null);
    const [numeroSerie, setNumSerie] = useState<number>(0);
    const [cantMesesGarantia, setGarMeses] = useState<number>(0);


    const [idPais, setPaises] = useState<PaisModel[]>([]);
    const [selectedPaisId, setSelectedPaisId] = useState<number>(0);


    const [idTipoEquipo, setTiposEquipos] = useState<TipoEquipoModel[]>([]);
    const [selectedTipoEquipoId, setSelectedTipoEquipoId] = useState<number>(0);


    const [idProveedor, setProveedores] = useState<ProveedorModel[]>([]);
    const [selectedProveedorId, setSelectedProveedorId] = useState<number>(0);


    const [idModelo, setModelos] = useState<ModeloModel[]>([]);
    const [selectedModeloId, setSelectedModeloId] = useState<number>(0);




    const [idMarca, setMarcas] = useState<MarcaModel[]>([]);
    const [selectedMarcaId, setSelectedMarcaId] = useState<number>(0);


    const [idUbicacion, setUbicaciones] = useState<UbicacionModel[]>([]);
    const [selectedUbicacionId, setSelectedUbicacionId] = useState<number>(0);


    const [errorNombre, setErrorNombre] = useState<string | null>(null)
    const [errorGarantia, setErrorGarantia] = useState<string | null>(null)
    const [errorTipoEquipo, setErrorTipoEquipo] = useState<string | null>(null)
    const [errorModelo, setErrorModelo] = useState<string | null>(null)
    const [errorMarca, setErrorMarca] = useState<string | null>(null)
    const [errorProveedor, setErrorProveedor] = useState<string | null>(null)
    const [errorPais, setErrorPais] = useState<string | null>(null)
    const [errorUbicacion, setErrorUbicacion] = useState<string | null>(null)
    const [imagenURL, setImagenURL] = useState<string | null>(null);


    const [showCancelAlert, setShowCancelAlert] = useState<boolean>(false);
    const [showSuccessAlert, setShowSuccessAlert] = useState<boolean>(false);


    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [mensaje, setMensaje] = useState<string>();
    const [mensajeError, setMensajeError] = useState<string>();




    useEffect(() => {
        const fetchImage = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos/${id}/imagen`, {
                    headers: {
                        "Accept": "image/png,image/jpeg,image/gif",
                        'Authorization': `Bearer ${user?.token}`
                    }
                });
                if (!response.ok) {
                    throw new Error('Error fetching image');
                }
                const imageBlob = await response.blob();
                const imageURL = URL.createObjectURL(imageBlob);
                setImagenURL(imageURL);
            } catch (error) {
                console.error('Error fetching image:', error);
            }
        };


        fetchImage();
    }, [id, user?.token]);


    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const [paises, modelos, marcas, proveedores, ubicaciones, tipos] = await Promise.all([
                    fetchPaises(user?.token),
                    fetchModelos(user?.token),
                    fetchMarcas(user?.token),
                    fetchProveedores(user?.token),
                    fetchUbicaciones(user?.token),
                    fetchTiposEquipos(user?.token),
                ]);
                setPaises(paises);
                setModelos(modelos);
                setMarcas(marcas);
                setProveedores(proveedores);
                setUbicaciones(ubicaciones);
                setTiposEquipos(tipos);
            } catch (error) {
                console.error("Error al cargar datos: ", error);
            }
        };
        fetchAllData();
    }, [user?.token]);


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
                    setImagenURL(reader.result);


                }
            };
            reader.onerror = error => {
                console.log("ERROR:", error);
            };
        }
    };


    const validar = async () => {
        let formIsValid = true;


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
        } else {
            setErrorNombre(null);
        }
        return formIsValid;
    };


    const handleConfirmCancel = () => {
        setIsConfirmOpen(false);
        setShowCancelAlert(true);
        setTimeout(() => {
            setShowCancelAlert(false);
            window.location.reload();
        }, 2000);
    }


    const editEquipo = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();


        const formIsValid = await validar();


        if (formIsValid) {
            setIsConfirmOpen(true);
        } else {
            setIsConfirmOpen(false);
        }
    };


    const handleConfirmContinue = async () => {


        if (isConfirmOpen == true) {
            try {
                const formData = {
                    id,
                    nombreEquipo,
                    idetificacionInterna,
                    fechaAdquisicion,
                    numeroSerie,
                    cantMesesGarantia,
                    idPais: selectedPaisId,
                    idTipoEquipo: selectedTipoEquipoId,
                    idProveedor: selectedProveedorId,
                    idModelo: selectedModeloId,
                    idMarca: selectedMarcaId,
                    idUbicacion: selectedUbicacionId,
                    imagen: imagenURL ? imagenURL.split(',')[1] : null, // Solo la parte Base64
                };


                const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        'Authorization': `Bearer ${user?.token}`
                    },
                    body: JSON.stringify(formData)
                });


                if (response.ok) {
                    const mensajeSuccess = await response.text();
                    setShowSuccessAlert(true);
                    setMensaje(mensajeSuccess);
                    setMensajeError(undefined);


                    setTimeout(() => {
                        setShowSuccessAlert(false);
                        router.push('/equipos/read');
                    }, 4000);
                } else {
                    const mensajeError = await response.text();
                    setMensajeError(mensajeError);
                    setMensaje(undefined);
                }
            } catch (error) {
                console.error('Error al actualizar el equipo:', error);
            }
            setIsConfirmOpen(false);
        }
    };




    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await fetchIdEquipo(id as string, user?.token)


                if (data) {
                    setNombreEquipo(data.nombreEquipo || "");
                    setIdInterna(data.idetificacionInterna || "");
                    setFechaAdq(data.fechaAdquisicion ? new Date(data.fechaAdquisicion) : null);
                    setNumSerie(data.numeroSerie || "");
                    setGarMeses(data.cantMesesGarantia || 0);
                    setSelectedPaisId(data.idPais || 0);
                    setSelectedTipoEquipoId(data.idTipoEquipo || 0);
                    setSelectedProveedorId(data.idProveedor || 0);
                    setSelectedModeloId(data.idModelo || 0);
                    setSelectedMarcaId(data.idMarca || 0);
                    setSelectedUbicacionId(data.idUbicacion || 0);
                }
            } catch (error) {
                console.log("ERROR: ", error)
            }
        }
        fetchData()
    }, [id, user?.token])




    return (
        <div className="mx-20">
            <ConfirmacionDialog
                open={isConfirmOpen}
                onClose={handleConfirmCancel}
                onContinue={handleConfirmContinue}
                title="Actualización de Datos"
                message="¿Estás seguro de que deseas continuar con la actualización del Equipo?"
            />
            <ButtonBack url="/equipos/read" />


            <Card className={`${formStyle.card}`}>
                <CardHeader className={`${formStyle.cardHeader}`}>
                    <CardTitle className={`${formStyle.cardTitle}`}>
                        Actualizar Equipo
                        <Image src={"/electrocardiograma.png"} alt='ico' height={50} width={50} className='mr-6' />
                    </CardTitle>
                    <CardDescription className={`${formStyle.cardDescription}`}>Aquí puedes actualizar un equipo en nuestro sistema.</CardDescription>
                </CardHeader>
                <Separator className={`${separator.separator}`} />
                <CardContent className={`${formStyle.CardContent}`}>
                    <h4 className="m-4 mb-8">Por favor, proporciona la información requerida para completar la actualización.</h4>
                    <form onSubmit={editEquipo} className='space-y-8 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6'>
                        <div className="space-y-6">
                            <section className={`${formStyle.section}`}>
                                <label className={`${formStyle.label}`}>Nombre de Equipo <strong className='text-red-900'>*</strong></label>
                                <input
                                    type="text"
                                    name="nombre"
                                    className={`${formStyle.input} border-zinc-300`}
                                    value={nombreEquipo}
                                    onChange={(event) => setNombreEquipo(event.target.value)}
                                    placeholder="Nombre de Equipo" title="Nombre Equipo" />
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
                            </section >


                            <section className={`${formStyle.section}`}>
                                <label className={`${formStyle.label}`}>Modelo <strong className='text-red-900'>*</strong></label>
                                <select
                                    className={`${formStyle.input} border-zinc-300`}
                                    value={selectedModeloId}
                                    onChange={(event) => setSelectedModeloId(Number(event.target.value))}>
                                    <option value="">Seleccione un Modelo</option>
                                    {idModelo && idModelo.map((modelo) => (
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
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNumSerie(parseInt(e.target.value))}
                                    placeholder="Número de Serie"
                                    readOnly title="El Número de serie no se puede modificar" />
                            </section>


                            <section className={`${formStyle.section}`}>
                                <label className={`${formStyle.label}`}>Garantía <strong className='text-red-900'>*</strong></label>
                                <input
                                    type="number"
                                    className={`${formStyle.input} border-zinc-300`}
                                    value={cantMesesGarantia}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGarMeses(Number(e.target.value))}
                                    placeholder="Meses de Garantía" title="Meses de garantía" />
                                {errorGarantia && <p className="text-red-500 text-sm mt-1">{errorGarantia}</p>}
                            </section>


                            <section className={`${formStyle.section}`}>
                                <label className={`${formStyle.label}`}>Fecha de Adquisición <strong className='text-red-900'>*</strong></label>
                                <input
                                    type="date"
                                    className={`${formStyle.input} border-zinc-300`}
                                    value={fechaAdquisicion ? format(fechaAdquisicion, 'yyyy-MM-dd') : ''}
                                    onChange={handleFechaAdqChange}
                                    placeholder="Fecha de Adquisición"
                                />
                            </section>


                            <section className={`${formStyle.section}`}>
                                <label className={`${formStyle.label}`}>País de Origen <strong className='text-red-900'>*</strong></label>
                                <select
                                    className={`${formStyle.input} border-zinc-300`}
                                    value={selectedPaisId}
                                    onChange={(event) => setSelectedPaisId(Number(event.target.value))}>
                                    <option value="">Seleccione un País de Origen</option>
                                    {idPais.map((pais) => (
                                        <option key={pais.id} value={pais.id} title="País de Origen del Equipo">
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
                                    onChange={(event) => setSelectedProveedorId(Number(event.target.value))}>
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
                                <label className={`${formStyle.label}`}>Identificación Interna <strong className='text-red-900'>*</strong></label>
                                <input
                                    type="text"
                                    className={`${formStyle.input} border-zinc-300`}
                                    value={idetificacionInterna}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIdInterna(e.target.value)}
                                    placeholder="Identificación Interna"
                                    readOnly title="La ID interna no se puede modificar" />
                            </section>


                            <section className={`${formStyle.section}`}>
                                <label className={`${formStyle.label}`}>Ubicación <strong className='text-red-900'>*</strong></label>
                                <select
                                    className={`${formStyle.input} border-zinc-300`}
                                    value={selectedUbicacionId}
                                    onChange={(event) => setSelectedUbicacionId(Number(event.target.value))}>
                                    <option value="">Seleccione una Ubicación</option>
                                    {idUbicacion.map((ubicacion) => (
                                        <option key={ubicacion.id} value={ubicacion.id} title="Ubicacion del equipo">
                                            {ubicacion.nombreUbicacion}
                                        </option>
                                    ))}
                                </select>
                                {errorUbicacion && <p className={`${formStyle.errorMessage}`}>{errorUbicacion}</p>}
                            </section>
                        </div >


                        <section className="flex flex-col items-center justify-center">
                            <div className="relative border border-zinc-300 rounded-lg w-96 h-80 flex items-center justify-center mb-4 overflow-hidden">
                                {imagenURL && (
                                    <Image
                                        width={10}
                                        height={10}
                                        src={imagenURL}
                                        alt="Imagen de Equipo"
                                        className="absolute top-0 left-0 w-full h-full object-cover transition transform hover:scale-105"
                                    />
                                )}
                                {!imagenURL && (
                                    <span className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                                        Imagen de Equipo <strong className='text-red-900'>*</strong>
                                    </span>
                                )}
                            </div>


                            <input
                                type="file"
                                onChange={handleImagenEquipoChange}
                                className="hidden"
                                id="input-imagen-equipo"
                            />
                            <label htmlFor="input-imagen-equipo"
                                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:border-black hover:border-2 py-2 px-4 rounded-md cursor-pointer flex items-center">
                                <HiOutlineDownload className='mr-2' />
                                Seleccionar Imagen
                            </label>
                        </section>


                        <section className="mt-6 text-center">
                            <AlertAction type="success" message={showSuccessAlert ? mensaje ?? '' : ""} onClose={() => setShowSuccessAlert(false)}/>
                            <FormError message={mensajeError} />
                            <AlertAction type="cancel" message={showCancelAlert ? 'La actualización ha sido cancelada.' : ""} onClose={() => setShowCancelAlert(false)} />
                            <button type="submit" className={`${formStyle.button}`}>
                                Actualizar Equipo
                            </button>
                        </section>
                    </form >


                </CardContent>
            </Card>
        </div >
    );
}
export default EquipoEditForm;


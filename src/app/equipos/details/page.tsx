"use client"
import { EquipoModel, MarcaModel, ModeloModel, PaisModel, ProveedorModel, TipoEquipoModel, UbicacionModel } from '@/app/types'
import { useState, useEffect } from "react"
import Image from 'next/image'
import { format } from 'date-fns'
import { Card, CardDescription, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useCurrentUser } from '@/hooks/useCurrentUser'
import separator from '../../styles/Separator.module.css'
import style from '../../styles/Details.module.css'
import { Badge } from '@/components/ui/badge'
import Loading from '@/app/components/Loading'


interface FormDetalleEquipoProps {
    equipo: EquipoModel | null
    onClose: () => void
}


const FormDetalleEquipo = ({ equipo, onClose }: FormDetalleEquipoProps) => {
    const user = useCurrentUser();
    const [imagenURL, setImagenURL] = useState<string>();
    const [equipoData, setEquipoData] = useState<EquipoModel>();
    const [marca, setMarca] = useState<MarcaModel>();
    const [modelo, setModelo] = useState<ModeloModel>();
    const [pais, setPais] = useState<PaisModel>();
    const [proveedor, setProveedor] = useState<ProveedorModel>();
    const [tipoEquipo, setTipoEquipo] = useState<TipoEquipoModel>();
    const [ubicacion, setUbicacion] = useState<UbicacionModel>();


    const fetchRelacion = async (url: string) => {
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
    };


    useEffect(() => {
        if (equipo) {
            setEquipoData(equipo);
        }
    }, [equipo]);


    useEffect(() => {
        if (equipoData) {
            const fetchEquipoData = async () => {
                try {
                    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos/${equipoData.id}/imagen`, {
                        headers: {
                            "Accept": "image/png,image/jpeg,image/gif"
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


            fetchEquipoData();
        }
    }, [equipoData]);


    useEffect(() => {
        // Obtener datos relacionados una vez que equipoData haya sido actualizado
        const fetchRelacionData = async () => {
            if (equipoData?.id) {
                const [modeloData, marcaData, paisData, proveedorData, tipoEquipoData, ubicacionData] = await Promise.all([
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/modelos/${equipoData.idModelo.id}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/marcas/${equipoData.idMarca.id}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/paises/${equipoData.idPais.id}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/proveedores/${equipoData.idProveedor.id}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/tiposEquipo/${equipoData.idTipoEquipo.id}`),
                    fetchRelacion(`${process.env.NEXT_PUBLIC_BACKEND_URL}/ubicaciones/${equipoData.idUbicacion.id}`)
                ]);


                setMarca(marcaData);
                setModelo(modeloData);
                setPais(paisData);
                setProveedor(proveedorData);
                setTipoEquipo(tipoEquipoData);
                setUbicacion(ubicacionData);
            }
        };


        fetchRelacionData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [equipoData]);




    const formatDate = (date: number) => {
        const formattedDate = new Date(date);


        return format(formattedDate, 'dd/MM/yyyy');
    };


    const getEstadoClass = (estado: string | undefined) => {
        return estado === "ACTIVO" ? "text-[13px] bg-green-500 hover:bg-green-800 text-white shadow-md shadow-black text-center py-[2px] px-[4px] rounded "
            : "text-[13px] bg-red-500 hover:bg-red-800 text-white shadow-md shadow-black px-[4px] text-center rounded py-[2px] ";
    };


    return (


        <section className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-80">
            <div className='bg-white p-10 rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] relative'>
                <div className='p-6'>
                    <button onClick={onClose} className="absolute top-2 right-2 py-2 px-2 rounded-sm text-black text-xl">
                        x
                    </button>
                    <CardTitle className='text-4xl text-center font-semibold mb-2 ml-2'>{equipoData?.nombreEquipo}</CardTitle>
                    <CardDescription className='font-medium text-center text-base ml-2 mb-4'>Visualiza los datos más importantes de este equipo</CardDescription>
                    <Separator className={`${separator.separator}`} />


                    <section className="flex mt-4">
                        <section className="w-1/2">
                            <section className="relative border border-black rounded-lg w-full h-80 flex items-center justify-center mb-4 overflow-hidden">
                                <div className="relative border-2 rounded-lg w-96 h-80 flex items-center justify-center mb-4">
                                    {imagenURL && (
                                        <Image
                                            width={10}
                                            height={10}
                                            src={imagenURL}
                                            alt="Imagen de Equipo"
                                            className="w-full h-full object-cover transition transform hover:scale-105"
                                        />
                                    )}
                                    {!imagenURL && (
                                        <span className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
                                             <Loading />
                                        </span>
                                    )}
                                </div>
                            </section>


                            <section className='flex items-center justify-start space-x-4'>
                                <Badge className={getEstadoClass(equipoData?.estado)}>{equipoData?.estado}</Badge>
                                <Badge className="text-[13px] bg-black hover:bg-blue-gray-500 text-white shadow-md shadow-blue-gray-500 px-[4px] text-center rounded py-[2px]">ID: {equipoData?.idetificacionInterna}</Badge>
                            </section>
                        </section>


                        <section className='grid grid-cols-2 gap-4'>
                            <div className="ml-4">
                                <label className={`${style.label}`}><strong>Número de serie:</strong></label>
                                <label className={`${style.label}`}><strong>Ubicación:</strong></label>
                                <label className={`${style.label}`}><strong>Garantía:</strong></label>
                                <label className={`${style.label}`}><strong>Tipo de Equipo:</strong></label>
                                <label className={`${style.label}`}><strong>Modelo:</strong></label>
                                <label className={`${style.label}`}><strong>Marca:</strong></label>
                                <label className={`${style.label}`}><strong>Proveedor:</strong></label>
                                <label className={`${style.label}`}><strong>País de origen:</strong></label>
                                <label className={`${style.label}`}><strong>Fecha de Adquisición:</strong></label>
                            </div>


                            <div className="ml-4">
                                <label className={`${style.label}`}>{equipoData?.numeroSerie}</label>
                                <label className={`${style.label}`}>{ubicacion?.nombreUbicacion}</label>
                                <label className={`${style.label}`}>{equipoData?.cantMesesGarantia} Meses</label>
                                <label className={`${style.label}`}>{tipoEquipo?.nombreTipo}</label>
                                <label className={`${style.label}`}>{modelo?.nombreModelo}</label>
                                <label className={`${style.label}`}>{marca?.nombreMarca}</label>
                                <label className={`${style.label}`}>{proveedor?.nombreProveedor}</label>
                                <label className={`${style.label}`}>{pais?.nombrePais}</label>
                                <label className={`${style.label}`}>{formatDate(equipoData?.fechaAdquisicion ?? 0)}</label>
                            </div>
                        </section>
                    </section>
                </div>
            </div>
        </section>
    );
}


export default FormDetalleEquipo;


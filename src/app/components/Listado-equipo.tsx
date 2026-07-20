"use client"


import * as React from 'react';
import { useState, useEffect } from 'react';
import { EquipoModel } from '../types';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import Image from 'next/image';
import { FaEye, FaPen, FaTrash, FaWrench } from 'react-icons/fa';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import styleForm from '../styles/Tabla.module.css'
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InterventionModal } from '@/components/ui/modal-intervencion';


const EquipoListado = ({
    index,
    onOpenDetalleModal,
    onOpenBajaModal,
    ...param
}: EquipoModel & {
    imagenBlob?: Blob;
    index: number;
    onOpenDetalleModal: (equipo: EquipoModel) => void;
    onOpenBajaModal: (equipo: EquipoModel) => void;
}) => {
    const router = useRouter();
    const user = useCurrentUser();
    const [imagenURL, setImagenURL] = useState<string | null>(null);
    const [modalEquipment, setModalEquipment] = useState<EquipoModel | null>(null); // Estado para el modal




    useEffect(() => {
        const fetchImage = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos/${param.id}/imagen`, {
                    headers: {
                        "Accept": "image/png,image/jpeg,image/gif"
                    }
                });
                if (!response.ok) {
                    throw new Error('Error fetching image');
                }
                const imageBlob = await response.blob();
                const imageURL = URL.createObjectURL(imageBlob);
                setImagenURL((prevURL) => (prevURL !== imageURL ? imageURL : prevURL));


                console.log("imagen obtenida", imagenURL)
            } catch (error) {
                console.error('Error fetching image:', error);
            }
        };


        fetchImage();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [param.id, user?.token]);




    const handleEdit = () => {
        router.push(`/equipos/edit/${param.id}`);
    };


    const formatDate = (date: number) => {
        // Cambiar formato de fecha yyyy-MM-dd si hay una fecha válida
        const formattedDate = new Date(date);


        return format(formattedDate, 'dd/MM/yyyy');
    };


    const getEstadoClass = (estado: string) => {
        return estado === "ACTIVO" ? "px-4 text-sm bg-green-600 border-b-2 border-gray-200"
            : "px-2 text-sm bg-red-600 border-b-2 border-gray-200";
    };


    return (
        <>
            <tr className={index % 2 === 0 ? 'bg-gray-100' : 'bg-white'}>
                <td className="py-2 px-4 text-start min-w-[100px]">
                    <div>
                        {imagenURL ? (
                            <Image width={400} height={400} src={imagenURL} alt="Equipo" className="w-16 h-16 object-cover rounded-full" style={{ borderRadius: '35%' }} />
                        ) : (
                            '      '
                        )}
                    </div>
                </td>
                <td className={styleForm.tableCellStyles}>{param.nombreEquipo}</td>
                <td className={styleForm.tableCellStyles}>{param.numeroSerie}</td>
                <td className={styleForm.tableCellStyles}>{param.idetificacionInterna}</td>
                <td className={styleForm.tableCellStyles}>{param.idUbicacion?.nombreUbicacion || 'N/A'}</td>
                <td className={styleForm.tableCellStyles}>{formatDate(param.fechaAdquisicion)}</td>
                <td className={styleForm.tableCellStyles}>{param.cantMesesGarantia}</td>
                <td className={styleForm.tableCellStyles}>{param.idTipoEquipo?.nombreTipo || 'N/A'}</td>
                <td className={styleForm.tableCellStyles}>{param.idModelo?.nombreModelo || 'N/A'}</td>
                <td className={styleForm.tableCellStyles}>{param.idMarca?.nombreMarca || 'N/A'}</td>
                <td className={styleForm.tableCellStyles}>{param.idProveedor?.nombreProveedor || 'N/A'}</td>
                <td className={styleForm.tableCellStyles}>{param.idPais?.nombrePais || 'N/A'}</td>
                <td className={styleForm.tableCellStyles}>
                    <Button
                        onClick={() => setModalEquipment(param)}
                        className=" hover:bg-grey-600"
                    >
                        Ver Historial
                    </Button>
                    {modalEquipment && (
                        <InterventionModal
                            equipment={{
                                id: modalEquipment.id,
                                name: modalEquipment.nombreEquipo,
                                model: modalEquipment.idModelo?.nombreModelo,
                                serialNumber: modalEquipment.numeroSerie,
                            }}
                            onClose={() => setModalEquipment(null)}
                        />
                    )}
                </td>
                <td className={`${styleForm.tableCellStyles} justify-center`}>
                    <Badge className={getEstadoClass(param.estado)}>{param.estado}</Badge>
                </td>
                {param.estado !== "INACTIVO" ? ( // si estado es Inactivo los botones no se muestran en la fila
                    <td className="px-8 py-4 whitespace-nowrap text-sm font-medium">
                        <a onClick={handleEdit} className="text-black hover:text-indigo-900"><FaPen /></a>
                        <a onClick={() => onOpenBajaModal(param)} className="ml-2 text-red-600 hover:text-red-900"><FaTrash /></a>
                        <a onClick={() => onOpenDetalleModal(param)} className='ml-2'><FaEye /></a>
                        <a
                            onClick={() => router.push(`/intervencion/create/${param.id}`)}
                            className="ml-2"
                        >
                            <FaWrench />
                        </a>
                    </td>
                ) : (
                    <td className="px-8 py-4 whitespace-nowrap text-sm font-medium">
                        <a onClick={() => onOpenDetalleModal(param)} className='px-10 py-10 ml-2'><FaEye /></a>
                        <br/>
                        <br/>
                        <a onClick={() => router.push(`/intervencion/create/${param.id}`)} className="ml-2"><FaWrench /></a>
                    </td>
                )}
            </tr>
        </>
    );
};


export default EquipoListado;


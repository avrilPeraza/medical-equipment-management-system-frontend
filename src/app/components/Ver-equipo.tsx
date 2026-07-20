import * as React from 'react'
import { EquipoModel } from '../types'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import Image from "next/image";
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';


const VerEquipo = ({equipo}: {equipo: EquipoModel | null, onClose: () => void}) => {
    const [imagenURL, setImagenURL] = useState<string | null>(null);

    useEffect(() => {
        const fetchImage = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos/${equipo?.id}/imagen`, {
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

        fetchImage();
    }, [equipo]);


    return (
        <div className='m-4 max-h-[600px]'>
            <Card className='p-4 m-4 w-full max-w-lg'>
                <CardHeader className='space-y-3 items-start'>
                    <div className="relative border-2 border-black rounded-lg w-[400px] h-60 flex items-center justify-center mb-4 overflow-hidden">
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
                        <span className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
                            Imagen Equipo
                        </span>
                        )}
                    </div>
                    <div className='space-x-3'>
                        <span><Badge className='bg-red-600 h-[22px] mt-0'>{equipo?.estado}</Badge></span>
                        <span><Badge className='h-[22px] mt-0'>ID: {equipo?.idetificacionInterna}</Badge></span>
                    </div>
                <CardTitle className='text-black font-bold font-serif text-3xl'>{equipo?.nombreEquipo}</CardTitle>
                </CardHeader>

                <div className="w-full bg-white p-4">
                    <div className="space-y-2">
                        <p className="text-zinc-700  m-2 "><b>Número de Serie:</b> {equipo?.numeroSerie}</p>
                        <p className="text-zinc-700  m-2 "><b>Ubicación:</b> {equipo?.idUbicacion.nombreUbicacion}</p>
                        <p className="text-zinc-700  m-2 "><b>Fecha de Adquisición:</b> {equipo?.fechaAdquisicion.toString().split('T')[0]}</p>
                        <p className="text-zinc-700  m-2 "><b>Meses de Garantía:</b> {equipo?.cantMesesGarantia}</p>
                        <p className="text-zinc-700  m-2"><b>Tipo de Equipo:</b> {equipo?.idTipoEquipo.nombreTipo}</p>
                        <p className="text-zinc-700  m-2 "><b>Modelo:</b> {equipo?.idModelo.nombreModelo}</p>
                        <p className="text-zinc-700  m-2 "><b>Proveedor:</b> {equipo?.idProveedor.nombreProveedor}</p>
                        <p className="text-zinc-700  m-2 "><b>País de Origen:</b> {equipo?.idPais.nombrePais}</p>        
                    </div>
                </div>
            </Card>
        </div>
    )
}

export default VerEquipo
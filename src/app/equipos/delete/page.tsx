"use client"
import { useState, useEffect } from 'react';
import { EquipoModel } from '@/app/types';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import ConfirmacionDialog from '@/app/components/Confirmar-accion';
import styleDelete from '../../styles/FormDelete.module.css'
import separator from '../../styles/Separator.module.css'




const BajaEquipoForm = ({ equipo, onClose, onSuccess, onCancel }: { equipo: EquipoModel | null; onClose: () => void; onSuccess: (message: string) => void; onCancel: (message: string) => void }) => {
    const [razon, setRazon] = useState<string>("");
    const [comentario, setComentario] = useState<string>("");
    const [errorRazon, setErrorRazon] = useState<string | null>(null)
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);


    const user = useCurrentUser();


    useEffect(() => {
        if (!equipo) {
            console.error('No se proporcionó equipo para dar de baja');
            return;
        }
    }, [equipo]);


    const validar = () => {
        let formIsValid = true;


        if (!razon) {
            setErrorRazon("Debes ingresar una razón")
            formIsValid = false;
        } else {
            setErrorRazon(null);
        }


        return formIsValid
    };


    const handleConfirmCancel = () => {
        setIsConfirmOpen(false);
        onCancel("La baja del equipo ha sido cancelada.")
    }




    const handleConfirmContinue = async () => {
        if (!equipo || !user?.id) {
            console.error('No se puede proceder sin equipo o usuario');
            return;
        }


        const today = new Date();


        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;


        const idUser = Number(user.id);


        const fromData = {
            razon,
            comentario,
            fecha: formattedDate,
            idUsuario: idUser,
        };


        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos/bajaEquipo/${equipo.id}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify(fromData)
            });


            if (response.ok) {
                const mensaje = await response.text()
                onSuccess(mensaje);
                window.location.reload();


            } else {


                console.error('Error al dar de baja el equipo');
            }
        } catch (error) {
            console.error('Error al enviar la solicitud:', error);
        }


        setIsConfirmOpen(false);
    };


    const darBaja = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();


        const datosValidos = validar();
        if (datosValidos) {
            setIsConfirmOpen(true);
        }
    };


    const handleBackClick = () => {
        onClose();
    }


    return (
        <section className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-80">
            <div className='bg-white rounded-lg shadow-lg max-w-4xl relative mt-10 mb-10'>
                <ConfirmacionDialog
                    open={isConfirmOpen}
                    onClose={handleConfirmCancel}
                    onContinue={handleConfirmContinue}
                    title="Baja de Equipo"
                    message="¿Estás seguro de que deseas continuar con la baja del Equipo?" />
                <div className="">
                    <button onClick={onClose} className="absolute top-2 right-2 py-2 px-2 rounded-sm text-black text-xl">
                        x
                    </button>
                    <div className='p-4 pb-10 m-4 mt-5'>
                        <CardHeader>
                            <CardTitle className='text-3xl'>
                                Baja de Equipo
                            </CardTitle>
                            <CardDescription className='text-gray-700 font-medium'>
                                Completa la información de la baja del equipo
                            </CardDescription>
                        </CardHeader>
                        <Separator className={`${separator.separator}`} />
                        <form className='mt-10' onSubmit={darBaja}>
                            <div className="mb-4 items-center space-y-2">
                                <label>Nombre de Equipo</label>
                                <input
                                    type="text"
                                    name="nombreEquipo"
                                    className={`${styleDelete.input}`}
                                    value={equipo?.nombreEquipo}
                                    disabled />
                            </div>
                            <div className="mb-6 items-center space-y-2">
                                <label>Razón de baja <strong className='text-red-900'>*</strong></label>
                                <input
                                    type="text"
                                    name="razon"
                                    className={`${styleDelete.input}`}
                                    value={razon}
                                    onChange={(event) => setRazon(event.target.value)}
                                    placeholder="Razón" />
                                {errorRazon && <p className="text-red-500 text-sm mt-1">{errorRazon}</p>}
                            </div>
                            <div className="mb-6 items-center space-y-2">
                                <label>Comentario</label>
                                <textarea
                                    name="comentario"
                                    className={`${styleDelete.input}`}
                                    value={comentario}
                                    onChange={(event) => setComentario(event.target.value)}
                                    placeholder="Comentarios..." />
                            </div>
                            <div className="flex justify-center items-center">
                                <button type="submit" className={styleDelete.buttonClasses}>Dar de Baja Equipo</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
};


export default BajaEquipoForm;




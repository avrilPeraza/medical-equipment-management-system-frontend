"use client"


import ButtonBack from "@/app/components/Button-back";
import Loading from "@/app/components/Loading";
import { IntervencionSchema } from "@/app/schemas";
import styleForm from '@/app/styles/FormUser.module.css';
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Form, FormProvider, useForm } from "react-hook-form";
import separatorStyle from '@/app/styles/Separator.module.css';
import { z } from "zod";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { FormSuccess } from "@/app/components/Form-success";
import { FormError } from "@/app/components/Form-error";
import { EquipoModel, TipoIntervencionModal } from "@/app/types";
import { fetchTipoIntervenciones } from "@/app/services/api";
import { useParams, useRouter } from "next/navigation";
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import formStyle from '@/app/styles/FormEquipo.module.css';
import { FaWrench } from "react-icons/fa";
import ConfirmacionDialog from "@/app/components/Confirmar-accion";
import AlertAction from "@/app/components/Alert";
import { Textarea } from "@/components/ui/textarea";




const RegistrarIntervencion = () => {
    const [loading, setLoading] = useState(true);
    const user = useCurrentUser();
    const [error, setError] = useState<string | undefined>("");
    const [success, setSuccess] = useState<string | null>("");


    const router = useRouter();
    const { id } = useParams()


    //estados para la selección de opciones
    const [idTipoIntervencion, setTipoIntervencion] = useState<TipoIntervencionModal[]>([])
    const [selectedTipoIntervencionId, setSelectedTipoIntervencionId] = useState<number>(0);
    const [equipo, setEquipo] = useState<EquipoModel | null>(null)
    const [imagenURL, setImagenURL] = useState<string | null>(null);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [intervencionData, setIntervencionData] = useState<any | null>(null);
    const [cancelMessage, setCancelMessage] = useState<string | null>(null);


    useEffect(() => {
        const getTipoIntervencion = async () => {
            try {
                const tipos = await fetchTipoIntervenciones(user?.token)
                const tiposActivos = tipos.filter((tipo: TipoIntervencionModal) => tipo.estado === "ACTIVO")
                setTipoIntervencion(tiposActivos);


            } catch (error) {
                console.error("Error al cargar datos de intervencion: ", error);
            }
        };
        getTipoIntervencion();
    }, [user?.token]);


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
        if (user) setLoading(false);
    }, [user]);


    const form = useForm<z.infer<typeof IntervencionSchema>>({
        resolver: zodResolver(IntervencionSchema),
        defaultValues: {
            motivo: "",
            observacion: "",
            idTipoIntervencion: 0
        }
    });


    useEffect(() => {
        const getEquipo = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos/${id}`, {
                    headers: {
                        'Authorization': `Bearer ${user?.token}`
                    }
                });
                const equipoData = await response.json();
                setEquipo(equipoData);
            } catch (error) {
                console.error("Error al cargar datos de equipo: ", error);
            }
        };
        if (id) {
            getEquipo();
        }
    }, [id, user?.token]);




    useEffect(() => {
        if (user) setLoading(false);
    }, [user]);


    const onSubmit = async (data: any) => {
        if (selectedTipoIntervencionId === 0) {
            setError("Debe seleccionar un tipo de intervención.");
            return;
        }
        console.log("tipo intervencion " + selectedTipoIntervencionId)
        const today = new Date();


        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;


        const dataToSend = {
            ...data,
            idTipoIntervencion: selectedTipoIntervencionId,
            idUsuario: user?.id,
            fechaHora: formattedDate,
            idEquipo: id
        };


        setIntervencionData(dataToSend)
        setIsConfirmOpen(true)
    };


    const handleConfirmCancel = () => {
        setIsConfirmOpen(false);
        setSuccess(null);
        setCancelMessage("El registro de la intervención ha sido cancelado.");
        setIntervencionData(null);
        form.reset();
        setSelectedTipoIntervencionId(0)
    }
    const handleConfirmContinue = async () => {
        if (!intervencionData) return;


        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/intervenciones`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${user?.token}`
                },
                body: JSON.stringify(intervencionData)
            });


            if (!response.ok) {
                const mensajeError = await response.text()
                setTimeout(() => {
                    setError(mensajeError)
                    setSuccess(null)
                }, 2000)
            } else {
                const mensajeSuccess = await response.text()
                setTimeout(() => {
                    setSuccess(mensajeSuccess)
                    setError(undefined)
                    form.reset()
                }, 2000)
            }


        } catch (error) {
            console.error("Error al registrar intervención:", error)
        }


        setIsConfirmOpen(false)
        setIntervencionData(null)
        setSelectedTipoIntervencionId(0)
    };




    if (loading) {
        return <Loading />;
    }
    return (
        <div className='mx-20'>
            <ButtonBack url='/equipos/read' />
            <ConfirmacionDialog
                open={isConfirmOpen}
                onClose={handleConfirmCancel}
                onContinue={handleConfirmContinue}
                title="Confirmar Registro"
                message="¿Estás seguro de que deseas registrar esta intervención?"
            />
            <AlertAction type="cancel" message={cancelMessage} onClose={() => setCancelMessage(null)} />


            <Card className='p-8 pb-20'>
                <CardHeader className='space-y-3'>
                    <div className='flex justify-between'>
                        <div className='flex flex-row-reverse justify-between items-center'>
                            <CardTitle className='text-4xl font-semibold'>
                                Registro de Intervenciones
                            </CardTitle>
                            <FaWrench className='text-6xl mr-4' />
                        </div>
                    </div>
                    <CardDescription className='text-base font-medium'>
                        Realiza intervenciones de forma rápida y precisa para optimizar la gestión.
                    </CardDescription>
                </CardHeader>


                <Separator className={`${separatorStyle.separator}`} />


                <div className="flex flex-col items-center gap-4 my-6">
                    <div className="relative border border-zinc-300 rounded-lg w-96 h-80 flex items-center justify-center mb-4 overflow-hidden">
                        {imagenURL ? (
                            <Image
                                width={5}
                                height={5}
                                src={imagenURL}
                                alt="Imagen de Equipo"
                                className="absolute top-0 left-0 w-full h-full object-cover transition transform hover:scale-105"
                            />
                        ) : (
                            <span className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                                <Loading />
                            </span>
                        )}
                    </div>
                    <h2 className="text-lg font-semibold text-gray-700">
                        {equipo?.nombreEquipo}
                    </h2>
                </div>


                <FormProvider {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 my-10 mb-4 mx-12 lg:mx-40">
                        <div className="space-y-7 mb-6">
                            <FormField
                                control={form.control}
                                name="motivo"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Motivo <strong className="text-red-900">*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field} className={`${styleForm.input}`} type="text" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="observacion"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Observacion <strong className="text-red-900">*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Textarea {...field} className={`${styleForm.input}`}/>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="idTipoIntervencion"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Tipo de intervención <strong className="text-red-900">*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <section className={`${formStyle.section}`}>


                                                <select
                                                    className={`${formStyle.input} border-zinc-300`}
                                                    value={selectedTipoIntervencionId}
                                                    onChange={(event) => setSelectedTipoIntervencionId(Number(event.target.value))}
                                                >
                                                    <option value="">Seleccione un Tipo de Intervención</option>
                                                    {idTipoIntervencion && idTipoIntervencion.map((tipo) => (
                                                        <option
                                                            key={tipo.id}
                                                            value={tipo.id}
                                                            title="Tipo de Intervencion"
                                                        >
                                                            {tipo.nombreTipo}
                                                        </option>
                                                    ))}
                                                </select>


                                            </section>


                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="flex flex-col items-center space-y-6">
                            <Button className='' type="submit">
                                Registrar Intervencion
                            </Button>
                        </div>
                    </form>
                </FormProvider>
                {error && <FormError message={error} />}
                <AlertAction type="success" message={success} onClose={() => setSuccess(null)} />
                <AlertAction type="cancel" message={cancelMessage} onClose={() => setCancelMessage(null)} />


            </Card>
        </div>
    );


};


export default RegistrarIntervencion;


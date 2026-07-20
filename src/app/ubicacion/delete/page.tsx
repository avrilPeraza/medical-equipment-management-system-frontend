"use client"
import ButtonBack from "@/app/components/Button-back";
import ConfirmacionDialog from "@/app/components/Confirmar-accion"
import Loading from "@/app/components/Loading";
import { BajaUbicacionSchema } from "@/app/schemas";
import { fetchUbicaciones } from "@/app/services/api";
import { UbicacionModel } from "@/app/types";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MdLocationOff } from "react-icons/md";
import { z } from "zod";
import separatorStyle from '../../../app/styles/Separator.module.css';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import styleForm from '../../../app/styles/FormUser.module.css';
import { Input } from "@/components/ui/input";
import { FormSuccess } from "@/app/components/Form-success";
import { FormError } from "@/app/components/Form-error";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import AlertAction from "@/app/components/Alert";




const EliminarUbicacion = () => {


    const [loading, setLoading] = useState(true);
    const user = useCurrentUser();
    const [error, setError] = useState<string | undefined>("");
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);
    const [mensaje, setMensaje] = useState<string | null>(null);
    const [ubicaciones, setUbicaciones] = useState<UbicacionModel[]>([])
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [showCancelAlert, setShowCancelAlert] = useState<boolean>(false);
    const [valorInputUbicacion, setValorInputUbicacion] = useState("");
    const [mostrarOpcionesUbicaciones, setMostrarOpcionesUbicaciones] = useState(false);
    const [ubicacionFiltrado, setUbicacionFiltrado] = useState<UbicacionModel[]>([]);


    const form = useForm<z.infer<typeof BajaUbicacionSchema>>({
        resolver: zodResolver(BajaUbicacionSchema),
        defaultValues: {
            ubicacion: "",
            razon: "",
            comentario: "",
        }
    });


    useEffect(() => {
        if (user) setLoading(false);
    }, [user]);


    useEffect(() => {
        const getUbicacion = async () => {
            const ubicaciones = await fetchUbicaciones(user?.token);
            const ubicacionActivas = ubicaciones.filter((ubicacion: UbicacionModel) => ubicacion.estado === "ACTIVO")
            setUbicaciones(ubicacionActivas);
        };
        getUbicacion();
    }, [user?.token]);


    useEffect(() => {
        if (valorInputUbicacion === "") {
            setUbicacionFiltrado(ubicaciones);
        } else {
            const filtrado = ubicaciones.filter((ubiaciones) => ubiaciones.nombreUbicacion.startsWith(valorInputUbicacion));
            setUbicacionFiltrado(filtrado);
        }
    }, [valorInputUbicacion, ubicaciones]);


    const handleInputChangeUbicacion = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValorInputUbicacion(e.target.value);
        setMostrarOpcionesUbicaciones(true);
    }




    const { setValue, reset } = form;


    const handledUbicacionSeleccionado = (nombreUbicacion: string) => {
        const ubicacion = ubicacionFiltrado?.find((ubi: UbicacionModel) => ubi.nombreUbicacion == nombreUbicacion);
        if (ubicacion) {
            setValue("ubicacion", ubicacion.id.toString());
            setValorInputUbicacion(ubicacion.nombreUbicacion);
        }
        setMostrarOpcionesUbicaciones(false);
    };


    const onSubmit = async () => {
        setIsConfirmOpen(true)
    }


    const handleConfirmCancel = () => {
        setIsConfirmOpen(false);
        setShowCancelAlert(true);
    }


    const handleConfirmContinue = async () => {
        const formData = form.getValues();


        const today = new Date();


        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const fechaFinal = `${year}-${month}-${day}`;


        const idUser = Number(user?.id);


        const allData = {
            fecha: fechaFinal,
            idUbicacion: formData.ubicacion,
            idUsuario: idUser,
            razon: formData.razon,
            comentario: formData.comentario,


        };




        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/ubicaciones/bajaUbicacion`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                'Authorization': `Bearer ${user?.token}`
            },
            body: JSON.stringify(allData)
        });


        if (!response.ok) {
            const mensajeError = await response.text();


            setTimeout(() => {
                setError(mensajeError);
            }, 3000)




        }


        if (response.ok) {
            const mensajeSuccess = await response.text();


            setTimeout(() => {
                setMensaje(mensajeSuccess);
                setShowSuccessAlert(true);
                setError(undefined);


                reset();
                setValorInputUbicacion("");
            }, 3000)




        }
        setIsConfirmOpen(false);
    }




    if (loading) {
        return <Loading />;
    }


    return (
        <div className='mx-20'>
            <ConfirmacionDialog
                open={isConfirmOpen}
                onClose={handleConfirmCancel}
                onContinue={handleConfirmContinue}
                title="Baja de Ubicación"
                message="¿Estás seguro de que deseas continuar con la baja de la ubicación?"
            />
            <ButtonBack url='/' />
            <Card className='p-8 pb-20'>
                <CardHeader className='space-y-3'>
                    <div className='flex justify-between'>
                        <div className='flex flex-row-reverse justify-between items-center'>
                            <CardTitle className='text-4xl font-semibold'>
                                Baja de Ubicación
                            </CardTitle>
                            <MdLocationOff className='text-6xl mr-4' />
                        </div>
                    </div>
                    <CardDescription className='text-base font-medium'>
                        Registra la baja de ubicación para mantener actualizado el inventario.
                    </CardDescription>
                </CardHeader>
                <Separator className={`${separatorStyle.separator}`} />
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6 my-10 mb-4 mx-12 lg:mx-40'>
                        <div className='space-y-7 mb-6'>
                            <div className="relative">
                                <FormField
                                    control={form.control}
                                    name='ubicacion'
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className={`text-lg font-semibold`}>
                                                Nueva ubicación <strong className='text-red-900'>*</strong>
                                            </FormLabel>
                                            <FormControl>
                                                <Input {...field}
                                                    className={`${styleForm.input} w-full`}
                                                    type='text'
                                                    value={valorInputUbicacion}
                                                    onChange={handleInputChangeUbicacion}
                                                    onFocus={() => setMostrarOpcionesUbicaciones(true)}
                                                    onBlur={() => setTimeout(() => setMostrarOpcionesUbicaciones(false), 200)}
                                                    placeholder="Ingresa una ubicación"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                {mostrarOpcionesUbicaciones && ubicacionFiltrado.length > 0 && (
                                    <ul
                                        className="absolute bg-white shadow-lg border rounded max-h-60 overflow-auto z-10 text-black w-full">
                                        {ubicacionFiltrado.map((ubicacion) => (
                                            <li className="pl-4 py-1 border-separate border-[1px] border-black rounded-sm cursor-pointer"
                                                key={ubicacion.nombreUbicacion}
                                                onMouseDown={() => handledUbicacionSeleccionado(ubicacion.nombreUbicacion)}>
                                                {ubicacion.nombreUbicacion}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <Separator className={`${separatorStyle.separator}`} />
                            <FormField
                                control={form.control}
                                name='razon'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Razón de Baja <strong className='text-red-900'>*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field}
                                                className={`${styleForm.input}`}
                                                type='text' />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />


                            <FormField
                                control={form.control}
                                name='comentario'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Comentario <strong className='text-red-900'>*</strong>
                                        </FormLabel >
                                        <FormControl>
                                            <Textarea  {...field}
                                                className={`${styleForm.input}`}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <AlertAction type="success" message={showSuccessAlert ? mensaje ?? '' : ""} onClose={() => setShowSuccessAlert(false)} />
                        <FormError message={error} />
                        <AlertAction type="cancel" message={showCancelAlert ? 'La baja de la ubicación ha sido cancelada.' : null} onClose={() => setShowCancelAlert(false)} />
                        <Button type='submit' className='w-[250px] lg:w-[400px] mx-20 lg:mx-72'>
                            Eliminar Ubicación
                        </Button>
                    </form>
                </Form>
            </Card>
        </div>
    )
}


export default EliminarUbicacion


"use client"


import ButtonBack from "@/app/components/Button-back";
import Loading from "@/app/components/Loading";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useEffect, useState } from "react";
import { MdEditLocationAlt } from "react-icons/md";
import separatorStyle from '../../../app/styles/Separator.module.css';
import styleForm from '../../../app/styles/FormUser.module.css';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";


import { FormError } from "@/app/components/Form-error";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UbicacionSchema } from "@/app/schemas";
import { z } from "zod";
import { fetchUbicaciones } from "@/app/services/api";
import { UbicacionModel } from "@/app/types";
import ConfirmacionDialog from "@/app/components/Confirmar-accion";
import AlertAction from "@/app/components/Alert";


const ModificarUbicacion = () => {


    const [loading, setLoading] = useState(true);
    const user = useCurrentUser();
    const [error, setError] = useState<string | undefined>("");


    const [ubicaciones, setUbicaciones] = useState<UbicacionModel[]>([])
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [showCancelAlert, setShowCancelAlert] = useState<boolean>(false);
    const [valorInputUbicacion, setValorInputUbicacion] = useState("");
    const [mostrarOpcionesUbicaciones, setMostrarOpcionesUbicaciones] = useState(false);
    const [ubicacionFiltrado, setUbicacionFiltrado] = useState<UbicacionModel[]>([]);
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);
    const [mensaje, setMensaje] = useState<string | null>(null);


    const form = useForm<z.infer<typeof UbicacionSchema>>({
        resolver: zodResolver(UbicacionSchema),
        defaultValues: {
            id: "",
            numero: "",
            cama: "",
            nombreUbicacion: "",
            piso: "",
            sector: "",
        }
    });


    useEffect(() => {
        if (user) setLoading(false);
    }, [user]);


    useEffect(() => {
        const getUbicacion = async () => {
            const ubicaciones = await fetchUbicaciones(user?.token);
            setUbicaciones(ubicaciones);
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
            setValue("nombreUbicacion", ubicacion.nombreUbicacion);
            setValue("numero", ubicacion.numero.toString());
            setValue("cama", ubicacion.cama || "");
            setValue("piso", ubicacion.piso.toString());
            setValue("sector", ubicacion.sector);
            setValue("id", ubicacion.id.toString());
            setValorInputUbicacion(ubicacion.nombreUbicacion);
        }
        setMostrarOpcionesUbicaciones(false);
    };




    const onSubmit = async () => {
        setIsConfirmOpen(true)
    }


    const handleConfirmCancel = () => {
        setIsConfirmOpen(false);
        reset();
        setShowCancelAlert(true);
    }


    const handleConfirmContinue = async () => {
        const formData = form.getValues();


        const allData = {
            ...formData,
        };




        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/ubicaciones`, {
            method: "PUT",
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
            setMensaje(mensajeSuccess);
            setShowSuccessAlert(true);
            form.reset();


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
                title="Actualización de Datos"
                message="¿Estás seguro de que deseas continuar con la actualización de tus datos?"
            />
            <ButtonBack url='/' />
            <Card className='p-8 pb-20'>
                <CardHeader className='space-y-3'>
                    <div className='flex justify-between'>
                        <div className='flex flex-row-reverse justify-between items-center'>
                            <CardTitle className='text-4xl font-semibold'>
                                Modificación de Ubicación
                            </CardTitle>
                            <MdEditLocationAlt className='text-6xl mr-4' />
                        </div>
                    </div>
                    <CardDescription className='text-base font-medium'>
                        Mantén actualizadas las ubicaciones de equipos en cada área.
                    </CardDescription>
                </CardHeader>
                <Separator className={`${separatorStyle.separator}`} />


                <p className="text-base font-medium space-y-20 mt-6 ml-10">Visualiza y edita los datos actuales de la ubicación según sea necesario.</p>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6 my-10 mb-4 mx-12 lg:mx-40'>
                        <div className='space-y-7 mb-6'>
                            <Label className="font-medium lg:text-lg md:text-base sm:text-base">Selecciona una Ubicación a modificar: </Label>
                            <div className="relative">
                                <FormField
                                    control={form.control}
                                    name='id'
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className={`text-lg font-semibold`}>
                                                Ubicación <strong className='text-red-900'>*</strong>
                                            </FormLabel>
                                            <FormControl>
                                                <Input {...field}
                                                    className={`${styleForm.input} w-full`}
                                                    type='text'
                                                    value={valorInputUbicacion}
                                                    onChange={handleInputChangeUbicacion}
                                                    onFocus={() => setMostrarOpcionesUbicaciones(true)}
                                                    onBlur={() => setTimeout(() => setMostrarOpcionesUbicaciones(false), 200)}
                                                    placeholder="Ingresa una ubicación" />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                {mostrarOpcionesUbicaciones && ubicacionFiltrado.length > 0 && (
                                    <ul className="absolute bg-white shadow-lg border rounded max-h-60 overflow-auto z-10 text-black w-full">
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
                                name='nombreUbicacion'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Nombre de Ubicación <strong className='text-red-900'>*</strong>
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
                                name='sector'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Sector <strong className='text-red-900'>*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Select
                                                onValueChange={field.onChange} value={field.value}>
                                                <SelectTrigger
                                                    className={`${styleForm.input}`}>
                                                    <SelectValue
                                                        placeholder="Seleccione un Sector" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value='Policlinico'>Policlínico</SelectItem>
                                                    <SelectItem value='Internacion'>Internación</SelectItem>
                                                    <SelectItem value='Emergencia'>Emergencia</SelectItem>
                                                    <SelectItem value='CTI'>CTI</SelectItem>
                                                    <SelectItem value='Otro'>Otro</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name='numero'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Número <strong className='text-red-900'>*</strong>
                                        </FormLabel >
                                        <FormControl>
                                            <Input {...field}
                                                className={`${styleForm.input}`}
                                                type='number' />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name='piso'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Piso <strong className='text-red-900'>*</strong>
                                        </FormLabel >
                                        <FormControl>
                                            <Input {...field}
                                                className={`${styleForm.input}`}
                                                type='number' />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                            <FormField
                                control={form.control}
                                name='cama'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Cama
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field || ""}
                                                className={`${styleForm.input}`}
                                                type='text' />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                        </div>
                        <AlertAction type="success" message={showSuccessAlert ? mensaje ?? '' : ""} onClose={() => setShowSuccessAlert(false)} />
                        <FormError message={error} />
                        <AlertAction type="cancel" message={showCancelAlert ? 'La actualización ha sido cancelada.' : null} onClose={() => setShowCancelAlert(false)} />
                        <Button type='submit' className='w-[250px] lg:w-[400px] mx-20 lg:mx-72'>
                            Modificar Ubicación
                        </Button>
                    </form>
                </Form>
            </Card>
        </div>
    )
}


export default ModificarUbicacion


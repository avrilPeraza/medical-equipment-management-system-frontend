"use client"
import ButtonBack from "@/app/components/Button-back";
import ConfirmacionDialog from "@/app/components/Confirmar-accion"
import Loading from "@/app/components/Loading";
import { MovimientoSchema } from "@/app/schemas";
import { fetchEquipo, fetchUbicaciones } from "@/app/services/api";
import { EquipoModel, UbicacionModel } from "@/app/types";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MdSwapHorizontalCircle } from "react-icons/md";
import { z } from "zod";
import separatorStyle from '../../../app/styles/Separator.module.css';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import styleForm from '../../../app/styles/FormUser.module.css';
import { Input } from "@/components/ui/input";
import { FormSuccess } from "@/app/components/Form-success";
import { FormError } from "@/app/components/Form-error";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import AlertAction from "@/app/components/Alert";


const MoverEquipo = () => {


    const [loading, setLoading] = useState(true);
    const user = useCurrentUser();
    const [error, setError] = useState<string | undefined>("");
    const [success, setSuccess] = useState<string | undefined>("");
    const [ubicaciones, setUbicaciones] = useState<UbicacionModel[]>([]);
    const [equipos, setEquipos] = useState<EquipoModel[]>([]);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [valorInputEquipo, setValorInputEquipo] = useState("");
    const [mostrarOpcionesEquipos, setMostrarOpcionesEquipos] = useState(false);
    const [equipoFiltrado, setEquipoFiltrado] = useState<EquipoModel[]>([]);


    const [valorInputUbicacion, setValorInputUbicacion] = useState("");
    const [mostrarOpcionesUbicaciones, setMostrarOpcionesUbicaciones] = useState(false);
    const [ubicacionFiltrado, setUbicacionFiltrado] = useState<UbicacionModel[]>([]);
    const [showCancelAlert, setShowCancelAlert] = useState<boolean>(false);
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);
    const [mensaje, setMensaje] = useState<string | null>(null);


    const form = useForm<z.infer<typeof MovimientoSchema>>({
        resolver: zodResolver(MovimientoSchema),
        defaultValues: {
            idEquipo: "",
            equipo: "",
            idInterna: "",
            sector: "",
            ubicacion: "",
            numero: "",
            piso: "",
            cama: "",
            observaciones: "",
        }
    });


    useEffect(() => {
        if (user) setLoading(false);
    }, [user]);


    const { setValue } = form;


    useEffect(() => {
        const getDatos = async () => {
            const ubicaciones = await fetchUbicaciones(user?.token);
            const ubicacionActivas = ubicaciones.filter((ubicacion: UbicacionModel) => ubicacion.estado === "ACTIVO")
            setUbicaciones(ubicacionActivas);


            const equipos = await fetchEquipo(user?.token);
            const equiposActivos = equipos.filter((equipo: EquipoModel) => equipo.estado === "ACTIVO")
            setEquipos(equiposActivos);
        };
        getDatos();
    }, [user?.token]);




    useEffect(() => {
        if (valorInputEquipo === "") {
            setEquipoFiltrado(equipos);
        } else {
            const filtrado = equipos.filter((equipo) => equipo.idetificacionInterna.startsWith(valorInputEquipo));
            setEquipoFiltrado(filtrado);
        }
    }, [valorInputEquipo, equipos]);




    const handleInputChangeEquipo = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValorInputEquipo(e.target.value);
        setMostrarOpcionesEquipos(true);
    }


    const handledEquipoSeleccionado = (idInterna: string) => {
        const equipo = equipoFiltrado?.find((eq: EquipoModel) => eq.idetificacionInterna == idInterna);
        if (equipo) {
            setValorInputEquipo(equipo.idetificacionInterna);
            setValue("equipo", equipo.nombreEquipo)
            setValue("idInterna", equipo.idetificacionInterna)
            setValue("idEquipo", equipo.id.toString());
        }


        setMostrarOpcionesEquipos(false);
    };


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


    const handledUbicacionSeleccionado = (nombreUbicacion: string) => {
        const ubicacion = ubicacionFiltrado?.find((ubi: UbicacionModel) => ubi.nombreUbicacion == nombreUbicacion);
        if (ubicacion) {
            setValue("ubicacion", ubicacion.nombreUbicacion)
            setValue("sector", ubicacion.sector)
            setValue("numero", ubicacion.numero.toString())
            setValue("piso", ubicacion.piso.toString())
            setValue("cama", ubicacion.cama || "")
            setValue("idUbicacion", ubicacion.id.toString())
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
        const fechaSalida = `${year}-${month}-${day}`;


        const allData = {
            idEquipo: Number(formData.idEquipo),
            idUbicacion: Number(formData.idUbicacion),
            fechaSalida: fechaSalida,
            idUsuario: Number(user?.id),
            observaciones: formData.observaciones,
        };


        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/ubicaciones/movimiento`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                'Authorization': `Bearer ${user?.token}`
            },
            body: JSON.stringify(allData)
        });


        if (!response.ok) {
            const mensajeError = await response.text();
            setError(mensajeError);
        }


        if (response.ok) {
            const mensajeSuccess = await response.text();
            setMensaje(mensajeSuccess);
            setShowSuccessAlert(true);


            form.reset();
            setValorInputEquipo("");
            setValorInputUbicacion("");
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
                title="Mover Equipo"
                message="¿Estás seguro de que deseas continuar con el movimiento del equipo seleccionado?"
            />
            <ButtonBack url='/' />
            <Card className='p-8 pb-20'>
                <CardHeader className='space-y-3'>
                    <div className='flex justify-between'>
                        <div className='flex flex-row-reverse justify-between items-center'>
                            <CardTitle className='text-4xl font-semibold'>
                                Movimiento de Equipo
                            </CardTitle>
                            <MdSwapHorizontalCircle className='text-6xl mr-4' />
                        </div>
                    </div>
                    <CardDescription className='text-base font-medium'>
                        Mueve los equipos entre las áreas correspondientes y asegúrate de que las ubicaciones estén correctas.
                    </CardDescription>
                </CardHeader>
                <Separator className={`${separatorStyle.separator}`} />
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6 my-10 mb-4 mx-12 lg:mx-40'>




                        <fieldset className="border border-gray-300 rounded-md p-5 space-y-4">
                            <legend className="text-lg font-semibold text-gray-700 px-2">Detalles del Equipo</legend>


                            <div className="relative">
                                <FormField
                                    control={form.control}
                                    name='idInterna'
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="lg:text-lg font-semibold">
                                                ID Interna de Equipo <strong className='text-red-900'>*</strong>
                                            </FormLabel>
                                            <FormControl>
                                                <Input {...field}
                                                    className={`${styleForm.input} w-full`}
                                                    type='text'
                                                    value={valorInputEquipo}
                                                    onChange={handleInputChangeEquipo}
                                                    onFocus={() => setMostrarOpcionesEquipos(true)}
                                                    onBlur={() => setTimeout(() => setMostrarOpcionesEquipos(false), 200)}
                                                    placeholder="Ingresa un ID Interno"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                {mostrarOpcionesEquipos && equipoFiltrado.length > 0 && (
                                    <ul className="absolute bg-white shadow-lg border rounded max-h-60 overflow-auto z-10 text-black w-full">
                                        {equipoFiltrado.map((equipo) => (
                                            <li
                                                key={equipo.id}
                                                className="pl-4 py-1 border-[1px] border-black rounded-sm cursor-pointer"
                                                onMouseDown={() => handledEquipoSeleccionado(equipo.idetificacionInterna)}>
                                                {equipo.idetificacionInterna}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>


                            <div>
                                <FormLabel className={`${styleForm.label}`}><strong>Nombre de Equipo: </strong></FormLabel>
                                <Label className={`${styleForm.label}`}>
                                    {form.getValues("equipo") || "—"}
                                </Label>
                            </div>
                        </fieldset>




                        <fieldset className="border border-gray-300 rounded-md p-5 space-y-4">
                            <legend className="text-lg font-semibold text-gray-700 px-2">Nueva Ubicación</legend>


                            <div className="relative">
                                <FormField
                                    control={form.control}
                                    name='ubicacion'
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="lg:text-lg font-semibold">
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
                                    <ul className="absolute bg-white shadow-lg border rounded max-h-60 overflow-auto z-10 text-black w-full">
                                        {ubicacionFiltrado.map((ubicacion) => (
                                            <li
                                                key={ubicacion.nombreUbicacion}
                                                className="pl-4 py-1 border-[1px] border-black rounded-sm cursor-pointer"
                                                onMouseDown={() => handledUbicacionSeleccionado(ubicacion.nombreUbicacion)}>
                                                {ubicacion.nombreUbicacion}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>


                            <FormLabel className="text-gray-500">Detalles de la Ubicación Seleccionada:</FormLabel>


                            <div>
                                <FormLabel className={`${styleForm.label}`}><strong>Sector: </strong></FormLabel>
                                <Label className={`${styleForm.label}`}>{form.getValues("sector") || "—"}</Label>
                            </div>


                            <div>
                                <FormLabel className={`${styleForm.label}`}><strong>Número: </strong></FormLabel>
                                <Label className={`${styleForm.label}`}>{form.getValues("numero") || "—"}</Label>
                            </div>


                            <div>
                                <FormLabel className={`${styleForm.label}`}><strong>Piso: </strong></FormLabel>
                                <Label className={`${styleForm.label}`}>{form.getValues("piso") || "—"}</Label>
                            </div>


                            <div>
                                <FormLabel className={`${styleForm.label}`}><strong>Cama: </strong></FormLabel>
                                <Label className={`${styleForm.label}`}>{form.getValues("cama") || "—"}</Label>
                            </div>
                        </fieldset>




                        <fieldset className="border border-gray-300 rounded-md p-5 space-y-4">
                            <legend className="text-lg font-semibold text-gray-700 px-2">Motivo del Movimiento</legend>


                            <FormField
                                control={form.control}
                                name='observaciones'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            <strong>Observaciones</strong> <strong className='text-red-900'>*</strong>
                                        </FormLabel>
                                        <p className="text-sm text-gray-500 mb-1">
                                            Por favor, ingrese un motivo u observación que justifique el movimiento del equipo.
                                        </p>
                                        <FormControl>
                                            <Textarea  {...field} className={`${styleForm.input}`} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </fieldset>


                        <FormError message={error} />
                        <AlertAction type="success" message={showSuccessAlert ? mensaje ?? '' : ""} onClose={() => setShowSuccessAlert(false)} />
                        <AlertAction type="cancel" message={showCancelAlert ? 'El movimiento del equipo ha sido cancelado.' : null} onClose={() => setShowCancelAlert(false)} />


                        <Button type='submit' className='w-[250px] lg:w-[400px] mx-20 lg:mx-72'>
                            Mover Equipo
                        </Button>
                    </form>


                </Form>
            </Card>
        </div>
    )
}


export default MoverEquipo


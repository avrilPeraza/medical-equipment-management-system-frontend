"use client"


import { update } from '../../../actions/update';
import { UpdateSchema } from '@/app/schemas';
import { fetchPerfiles } from '@/app/services/api';
import { EstadoUsuario, PerfilModel, UsuarioModel } from '@/app/types';
import { calcularFechaLimite } from '@/app/utils/validation';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { zodResolver } from '@hookform/resolvers/zod';
import { Separator } from '@radix-ui/react-separator';
import { format } from 'date-fns';
import * as React from 'react'
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import CambiarContrasena from '../contrasena/page';
import ConfirmacionDialog from '@/app/components/Confirmar-accion';
import { FaCircle, FaUserCog } from 'react-icons/fa';
import AlertAction from '@/app/components/Alert';
import separator from '../../../styles/Separator.module.css';
import styleForm from '../../../styles/FormUser.module.css';
import ButtonBack from '@/app/components/Button-back';
import { FormError } from '@/app/components/Form-error';
import Loading from '@/app/components/Loading';
import { FormSuccess } from '@/app/components/Form-success';




const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;


export const UserStatus = ({ userState }: { userState: EstadoUsuario | undefined }) => {
    let statusText;
    let statusColor;


    switch (userState) {
        case 'SIN_VALIDAR':
            statusText = 'Sin Validar';
            statusColor = 'text-yellow-600 lg:text-2xl';
            break;
        case 'VALIDO':
            statusText = 'Activo';
            statusColor = 'text-green-600 lg:text-2xl';
            break;
        case 'ELIMINADO':
            statusText = 'Eliminado';
            statusColor = 'text-red-600 lg:text-2xl';
            break;
        default:
            statusText = 'Desconocido';
            statusColor = 'text-gray-600 lg:text-2xl';
    }


    return (
        <div className='mr-4 flex justify-between space-x-3 items-center'>
            <CardTitle className='text-lg lg:text-2xl text-black'>
                {statusText}
            </CardTitle>
            <FaCircle className={`text-xl lg:text-2xl ${statusColor}`} />
        </div>
    );
};


const getUserPorID = async (id: number, token: string | null | undefined) => {


    try {
        const response = await fetch(`${BACKEND_URL}/usuarios/${id}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            }
        });
        if (!response.ok) {
            throw new Error("Error al obtener el usuario.");
        }


        const user = await response.json();
        return user;
    } catch (error) {
        console.log("Error : ", error);
    }
};


const UserEdit = ({ params }: { params: Promise<UsuarioModel> }) => {


    const user = useCurrentUser();
    const [usuarioParams, setUsuarioParams] = useState<UsuarioModel | null>(null)
    const [perfiles, setPerfiles] = useState<PerfilModel[]>([]);
    const [userData, setUserData] = useState<UsuarioModel>();
    const [isPasswordModalOpen, setPasswordModalOpen] = useState(false);
    const [successMessagePassword, setSuccessMessagePassword] = useState<string | null>(null);
    const [cancelMessagePassword, setCancelMessagePassword] = useState<string | null>(null);
    const [showCancelAlert, setShowCancelAlert] = useState<boolean>(false);
    const [showSuccesslAlert, setShowSuccessAlert] = useState<boolean>(false);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [error, setError] = useState<string | undefined>("");
    const [mensaje, setMensaje] = useState<string | undefined>("");
    const { minDate, maxDate } = calcularFechaLimite();


    const form = useForm<z.infer<typeof UpdateSchema>>({
        resolver: zodResolver(UpdateSchema),
        defaultValues: {
            nombre: "",
            apellido: "",
            nombreUsuario: "",
            documento: "",
            fechaNacimiento: "",
            mailPersonal: "",
            telefono: "",
            contrasena: "",
            idPerfil: "",
            estado: "",
        }
    });


    const { setValue, reset } = form;


    useEffect(() => {
        const fetchParams = async () => {
            const resolvedParams = await params;
            setUsuarioParams(resolvedParams);
        };
        fetchParams();
    }, [params])


    useEffect(() => {
        if (!usuarioParams) return;


        const { id } = usuarioParams;


        const fetchData = async () => {
            try {
                const data = await getUserPorID(id, user?.token);
                setUserData(data);


                if (data.fechaNacimiento) {
                    const date = new Date(data.fechaNacimiento);
                    const formattedDate = format(date, 'yyyy-MM-dd');
                    setValue("fechaNacimiento", formattedDate);
                }
                (Object.keys(data) as (keyof z.infer<typeof UpdateSchema>)[]).forEach(key => {
                    if (key !== 'fechaNacimiento') {
                        setValue(key, data[key]);
                    }
                });
            } catch (error) {
                console.log("Error obteniendo los datos del usuario", error);
            }
        };
        fetchData();


        const getPerfiles = async () => {
            const perfiles = await fetchPerfiles(user?.token);
            setPerfiles(perfiles);
        };
        getPerfiles();


    }, [usuarioParams, setValue, user?.token]);


    if (!usuarioParams) {
        return <Loading />
    }


    const { id } = usuarioParams;


    const onSubmit = async () => {
        setIsConfirmOpen(true);
    }


    const handleConfirmContinue = async () => {
        try {
            const data = await update(id, form.getValues(), user?.token);
            if (data?.error) {
                setError(data?.error);
                setMensaje(undefined);
                setIsConfirmOpen(false);
                return
            }


            setMensaje(data?.success);
            setError(undefined);
            setUserData((prev) => ({
                ...prev,
                estado: form.getValues().estado,
            } as UsuarioModel));
        } catch {
            setError('Ocurrió un error al actualizar los datos.');
        }
        setIsConfirmOpen(false);
        setShowSuccessAlert(true);


    }


    const handleConfirmCancel = () => {
        const fechaNacimiento = userData?.fechaNacimiento;
        const formattedDate = fechaNacimiento ? new Date(fechaNacimiento) : ''
        const fechaFinal = format(formattedDate, 'yyyy-MM-dd')


        const userDataReset = {
            ...userData,
            idPerfil: userData?.idPerfil.toString(),
            fechaNacimiento: fechaFinal,
        };


        setIsConfirmOpen(false);
        reset(userDataReset);
        setShowCancelAlert(true);
    }


    const handlePasswordInputClick = () => {
        setPasswordModalOpen(true);
    };


    const handleClosePasswordModal = () => {
        setPasswordModalOpen(false);
    };


    const handlePasswordChangeSuccess = (message: string) => {
        setSuccessMessagePassword(message);
        setPasswordModalOpen(false);
    };


    const handlePasswordChangeCancel = (message: string) => {
        setCancelMessagePassword(message);
        setPasswordModalOpen(false);
    };


    const isUserLogged = user && usuarioParams ? Number(user.id) === Number(usuarioParams.id) : false;


    return (
        <div className='mx-20'>
            <ConfirmacionDialog
                open={isConfirmOpen}
                onClose={handleConfirmCancel}
                onContinue={handleConfirmContinue}
                title="Actualización de Datos"
                message="¿Estás seguro de que deseas continuar con la actualización de tus datos?"
            />


            {isUserLogged ? (
                <ButtonBack url='/' />
            ) : (
                <ButtonBack url='/users/read' />
            )}


            <Card className='p-8 pb-20'>
                <CardHeader className='space-y-3'>
                    <div className='flex justify-between'>
                        <div className='flex flex-row-reverse justify-between items-center'>
                            <CardTitle className='text-4xl font-semibold'>
                                {isUserLogged ? `${user?.nombreUsuario}` : `Bienvenido`}
                            </CardTitle>
                            <FaUserCog className='text-6xl mr-4' />
                        </div>
                        <UserStatus userState={userData?.estado} />
                    </div>


                    <CardDescription className='text-base font-medium'>
                        {isUserLogged ? `Actualiza tu información personal.` : `Asegura que los datos de tus empleados estén precisos y completos.`}
                    </CardDescription>
                </CardHeader>
                <Separator
                    className={`${separator.separator}`} />
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className='space-y-6 my-10 mb-4 mx-12 lg:mx-40'>
                        <div
                            className='space-y-7 mb-6'>
                            <FormField
                                control={form.control}
                                name='nombre'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Nombre <strong className='text-red-900'>*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field}
                                                className={`${styleForm.input}`}
                                                type='text' />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />


                            <FormField
                                control={form.control}
                                name='apellido'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Apellido <strong className='text-red-900'>*</strong>
                                        </FormLabel >
                                        <FormControl>
                                            <Input {...field}
                                                className={`${styleForm.input}`}
                                                type='text' />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />


                            <FormField
                                control={form.control}
                                name='documento'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Documento <strong className='text-red-900'>*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field}
                                                className={`${styleForm.input}`}
                                                type='text' />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />


                            <FormField
                                control={form.control}
                                name='nombreUsuario'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Nombre de Usuario <strong className='text-red-900'>*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field}
                                                className={`${styleForm.input}`}
                                                type='text'
                                                readOnly />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />


                            <FormField
                                control={form.control}
                                name='fechaNacimiento'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Fecha de Nacimiento <strong className='text-red-900'>*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field}
                                                className={`${styleForm.input}`}
                                                type='date'
                                                max={maxDate.toISOString().split('T')[0]}
                                                min={minDate.toISOString().split('T')[0]}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />


                            <FormField
                                control={form.control}
                                name='mailPersonal'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Email <strong className='text-red-900'>*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field}
                                                className={`${styleForm.input}`}
                                                type='email' />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />


                            <FormField
                                control={form.control}
                                name='telefono'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Teléfono <strong className='text-red-900'>*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field}
                                                className={`${styleForm.input}`}
                                                type='text' />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            {isUserLogged && (
                                <FormField
                                    control={form.control}
                                    name='contrasena'
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='text-base text-[15px] font-medium'>
                                                Contraseña <strong className='text-red-900'>*</strong>
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    readOnly
                                                    type='password'
                                                    value='**********'
                                                    className='text-lg cursor-pointer border-2'
                                                    onClick={handlePasswordInputClick}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            )}
                            <FormField
                                control={form.control}
                                name='idPerfil'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Perfil <strong className='text-red-900'>*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Select
                                                onValueChange={field.onChange} value={field.value}>
                                                <SelectTrigger
                                                    className={`${styleForm.input}`}>
                                                    <SelectValue
                                                        placeholder="Seleccione un Tipo de Usuario" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {perfiles.map((perfil: PerfilModel) => (
                                                        <SelectItem
                                                            key={perfil.id}
                                                            value={perfil.id.toString()}>{perfil.nombrePerfil}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            {!isUserLogged && (
                                <FormField
                                    control={form.control}
                                    name='estado'
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className={`${styleForm.label}`}>
                                                Estado <strong className='text-red-900'>*</strong>
                                            </FormLabel>
                                            <FormControl>
                                                <Select
                                                    onValueChange={field.onChange} value={field.value}>
                                                    <SelectTrigger
                                                        className={`${styleForm.input}`}>
                                                        <SelectValue
                                                            placeholder="Seleccione un Tipo de Usuario" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem
                                                            //defaultValue={EstadoUsuario.SIN_VALIDAR}
                                                            value={EstadoUsuario.SIN_VALIDAR}>Sin Validar
                                                        </SelectItem>
                                                        <SelectItem
                                                            value={EstadoUsuario.VALIDO}>Valido
                                                        </SelectItem>
                                                        <SelectItem
                                                            value={EstadoUsuario.ELIMINADO}>Eliminado
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            )}
                        </div>
                        <FormError message={error} />
                        <AlertAction type="success" message={showSuccesslAlert ? 'Se ha actualizado corrctamente.' : null} onClose={() => setShowSuccessAlert(false)} />
                        <AlertAction type="cancel" message={showCancelAlert ? 'La actualización ha sido cancelada.' : null} onClose={() => setShowCancelAlert(false)} />
                        <AlertAction type="success" message={successMessagePassword} onClose={() => setSuccessMessagePassword(null)} />
                        <AlertAction type="cancel" message={cancelMessagePassword} onClose={() => setCancelMessagePassword(null)} />
                           
                        <Button
                            type='submit'
                            className='w-[250px] lg:w-[400px] mx-20 lg:mx-72'
                        >
                            Actualizar
                        </Button>
                    </form>
                </Form>
                {isPasswordModalOpen && (
                    <CambiarContrasena
                        params={id}
                        onClose={handleClosePasswordModal}
                        onSuccess={handlePasswordChangeSuccess}
                        onCancel={handlePasswordChangeCancel}
                    />
                )}
            </Card>
        </div>
    )
}


export default UserEdit




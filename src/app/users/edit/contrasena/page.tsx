"use client"

import ConfirmacionDialog from '@/app/components/Confirmar-accion'
import { updatePassword } from '../../../actions/update'
import { FormError } from '@/app/components/Form-error'
import { FormSuccess } from '@/app/components/Form-success'
import { UpdatePasswordSchema } from '@/app/schemas'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import * as React from 'react'
import { useForm } from 'react-hook-form'
import { RiArrowLeftLine } from 'react-icons/ri'
import { z } from 'zod'
import { useCurrentUser } from '@/hooks/useCurrentUser'
import styleButton from '../../../styles/BackButton.module.css'
interface CambiarContrasenaProps {
    params: number;
    onClose: () => void;
    onSuccess: (message: string) => void;
    onCancel: (message: string) => void;  
}

const CambiarContrasena: React.FC<CambiarContrasenaProps> = ({
    params, 
    onClose,
    onSuccess,
    onCancel
}) => {

    const router = useRouter();
    const user =useCurrentUser();
    const [error, setError] = React.useState<string | undefined>("");
    const [success, setSuccess] = React.useState<string | undefined>("");
    const [isConfirmOpen, setIsConfirmOpen] = React.useState(false); 

    const form = useForm<z.infer<typeof UpdatePasswordSchema>>({
        resolver: zodResolver(UpdatePasswordSchema),
            defaultValues: {
                contrasena: "",
                contrasenaNueva: "",
                confirmaContrasena: "",
            }
        });

    const handleBackClick = () => {
        router.push(`/users/edit/${params}`);
        onClose();
    }
    

    const onSubmitPassword = async (values: z.infer<typeof UpdatePasswordSchema>) => {

        if(values.contrasenaNueva !== values.confirmaContrasena){
            setError("Las contraseñas no coinciden");
            return;
        }

        setIsConfirmOpen(true);
        
    }

    const handleConfirmContinue = () => {
        updatePassword(params, form.getValues(), user?.token)
        .then((data) => {
            if (data?.success) {
                setError(undefined); 
                onSuccess(data?.success);
                onClose();
                router.push(`/users/edit/${params}`); 
            } else {
                setError(data?.error);
                setSuccess(undefined); 
            }
        });

        setIsConfirmOpen(false);
    }

    const handleConfirmCancel = () => {
        setIsConfirmOpen(false);
        onCancel("La actualización de la contraseña ha sido cancelada")
      }

    return (
        <div 
            className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <ConfirmacionDialog 
            open={isConfirmOpen} 
            onClose={handleConfirmCancel}
            onContinue={handleConfirmContinue}
            title="Cambiar Contraseña"
            message="¿Estás seguro de que deseas continuar con la actualización de tu contraseña?"
                />
            <div 
                className="bg-white p-6 rounded-md shadow-md w-full max-w-md">
                <Button className={`${styleButton.button}`} onClick={handleBackClick}>
                <RiArrowLeftLine className={`${styleButton.icon}`} />
                    Volver
                </Button>
                <Card className='p-4 pb-10 m-4 mt-1'>
                    <CardHeader >
                        <CardTitle className='text-3xl'>
                            Contraseña
                        </CardTitle>
                        <CardDescription className='text-gray-700 font-medium'>
                            Actualiza tu contraseña para asegurar tu cuenta.
                        </CardDescription>
                    </CardHeader>
                    <Separator className='border-b-2 border-black'/>
                    <Form 
                        {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmitPassword)} 
                            className='space-y-6 mt-6 mx-5'>
                            <div 
                                className='space-y-4'>  
                                <FormField
                                    control={form.control}
                                    name='contrasena'
                                    render={({field}) => (
                                    <FormItem>
                                        <FormLabel
                                        className='text-base'
                                        >
                                            Contraseña actual
                                        </FormLabel>
                                        <FormControl >
                                            <Input {...field}
                                                className='border-2'
                                                type='password'/>
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name='contrasenaNueva'
                                    render={({field}) => (
                                    <FormItem>
                                        <FormLabel
                                        className='text-base'
                                        >
                                            Nueva Contraseña
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field}
                                            className='border-2'
                                            type='password'/>
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name='confirmaContrasena'
                                    render={({field}) => (
                                    <FormItem>
                                        <FormLabel                                        
                                        className='text-base'
                                        >
                                            Confirmar Contraseña
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field}
                                                className='border-2'
                                                type='password'/>
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                    )}
                                />
                            </div>
                            <FormError 
                                message={error}/>
                            <FormSuccess 
                                message={success}/>
                            <Button
                                type='submit'
                                className='w-full'
                            >
                            Cambiar Contraseña
                            </Button>
                        </form>
                    </Form>
                </Card>
            </div>
        </div>
    );
};

export default CambiarContrasena

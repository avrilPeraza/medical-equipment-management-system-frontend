"use client"

import * as React from 'react'
import { CardWrapper } from './Card-wrapper'
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { RegistreSchema } from '../../schemas';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { FormError } from '../Form-error';
import { FormSuccess } from '../Form-success';
import register from '../../actions/register';
import { PerfilModel } from '@/app/types';
import { fetchPerfiles} from '@/app/services/api';
import { calcularFechaLimite} from '@/app/utils/validation';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import styleForm from '../../styles/FormUser.module.css';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCurrentUser } from '@/hooks/useCurrentUser';

const RegisterForm = () => {

    const user = useCurrentUser();
    const [error, setError] = React.useState<string | undefined>("");
    const [success, setSuccess] = React.useState<string | undefined>("");
    const [perfiles, setPerfiles] = React.useState<PerfilModel[]>([]);
    const { minDate, maxDate } = calcularFechaLimite();
    const router = useRouter();

    useEffect(() => {
        const getPerfiles = async () => {
            const perfiles = await fetchPerfiles(user?.token);
            setPerfiles(perfiles);
        };

        getPerfiles();
    }, []);


    const form = useForm<z.infer<typeof RegistreSchema>>({
        resolver: zodResolver(RegistreSchema),
            defaultValues: {
                name: "",
                lastName: "",
                document: "",
                date: "",
                email: "",
                phone: "",
                password: "",
                confirmPassword: "",
                idPerfil: ""
            }
        });

    const onSubmit = async (values: z.infer<typeof RegistreSchema>) => {

        if(values.password !== values.confirmPassword){
            setError("Las Contraseñas no coinciden");
            return;
        }
    
        register(values)
        .then((data) => {

            if(data?.error) {
                setError(data?.error);
                return
            }
            setSuccess(data?.success);
            setTimeout(() => {
                const nombreUsuario = values.name + " " + values.lastName;
                router.push(`/api/auth/exito?nombreUsuario=${encodeURIComponent(nombreUsuario)}`);
            }, 2000)
        })
    }

    return (
        <div className='m-20'>
        <CardWrapper 
            headerTitle='Registro'
            headerLabel='Crea tu cuenta para comenzar.'
            backButtonLabel="¿Ya tienes una cuenta? Inicia sesión aquí."
            backButtonHref='/api/auth/login'
            showSocia>
        <Form {...form}>
            <form
            onSubmit={form.handleSubmit(onSubmit)} 
            className='space-y-12'>
            <div className='space-y-4'>  

            <FormField
                control={form.control}
                name='name'
                render={({field}) => (
                <FormItem>
                    <FormLabel className={`${styleForm.label}`}>Nombre <strong className='text-red-900'>*</strong></FormLabel>
                    <FormControl>
                    <Input {...field}
                    placeholder='john'
                    className={`${styleForm.input}`}
                    type='text'/>
                    </FormControl>
                    <FormMessage/>
                </FormItem>
                )}
                />

                <FormField
                control={form.control}
                name='lastName'
                render={({field}) => (
                <FormItem>
                    <FormLabel className={`${styleForm.label}`}>Apellido <strong className='text-red-900'>*</strong></FormLabel>
                    <FormControl>
                    <Input {...field}
                    placeholder='doe'
                    className={`${styleForm.input}`}
                    type='text'/>
                    </FormControl>
                    <FormMessage/>
                </FormItem>
                )}
                />

                <FormField
                control={form.control}
                name='document'
                render={({field}) => (
                <FormItem>
                    <FormLabel className={`${styleForm.label}`}>Documento <strong className='text-red-900'>*</strong></FormLabel>
                    <FormControl>
                    <Input {...field}
                    placeholder='287466322'
                    className={`${styleForm.input}`}
                    type='text'/>
                    </FormControl>
                    <FormMessage/>
                </FormItem>
                )}
                />

                <FormField
                control={form.control}
                name='date'
                render={({field}) => (
                <FormItem>
                    <FormLabel className={`${styleForm.label}`}>Fecha de Nacimiento <strong className='text-red-900'>*</strong></FormLabel>
                    <FormControl>
                    <Input {...field}
                    placeholder='yyyy-mm-dd'
                    className={`${styleForm.input}`}
                    type='date'
                    max={maxDate.toISOString().split('T')[0]}
                    min={minDate.toISOString().split('T')[0]}
                    />
                    </FormControl>
                    <FormMessage/>
                </FormItem>
                )}
                />

                <FormField
                control={form.control}
                name='email'
                render={({field}) => (
                <FormItem>
                    <FormLabel className={`${styleForm.label}`}>Email <strong className='text-red-900'>*</strong></FormLabel>
                    <FormControl>
                    <Input {...field}
                    placeholder='john.doe@example.com'
                    className={`${styleForm.input}`}
                    type='email'/>
                    </FormControl>
                    <FormMessage/>
                </FormItem>
                )}
                />

                <FormField
                control={form.control}
                name='phone'
                render={({field}) => (
                <FormItem>
                    <FormLabel className={`${styleForm.label}`}>Teléfono <strong className='text-red-900'>*</strong></FormLabel>
                    <FormControl>
                    <Input {...field}
                    placeholder='09273655'
                    className={`${styleForm.input}`}
                    type='text'/>
                    </FormControl>
                    <FormMessage/>
                </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name='password'
                render={({field}) => (
                <FormItem>
                    <FormLabel className={`${styleForm.label}`}>Contraseña <strong className='text-red-900'>*</strong></FormLabel>
                    <FormControl>
                    <Input {...field}
                    placeholder='*********'
                    className={`${styleForm.input}`}
                    type='password'/>
                    </FormControl>
                    <FormMessage/>
                </FormItem>
                )}
                />

                <FormField
                control={form.control}
                name='confirmPassword'
                render={({field}) => (
                <FormItem>
                    <FormLabel className={`${styleForm.label}`}>Confirmar Contraseña <strong className='text-red-900'>*</strong></FormLabel>
                    <FormControl>
                    <Input {...field}
                    placeholder='*********'
                    className={`${styleForm.input}`}
                    type='password'/>
                    </FormControl>
                    <FormMessage/>
                </FormItem>
                )}
                />

                <FormField
                control={form.control}
                name='idPerfil'
                render={({field}) => (
                <FormItem>
                    <FormLabel className={`${styleForm.label}`}>Perfil <strong className='text-red-900'>*</strong></FormLabel>
                    <FormControl>
                    <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className={`${styleForm.input}`}                  >
                        <SelectValue placeholder="Seleccione un Tipo de Usuario" />
                    </SelectTrigger>
                    <SelectContent>
                        {perfiles.map((perfil: PerfilModel )=> (
                        <SelectItem key={perfil.id} value={perfil.id.toString()}>{perfil.nombrePerfil}</SelectItem>
                        ))}  
                    </SelectContent>
                    </Select>
                    </FormControl>
                    <FormMessage/>
                </FormItem>
                )}
                />
        
                </div>
                <FormError message={error}/>
                <FormSuccess message={success}/>
                <div className="flex justify-center items-center"> 
                        <Button
                        type="submit"
                        className="w-[60%] text-lg">
                        Registrar
                        </Button>   
                    </div>
                
                </form>
            </Form>
        </CardWrapper>
    </div>   
    )
}

export default RegisterForm
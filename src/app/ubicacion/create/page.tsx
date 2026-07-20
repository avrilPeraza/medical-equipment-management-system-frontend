"use client"


import { RegistroUbicacionSchema } from '@/app/schemas';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react'
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import separatorStyle from '../../../app/styles/Separator.module.css';
import styleForm from '../../../app/styles/FormUser.module.css';
import ButtonBack from '@/app/components/Button-back';
import { FormError } from '../../../app/components/Form-error';
import { FormSuccess } from '../../../app/components/Form-success';
import Loading from '@/app/components/Loading';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { Separator } from '@/components/ui/separator';
import { MdAddLocationAlt } from 'react-icons/md';
import AlertAction from '@/app/components/Alert';




//const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;


const RegistrarUbicacion = () => {


    const [loading, setLoading] = useState(true);
    const user = useCurrentUser();
    const [error, setError] = useState<string | undefined>("");
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);
    const [mensaje, setMensaje] = useState<string | null>(null);


    const form = useForm<z.infer<typeof RegistroUbicacionSchema>>({
        resolver: zodResolver(RegistroUbicacionSchema),
        defaultValues: {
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
     
    const onSubmit = async () => {
        const formData = form.getValues();
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/ubicaciones`, {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            'Authorization': `Bearer ${user?.token}`
            },
            body: JSON.stringify(formData)
        });
        if (!response.ok) {
            const mensajeError = await response.text();
            setTimeout(() => {
                setError(mensajeError);
            setShowSuccessAlert(false)
            }, 3000)
           
        }


        if(response.ok){
            const mensajeSuccess = await response.text();
            setMensaje(mensajeSuccess);
            setShowSuccessAlert(true);
            form.reset();

        }    
    }


    if (loading) {
        return <Loading />;
    }


    return(
        <div className='mx-20'>
            <ButtonBack url='/'/>  
            <Card className='p-8 pb-20'>
                <CardHeader className='space-y-3'>
                    <div className='flex justify-between'>
                        <div className='flex flex-row-reverse justify-between items-center'>
                            <CardTitle className='text-4xl font-semibold'>
                                Registro de Ubicación
                            </CardTitle>
                            <MdAddLocationAlt className='text-6xl mr-4' />
                        </div>
                    </div>
                    <CardDescription className='text-base font-medium'>
                    Agrega ubicaciones de forma rápida y precisa para optimizar la gestión.
                    </CardDescription>
                </CardHeader>
                <Separator className={`${separatorStyle.separator}`}/>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6 my-10 mb-4 mx-12 lg:mx-40'>
                        <div className='space-y-7 mb-6'>
                            <FormField
                                control={form.control}
                                name='nombreUbicacion'
                                render={({field}) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Nombre de Ubicación <strong className='text-red-900'>*</strong>
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field}
                                            className={`${styleForm.input}`}
                                                type='text'/>
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                )}/>
                            <FormField
                                control={form.control}
                                name='sector'
                                render={({field}) => (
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
                                        <FormMessage/>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name='numero'
                                render={({field}) => (
                                <FormItem>
                                    <FormLabel className={`${styleForm.label}`}>
                                        Número <strong className='text-red-900'>*</strong>
                                    </FormLabel >
                                    <FormControl>
                                        <Input {...field}
                                        className={`${styleForm.input}`}
                                        type='number'/>
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name='piso'
                                render={({field}) => (
                                <FormItem>
                                    <FormLabel className={`${styleForm.label}`}>
                                        Piso <strong className='text-red-900'>*</strong>
                                    </FormLabel >
                                    <FormControl>
                                        <Input {...field}
                                        className={`${styleForm.input}`}
                                        type='number'/>
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                                )}/>
                            <FormField
                                control={form.control}
                                name='cama'
                                render={({field}) => (
                                    <FormItem>
                                        <FormLabel className={`${styleForm.label}`}>
                                            Cama
                                        </FormLabel>
                                        <FormControl>
                                            <Input {...field}
                                            className={`${styleForm.input}`}
                                                type='text'/>
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                )}/>
                        </div>
                        <AlertAction type="success" message={showSuccessAlert ? mensaje ?? '' : ""} onClose={() => setShowSuccessAlert(false)} />
                        <FormError message={error}/>
                        <Button type='submit' className='w-[250px] lg:w-[400px] mx-20 lg:mx-72'>
                            Registrar Ubicación
                        </Button>
                    </form>
                </Form>
            </Card>
        </div>
    )
}


export default RegistrarUbicacion


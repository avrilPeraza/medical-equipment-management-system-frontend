"use client"
import * as React from 'react'
import { CardWrapper } from './Card-wrapper'
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginSchema } from '../../schemas';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { login } from '@/app/actions/login';
import { useEffect, useState } from 'react';
import { FormError } from '../Form-error';
import styleForm from '../../styles/FormUser.module.css';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Social } from './Social';

const LoginForm = () => {

    const router = useRouter();
    const [error, setError] = useState<string | undefined>("");
    const [loginResult, setLoginResult] = useState<{ success?: string, error?: string } | null>(null);

    useEffect(() => {
        if (loginResult?.success) {
            window.location.href ='/';
        }
    }, [loginResult, router]);

    const form = useForm<z.infer<typeof LoginSchema>>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (values: z.infer<typeof LoginSchema>) => {
        try {
            const response  = await login(values)

            if (response.error) {
                setError(response.error);
                setLoginResult({ error: response.error });
            } else if (response.success) {
                setLoginResult({ success: response.success });
            }
        }catch(err) {
            console.log("error on login", err)
        }
    }

    return (
        <div className='my-20'>
            <CardWrapper 
                headerTitle='Iniciar Sesión'
                headerLabel='Bienvenido de nuevo'
                backButtonLabel="¿No tienes una cuenta?"
                backButtonHref='/api/auth/register'
                showSocia
                >
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)} 
                    className='space-y-12'>
                    <div className='space-y-6'>  
                    <FormField
                    control={form.control}
                    name='email'
                    render={({field}) => (
                    <FormItem>
                        <FormLabel className={`${styleForm.label}`}>Email</FormLabel>
                        <FormControl>
                        <Input {...field}
                        className={`${styleForm.input}`}                  
                        placeholder='john.doe@example.com'
                        type='email'/>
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
                        <FormLabel className={`${styleForm.label}`}>Password</FormLabel>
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
                    </div>
                    <FormError message={error}/>
                    <div className="flex justify-center items-center"> 
                        <Button
                        type="submit"
                        className="w-[60%] text-lg">
                        Login
                        </Button>   
                    </div>
                </form>
            </Form>
            <Social/>
        </CardWrapper>
    </div>
    )
}

export default LoginForm
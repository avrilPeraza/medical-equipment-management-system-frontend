"use client"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

const ExitoRegistro = () => {

  const searchParams = useSearchParams();
  const nombreUsuario = searchParams.get('nombreUsuario');

  return (
    <div className='mx-10 my-5'>
        <Card className='p-8 flex justify-between flex-col items-center'>
          <Image src={"/logoMediTracker.png"} width={200} height={200} alt='Logo'></Image>
          <CardTitle className='lg:text-4xl text-3xl font-serif my-5'>{`¡Bienvenido, ${nombreUsuario}!`}</CardTitle>
          <CardDescription className='text-lg text-center text-black my-4'>Tu cuenta ha sido registrada exitosamente. Ahora, un administrador revisará tus datos para completar el proceso de validación.</CardDescription>
          <CardContent className='space-y-8 flex flex-col justify-between items-center'>
            <p className='text-center'>Pronto podrás ingresar al sistema usando tu correo electrónico y contraseña.</p>
            <Link href={`/`}>
              <Button className='text-lg p-5 hover:bg-white hover:text-black hover:border-black hover:border-2'>Ir a la página inicio</Button>
            </Link>
          </CardContent>
        </Card>
    </div>
  )
}

export default ExitoRegistro

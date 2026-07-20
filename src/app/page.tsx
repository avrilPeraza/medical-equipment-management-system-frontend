"use client"


import Image from 'next/image'
import { useEffect, useRef, useState } from 'react';
import { verificarEmail } from './utils/validation';
import { useRouter } from 'next/navigation';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { getSession, signOut } from 'next-auth/react';
import { Session } from 'next-auth';
import { motion } from 'framer-motion';
import TawkToScript from './components/Tawk-to-script';
import { FaChartBar, FaCogs, FaLock, FaMapMarkerAlt, FaTools, FaUserFriends } from 'react-icons/fa';
import style from './styles/Home.module.css'
import Loading from './components/Loading';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import ItemCarousel from './components/Carousel-item';
import Autoplay from "embla-carousel-autoplay"
import { EquipmentStatusCard } from './components/EquipmentStatusCard';
import { RecentInterventionsList } from './components/RecentInterventionsList';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InterventionTypeChart } from './components/InterventionTypeChart';


export default function Home() {


  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);


   useEffect(() => {
    const fetchSession = async () => {
      const session = await getSession();

      if (session?.user?.token) {
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/autenticacion/verificar-token`, {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${session.user.token}`
            }
          });

          if (!response.ok) {
            console.warn('Token expirado o inválido');
            await signOut(); // limpia la sesion
            setSession(null);
          } else {
            setSession(session);
          }
        } catch (error) {
          console.error('Error verificando token:', error);
          await signOut();
          setSession(null);
        }
      } else {
        setSession(null);
      }

      setLoading(false);
    };

    
    fetchSession();
  }, []);

  if (loading) return <div><Loading/></div>;

  return (
    <div className='min-h-screen flex flex-col'>
      {session ? <UsuarioAutenticado /> : <UsuarioNoAutenticado />}
    </div>
  );
}


//Usuarios autorizados
function UsuarioAutenticado() {


  const user = useCurrentUser();


  return (
    <div className={`${style.container}`}>
      <section className={`${style.section}`}>


        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="py-16 px-4 md:px-8 lg:px-16"
        >
          <div className="mb-12 flex flex-col items-center">
            <h1 className={`${style.h1} text-center`}>
              {`¡Bienvenido de nuevo, ${user?.nombre}!`}
            </h1>
            <p className={`${style.p}`}>
              Gestiona tus usuarios y equipos de manera eficiente.
            </p>
          </div>
        </motion.div>


        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full md:w-1/2 md:p-8 mt-10 sm:mt-1 flex justify-center align-middle lg:order-2 mb-10 lg:mb-0"
        >
          <Image
            className={`${style.image} md:items-center`}
            src="/logoMediTracker.png"
            alt='logo MediTracker'
            width={530}
            height={530}
          />
        </motion.div>
      </section>


      <section className="m-10">
        <Card className="p-6 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl text-center">
              Resumen visual del estado del sistema y equipos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-6">
              <EquipmentStatusCard />
              <InterventionTypeChart />
              <RecentInterventionsList />
            </div>
          </CardContent>
        </Card>
      </section>


    </div>
  );
}


//Usuario publico
function UsuarioNoAutenticado() {
  const slideRef = useRef<HTMLDivElement>(null);


  const router = useRouter();
  const [email, setEmail] = useState('');




  const handlePrevClick = () => {
    if (slideRef.current) {
      slideRef.current.scrollLeft -= slideRef.current.offsetWidth;
    }
  };


  const handleNextClick = () => {
    if (slideRef.current) {
      slideRef.current.scrollLeft += slideRef.current.offsetWidth;
    }
  };


  const handleLoginOrRegister = async () => {


    if (!email) {
      return;
    }


    const existeEnDatabase = await verificarEmail(email);


    if (existeEnDatabase) {
      router.push('/api/auth/login');
    } else {
      router.push('/api/auth/register');
    }
  };


  return (
    <div className={`${style.container}`} >
      <TawkToScript />


      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}>


        <section className={`${style.section}`}>
          <div
            className='w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start space-y-8 sm:space-y-16 lg:space-y-32 pl-0 lg:pl-20'>
            <h1
              className={`${style.h1}`}>
              Transformando tu vida con tecnología
            </h1>
            <p
              className={`${style.p}`}>
              Simplicidad, Innovación y Facilidad En Cada Paso
            </p>


            < div className="flex flex-col lg:flex-row items-center relative w-full lg:w-auto space-y-4 lg:space-y-0 lg:space-x-4">
              <div className='relative lg:w-80'>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`custom-input border-solid border-black border lg:w-80 h-12 px-4 pt-6 pb-2 block rounded-md bg-gray-100 text-black outline-none transition-all duration-200 focus:ring-2 focus:ring-blue-500`} />
              </div>
              <button
                className={`flex flex-row border-solid rounded-md px-4 h-12 ${style.button}`}
                onClick={handleLoginOrRegister}
              >
                Ingresar
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m8.25 4.5 7.5 7.5-7.5 7.5"
                  />
                </svg>
              </button>
            </div>
          </div>


          <div
            className="w-full md:w-1/2  md:p-8 mt-10  sm:mt-1 flex justify-center align-middle lg:order-2 mb-10 lg:mb-0">
            <Image
              className={`${style.image}`}
              src={"/logoMediTracker.png"}
              alt='logo MediTracker'
              width={530}
              height={530}>
            </Image>
          </div>
        </section>


      </motion.div>


      <section className="">
        <Carousel
          opts={
            {
              loop: true
            }
          }
          plugins={[
            Autoplay({
              delay: 5000,
            }),
          ]}
          onMouseEnter={handlePrevClick}
          onMouseLeave={handleNextClick}
          ref={slideRef}
        >
          <CarouselContent>
            <CarouselItem>
              <ItemCarousel
                title="Gestione Perfiles con Facilidad"
                description="Cada miembro puede acceder a las herramientas necesarias para desempeñar su labor óptimamente."
                imgSrc="/hush-naidoo-jade-photography-yo01Z-9HQAw-unsplash.png"
                imgAlt="Gestione Perfiles"
                reverse />
            </CarouselItem>
            <CarouselItem>
              <ItemCarousel
                title="Beneficios de costo"
                description="Identifique y elimine gastos innecesarios en el mantenimiento y adquisición de equipamientos médicos."
                imgSrc="/pexels-tima-miroshnichenko-5355865.png"
                imgAlt="Gestione Perfiles"
                reverse />
            </CarouselItem>
            <CarouselItem>
              <ItemCarousel
                title="Monitoreo en Tiempo Real"
                description="Monitoreo el estado de sus equipos en tiempo real, permitiendo una respuesta rápida y eficaz a cualquier eventualidad."
                imgSrc="/arseny-togulev-DE6rYp1nAho-unsplash.png"
                imgAlt="Monitoreo en Tiempo Real"
                reverse />
            </CarouselItem>
            <CarouselItem>
              <ItemCarousel
                title="Historial y Mantenimiento"
                description="Mantenga un historial detallado del mantenimiento de sus equipos, garantizando la seguridad y funcionalidad constante."
                imgSrc="/jair-lazaro-0lrJo37r6Nk-unsplash.png"
                imgAlt="Historial y Mantenimiento"
                reverse />
            </CarouselItem>
          </CarouselContent>
        </Carousel>
      </section>


      <section className="m-3 bg-gray-50 py-16 px-4 rounded-lg shadow-lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Características Destacadas</h2>
          <p className="text-lg text-gray-600">
            Explora las funcionalidades clave del sistema de gestión de usuarios y equipos.
          </p>
        </div>


        <div className="m-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Gestión de Usuarios */}
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <FaUserFriends className="text-4xl text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Gestión de Usuarios</h3>
              <p className="text-gray-600">
                Administra usuarios, visualiza perfiles, actualiza información y controla el acceso de manera segura.
              </p>
            </div>
          </motion.div>


          {/* Gestión de Equipos */}
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <FaCogs className="text-4xl text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Gestión de Equipos</h3>
              <p className="text-gray-600">
                Registra, actualiza y supervisa equipos en tiempo real para un mantenimiento eficiente.
              </p>
            </div>
          </motion.div>


          {/* Autenticación Segura */}
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <FaLock className="text-4xl text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Autenticación Segura</h3>
              <p className="text-gray-600">
                Accede de forma segura mediante OAuth y protege los datos de los usuarios y equipos.
              </p>
            </div>
          </motion.div>


          {/* Gestión de Intervenciones */}
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <FaTools className="text-4xl text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Intervenciones</h3>
              <p className="text-gray-600">
                Lleva un registro detallado de las intervenciones realizadas en cada equipo.
              </p>
            </div>
          </motion.div>


          {/* Seguimiento de Ubicaciones */}
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <FaMapMarkerAlt className="text-4xl text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Ubicación de Equipos</h3>
              <p className="text-gray-600">
                Controla la ubicación exacta de los equipos dentro de la organización.
              </p>
            </div>
          </motion.div>


          {/* Panel de Reportes y Gráficos */}
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <FaChartBar className="text-4xl text-indigo-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Reportes y Gráficos</h3>
              <p className="text-gray-600">
                Analiza datos en tiempo real con reportes detallados sobre el estado del sistema y equipos.
              </p>
            </div>
          </motion.div>
        </div>
      </section>




      <section className="mt-10 mb-10 flex flex-col lg:flex-row justify-between items-center">
        <div className="text-black mx-5 lg:mx-0 max-w-4xl flex justify-center items-center text-center lg:text-start">
          <div className="space-y-10 ml-20 mr-0 lg:mr-8">
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl italic">
              Asegure la calidad de su servicio con equipamientos bien gestionados y siempre en óptimas condiciones.
            </p>


          </div>
        </div>


        <div className="md:w-1/2 md:p-8 mt-10 sm:mt-1 flex justify-center align-middle lg:mb-0">
          <Image
            className=" rounded-lg"
            src="/branimir-balogovic-kVFm9KGrusc-unsplash.png"
            alt="logo MediTracker"
            layout="responsive"
            width={400}
            height={200}
          />
        </div>
      </section>




      <section className="rounded-lg shadow-2xl py-10 ml-3 mr-3 md:px-8 lg:px-16 text-center bg-blue-800 ">
        <h2 className="text-3xl text-white font-bold mb-4">¿Listo para Comenzar?</h2>
        <p className="text-white text-lg mb-8">Únete a nosotros y transforma la gestión de usuarios y equipos en tu organización.</p>
        <Link href="/api/auth/register" className={`py-2 px-6 rounded-lg text-lg ${style.button}`}>Regístrate Ahora</Link>
      </section>


      <div className="mt-20 md:px-8 lg:px-16">
        <div className="text-center mb-12">
          <h2 className=" text-3xl font-bold mb-4">Tecnologías Utilizadas</h2>
          <p className="text-lg ">Este sistema está construido utilizando tecnologías modernas como React y Next.js, con autenticación segura mediante OAuth.</p>
          <div className="flex justify-center space-x-4 mt-4">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}>
              <a href="https://react.dev/" target="_blank" rel="noopener noreferrer">
                <Image src="/logo-react.svg" alt="React" className="w-12 h-12 cursor-pointer" width={50} height={50} />
              </a>
            </motion.div>


            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}>
              <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer">
                <Image src="/logoNext.png" alt="Next.js" className="w-12 h-12 cursor-pointer" width={50} height={50} />
              </a>
            </motion.div>


            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}>
              <a href="https://next-auth.js.org" target="_blank" rel="noopener noreferrer">
                <Image src="/logoNextAuth.png" alt="OAuth" className="w-12 h-12 cursor-pointer" width={50} height={50} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>


    </div>
  );
}






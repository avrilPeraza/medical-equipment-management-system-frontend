"use client"


import * as React from 'react'
import Link from "next/link";
import { useState, useEffect } from 'react';
import { FaClipboard, FaPlus, FaStethoscope, FaUserAlt, FaUsers, FaExchangeAlt, FaListAlt, FaUser, FaTools  } from 'react-icons/fa';
import { MdLocationCity, MdAddLocationAlt, MdEditLocationAlt, MdLocationOff, MdSwapHorizontalCircle } from "react-icons/md";
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { fetchPerfiles } from '../services/api';
import { PerfilModel } from '../types';
import style from '../styles/Navbar.module.css'
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { UserButton } from './form/User-button';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { RiUserSettingsLine } from 'react-icons/ri';
import { LogoutButton } from './form/Logout-button';
import { ExitIcon } from '@radix-ui/react-icons';


const Navbar = () => {
    const [isSmallScreen, setIsSmallScreen] = useState(false);
    const [isMediumScreen, setIsMediumScreen] = useState(false);
    const [isMediumSmallScreen, setIsMediumSmallScreen] = useState(false);
    const [perfiles, setPerfiles] = React.useState<PerfilModel[]>([]);
    const [userRole, setUserRole] = useState<string | null>(null);
    const user = useCurrentUser();




    useEffect(() => {
        const handleResize = () => {
        setIsSmallScreen(window.innerWidth <= 330);
        };
        window.addEventListener('resize', handleResize);
        handleResize();


        return () => window.removeEventListener('resize', handleResize);
    }, []);


    useEffect(() => {
        const handleResize = () => {
        setIsMediumSmallScreen(window.innerWidth <= 900);
        };
        window.addEventListener('resize', handleResize);
        handleResize();


        return () => window.removeEventListener('resize', handleResize);
    }, []);


    useEffect(() => {
        const handleResize = () => {
            setIsMediumScreen(window.innerWidth <= 1070);
        };
        window.addEventListener('resize', handleResize);
        handleResize();


        return () => {
            window.removeEventListener('resize', handleResize);
        }
    }, []);


    useEffect(() => {
        const getPerfiles = async () => {
        const perfiles = await fetchPerfiles(user?.token);
        setPerfiles(perfiles);
        };


        getPerfiles();
    }, []);


    useEffect(() => {
        let perfilUser = "";
        const idNumber = Number(user?.idPerfil);


        for(let i =0; i < perfiles.length; i++){
            if(idNumber === perfiles[i].id){
                perfilUser = perfiles[i].nombrePerfil;
            }
        }
        setUserRole(perfilUser);
    }, [perfiles, user]);


    const tienePermiso = userRole === 'Administrador' || userRole === 'Auxiliar Administrativo';




    return user ? (
        <div className={`${style.container}`}>
            <nav className={`flex ${isSmallScreen ? 'flex-col items-start p-2' : 'justify-between w-full content-center items-center'}`}>
                <Link className={`${style.logo} text-shadow-xl`}  href="/">
                    {isMediumScreen ? (
                        <Image
                        src="/logoMediTracker.png"
                        alt='logo MediTracker'
                        width={60}
                        height={60}/>
                    ):(
                        'MediTracker'
                    )}
                </Link>
                <div className='relative'>
                    {isMediumSmallScreen ? (
                        <div className='flex items-center space-x-12 m-1 mr-4 sm:mr-8 md:mr-8 lg:mr-10'>
                            <DropdownMenu >
                                <DropdownMenuTrigger >
                                    <Avatar>
                                        <AvatarImage src={""}/>
                                        <AvatarFallback className="bg-black">
                                            <FaUser className="text-white"/>
                                        </AvatarFallback>
                                    </Avatar>
                                </DropdownMenuTrigger>                            
                                <DropdownMenuContent className="w-650 " align="end">
                                    <DropdownMenuLabel className="text-base">{user?.nombreUsuario}</DropdownMenuLabel>
                                    <DropdownMenuSeparator className="border-b-2" />
                                    <DropdownMenuLabel className="text-base">Usuario</DropdownMenuLabel>
                                    {tienePermiso ? (
                                        <Link href={'/users/read'} >
                                            <DropdownMenuItem className={`${style.item} text-base`}>
                                                <FaUsers className={`${style.icon}`}/>
                                                Listado de Usuarios
                                            </DropdownMenuItem>
                                        </Link>
                                    ): (
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <span className='flex justify-between items-center'>
                                                    <FaUsers className={`${style.mainIcon}`}/>
                                                    <h4>Usuarios</h4>
                                                </span>
                                            </TooltipTrigger>
                                            <TooltipContent className='bg-black text-white' align='end'>
                                                No tiene permiso para acceder a esta sección
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                    )}
                                    <DropdownMenuSeparator className="border-b-2" />
                                    <DropdownMenuLabel className="text-base">Equipo</DropdownMenuLabel>
                                    <Link href={"/equipos/create"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                            <FaStethoscope className={`${style.icon}`}/>
                                            Registrar Equipo
                                        </DropdownMenuItem>
                                    </Link>
                                    <Link href={"/equipos/read"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                            <FaClipboard className={`${style.icon}`}/>
                                            Reporte de Equipo
                                        </DropdownMenuItem>
                                    </Link>
                                    <Link href={"/intervencion/read"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                        <FaTools className={`${style.icon}`}/>
                                            Ver Intervenciones
                                        </DropdownMenuItem>
                                    </Link>
                                    <DropdownMenuSeparator className="border-b-2" />
                                    <DropdownMenuLabel className="text-base">Ubicación</DropdownMenuLabel>
                                    <Link href={"/ubicacion/create"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                            <MdAddLocationAlt className={`${style.icon}`} />
                                            Registrar Ubicacións
                                        </DropdownMenuItem>
                                    </Link>
                                    <Link href={"/ubicacion/edit"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                            <MdEditLocationAlt className={`${style.icon}`} />
                                            Modificar Ubicación
                                        </DropdownMenuItem>
                                    </Link>
                                    <Link href={"/ubicacion/delete"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                            <MdLocationOff  className={`${style.icon}`}/>
                                            Eliminar Ubicación
                                        </DropdownMenuItem>
                                    </Link>    
                                    <DropdownMenuSeparator className="border-b-2" />
                                    <DropdownMenuLabel className="text-base">Movimiento</DropdownMenuLabel>
                                    <Link href={"/movimiento/create"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                            <MdSwapHorizontalCircle className={`${style.icon}`} style={{ fontSize: '40px' }}/>
                                            Mover Equipo
                                        </DropdownMenuItem>
                                    </Link>
                                    <Link href={"/movimiento/read"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                            <FaListAlt className={`${style.icon}`} />
                                            Listado de Movimiento
                                        </DropdownMenuItem>
                                    </Link>                                                        
                                    <DropdownMenuSeparator className="border-b-2" />
                                        <Link href={`/users/edit/${user?.id}`} >
                                            <DropdownMenuItem className="text-base">
                                                <RiUserSettingsLine className="h-4 w-4 mr-4" />
                                                Mi Perfil
                                            </DropdownMenuItem>
                                        </Link>
                                        <LogoutButton>
                                        <DropdownMenuItem className="text-base">
                                        <ExitIcon className="h-4 w-4 mr-4"/>
                                        Logout
                                        </DropdownMenuItem>
                                    </LogoutButton>
                                </DropdownMenuContent>
                            </DropdownMenu >  
                        </div>
                    ): (
                    <div className='flex items-center space-x-12 m-1 mr-4 sm:mr-8 md:mr-8 lg:mr-10'>
                        <DropdownMenu >
                            <DropdownMenuTrigger className='flex justify-between items-center'>
                            <FaExchangeAlt className={`${style.mainIcon}`} />
                            Movimiento de Equipo
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <Link href={"/movimiento/create"} >
                                    <DropdownMenuItem className={`${style.item} text-base`}>
                                        <MdSwapHorizontalCircle className={`${style.icon}`} style={{ fontSize: '40px' }}/>
                                        Mover Equipo
                                    </DropdownMenuItem>
                                </Link>
                                <Link href={"/movimiento/read"} >
                                    <DropdownMenuItem className={`${style.item} text-base`}>
                                        <FaListAlt className={`${style.icon}`} />
                                        Listado de Movimiento
                                    </DropdownMenuItem>
                                </Link>
                            </DropdownMenuContent>
                        </DropdownMenu>
                            <DropdownMenu>
                                <DropdownMenuTrigger className='flex justify-between items-center'>
                                <MdLocationCity className={`${style.mainIcon}`} />
                                Ubicación
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-50" align="end">
                                    <Link href={"/ubicacion/create"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                            <MdAddLocationAlt className={`${style.icon}`} />
                                            Registrar Ubicación
                                        </DropdownMenuItem>
                                    </Link>
                                    <Link href={"/ubicacion/edit"} >
                                    <DropdownMenuItem className={`${style.item} text-base`}>
                                            <MdEditLocationAlt className={`${style.icon}`} />
                                            Modificar Ubicación
                                        </DropdownMenuItem>
                                    </Link>
                                    <Link href={"/ubicacion/delete"} >
                                    <DropdownMenuItem className={`${style.item} text-base`}>
                                            <MdLocationOff  className={`${style.icon}`}/>
                                            Eliminar Ubicación
                                        </DropdownMenuItem>
                                    </Link>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <DropdownMenu>
                                <DropdownMenuTrigger className='flex justify-between items-center'>
                                <FaPlus className={`${style.mainIcon}`}  />
                                Equipos
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-50" align="end">
                                <Link href={"/equipos/create"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                            <FaStethoscope className={`${style.icon}`}/>
                                            Registrar Equipo
                                        </DropdownMenuItem>
                                    </Link>
                                    <Link href={"/equipos/read"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                        <FaClipboard className={`${style.icon}`}/>
                                            Reporte de Equipo
                                        </DropdownMenuItem>
                                    </Link>
                                    <Link href={"/intervencion/read"} >
                                        <DropdownMenuItem className={`${style.item} text-base`}>
                                        <FaTools className={`${style.icon}`}/>
                                            Ver Intervenciones
                                        </DropdownMenuItem>
                                    </Link>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        {/**Comprobar permisos del usuario*/}
                        {tienePermiso ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger className='justify-between flex items-center border-none hover:border-none'>
                                <FaUserAlt className={`${style.mainIcon}`} />
                                Usuarios
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-50" align="end">
                                <Link href={'/users/read'} >
                                    <DropdownMenuItem className={`${style.item} text-base`}>
                                        <FaUsers className={`${style.icon}`}/>
                                        Listado de Usuarios
                                    </DropdownMenuItem>
                                </Link>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        ): (
                        <TooltipProvider>
                            <Tooltip >
                            <TooltipTrigger asChild>
                                <span className='flex justify-between items-center'>
                                <FaUsers className={`${style.mainIcon}`}/>
                                <h4>Usuarios</h4>
                                </span>
                            </TooltipTrigger>
                            <TooltipContent className='bg-black text-white' align='end'>
                                No tiene permiso para acceder a esta sección
                            </TooltipContent>
                        </Tooltip>
                        </TooltipProvider>
                            )}
                        <UserButton/>
                    </div>
                    )}
                </div>
            </nav>
        </div>
    ) : (
        <div className={`${style.container}`}>
            <nav className={`flex ${isSmallScreen ? 'flex-col items-start p-2' : 'justify-between w-full content-center items-center'}`}>
                <Link className={`${style.logo} text-shadow-xl`}  href="/">
                    MediTracker
                </Link>
                <div className={`flex items-center space-x-4 ${isSmallScreen ? 'ml-4 sm:ml-6 md:ml-8 lg:ml-10' : 'ml-4'} m-1 mr-4 sm:mr-6 md:mr-8 lg:mr-10`}>
                    <Link href={"/api/auth/login"} className={`bg-white hover:border-black hover:border-2 text-black ${style.link}`}>
                    Log In
                    </Link>
                    <Separator className='inline-block h-[40px] min-h-[1rem] w-px bg-gray-700 dark:bg-white/10'/>
                    <Link href={"/api/auth/register"} className={`bg-black hover:bg-white hover:text-black ${style.link}`}>
                    Sign Up
                    </Link>
                </div>
            </nav>
        </div>
    )
}


export default Navbar


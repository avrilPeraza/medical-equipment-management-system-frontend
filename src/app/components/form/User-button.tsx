"use client"

import { FaUser } from "react-icons/fa"
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { LogoutButton } from "./Logout-button";
import { ExitIcon } from "@radix-ui/react-icons";
import { RiUserSettingsLine } from "react-icons/ri";
import Link from "next/link";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const UserButton = () => {

    const user = useCurrentUser();
    
    return ( 
        <DropdownMenu>
            <DropdownMenuTrigger>
                <Avatar>
                    <AvatarImage src={""}/>
                    <AvatarFallback className="bg-black">
                        <FaUser className="text-white"/>
                    </AvatarFallback>
                </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-40" align="end">
            <DropdownMenuLabel className="text-base">{user?.nombreUsuario}</DropdownMenuLabel>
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
        </DropdownMenu>
    );
};
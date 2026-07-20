"use client"

import { FcGoogle } from "react-icons/fc"
import { Button } from "@/components/ui/button"
import { signIn } from "next-auth/react"


export const Social = () => {
    return(
        <div className="flex items-center w-full pt-5 ml-24">
            <Button 
            size= "lg"
            className="w-[60%]"
            variant="outline"
            onClick={() => signIn('google', {redirectTo:"/"})}
            >
                <FcGoogle className="h-5 w-5"/>
            </Button>
        </div>
    )
}
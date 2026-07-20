"use cliente"

import { Button } from "@/components/ui/button";
import  Link  from "next/link";


interface BackButtonProps { 
    href: string;
    label: string;
};

export const BackButton = ({

    href,
    label,
}: BackButtonProps) => {
    return (
        <Button
        variant="link"
        className="font-body w-full text-lg"
        size="sm"
        asChild
        >
            <Link href={href}>
            {label}
            </Link>
        </Button>
    )
}
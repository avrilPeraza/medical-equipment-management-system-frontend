import { Poppins } from "next/font/google";
import { cn } from "@/lib/utils"; 

const font = Poppins({
    subsets: ["latin"],
    weight: ["600"],
});

interface HeaderProps {
    title: string;
    label: string;
};

export const Header = ({
    title,
    label,
}: HeaderProps) => {

    return (
        <div className="w-full flex flex-col gap-y-4 items-center justify-center">
            <h1 className={cn("text-4xl font-semibold", 
                font.className,
            )}>
                {title}
            </h1>

            <p className="text-muted-foreground text-lg text-gray-500">
                {label}
            </p>

        </div>
    );
};
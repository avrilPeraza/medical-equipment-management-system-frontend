import { HiExclamationCircle } from "react-icons/hi";


interface FormErrorProps {
    message?: string;
};

export const FormError = ({
    message,
}: FormErrorProps) => {

    if(!message) return null;

    return (
        <div className="bg-transparent border-red-600 border-2 p-3 rounded-md flex items-center gap-x-2 text-sm text-destructive w-full">

            <HiExclamationCircle className="h-6 w-6"/>
            <div className="flex flex-col space-y-1 ml-2">
            <h1 className="text-base font-semibold">Error!</h1>
            <p className="text-sm">{message}</p>
            </div>
            
        </div>
    )
}
import { FaCheckCircle } from "react-icons/fa";

interface FormSuccessProps {
    message?: string;
};

export const FormSuccess = ({
    message,
}: FormSuccessProps) => {

    if(!message) return null;

    return (
        <div className="bg-transparent border-green-600 border-2 w-full p-3 rounded-md flex items-center gap-x-2 text-sm text-emerald-500">

            <FaCheckCircle className="h-6 w-6"/>
            <div className="flex flex-col space-y-1 ml-2">
            <h1 className="text-base font-semibold">Éxito!</h1>
            <p className="text-[15px]">{message}</p>
            </div>
        </div>
    )
}
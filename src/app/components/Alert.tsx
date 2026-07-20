import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { HiInformationCircle } from 'react-icons/hi';


const AlertAction = ({
    type,
    message,
    onClose
}: {
    type: string;
    message: string | null;
    onClose: () => void;
}) => {
    const [showAlert, setShowAlert] = useState(false);


    useEffect(() => {
        if (message) {
            setShowAlert(true);


            const timer = setTimeout(() => {
                setShowAlert(false);
                onClose();
            }, 6000);


            return () => clearTimeout(timer);
        }
    }, [message, onClose]);


    let alertColor = '';
    let alertText = '';
    let alertIcon = null;
    let alertTitle = '';


    switch (type) {
        case 'success':
            alertColor =
                'text-green-800 bg-white border border-green-600';
            alertText = message ?? '';
            alertIcon = <FaCheckCircle className="h-6 w-6" style={{ color: '#10B981' }} />;
            alertTitle = 'Éxito!';
            break;
        case 'cancel':
            alertColor =
                'text-blue-800 bg-white border border-blue-600';
            alertText = message ?? '';
            alertIcon = <HiInformationCircle className="h-6 w-6" style={{ color: '#3B82F7' }} />;
            alertTitle = 'Cancelación';
            break;
        default:
            break;
    }




    return (
        <>
            {showAlert && (
                <div className="fixed bottom-6 left-6 z-50 w-[380px]">
                    <Alert className={`flex items-start space-x-3 rounded-lg p-5 shadow-xl ${alertColor}`}>
                        {alertIcon}
                        <div>
                            <AlertTitle className="text-[16px] font-semibold">{alertTitle}</AlertTitle>
                            <AlertDescription className="text-[14px]">
                                {alertText}
                            </AlertDescription>
                        </div>
                    </Alert>
                </div>
            )}
        </>
    );
};


export default AlertAction;


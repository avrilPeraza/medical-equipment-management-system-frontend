import { AlertDialog, AlertDialogContent, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader } from '@/components/ui/card';
import * as React from 'react'
interface ConfirmationDialogProps {
    open: boolean;
    onClose: () => void;
    onContinue: () => void;
    title: string;
    message: string;
}

const ConfirmacionDialog: React.FC<ConfirmationDialogProps> = ({
    open, 
    onClose, 
    onContinue, 
    title, 
    message}) => {
    
    const handleClose = () => {
        onClose();
    }

    const handleContinue = () => {
        onContinue();
    }

    return (
        <div>
            <AlertDialog open={open}>
                <AlertDialogContent>
                    <Card className='p-4'>
                        <CardHeader>
                            <AlertDialogTitle className='mb-2'>{title}</AlertDialogTitle>
                            <CardDescription className='text-base'>{message}</CardDescription>
                        </CardHeader>
                        <CardFooter className='mt-3 justify-center space-x-6'>
                            <Button onClick={handleClose} className='border-solid' color='primary'>
                                Cancelar
                            </Button>
                            <Button onClick={handleContinue} color='primary' autoFocus>
                                Continuar
                            </Button>
                        </CardFooter>
                    </Card>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}

export default ConfirmacionDialog


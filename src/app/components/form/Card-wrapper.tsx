
import * as React from 'react'
import { Header } from './Header'
import { BackButton } from './Back-button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

interface CardWrapperProps{
    children: React.ReactNode,
    headerLabel: string,
    headerTitle: string,
    backButtonLabel: string,
    backButtonHref: string,
    showSocia?: boolean
    }

export const CardWrapper = ({
    children,
    headerLabel,
    headerTitle,
    backButtonLabel,
    backButtonHref,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    showSocia
}: CardWrapperProps) => {
    return (
        <Card className='shadow-xl border-2 border-gray-500 w-[650px] px-16 py-6 bg-white opacity-[3]'>
            <CardHeader>
                <Header title={headerTitle} label={headerLabel}/>
            </CardHeader>
            <CardContent>
                {children}
            </CardContent>
            <CardFooter>
                <BackButton label={backButtonLabel} href={backButtonHref}/>
            </CardFooter>
        </Card> 
    );
};

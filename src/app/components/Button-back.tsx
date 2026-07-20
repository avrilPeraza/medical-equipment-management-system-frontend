import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import React from 'react'
import { RiArrowLeftLine } from 'react-icons/ri'
import style from '../styles/BackButton.module.css'

const ButtonBack = ({url}: {url: string}) => {

    const router = useRouter()

    const handleBackClick = () => {
        router.push(url)
    }

    return (
        <div>
            <Button
                className={`${style.button}`}
                onClick={handleBackClick}>
                <RiArrowLeftLine
                className={`${style.icon}`} />
                Volver
            </Button>
        </div>
    )
}

export default ButtonBack
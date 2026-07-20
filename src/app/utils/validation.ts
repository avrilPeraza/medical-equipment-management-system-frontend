import dayjs from "dayjs";

export const validarCedulaUruguaya = (document: string) => {
    if (!/^\d{8}$/.test(document)) return false;

    const digits = document.split('').map(Number);

    const verificador = digits.pop();

    const base = [2,9,8,7,6,3,4];

    const suma = digits.reduce((acc, digit, index) => acc + digit * base[index], 0);

    const remainder = suma % 10;
    const calcularVerificador = remainder === 0 ? 0 : 10 - remainder;
    
    return calcularVerificador === verificador;
}


export const calcularFechaLimite = () => {
    const today = dayjs();
    const maxDate = today.subtract(21, 'year');
    const minDate = today.subtract(100, 'year');

    return { minDate, maxDate};
}

export class DateUtils {
    static formatDate(date: Date | string): string {
        if (typeof date === 'string') {
            return date;
        }

        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');

        return `${year}-${month}-${day}`;
    }
}

export const verificarEmail = async (email: string) =>{ 
    try {
        const response = await fetch (`${process.env.NEXT_PUBLIC_BACKEND_URL}/validar/email/${email}`)
        return response;
    }catch (error) {
        console.error("Error al comprobar el email:", error);
    }
}


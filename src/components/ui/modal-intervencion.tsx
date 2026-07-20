'use client'


import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useCurrentUser } from '@/hooks/useCurrentUser'
import { IntervencionModel, TipoIntervencionModal, UsuarioModel } from '@/app/types'
import { format } from 'date-fns';
import { fetchTipoIntervenciones, fetchUsers } from '@/app/services/api'
import Loading from '@/app/components/Loading'


interface Equipment {
    id: number
    name: string
    model: string
    serialNumber: number
}


interface InterventionModalProps {
    equipment: Equipment | null
    onClose: () => void
}


export function InterventionModal({ equipment, onClose }: InterventionModalProps) {
    const [equipmentInterventions, setEquipmentInterventions] = useState<IntervencionModel[]>([])
    const [loading, setLoading] = useState(false)
    const [tipoIntervenciones, setTipoIntervencion] = useState<TipoIntervencionModal[]>([])
    const [usuarios, setUsuarios] = useState<UsuarioModel[]>([])
    const user = useCurrentUser();


    useEffect(() => {
        const fetchInterventions = async () => {
            if (equipment) {
                setLoading(true);
                try {
                    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/intervenciones/${equipment.id}`, {
                        method: 'GET',
                        headers: {
                            'Authorization': `Bearer ${user?.token}`,
                        },
                    });


                    if (response.ok) {
                        const data = await response.json();
                        console.log('Datos recibidos:', data);
                        setEquipmentInterventions(data);
                    } else {
                        console.error("Error al cargar las intervenciones:", response.statusText);
                        setEquipmentInterventions([]);
                    }
                } catch (error) {
                    console.error("Error fetching intervenciones:", error);
                    setEquipmentInterventions([]);
                } finally {
                    setLoading(false);
                }
            }
        };


        fetchInterventions();
    }, [equipment, user?.token]);


    useEffect(() => {
        const fetchData = async () => {
            try {
                const [tipo, usuario] = await Promise.all([
                    fetchTipoIntervenciones(user?.token),
                    fetchUsers(user?.token)
                ]);


                setTipoIntervencion(tipo);
                setUsuarios(usuario);
            } catch (error) {
                console.error("Error al obtener datos:", error);
            }
        };


        if (user?.token) {
            fetchData();
        }
    }, [user?.token]);


    const formatDate = (date: number) => {
        // Cambiar formato de fecha yyyy-MM-dd si hay una fecha válida
        const formattedDate = new Date(date);


        return format(formattedDate, 'dd/MM/yyyy');
    };


    const getInfoUsuario = (idUsuario: number) => {
        const usuario = usuarios.find(usu => usu.id === idUsuario);
        return usuario
            ? { nombreUsuario: usuario.nombre + " " + usuario.apellido }
            : { nombreUsuario: "Usuario no encontrado" }
    };
    const getEstadoClass = (estado: string) => {
        switch (estado.toUpperCase()) {
            case "ABIERTA":
                return "px-1 text-sm text-white bg-green-600 rounded-md w-fit";
            case "EN_PROCESO":
                return "px-1 text-sm text-white bg-amber-600 rounded-md w-fit";
            case "CERRADA":
                return "px-1 text-sm text-white bg-red-600 rounded-md w-fit";
            default:
                return "px-1 text-sm text-white bg-blue-600 rounded-md w-fit";
        }
    };


    const getInfoTipoIntervencion = (idTipoIntervencion: number) => {
        const tipoIntervencion = tipoIntervenciones.find(ubi => ubi.id === idTipoIntervencion);
        return tipoIntervencion
            ? { nombreIntervencion: tipoIntervencion.nombreTipo }
            : { nombreIntervencion: "Ubicación no encontrada" }
    };


    return (
        <Dialog open={!!equipment} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[620px] min-h-[600px]">
                <DialogHeader>
                    <DialogTitle className='text-2xl text-center font-semibold mb-2 ml-2'>Historial de Intervenciones</DialogTitle>
                </DialogHeader>
                {equipment && (
                    <div>
                        <h3 className="text-lg font-semibold mb-2">{equipment.name} - {equipment.model}</h3>
                        <p className="text-sm text-gray-500 mb-4">Número de Serie: {equipment.serialNumber}</p>
                        <ScrollArea className="h-[450px] rounded-md border p-4">
                            {loading ? (
                                 <Loading />
                            ) : equipmentInterventions.length > 0 ? (
                                equipmentInterventions.map((intervention) => {
                                    const { nombreUsuario } = getInfoUsuario(Number(intervention.idUsuario));
                                    const { nombreIntervencion } = getInfoTipoIntervencion(Number(intervention.idTipoIntervencion));


                                    return (
                                        <div key={intervention.id} className="mb-4 last:mb-0">
                                            <h4 className="font-medium">{nombreIntervencion}</h4>
                                            <p className="text-sm text-gray-500">{formatDate(Number(intervention.fechaHora)) || 'N/A'}</p>
                                            <p className="text-sm"><strong>Usuario:</strong> {nombreUsuario}</p>
                                            <p className="text-sm"><strong>Motivo:</strong> {intervention.motivo}</p>
                                            <p className="text-sm flex items-center gap-2">
                                                <strong>Estado:</strong>
                                                <span className={getEstadoClass(intervention.estado)}>
                                                    {intervention.estado}
                                                </span>
                                            </p>
                                            <p className="text-sm"><strong>Observaciones:</strong> {intervention.observacion}</p>
                                        </div>
                                    );
                                })
                            ) : (
                                <p className="text-sm text-gray-500">No hay intervenciones disponibles.</p>
                            )}
                        </ScrollArea>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}




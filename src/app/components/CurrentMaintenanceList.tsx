"use client"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, PenToolIcon as Tool, Zap, Clock, ChevronLeft, ChevronRight, PenToolIcon } from "lucide-react"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { Button } from "@/components/ui/button"

interface MaintenanceItem {
    id: number
    tipoIntervencion: string
    progress: number
    estimatedCompletion: string
    equipo: string
    ubicacion: string
}

export function CurrentMaintenanceList() {
    const [maintenanceData, setMaintenanceData] = useState<MaintenanceItem[]>([])
    const [loading, setLoading] = useState<boolean>(true);
    const [currentIndex, setCurrentIndex] = useState(0);
    const user = useCurrentUser();

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (!user?.token) return;

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL}/intervenciones/obtenerIntervencionesEnMantenimiento`,
                    {
                        headers: { Authorization: `Bearer ${user.token}` },
                    }
                );

                if (!response.ok) {
                    throw new Error("Error al obtener los datos");
                }

                const data = await response.json();
                const formattedData = data.map((item: any) => ({
                    id: item[0],
                    equipo: item[1],
                    ubicacion: item[2],
                    estimatedCompletion: new Date(item[4]).toLocaleDateString(),
                    tipoIntervencion: item[5],
                    progress: Math.floor(Math.random() * 100),
                }));

                setMaintenanceData(formattedData);
            } catch (error) {
                console.error("Error al obtener el estado de los equipos:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user?.token]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % maintenanceData.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [maintenanceData]);

    const nextItem = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % maintenanceData.length);
    }

    const prevItem = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + maintenanceData.length) % maintenanceData.length);
    }

    const getInterventionIcon = (intervention: string) => {
        switch (intervention) {
            case "Mantenimiento preventivo":
                return <Activity className="w-12 h-12 text-blue-500" />
            case "Calibración":
                return <Tool className="w-12 h-12 text-green-500" />
            case "Reparación":
                return <Zap className="w-12 h-12 text-yellow-500" />
            case "Reemplazo de piezas":
                return <PenToolIcon className="w-12 h-12 text-purple-500" />
            case "Actualización de software":
                return <Zap className="w-12 h-12 text-red-500" />
            default:
                return <Activity className="w-12 h-12 text-gray-500" />
        }
    }

    return (
        <div className="rounded-lg mx-auto max-w-3xl text-center p-6">
            <CardHeader>
                <CardTitle className="text-2xl font-semibold text-center">Equipos en Mantenimiento</CardTitle>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div className="text-xl">Cargando...</div>
                ) : maintenanceData.length === 0 ? (
                    <div className="text-xl">No hay datos disponibles.</div>
                ) : (
                    <motion.div
                        key={maintenanceData[currentIndex].id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                        <Card className="p-8 shadow-2xl w-full text-center">
                            <CardContent>
                                <div className="flex items-center justify-between mb-4">
                                    {getInterventionIcon(maintenanceData[currentIndex].tipoIntervencion)}
                                    <span className="text-lg font-medium text-muted-foreground">
                                        {maintenanceData[currentIndex].ubicacion}
                                    </span>
                                </div>
                                <h3 className="font-bold text-2xl mb-4">{maintenanceData[currentIndex].equipo}</h3>
                                <p className="text-lg text-muted-foreground mb-4">{maintenanceData[currentIndex].tipoIntervencion}</p>
                                <div className="w-full bg-muted rounded-full h-6 mb-6">
                                    <motion.div
                                        className="bg-primary h-6 rounded-full"
                                        initial={{ width: "0%" }}
                                        animate={{ width: `${maintenanceData[currentIndex].progress}%` }}
                                        transition={{ duration: 0.7 }}
                                    />
                                </div>
                                <div className="flex justify-between text-lg">
                                    <span>{maintenanceData[currentIndex].progress}% Completado</span>
                                    <div className="flex items-center text-muted-foreground">
                                        <Clock className="w-5 h-5 mr-2" />
                                        <span>{maintenanceData[currentIndex].estimatedCompletion}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
                <div className="flex justify-between mt-6">
                    <Button onClick={prevItem} variant="outline" className="text-lg p-4">
                        <ChevronLeft className="w-8 h-8" />
                    </Button>
                    <Button onClick={nextItem} variant="outline" className="text-lg p-4">
                        <ChevronRight className="w-8 h-8" />
                    </Button>
                </div>
            </CardContent>
        </div>
    )
}

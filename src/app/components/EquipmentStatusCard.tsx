"use client";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, AlertTriangle, CheckCircle, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HiSearch } from "react-icons/hi";
import { useRouter } from 'next/navigation';
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { FaQuestionCircle } from "react-icons/fa";


import Loading from "./Loading";


interface ConteoEstado {
  estado: string;
  cantidad: number;
}




const estadoConfig: Record<string, { icon: any; color: string }> = {
  "En uso": { icon: CheckCircle, color: "text-green-500" },
  "En mantenimiento": { icon: Activity, color: "text-yellow-500" },
  "Dado de baja": { icon: AlertTriangle, color: "text-red-500" },
};


export function EquipmentStatusCard() {
  const [conteoEstados, setConteoEstados] = useState<ConteoEstado[]>([]);
  const [loading, setLoading] = useState(true);
  const user = useCurrentUser();
  const router = useRouter()




  useEffect(() => {
    const fetchEquipmentStatus = async () => {
      try {
        if (!user?.token) return;
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/equipos/obtenerConteoPorEstado`,
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        )
        if (!response.ok) {
          throw new Error("Error al obtener los datos");
        }
        const data: ConteoEstado[] = await response.json();


        console.log("Datos recibidos:", data);
        setConteoEstados(data);
      } catch (error) {
        console.error("Error al obtener el estado de los equipos:", error);
      } finally {
        setLoading(false);
      }
    };


    fetchEquipmentStatus();
  }, []);


  if (loading) {
    return <Loading />
  }


  const handleReporte = () => {
    router.push(`/equipos/read`)
  }


  return (
    <Card className="rounded-lg p-6 m-10 shadow-lg">
      <CardHeader>
        <CardTitle className="text-center text-2xl mb-6 flex items-center justify-center gap-2">
          Estado de Equipos
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <FaQuestionCircle className="text-gray-500 w-5 h-5 cursor-pointer" />
              </TooltipTrigger>
              <TooltipContent className="bg-black text-white rounded-md p-2 w-60">
                <p className="text-xs leading-relaxed">
                  <strong>En uso:</strong> Equipos activos sin intervención abierta.<br />
                  <strong>En mantenimiento:</strong> Equipos con intervención abierta.<br />
                  <strong>Dado de baja:</strong> Equipos dados de baja.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </CardTitle>


      </CardHeader>
      <div className="grid grid-cols-4 gap-6">
        {conteoEstados.map((item, index) => {
          const estadoInfo = estadoConfig[item.estado] || {
            icon: HelpCircle,
            color: "text-gray-500",
          };


          return (
            <div key={index} className="flex flex-col items-center p-2 rounded-lg shadow-lg bg-white mb-10">
              <estadoInfo.icon className={`w-8 h-8 mb-2 ${estadoInfo.color}`} />
              <p className="text-xl font-bold">{item.cantidad}</p>
              <p className="text-sm text-gray-600">{item.estado}</p>
            </div>
          );
        })}
      </div>
      <div className="flex justify-center mt-1">
        <Button onClick={handleReporte}>
          <HiSearch className="mr-1" />
          Ver todos los equipos
        </Button>
      </div>
    </Card>
  );
}




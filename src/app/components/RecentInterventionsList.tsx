"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {  HiSearch } from "react-icons/hi";


interface RecntIntervencion {
  fecha: string;
  tipo: string;
  usuario: number;
  estado: string;
  observacion: string;
}


export function RecentInterventionsList() {
  const user = useCurrentUser();
  const [data, setData] = useState<RecntIntervencion[]>([]);
  const router = useRouter();


  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!user?.token) return;


        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/intervenciones/ultimas`,
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );


        if (!response.ok) {
          throw new Error("Error al obtener los datos");
        }


        const result = await response.json();


        // Mapeamos los datos correctamente
        const formattedData = result.map((item: any) => ({
          fecha: new Date(item[0]).toLocaleDateString(),
          tipo: item[1], // Aseguramos que el tipo esté en minúsculas
          usuario: item[2],
          estado: item[3],
          observacion: item[4],
        }));


        setData(formattedData);


      } catch (error) {
        console.error("Error al obtener las intervenciones:", error);
      }
    };


    fetchData();
  }, [user?.token]);


  const handleReporte = () => {
    router.push(`/intervencion/read`);
  };


  const limitedData = data.slice(0, 3);


  return (
    <section className="mb-10 px-4 py-6">
      <CardTitle className="text-center text-2xl mb-3">Últimas Intervenciones Realizadas</CardTitle>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {limitedData.map((intervention, index) => (
          <Card key={index} className="shadow-md hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="bg-gray-50">
              <CardTitle className="text-lg font-semibold">{intervention.tipo}</CardTitle>
              <p className="text-sm text-gray-500 font-semibold">{intervention.fecha}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-semibold ">Usuario:</span>
                  <span className="text-gray-700 font-semibold">{intervention.usuario}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Estado:</span>
                  <span className={`font-bold ${intervention.estado === "ABIERTA" ? "text-green-600" : intervention.estado === "CERRADA" ? "text-red-600" : "text-orange-600"}`}>
                    {intervention.estado}
                  </span>
                </div>
                <div>
                  <span className="font-bold">Observacion:</span>
                  <p className="text-sm mt-1 text-gray-700">{intervention.observacion}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>


      <div className="flex justify-center mt-6">
        <Button onClick={handleReporte}>
          <HiSearch className="mr-1" />
          Ver todas las intervenciones
        </Button>
      </div>
    </section>
  );
}




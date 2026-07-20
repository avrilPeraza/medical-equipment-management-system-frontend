"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useCurrentUser } from "@/hooks/useCurrentUser";

export function InterventionTypeChart() {
  const user = useCurrentUser();
  const [data, setData] = useState<{ name: string; value: number }[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.token) return;

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/intervenciones/obtenerIntervencionPorTip`,
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );

        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        const intervenciones = await response.json();

        const intervencionesPorTipo: { [key: string]: number } = {};
        intervenciones.forEach((intervencion: any) => {
          const tipo = intervencion.idTipoIntervencion;
          intervencionesPorTipo[tipo] = (intervencionesPorTipo[tipo] || 0) + 1;
        });

        const detalles = await Promise.all(
          Object.keys(intervencionesPorTipo).map(async (tipoId) => {
            const response = await fetch(
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/tipointervenciones/${tipoId}`,
              {
                headers: { Authorization: `Bearer ${user.token}` },
              }
            );
            return response.json();
          })
        );

        const formattedData = detalles.map((tipoData: any, index) => ({
          name: tipoData.nombreTipo,
          value: Object.values(intervencionesPorTipo)[index],
        }));

        setData(formattedData);
      } catch (error) {
        console.error("Error al obtener los datos:", error);
      }
    };

    fetchData();
  }, [user?.token]);

  return (
    <Card className="items-center mb-10">
      <CardHeader>
        <CardTitle className="text-center text-2xl mb-6">Tipos de Intervenciones Más Realizadas</CardTitle>
      </CardHeader>
      <CardContent className="w-full">
        <ResponsiveContainer width="100%" height={500}>
          <BarChart 
            data={data} 
            margin={{ top: 20, right: 200, left: 200, bottom: 100 }} 
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-25} textAnchor="end" interval={0} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#c0392b" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

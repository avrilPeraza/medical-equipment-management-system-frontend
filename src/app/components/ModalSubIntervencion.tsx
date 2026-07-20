"use client"


import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { IntervencionModel } from "@/app/types";
import  styleTable  from "@/app/styles/Tabla.module.css"
import styleForm from "@/app/styles/Tabla.module.css"
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Label } from "@/components/ui/label";


interface ModalSubIntervencionProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: SubIntervencionInput, accion: "cerrar" | "en_proceso") => void;
    intervencion: IntervencionModel | null;
    tipoAccion: "cerrar" | "en_proceso";
}


export interface SubIntervencionInput {
    fechaHora: string;
    motivo: string;
    observacion: string;
    idTipoIntervencion: number;
    idIntervencion: number;
    idUsuario: any;
}


const ModalSubIntervencion = ({
    open,
    onClose,
    onSubmit,
    intervencion,
    tipoAccion
}: ModalSubIntervencionProps) => {
    const [motivo, setMotivo] = useState("");
    const [observacion, setObservacion] = useState("");
    const [confirming, setConfirming] = useState(false);
    const user = useCurrentUser();


    const handleSubmit = () => {
        setConfirming(true);
    };


    const handleConfirm = () => {
        if (!intervencion) return;


        const data: SubIntervencionInput = {
            fechaHora: new Date().toISOString(),
            motivo,
            observacion,
            idTipoIntervencion: intervencion.idTipoIntervencion.id,
            idIntervencion: intervencion.id,
            idUsuario: user?.id
        };


        onSubmit(data, tipoAccion);
        setMotivo("");
        setObservacion("");
        setConfirming(false);
        onClose();
    };


    const handleCancel = () => {
        setConfirming(false); // volver al formulario si cancela
    };


    const title = tipoAccion === "cerrar"
        ? "Cerrar Intervención"
        : "Marcar como En Proceso";


    const subtitle = tipoAccion === "cerrar"
        ? "Confirma el cierre de la intervención. Podés dejar una observación final."
        : "Estás marcando esta intervención como 'En Proceso'. Podés detallar el motivo.";


    const confirmarLabel = tipoAccion === "cerrar"
        ? "Cerrar"
        : "Actualizar";


    return (
        <Dialog open={open} onOpenChange={onClose}>
           <DialogContent className="sm:max-w-md">
                <DialogHeader>
                     <DialogTitle className="text-xl font-semibold text-center">
                        {title}
                    </DialogTitle>
                     <p className="text-sm text-muted-foreground text-center">
                        {subtitle}
                    </p>
                </DialogHeader>


                {!confirming ? (
                    <div className="space-y-4 mt-2">
                        <div>
                            <Label >
                                Motivo <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                type="text"
                                placeholder="Ej: Finalización del trabajo / Comienzo de análisis"
                                value={motivo}
                                onChange={(e) => setMotivo(e.target.value)}
                                required
                            />
                        </div>


                        <div>
                            <Label >
                                Observación
                            </Label>
                            <Textarea
                                placeholder="Detalles adicionales..."
                                value={observacion}
                                onChange={(e) => setObservacion(e.target.value)}
                                className="min-h-[100px] resize-none focus-visible:ring-primary"
                            />
                        </div>


                        <div className="flex justify-end gap-2 pt-2">
                            <Button onClick={handleSubmit} disabled={!motivo.trim()}>
                                {confirmarLabel}
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4 mt-4">
                        <p className="text-sm text-gray-700 text-center">
                            ¿Estás segura de que querés {tipoAccion === "cerrar" ? "cerrar" : "marcar como en proceso"} esta intervención?
                        </p>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="ghost" onClick={handleCancel}>
                                Volver
                            </Button>
                            <Button onClick={handleConfirm}>
                                Confirmar
                            </Button>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};


export default ModalSubIntervencion;




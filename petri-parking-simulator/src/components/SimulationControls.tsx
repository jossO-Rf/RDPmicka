import React from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, RotateCcw, Plus } from "lucide-react";
import { SimulationState } from "../../shared/types";

interface SimulationControlsProps {
  simulationState: SimulationState;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  onAddCar: () => void;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({
  simulationState,
  onStart,
  onStop,
  onReset,
  onSpeedChange,
  onAddCar
}) => {
  return (
    <div className="flex items-center gap-4">
      {/* Speed Control */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Vitesse:</span>
        <div className="w-20">
          <Slider
            value={[simulationState.speed]}
            onValueChange={(value) => onSpeedChange(value[0])}
            min={0.5}
            max={5}
            step={0.5}
            className="w-full"
          />
        </div>
        <Badge variant="outline">{simulationState.speed}x</Badge>
      </div>

      {/* Step Counter */}
      <Badge variant="secondary" className="px-3 py-1">
        Étape: {simulationState.step}
      </Badge>

      {/* Control Buttons */}
      <div className="flex gap-2">
        <Button
          onClick={onAddCar}
          size="sm"
          variant="outline"
          className="flex items-center gap-1"
        >
          <Plus className="w-4 h-4" />
          Ajouter voiture
        </Button>

        <Button
          onClick={simulationState.isRunning ? onStop : onStart}
          size="sm"
          className="flex items-center gap-1"
        >
          {simulationState.isRunning ? (
            <>
              <Pause className="w-4 h-4" />
              Arrêter
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Démarrer
            </>
          )}
        </Button>

        <Button
          onClick={onReset}
          size="sm"
          variant="outline"
          className="flex items-center gap-1"
        >
          <RotateCcw className="w-4 h-4" />
          Réinitialiser
        </Button>
      </div>
    </div>
  );
};
import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, RotateCcw, StepForward, ArrowDown } from "lucide-react";
import { PetriNet, PetriPlace } from "../../shared/types";

interface StepByStepSimulationProps {
  initialNet: PetriNet;
}

interface SimulationStep {
  step: number;
  title: string;
  description: string;
  transition: string;
  conditions: string[];
  effects: string[];
  netState: { [placeId: string]: number };
  activatedTransitions: string[];
}

export const StepByStepSimulation: React.FC<StepByStepSimulationProps> = ({ 
  initialNet 
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Scénario détaillé d'entrée d'une voiture
  const simulationSteps: SimulationStep[] = [
    {
      step: 0,
      title: "État Initial",
      description: "Le système est dans son état de repos. Aucune voiture en attente.",
      transition: "",
      conditions: [],
      effects: [],
      netState: {
        cars_waiting: 0,
        entry_barrier_closed: 1,
        entry_barrier_open: 0,
        parking_spaces: 15,
        occupied_spaces: 5,
        cars_exiting: 0,
        exit_barrier_closed: 1,
        exit_barrier_open: 0,
        ticket_system: 1
      },
      activatedTransitions: ["car_arrives"]
    },
    {
      step: 1,
      title: "Arrivée de la Voiture",
      description: "Une nouvelle voiture arrive au parking et rejoint la file d'attente.",
      transition: "car_arrives",
      conditions: ["Aucune condition (toujours possible)"],
      effects: ["Ajoute 1 jeton dans cars_waiting"],
      netState: {
        cars_waiting: 1,
        entry_barrier_closed: 1,
        entry_barrier_open: 0,
        parking_spaces: 15,
        occupied_spaces: 5,
        cars_exiting: 0,
        exit_barrier_closed: 1,
        exit_barrier_open: 0,
        ticket_system: 1
      },
      activatedTransitions: ["car_arrives", "open_entry_barrier"]
    },
    {
      step: 2,
      title: "Ouverture de la Barrière",
      description: "Le système vérifie les conditions et ouvre la barrière d'entrée.",
      transition: "open_entry_barrier",
      conditions: [
        "cars_waiting ≥ 1 (voiture en attente)",
        "entry_barrier_closed = 1 (barrière fermée)", 
        "parking_spaces ≥ 1 (place disponible)"
      ],
      effects: [
        "Retire 1 jeton de cars_waiting",
        "Retire 1 jeton de entry_barrier_closed",
        "Retire 1 jeton de parking_spaces (réservation)",
        "Ajoute 1 jeton dans entry_barrier_open"
      ],
      netState: {
        cars_waiting: 0,
        entry_barrier_closed: 0,
        entry_barrier_open: 1,
        parking_spaces: 14,
        occupied_spaces: 5,
        cars_exiting: 0,
        exit_barrier_closed: 1,
        exit_barrier_open: 0,
        ticket_system: 1
      },
      activatedTransitions: ["car_arrives", "car_enters"]
    },
    {
      step: 3,
      title: "Passage de la Voiture",
      description: "La voiture franchit la barrière ouverte pour entrer dans le parking.",
      transition: "car_enters",
      conditions: ["entry_barrier_open = 1 (barrière ouverte)"],
      effects: [
        "Retire 1 jeton de entry_barrier_open",
        "Déclenche automatiquement close_entry_barrier"
      ],
      netState: {
        cars_waiting: 0,
        entry_barrier_closed: 0,
        entry_barrier_open: 0,
        parking_spaces: 14,
        occupied_spaces: 5,
        cars_exiting: 0,
        exit_barrier_closed: 1,
        exit_barrier_open: 0,
        ticket_system: 1
      },
      activatedTransitions: ["car_arrives", "close_entry_barrier"]
    },
    {
      step: 4,
      title: "Fermeture de la Barrière",
      description: "La barrière se referme automatiquement pour sécuriser l'accès.",
      transition: "close_entry_barrier",
      conditions: ["Déclenchement automatique après car_enters"],
      effects: [
        "Ajoute 1 jeton dans entry_barrier_closed",
        "Déclenche automatiquement car_parks"
      ],
      netState: {
        cars_waiting: 0,
        entry_barrier_closed: 1,
        entry_barrier_open: 0,
        parking_spaces: 14,
        occupied_spaces: 5,
        cars_exiting: 0,
        exit_barrier_closed: 1,
        exit_barrier_open: 0,
        ticket_system: 1
      },
      activatedTransitions: ["car_arrives", "car_parks"]
    },
    {
      step: 5,
      title: "Stationnement et Ticket",
      description: "La voiture se gare définitivement et le système émet un ticket.",
      transition: "car_parks",
      conditions: [
        "Voiture entrée (déclenchée par car_enters)",
        "ticket_system = 1 (système disponible)"
      ],
      effects: [
        "Utilise temporairement ticket_system",
        "Ajoute 1 jeton dans occupied_spaces",
        "Libère ticket_system après usage"
      ],
      netState: {
        cars_waiting: 0,
        entry_barrier_closed: 1,
        entry_barrier_open: 0,
        parking_spaces: 14,
        occupied_spaces: 6,
        cars_exiting: 0,
        exit_barrier_closed: 1,
        exit_barrier_open: 0,
        ticket_system: 1
      },
      activatedTransitions: ["car_arrives", "car_leaves_space"]
    }
  ];

  const currentStepData = simulationSteps[currentStep];

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= simulationSteps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2000); // 2 seconds per step

    return () => clearInterval(timer);
  }, [isPlaying, simulationSteps.length]);

  const handleNext = () => {
    if (currentStep < simulationSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const getPlaceColor = (placeId: string) => {
    const colors: { [key: string]: string } = {
      cars_waiting: "#ff6b6b",
      entry_barrier_closed: "#51cf66",
      entry_barrier_open: "#339af0",
      parking_spaces: "#69db7c",
      occupied_spaces: "#ffd43b",
      cars_exiting: "#ff922b",
      exit_barrier_closed: "#51cf66",
      exit_barrier_open: "#339af0",
      ticket_system: "#9775fa"
    };
    return colors[placeId] || "#6b7280";
  };

  const getPlaceName = (placeId: string) => {
    const names: { [key: string]: string } = {
      cars_waiting: "Voitures en attente",
      entry_barrier_closed: "Barrière entrée fermée",
      entry_barrier_open: "Barrière entrée ouverte",
      parking_spaces: "Places disponibles",
      occupied_spaces: "Places occupées",
      cars_exiting: "Voitures sortantes",
      exit_barrier_closed: "Barrière sortie fermée",
      exit_barrier_open: "Barrière sortie ouverte",
      ticket_system: "Système tickets"
    };
    return names[placeId] || placeId;
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">Simulation Pas-à-Pas</h3>
          <p className="text-sm text-gray-600">Entrée d'une voiture dans le parking</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            onClick={() => setIsPlaying(!isPlaying)}
            size="sm"
            disabled={currentStep >= simulationSteps.length - 1}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? "Pause" : "Lecture"}
          </Button>
          <Button onClick={handleNext} size="sm" disabled={currentStep >= simulationSteps.length - 1}>
            <StepForward className="w-4 h-4" />
          </Button>
          <Button onClick={handleReset} size="sm" variant="outline">
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">Étape {currentStep + 1} sur {simulationSteps.length}</span>
          <Badge variant="outline">
            {Math.round(((currentStep + 1) / simulationSteps.length) * 100)}% complété
          </Badge>
        </div>
        <Progress value={((currentStep + 1) / simulationSteps.length) * 100} />
      </div>

      {/* Current Step Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">
              {currentStepData.title}
            </h4>
            <p className="text-blue-800 text-sm">
              {currentStepData.description}
            </p>
            
            {currentStepData.transition && (
              <div className="mt-3">
                <Badge className="bg-blue-600">
                  Transition: {currentStepData.transition}
                </Badge>
              </div>
            )}
          </div>

          {currentStepData.conditions.length > 0 && (
            <div className="p-4 bg-green-50 rounded-lg">
              <h5 className="font-medium text-green-900 mb-2">Conditions vérifiées:</h5>
              <ul className="space-y-1">
                {currentStepData.conditions.map((condition, i) => (
                  <li key={i} className="text-green-800 text-sm flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    {condition}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {currentStepData.effects.length > 0 && (
            <div className="p-4 bg-orange-50 rounded-lg">
              <h5 className="font-medium text-orange-900 mb-2">Effets:</h5>
              <ul className="space-y-1">
                {currentStepData.effects.map((effect, i) => (
                  <li key={i} className="text-orange-800 text-sm flex items-start gap-2">
                    <ArrowDown className="w-3 h-3 text-orange-600 mt-1 flex-shrink-0" />
                    {effect}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* State Visualization */}
        <div className="space-y-4">
          <h5 className="font-medium">État du Réseau:</h5>
          <div className="space-y-2">
            {Object.entries(currentStepData.netState).map(([placeId, tokens]) => {
              const previousTokens = currentStep > 0 
                ? simulationSteps[currentStep - 1].netState[placeId] 
                : tokens;
              const hasChanged = tokens !== previousTokens;
              
              return (
                <div
                  key={placeId}
                  className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all duration-300 ${
                    hasChanged 
                      ? "border-blue-400 bg-blue-50 shadow-md" 
                      : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: getPlaceColor(placeId) }}
                    />
                    <span className="font-medium text-sm">
                      {getPlaceName(placeId)}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {hasChanged && (
                      <Badge variant="outline" className="text-xs">
                        {tokens > previousTokens ? `+${tokens - previousTokens}` : `${tokens - previousTokens}`}
                      </Badge>
                    )}
                    <Badge variant="secondary">
                      {tokens} jeton{tokens !== 1 ? "s" : ""}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Activated Transitions */}
          <div className="mt-4">
            <h6 className="font-medium text-sm mb-2">Transitions activées:</h6>
            <div className="flex flex-wrap gap-1">
              {currentStepData.activatedTransitions.map(transition => (
                <Badge key={transition} variant="outline" className="text-xs">
                  {transition}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-6 pt-4 border-t">
        <Button
          onClick={handlePrev}
          disabled={currentStep === 0}
          variant="outline"
          size="sm"
        >
          ← Précédent
        </Button>
        
        <span className="text-sm text-gray-500">
          Étape {currentStep + 1} / {simulationSteps.length}
        </span>
        
        <Button
          onClick={handleNext}
          disabled={currentStep >= simulationSteps.length - 1}
          size="sm"
        >
          Suivant →
        </Button>
      </div>
    </Card>
  );
};
import { useState, useCallback } from "react";
import { PetriNetCanvas } from "@/components/PetriNetCanvas";
import { SimulationControls } from "@/components/SimulationControls";
import { ParkingStats } from "@/components/ParkingStats";
import { EventLog } from "@/components/EventLog";
import { LogicExplanation } from "@/components/LogicExplanation";
import { StepByStepSimulation } from "@/components/StepByStepSimulation";
import { ConceptExplanation } from "@/components/ConceptExplanation";
import { useParkingSimulation } from "@/hooks/useParkingSimulation";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Car, Network, BarChart3, ScrollText, Brain, PlayCircle, BookOpen } from "lucide-react";

export default function App() {
  const {
    petriNet,
    simulationState,
    parkingStats,
    events,
    startSimulation,
    stopSimulation,
    resetSimulation,
    setSimulationSpeed,
    addRandomCar
  } = useParkingSimulation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <Car className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Simulateur de Parking Intelligent
                </h1>
                <p className="text-sm text-gray-600">
                  Modélisation par Réseaux de Petri
                </p>
              </div>
            </div>
            <SimulationControls
              simulationState={simulationState}
              onStart={startSimulation}
              onStop={stopSimulation}
              onReset={resetSimulation}
              onSpeedChange={setSimulationSpeed}
              onAddCar={addRandomCar}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Réseau de Petri - Zone principale */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Network className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold">Réseau de Petri</h2>
              </div>
              <PetriNetCanvas petriNet={petriNet} />
            </Card>
          </div>

          {/* Panneau latéral avec statistiques et logs */}
          <div className="space-y-6">
            <ParkingStats stats={parkingStats} />
            
            <Card className="p-6">
              <Tabs defaultValue="concepts" className="w-full">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="concepts" className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Concepts
                  </TabsTrigger>
                  <TabsTrigger value="logic" className="flex items-center gap-2">
                    <Brain className="w-4 h-4" />
                    Logique
                  </TabsTrigger>
                  <TabsTrigger value="stepby" className="flex items-center gap-2">
                    <PlayCircle className="w-4 h-4" />
                    Pas-à-Pas
                  </TabsTrigger>
                  <TabsTrigger value="events" className="flex items-center gap-2">
                    <ScrollText className="w-4 h-4" />
                    Événements
                  </TabsTrigger>
                  <TabsTrigger value="analysis" className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    Analyse
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="concepts">
                  <ConceptExplanation />
                </TabsContent>
                <TabsContent value="logic">
                  <LogicExplanation 
                    petriNet={petriNet} 
                    currentStep={simulationState.step} 
                  />
                </TabsContent>
                <TabsContent value="stepby">
                  <StepByStepSimulation initialNet={petriNet} />
                </TabsContent>
                <TabsContent value="events">
                  <EventLog events={events} />
                </TabsContent>
                <TabsContent value="analysis">
                  <div className="space-y-4">
                    <div className="text-sm text-gray-600">
                      <p><strong>Étape actuelle:</strong> {simulationState.step}</p>
                      <p><strong>Vitesse:</strong> {simulationState.speed}x</p>
                      <p><strong>Status:</strong> {simulationState.isRunning ? 'En cours' : 'Arrêté'}</p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

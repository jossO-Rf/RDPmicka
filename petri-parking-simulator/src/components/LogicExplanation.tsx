import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, CheckCircle, Clock, Zap, ArrowRight } from "lucide-react";
import { PetriNet, PetriTransition, PetriPlace } from "../../shared/types";

interface LogicExplanationProps {
  petriNet: PetriNet;
  currentStep: number;
}

export const LogicExplanation: React.FC<LogicExplanationProps> = ({ 
  petriNet, 
  currentStep 
}) => {
  const [selectedTransition, setSelectedTransition] = useState<string | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<string | null>(null);

  const getTransitionStatus = (transition: PetriTransition) => {
    if (transition.firing) return { status: "firing", color: "destructive", icon: Zap };
    if (transition.enabled) return { status: "enabled", color: "default", icon: CheckCircle };
    return { status: "disabled", color: "secondary", icon: AlertCircle };
  };

  const getPlaceDescription = (place: PetriPlace) => {
    const descriptions: { [key: string]: string } = {
      "cars_waiting": "File d'attente virtuelle des voitures souhaitant entrer dans le parking",
      "entry_barrier_closed": "État de sécurité normal - barrière d'entrée fermée",
      "entry_barrier_open": "État temporaire - barrière d'entrée ouverte pour laisser passer une voiture",
      "parking_spaces": "Ressource critique - nombre de places de stationnement disponibles",
      "occupied_spaces": "Compteur des places occupées par les voitures garées",
      "cars_exiting": "Buffer des voitures prêtes à sortir du parking",
      "exit_barrier_closed": "État de sécurité normal - barrière de sortie fermée",
      "exit_barrier_open": "État temporaire - barrière de sortie ouverte pour laisser passer une voiture",
      "ticket_system": "Système de billetterie (ressource partagée exclusive)"
    };
    return descriptions[place.id] || "Description non disponible";
  };

  const getTransitionDescription = (transition: PetriTransition) => {
    const descriptions: { [key: string]: { name: string, conditions: string[], effects: string[] } } = {
      "car_arrives": {
        name: "Arrivée d'une nouvelle voiture",
        conditions: ["Aucune condition (toujours possible)"],
        effects: ["Ajoute une voiture à la file d'attente"]
      },
      "open_entry_barrier": {
        name: "Ouverture de la barrière d'entrée",
        conditions: [
          "Il y a au moins une voiture en attente",
          "La barrière d'entrée est fermée",
          "Il y a au moins une place disponible"
        ],
        effects: [
          "Retire une voiture de la file d'attente",
          "Ferme la barrière (passe de fermée à ouverte)",
          "Consomme une place disponible temporairement"
        ]
      },
      "car_enters": {
        name: "Une voiture entre dans le parking",
        conditions: ["La barrière d'entrée est ouverte"],
        effects: ["La barrière se referme automatiquement"]
      },
      "close_entry_barrier": {
        name: "Fermeture automatique de la barrière d'entrée",
        conditions: ["Déclenchée automatiquement après l'entrée"],
        effects: ["Remet la barrière en position fermée (sécurisée)"]
      },
      "car_parks": {
        name: "La voiture se gare et prend un ticket",
        conditions: [
          "Une voiture vient d'entrer",
          "Le système de tickets est disponible"
        ],
        effects: [
          "Occupe une place de parking",
          "Utilise temporairement le système de tickets",
          "Libère le système de tickets après usage"
        ]
      },
      "car_leaves_space": {
        name: "Une voiture quitte sa place de parking",
        conditions: ["Il y a au moins une voiture garée"],
        effects: [
          "Libère une place de parking",
          "Ajoute une voiture à la file de sortie"
        ]
      },
      "open_exit_barrier": {
        name: "Ouverture de la barrière de sortie",
        conditions: [
          "Il y a une voiture prête à sortir",
          "La barrière de sortie est fermée"
        ],
        effects: [
          "Retire la voiture de la file de sortie",
          "Ouvre la barrière de sortie"
        ]
      },
      "car_exits": {
        name: "La voiture sort du parking",
        conditions: ["La barrière de sortie est ouverte"],
        effects: ["Déclenche la fermeture de la barrière"]
      },
      "close_exit_barrier": {
        name: "Fermeture automatique de la barrière de sortie",
        conditions: ["Déclenchée automatiquement après la sortie"],
        effects: ["Remet la barrière en position fermée (sécurisée)"]
      }
    };
    return descriptions[transition.id] || { name: "Transition inconnue", conditions: [], effects: [] };
  };

  const getEnabledTransitions = () => {
    return petriNet.transitions.filter(t => t.enabled);
  };

  const getSystemInvariants = () => {
    const totalSpaces = petriNet.places.find(p => p.id === "parking_spaces")?.tokens || 0;
    const occupiedSpaces = petriNet.places.find(p => p.id === "occupied_spaces")?.tokens || 0;
    const entryOpen = petriNet.places.find(p => p.id === "entry_barrier_open")?.tokens || 0;
    const entryClosed = petriNet.places.find(p => p.id === "entry_barrier_closed")?.tokens || 0;
    const exitOpen = petriNet.places.find(p => p.id === "exit_barrier_open")?.tokens || 0;
    const exitClosed = petriNet.places.find(p => p.id === "exit_barrier_closed")?.tokens || 0;

    return [
      {
        name: "Conservation des places",
        formula: "places_libres + places_occupées = 20",
        value: `${totalSpaces} + ${occupiedSpaces} = ${totalSpaces + occupiedSpaces}`,
        valid: (totalSpaces + occupiedSpaces) === 20
      },
      {
        name: "Barrière d'entrée exclusive",
        formula: "barrière_ouverte + barrière_fermée = 1",
        value: `${entryOpen} + ${entryClosed} = ${entryOpen + entryClosed}`,
        valid: (entryOpen + entryClosed) === 1
      },
      {
        name: "Barrière de sortie exclusive",
        formula: "barrière_ouverte + barrière_fermée = 1",
        value: `${exitOpen} + ${exitClosed} = ${exitOpen + exitClosed}`,
        valid: (exitOpen + exitClosed) === 1
      }
    ];
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-semibold">Logique de Fonctionnement</h2>
        <Badge variant="outline">Étape {currentStep}</Badge>
      </div>

      <Tabs defaultValue="transitions" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="transitions">Transitions</TabsTrigger>
          <TabsTrigger value="places">Places</TabsTrigger>
          <TabsTrigger value="invariants">Invariants</TabsTrigger>
          <TabsTrigger value="flow">Flux</TabsTrigger>
        </TabsList>

        <TabsContent value="transitions" className="space-y-4">
          <div className="text-sm text-gray-600 mb-4">
            <p><strong>Transitions activées:</strong> {getEnabledTransitions().length} sur {petriNet.transitions.length}</p>
          </div>
          
          <div className="space-y-3">
            {petriNet.transitions.map(transition => {
              const { status, color, icon: Icon } = getTransitionStatus(transition);
              const description = getTransitionDescription(transition);
              const isSelected = selectedTransition === transition.id;
              const badgeVariant = color as "default" | "destructive" | "outline" | "secondary";

              return (
                <div
                  key={transition.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedTransition(isSelected ? null : transition.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      <span className="font-medium">{description.name}</span>
                    </div>
                    <Badge variant={badgeVariant}>
                      {status === "firing" ? "En cours" : 
                       status === "enabled" ? "Activée" : "Désactivée"}
                    </Badge>
                  </div>
                  
                  {isSelected && (
                    <div className="mt-3 space-y-2 text-sm">
                      <div>
                        <p className="font-medium text-green-700">Conditions:</p>
                        <ul className="list-disc list-inside ml-2 space-y-1">
                          {description.conditions.map((condition, i) => (
                            <li key={i}>{condition}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-blue-700">Effets:</p>
                        <ul className="list-disc list-inside ml-2 space-y-1">
                          {description.effects.map((effect, i) => (
                            <li key={i}>{effect}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="places" className="space-y-4">
          <div className="space-y-3">
            {petriNet.places.map(place => {
              const isSelected = selectedPlace === place.id;

              return (
                <div
                  key={place.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedPlace(isSelected ? null : place.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: place.color }}
                      />
                      <span className="font-medium">{place.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">
                        {place.tokens} jeton{place.tokens !== 1 ? "s" : ""}
                      </Badge>
                      {place.maxCapacity && (
                        <Badge variant="secondary">
                          max: {place.maxCapacity}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  {isSelected && (
                    <div className="mt-3 text-sm text-gray-700">
                      <p>{getPlaceDescription(place)}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="invariants" className="space-y-4">
          <p className="text-sm text-gray-600 mb-4">
            Les invariants sont des propriétés qui doivent toujours rester vraies dans le système.
          </p>
          
          <div className="space-y-3">
            {getSystemInvariants().map((invariant, i) => {
              const variant = invariant.valid ? "default" : "destructive";
              return (
              <div key={i} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{invariant.name}</span>
                  <Badge variant={variant as "default" | "destructive"}>
                    {invariant.valid ? "✓ Valide" : "✗ Invalide"}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600">
                  <p><strong>Formule:</strong> {invariant.formula}</p>
                  <p><strong>Valeur actuelle:</strong> {invariant.value}</p>
                </div>
              </div>
            );
            })}
          </div>
        </TabsContent>

        <TabsContent value="flow" className="space-y-4">
          <div className="text-sm text-gray-600 mb-4">
            <p>Flux d'exécution principal du système de parking:</p>
          </div>

          <div className="space-y-4">
            <div className="p-4 border rounded-lg">
              <h3 className="font-medium mb-3 text-green-700">📥 Processus d'Entrée</h3>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="bg-gray-100 px-2 py-1 rounded">Arrivée voiture</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">File d'attente</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">Ouverture barrière</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">Entrée</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">Fermeture</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">Stationnement</span>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <h3 className="font-medium mb-3 text-blue-700">🚗 Processus de Parking</h3>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="bg-gray-100 px-2 py-1 rounded">Demande ticket</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">Attribution place</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">Stationnement</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">Libération ticket</span>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <h3 className="font-medium mb-3 text-orange-700">📤 Processus de Sortie</h3>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="bg-gray-100 px-2 py-1 rounded">Départ voiture</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">Libération place</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">File sortie</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">Ouverture barrière</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">Sortie</span>
                <ArrowRight className="w-4 h-4" />
                <span className="bg-gray-100 px-2 py-1 rounded">Fermeture</span>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
};
import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Circle, Square, ArrowRight, Clock, Zap, Database, Activity } from "lucide-react";

export const ConceptExplanation: React.FC = () => {
  const [selectedExample, setSelectedExample] = useState("barrier");

  const examples = {
    barrier: {
      title: "Barrière de Parking",
      description: "Comment modéliser une barrière physique",
      places: [
        { name: "entry_barrier_closed", description: "La barrière EST fermée (état durable)", tokens: 1, color: "#51cf66" },
        { name: "entry_barrier_open", description: "La barrière EST ouverte (état durable)", tokens: 0, color: "#339af0" }
      ],
      transitions: [
        { name: "open_entry_barrier", description: "ACTION d'ouvrir la barrière (instantanée)", enabled: true, color: "#059669" },
        { name: "close_entry_barrier", description: "ACTION de fermer la barrière (instantanée)", enabled: false, color: "#6b7280" }
      ],
      realWorld: "🚧 Dans la réalité : La barrière a un ÉTAT (ouverte/fermée) mais l'OUVERTURE est un événement ponctuel"
    },
    arrival: {
      title: "Arrivée de Voiture",
      description: "Pourquoi l'arrivée est un événement",
      places: [
        { name: "cars_waiting", description: "État: Il y a X voitures EN ATTENTE", tokens: 2, color: "#ff6b6b" },
        { name: "parking_entrance", description: "État: L'entrée est DISPONIBLE", tokens: 1, color: "#69db7c" }
      ],
      transitions: [
        { name: "car_arrives", description: "ÉVÉNEMENT: Une voiture arrive (instantané)", enabled: true, color: "#059669" },
        { name: "process_arrival", description: "ACTION: Traiter l'arrivée", enabled: true, color: "#059669" }
      ],
      realWorld: "🚗 Dans la réalité : Les voitures SONT en attente (état), mais ARRIVER est un moment précis"
    },
    shop: {
      title: "Magasin (Analogie)",
      description: "Exemple simple pour comprendre le concept",
      places: [
        { name: "customers_inside", description: "Il y a X clients DANS le magasin", tokens: 5, color: "#ffd43b" },
        { name: "door_open", description: "La porte EST ouverte", tokens: 1, color: "#339af0" },
        { name: "cash_register_free", description: "La caisse EST libre", tokens: 1, color: "#69db7c" }
      ],
      transitions: [
        { name: "customer_enters", description: "Un client ENTRE (événement)", enabled: true, color: "#059669" },
        { name: "customer_pays", description: "Un client PAIE (action)", enabled: true, color: "#059669" },
        { name: "open_door", description: "OUVRIR la porte (action)", enabled: false, color: "#6b7280" }
      ],
      realWorld: "🏪 Dans la réalité : Clients sont DANS le magasin (état), ENTRER est un événement"
    }
  };

  const currentExample = examples[selectedExample as keyof typeof examples];

  const conceptRules = [
    {
      type: "place",
      title: "PLACES (États)",
      icon: Circle,
      color: "bg-blue-100 text-blue-800 border-blue-300",
      rules: [
        "Représentent des CONDITIONS ou des RESSOURCES",
        "Sont DURABLES dans le temps",
        "Contiennent des JETONS (quantité)",
        "Répondent à 'QU'EST-CE QUI EST ?'",
        "Ex: places libres, barrière fermée, argent disponible"
      ]
    },
    {
      type: "transition",
      title: "TRANSITIONS (Événements)",
      icon: Square,
      color: "bg-green-100 text-green-800 border-green-300",
      rules: [
        "Représentent des ACTIONS ou des ÉVÉNEMENTS",
        "Sont INSTANTANÉS",
        "TRANSFORMENT l'état du système",
        "Répondent à 'QUE SE PASSE-T-IL ?'",
        "Ex: arriver, ouvrir, payer, traiter"
      ]
    }
  ];

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-purple-600" />
        <h2 className="text-lg font-semibold">Concepts : États vs Événements</h2>
      </div>

      <Tabs defaultValue="rules" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="rules">Règles Fondamentales</TabsTrigger>
          <TabsTrigger value="examples">Exemples Pratiques</TabsTrigger>
        </TabsList>

        <TabsContent value="rules" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {conceptRules.map((rule) => {
              const IconComponent = rule.icon;
              return (
                <div key={rule.type} className={`p-4 border-2 rounded-lg ${rule.color}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <IconComponent className="w-5 h-5" />
                    <h3 className="font-semibold">{rule.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {rule.rules.map((r, i) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <span className="mt-1.5 w-1 h-1 bg-current rounded-full flex-shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-yellow-50 rounded-lg border-2 border-yellow-300">
            <h3 className="font-semibold text-yellow-800 mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Critère Principal : Le Temps
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Circle className="w-4 h-4 text-blue-600" />
                <span><strong>Places:</strong> Persistent dans le temps ("Je SUIS dans cet état")</span>
              </div>
              <div className="flex items-center gap-2">
                <Square className="w-4 h-4 text-green-600" />
                <span><strong>Transitions:</strong> Instantanées ("Cela ARRIVE maintenant")</span>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="examples" className="space-y-6">
          {/* Example Selector */}
          <div className="flex gap-2 flex-wrap">
            {Object.entries(examples).map(([key, example]) => (
              <Button
                key={key}
                onClick={() => setSelectedExample(key)}
                variant={selectedExample === key ? "default" : "outline"}
                size="sm"
              >
                {example.title}
              </Button>
            ))}
          </div>

          {/* Current Example */}
          <div className="space-y-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-lg">{currentExample.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{currentExample.description}</p>
              <p className="text-blue-700 text-sm mt-2 font-medium">{currentExample.realWorld}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Places (States) */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                  <Circle className="w-5 h-5 text-blue-600" />
                  <h4 className="font-medium text-blue-800">PLACES (États)</h4>
                  <Badge variant="secondary" className="text-xs">Durables</Badge>
                </div>
                
                {currentExample.places.map((place, i) => (
                  <div key={i} className="p-3 border rounded-lg bg-white">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: place.color }}
                        />
                        <span className="font-medium text-sm">{place.name}</span>
                      </div>
                      <Badge variant="outline">
                        {place.tokens} jeton{place.tokens !== 1 ? "s" : ""}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600">{place.description}</p>
                  </div>
                ))}
              </div>

              {/* Transitions (Events) */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                  <Square className="w-5 h-5 text-green-600" />
                  <h4 className="font-medium text-green-800">TRANSITIONS (Événements)</h4>
                  <Badge variant="secondary" className="text-xs">Instantanées</Badge>
                </div>
                
                {currentExample.transitions.map((transition, i) => (
                  <div key={i} className="p-3 border rounded-lg bg-white">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-6"
                          style={{ backgroundColor: transition.color }}
                        />
                        <span className="font-medium text-sm">{transition.name}</span>
                      </div>
                      <Badge variant={transition.enabled ? "default" : "secondary"}>
                        {transition.enabled ? "Activée" : "Désactivée"}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600">{transition.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visual Flow */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <ArrowRight className="w-4 h-4" />
              Flux Temporel
            </h4>
            <div className="flex items-center gap-3 text-sm flex-wrap">
              <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 rounded">
                <Circle className="w-3 h-3 text-blue-600" />
                <span>État A</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400" />
              <div className="flex items-center gap-2 px-3 py-1 bg-green-100 rounded">
                <Zap className="w-3 h-3 text-green-600" />
                <span>Événement</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400" />
              <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 rounded">
                <Circle className="w-3 h-3 text-blue-600" />
                <span>État B</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              Les états PERSISTENT, les événements TRANSFORMENT instantanément
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
};
import { useState, useEffect, useCallback } from "react";
import { PetriNet, PetriPlace, PetriTransition, PetriArc, SimulationState, ParkingStats, ParkingEvent, Vehicle } from "../../shared/types";

// Configuration du réseau de Petri pour le parking
const createParkingPetriNet = (): PetriNet => {
  const places: PetriPlace[] = [
    // Places d'entrée
    { id: "cars_waiting", name: "Voitures en attente", tokens: 0, x: 100, y: 100, color: "#ff6b6b" },
    { id: "entry_barrier_closed", name: "Barrière entrée fermée", tokens: 1, x: 300, y: 100, color: "#51cf66" },
    { id: "entry_barrier_open", name: "Barrière entrée ouverte", tokens: 0, x: 500, y: 100, color: "#339af0" },
    
    // Places de parking
    { id: "parking_spaces", name: "Places disponibles", tokens: 20, x: 700, y: 100, color: "#69db7c", maxCapacity: 20 },
    { id: "occupied_spaces", name: "Places occupées", tokens: 0, x: 700, y: 300, color: "#ffd43b" },
    
    // Places de sortie
    { id: "cars_exiting", name: "Voitures sortantes", tokens: 0, x: 500, y: 500, color: "#ff922b" },
    { id: "exit_barrier_closed", name: "Barrière sortie fermée", tokens: 1, x: 300, y: 500, color: "#51cf66" },
    { id: "exit_barrier_open", name: "Barrière sortie ouverte", tokens: 0, x: 100, y: 500, color: "#339af0" },
    
    // Places de contrôle
    { id: "ticket_system", name: "Système tickets", tokens: 1, x: 400, y: 250, color: "#9775fa" },
  ];

  const transitions: PetriTransition[] = [
    // Transitions d'entrée
    { id: "car_arrives", name: "Arrivée voiture", x: 50, y: 150, enabled: true, firing: false },
    { id: "open_entry_barrier", name: "Ouvrir barrière entrée", x: 250, y: 150, enabled: false, firing: false },
    { id: "car_enters", name: "Voiture entre", x: 450, y: 150, enabled: false, firing: false },
    { id: "close_entry_barrier", name: "Fermer barrière entrée", x: 350, y: 200, enabled: false, firing: false },
    
    // Transitions de parking
    { id: "car_parks", name: "Voiture se gare", x: 650, y: 200, enabled: false, firing: false },
    { id: "car_leaves_space", name: "Voiture libère place", x: 650, y: 400, enabled: false, firing: false },
    
    // Transitions de sortie
    { id: "open_exit_barrier", name: "Ouvrir barrière sortie", x: 250, y: 450, enabled: false, firing: false },
    { id: "car_exits", name: "Voiture sort", x: 150, y: 450, enabled: false, firing: false },
    { id: "close_exit_barrier", name: "Fermer barrière sortie", x: 200, y: 400, enabled: false, firing: false },
  ];

  const arcs: PetriArc[] = [
    // Arcs d'entrée
    { id: "arc1", from: "car_arrives", to: "cars_waiting", weight: 1, type: "output" },
    { id: "arc2", from: "cars_waiting", to: "open_entry_barrier", weight: 1, type: "input" },
    { id: "arc3", from: "entry_barrier_closed", to: "open_entry_barrier", weight: 1, type: "input" },
    { id: "arc4", from: "parking_spaces", to: "open_entry_barrier", weight: 1, type: "input" },
    { id: "arc5", from: "open_entry_barrier", to: "entry_barrier_open", weight: 1, type: "output" },
    { id: "arc6", from: "entry_barrier_open", to: "car_enters", weight: 1, type: "input" },
    { id: "arc7", from: "car_enters", to: "close_entry_barrier", weight: 1, type: "output" },
    { id: "arc8", from: "close_entry_barrier", to: "entry_barrier_closed", weight: 1, type: "output" },
    
    // Arcs de parking
    { id: "arc9", from: "car_enters", to: "car_parks", weight: 1, type: "output" },
    { id: "arc10", from: "ticket_system", to: "car_parks", weight: 1, type: "input" },
    { id: "arc11", from: "car_parks", to: "occupied_spaces", weight: 1, type: "output" },
    { id: "arc12", from: "car_parks", to: "ticket_system", weight: 1, type: "output" },
    
    // Arcs de sortie
    { id: "arc13", from: "occupied_spaces", to: "car_leaves_space", weight: 1, type: "input" },
    { id: "arc14", from: "car_leaves_space", to: "parking_spaces", weight: 1, type: "output" },
    { id: "arc15", from: "car_leaves_space", to: "cars_exiting", weight: 1, type: "output" },
    { id: "arc16", from: "cars_exiting", to: "open_exit_barrier", weight: 1, type: "input" },
    { id: "arc17", from: "exit_barrier_closed", to: "open_exit_barrier", weight: 1, type: "input" },
    { id: "arc18", from: "open_exit_barrier", to: "exit_barrier_open", weight: 1, type: "output" },
    { id: "arc19", from: "exit_barrier_open", to: "car_exits", weight: 1, type: "input" },
    { id: "arc20", from: "car_exits", to: "close_exit_barrier", weight: 1, type: "output" },
    { id: "arc21", from: "close_exit_barrier", to: "exit_barrier_closed", weight: 1, type: "output" },
  ];

  return {
    id: "parking_system",
    name: "Système de Parking Intelligent",
    places,
    transitions,
    arcs
  };
};

export const useParkingSimulation = () => {
  const [petriNet, setPetriNet] = useState<PetriNet>(createParkingPetriNet());
  const [simulationState, setSimulationState] = useState<SimulationState>({
    isRunning: false,
    speed: 1,
    step: 0,
    log: []
  });
  const [parkingStats, setParkingStats] = useState<ParkingStats>({
    totalSpaces: 20,
    occupiedSpaces: 0,
    carsWaiting: 0,
    totalCarsEntered: 0,
    totalCarsExited: 0,
    revenue: 0
  });
  const [events, setEvents] = useState<ParkingEvent[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  // Fonction pour vérifier si une transition est activée
  const isTransitionEnabled = useCallback((transition: PetriTransition, net: PetriNet): boolean => {
    const inputArcs = net.arcs.filter(arc => arc.to === transition.id && arc.type === "input");
    const inhibitorArcs = net.arcs.filter(arc => arc.to === transition.id && arc.type === "inhibitor");

    // Vérifier les arcs d'entrée
    for (const arc of inputArcs) {
      const place = net.places.find(p => p.id === arc.from);
      if (!place || place.tokens < arc.weight) {
        return false;
      }
    }

    // Vérifier les arcs inhibiteurs
    for (const arc of inhibitorArcs) {
      const place = net.places.find(p => p.id === arc.from);
      if (place && place.tokens >= arc.weight) {
        return false;
      }
    }

    return true;
  }, []);

  // Fonction pour tirer une transition
  const fireTransition = useCallback((transitionId: string, net: PetriNet): PetriNet => {
    const newNet = JSON.parse(JSON.stringify(net)) as PetriNet;
    const transition = newNet.transitions.find(t => t.id === transitionId);
    
    if (!transition || !isTransitionEnabled(transition, net)) {
      return net;
    }

    // Enlever des jetons des places d'entrée
    const inputArcs = newNet.arcs.filter(arc => arc.to === transitionId && arc.type === "input");
    inputArcs.forEach(arc => {
      const place = newNet.places.find(p => p.id === arc.from);
      if (place) {
        place.tokens -= arc.weight;
      }
    });

    // Ajouter des jetons aux places de sortie
    const outputArcs = newNet.arcs.filter(arc => arc.from === transitionId && arc.type === "output");
    outputArcs.forEach(arc => {
      const place = newNet.places.find(p => p.id === arc.to);
      if (place) {
        place.tokens += arc.weight;
        // Respecter la capacité maximale
        if (place.maxCapacity && place.tokens > place.maxCapacity) {
          place.tokens = place.maxCapacity;
        }
      }
    });

    // Marquer la transition comme en cours de tir
    transition.firing = true;
    setTimeout(() => {
      transition.firing = false;
    }, 500);

    return newNet;
  }, [isTransitionEnabled]);

  // Mettre à jour les statistiques
  const updateStats = useCallback((net: PetriNet) => {
    const occupiedPlace = net.places.find(p => p.id === "occupied_spaces");
    const waitingPlace = net.places.find(p => p.id === "cars_waiting");
    
    setParkingStats(prev => ({
      ...prev,
      occupiedSpaces: occupiedPlace?.tokens || 0,
      carsWaiting: waitingPlace?.tokens || 0
    }));
  }, []);

  // Ajouter un événement
  const addEvent = useCallback((type: ParkingEvent["type"], message: string) => {
    const event: ParkingEvent = {
      timestamp: Date.now(),
      type,
      message
    };
    setEvents(prev => [event, ...prev.slice(0, 49)]); // Garder seulement les 50 derniers événements
  }, []);

  // Simulation step
  const simulationStep = useCallback(() => {
    setPetriNet(currentNet => {
      const enabledTransitions = currentNet.transitions.filter(t => 
        isTransitionEnabled(t, currentNet)
      );

      if (enabledTransitions.length === 0) {
        return currentNet;
      }

      // Logique spéciale pour les sorties : déclencher car_leaves_space aléatoirement
      const occupiedPlace = currentNet.places.find(p => p.id === "occupied_spaces");
      const leavesTransition = currentNet.transitions.find(t => t.id === "car_leaves_space");
      
      if (occupiedPlace && leavesTransition && occupiedPlace.tokens > 0) {
        // 20% de chance qu'une voiture parte à chaque étape si le parking n'est pas vide
        if (Math.random() < 0.2) {
          const newNet = fireTransition("car_leaves_space", currentNet);
          addEvent("car_exit", "Une voiture quitte sa place de parking");
          updateStats(newNet);
          return newNet;
        }
      }

      // Choisir une transition aléatoirement parmi celles activées
      const randomTransition = enabledTransitions[Math.floor(Math.random() * enabledTransitions.length)];
      const newNet = fireTransition(randomTransition.id, currentNet);
      
      // Ajouter l'événement
      addEvent("car_entry", `Transition tirée: ${randomTransition.name}`);
      
      // Mettre à jour les statistiques
      updateStats(newNet);
      
      return newNet;
    });

    setSimulationState(prev => ({
      ...prev,
      step: prev.step + 1
    }));
  }, [isTransitionEnabled, fireTransition, addEvent, updateStats]);

  // Boucle de simulation
  useEffect(() => {
    if (!simulationState.isRunning) return;

    const interval = setInterval(() => {
      simulationStep();
    }, 1000 / simulationState.speed);

    return () => clearInterval(interval);
  }, [simulationState.isRunning, simulationState.speed, simulationStep]);

  // Mettre à jour l'état des transitions
  useEffect(() => {
    setPetriNet(currentNet => {
      const newNet = { ...currentNet };
      newNet.transitions = newNet.transitions.map(t => ({
        ...t,
        enabled: isTransitionEnabled(t, currentNet)
      }));
      return newNet;
    });
  }, [petriNet.places, isTransitionEnabled]);

  const startSimulation = useCallback(() => {
    setSimulationState(prev => ({ ...prev, isRunning: true }));
    addEvent("car_entry", "Simulation démarrée");
  }, [addEvent]);

  const stopSimulation = useCallback(() => {
    setSimulationState(prev => ({ ...prev, isRunning: false }));
    addEvent("car_entry", "Simulation arrêtée");
  }, [addEvent]);

  const resetSimulation = useCallback(() => {
    setPetriNet(createParkingPetriNet());
    setSimulationState({
      isRunning: false,
      speed: 1,
      step: 0,
      log: []
    });
    setParkingStats({
      totalSpaces: 20,
      occupiedSpaces: 0,
      carsWaiting: 0,
      totalCarsEntered: 0,
      totalCarsExited: 0,
      revenue: 0
    });
    setEvents([]);
    setVehicles([]);
    addEvent("car_entry", "Simulation réinitialisée");
  }, [addEvent]);

  const setSimulationSpeed = useCallback((speed: number) => {
    setSimulationState(prev => ({ ...prev, speed }));
    addEvent("car_entry", `Vitesse changée à ${speed}x`);
  }, [addEvent]);

  const addRandomCar = useCallback(() => {
    setPetriNet(currentNet => {
      const transition = currentNet.transitions.find(t => t.id === "car_arrives");
      if (transition) {
        const newNet = fireTransition("car_arrives", currentNet);
        addEvent("car_arrival", "Nouvelle voiture ajoutée");
        setParkingStats(prev => ({
          ...prev,
          totalCarsEntered: prev.totalCarsEntered + 1
        }));
        return newNet;
      }
      return currentNet;
    });
  }, [fireTransition, addEvent]);

  return {
    petriNet,
    simulationState,
    parkingStats,
    events,
    vehicles,
    startSimulation,
    stopSimulation,
    resetSimulation,
    setSimulationSpeed,
    addRandomCar
  };
};
// Types pour les Réseaux de Petri du Simulateur de Parking

export interface PetriPlace {
  id: string;
  name: string;
  tokens: number;
  x: number;
  y: number;
  color?: string;
  maxCapacity?: number;
}

export interface PetriTransition {
  id: string;
  name: string;
  x: number;
  y: number;
  enabled: boolean;
  firing: boolean;
  priority?: number;
  guard?: () => boolean;
}

export interface PetriArc {
  id: string;
  from: string; // place or transition id
  to: string; // place or transition id
  weight: number;
  type: 'input' | 'output' | 'inhibitor';
}

export interface PetriNet {
  id: string;
  name: string;
  places: PetriPlace[];
  transitions: PetriTransition[];
  arcs: PetriArc[];
}

export interface SimulationState {
  isRunning: boolean;
  speed: number;
  step: number;
  log: string[];
}

// Types spécifiques au parking
export interface ParkingStats {
  totalSpaces: number;
  occupiedSpaces: number;
  carsWaiting: number;
  totalCarsEntered: number;
  totalCarsExited: number;
  revenue: number;
}

export interface Vehicle {
  id: string;
  arrivalTime: number;
  parkingTime?: number;
  status: 'waiting' | 'parking' | 'exiting';
}

export interface ParkingEvent {
  timestamp: number;
  type: 'car_arrival' | 'car_entry' | 'car_exit' | 'barrier_open' | 'barrier_close';
  message: string;
}
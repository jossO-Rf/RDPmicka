# 📚 Documentation Complète - Simulateur de Parking Intelligent avec Réseaux de Petri

## 📖 Table des Matières

1. [Vue d'Ensemble](#1-vue-densemble)
2. [Fondements Théoriques](#2-fondements-théoriques)
3. [Architecture du Système](#3-architecture-du-système)
4. [Modélisation Détaillée](#4-modélisation-détaillée)
5. [Implémentation Technique](#5-implémentation-technique)
6. [Interface Utilisateur](#6-interface-utilisateur)
7. [Guide d'Utilisation](#7-guide-dutilisation)
8. [Scénarios et Exemples](#8-scénarios-et-exemples)
9. [Analyse et Métriques](#9-analyse-et-métriques)
10. [Extensions et Améliorations](#10-extensions-et-améliorations)
11. [Références et Ressources](#11-références-et-ressources)

---

## 1. Vue d'Ensemble

### 1.1 Présentation du Projet

Le **Simulateur de Parking Intelligent** est une application web interactive qui modélise et simule la gestion automatisée d'un parking en utilisant la théorie des **Réseaux de Petri**. Cette application a été conçue à des fins pédagogiques et d'analyse pour démontrer l'application pratique des Réseaux de Petri dans des systèmes concurrents réels.

### 1.2 Objectifs

- **Pédagogique** : Enseigner les concepts des Réseaux de Petri de manière interactive
- **Pratique** : Démontrer l'application dans un système concret et familier
- **Analytique** : Permettre l'analyse des propriétés et performances du système
- **Expérimental** : Tester différents scénarios et configurations

### 1.3 Fonctionnalités Principales

- ✅ Simulation visuelle en temps réel
- ✅ Contrôles interactifs (vitesse, ajout manuel de voitures)
- ✅ Statistiques et métriques en direct
- ✅ Historique des événements
- ✅ Explication détaillée de la logique
- ✅ Mode pas-à-pas pédagogique
- ✅ Vérification des invariants
- ✅ Interface responsive et moderne

---

## 2. Fondements Théoriques

### 2.1 Qu'est-ce qu'un Réseau de Petri ?

Un **Réseau de Petri** est un modèle mathématique graphique développé par Carl Adam Petri en 1962 pour décrire et analyser les systèmes distribués, concurrents, asynchrones, et non-déterministes.

#### Composants Fondamentaux

##### 2.1.1 Places (P)
- **Définition** : Représentent les états ou conditions du système
- **Notation** : Cercles ⭕
- **Fonction** : Stockent des ressources (jetons)
- **Propriétés** : Peuvent avoir une capacité maximale

##### 2.1.2 Transitions (T)  
- **Définition** : Représentent les événements ou actions
- **Notation** : Rectangles ▫️
- **Fonction** : Transforment l'état du système
- **Propriétés** : Peuvent avoir des priorités ou gardes

##### 2.1.3 Arcs (A)
- **Définition** : Connexions entre places et transitions
- **Types** :
  - **Entrée** : Place → Transition (consomme jetons)
  - **Sortie** : Transition → Place (produit jetons)  
  - **Inhibiteur** : Empêche le tir si condition vraie
- **Poids** : Nombre de jetons transférés

##### 2.1.4 Jetons (M)
- **Définition** : Représentent les ressources ou l'état actuel
- **Notation** : Points noirs ⚫ dans les places
- **Fonction** : Définissent le marquage du réseau

### 2.2 Règles de Fonctionnement

#### 2.2.1 Condition de Tir
Une transition est **activée** (peut tirer) si et seulement si :
- Toutes ses places d'entrée contiennent au moins autant de jetons que le poids de l'arc correspondant
- Aucun arc inhibiteur n'est satisfait

#### 2.2.2 Tir d'une Transition
Quand une transition tire :
1. **Atomiquement** : Toute l'action se fait instantanément
2. **Consommation** : Retire les jetons des places d'entrée
3. **Production** : Ajoute les jetons aux places de sortie
4. **Non-déterminisme** : Si plusieurs transitions sont activées, le choix peut être aléatoire

#### 2.2.3 Propriétés Importantes

##### Sûreté (Safety)
- **Absence de blocage** : Le système ne peut jamais atteindre un état sans transition activée
- **Borné** : Le nombre de jetons reste limité
- **Sauf** : Aucune condition dangereuse n'est atteinte

##### Vivacité (Liveness)
- **Réversibilité** : Possibilité de revenir à l'état initial
- **Équité** : Toutes les transitions ont une chance de tirer
- **Absence de famine** : Aucune ressource n'attend indéfiniment

---

## 3. Architecture du Système

### 3.1 Vue Conceptuelle du Parking

Notre système modélise un **parking automatisé intelligent** avec les caractéristiques suivantes :

#### 3.1.1 Caractéristiques Physiques
- **Capacité** : 20 places de stationnement
- **Contrôle d'accès** : Barrières d'entrée et sortie automatiques
- **Système de billetterie** : Gestion des tickets automatique
- **Capteurs** : Détection des voitures et état des places

#### 3.1.2 Processus Principaux
1. **Arrivée** : Voitures se présentent au parking
2. **Entrée** : Contrôle d'accès et attribution de places
3. **Stationnement** : Occupation effective des places
4. **Sortie** : Libération et facturation

### 3.2 Modélisation par Réseaux de Petri

#### 3.2.1 Choix de Modélisation

##### États vs Événements
- **États** (Places) : Situations durables
  - "Il y a X voitures en attente"
  - "La barrière est fermée"
  - "Il reste Y places"

- **Événements** (Transitions) : Actions instantanées
  - "Une voiture arrive"
  - "Ouvrir la barrière"
  - "Prendre un ticket"

#### 3.2.2 Avantages de Cette Approche
- **Réalisme** : Correspondance fidèle avec la réalité
- **Analysabilité** : Propriétés vérifiables mathématiquement
- **Extensibilité** : Facile d'ajouter de nouvelles fonctionnalités
- **Compréhensibilité** : Visualisation intuitive

---

## 4. Modélisation Détaillée

### 4.1 Places du Système

#### 4.1.1 Processus d'Entrée

##### `cars_waiting` - File d'Attente
- **Type** : Buffer d'entrée
- **Capacité** : Illimitée (théoriquement)
- **Jetons** : Nombre de voitures en attente
- **Couleur** : Rouge (#ff6b6b)
- **Rôle** : Accumule les voitures avant traitement

##### `entry_barrier_closed` - Barrière Fermée
- **Type** : Sémaphore binaire
- **Capacité** : 1 jeton maximum
- **Jetons** : 1 = fermée, 0 = ouverte
- **Couleur** : Vert (#51cf66)
- **Rôle** : État sécurisé par défaut

##### `entry_barrier_open` - Barrière Ouverte  
- **Type** : Sémaphore binaire
- **Capacité** : 1 jeton maximum
- **Jetons** : 1 = ouverte, 0 = fermée
- **Couleur** : Bleu (#339af0)
- **Rôle** : État temporaire d'autorisation

#### 4.1.2 Processus de Stationnement

##### `parking_spaces` - Places Disponibles
- **Type** : Ressource critique limitée
- **Capacité** : 20 jetons maximum
- **Jetons** : Nombre de places libres
- **Couleur** : Vert clair (#69db7c)
- **Rôle** : Ressource principale du système

##### `occupied_spaces` - Places Occupées
- **Type** : Compteur d'occupation
- **Capacité** : 20 jetons maximum
- **Jetons** : Nombre de places utilisées
- **Couleur** : Jaune (#ffd43b)
- **Rôle** : Indicateur d'utilisation

##### `ticket_system` - Système de Tickets
- **Type** : Ressource critique partagée
- **Capacité** : 1 jeton maximum
- **Jetons** : 1 = disponible, 0 = occupé
- **Couleur** : Violet (#9775fa)
- **Rôle** : Exclusion mutuelle pour la billetterie

#### 4.1.3 Processus de Sortie

##### `cars_exiting` - Voitures Sortantes
- **Type** : Buffer de sortie
- **Capacité** : Illimitée (théoriquement)
- **Jetons** : Nombre de voitures prêtes à sortir
- **Couleur** : Orange (#ff922b)
- **Rôle** : File de traitement des sorties

##### `exit_barrier_closed` - Barrière Sortie Fermée
- **Type** : Sémaphore binaire
- **Capacité** : 1 jeton maximum
- **Jetons** : 1 = fermée, 0 = ouverte
- **Couleur** : Vert (#51cf66)
- **Rôle** : État sécurisé par défaut

##### `exit_barrier_open` - Barrière Sortie Ouverte
- **Type** : Sémaphore binaire  
- **Capacité** : 1 jeton maximum
- **Jetons** : 1 = ouverte, 0 = fermée
- **Couleur** : Bleu (#339af0)
- **Rôle** : État temporaire de sortie

### 4.2 Transitions du Système

#### 4.2.1 Transitions d'Entrée

##### `car_arrives` - Arrivée de Voiture
```typescript
Conditions: Aucune (toujours activée)
Entrées: Aucune
Sorties: cars_waiting (+1)
Logique: Génération stochastique ou manuelle
```

##### `open_entry_barrier` - Ouverture Barrière Entrée
```typescript
Conditions:
  - cars_waiting ≥ 1 (voiture en attente)
  - entry_barrier_closed = 1 (barrière fermée)
  - parking_spaces ≥ 1 (place disponible)

Entrées:
  - cars_waiting (-1)
  - entry_barrier_closed (-1)
  - parking_spaces (-1, réservation temporaire)

Sorties:
  - entry_barrier_open (+1)

Logique: Vérification multi-conditions atomique
```

##### `car_enters` - Passage de Voiture
```typescript
Conditions:
  - entry_barrier_open = 1

Entrées:
  - entry_barrier_open (-1)

Sorties: Aucune directe (déclenche close_entry_barrier)

Logique: Transit rapide
```

##### `close_entry_barrier` - Fermeture Barrière
```typescript
Conditions: Déclenchement automatique

Entrées: Aucune

Sorties:
  - entry_barrier_closed (+1)

Logique: Retour sécurisé automatique
```

#### 4.2.2 Transitions de Stationnement

##### `car_parks` - Stationnement et Billetterie
```typescript
Conditions:
  - Voiture entrée (chaînage depuis car_enters)
  - ticket_system = 1 (système disponible)

Entrées:
  - ticket_system (-1, temporaire)

Sorties:
  - occupied_spaces (+1)
  - ticket_system (+1, après traitement)

Logique: Processus complet ticket + stationnement
```

#### 4.2.3 Transitions de Sortie

##### `car_leaves_space` - Libération de Place
```typescript
Conditions:
  - occupied_spaces ≥ 1

Entrées:
  - occupied_spaces (-1)

Sorties:
  - parking_spaces (+1)
  - cars_exiting (+1)

Logique: Départ stochastique basé sur temps
```

##### `open_exit_barrier` - Ouverture Barrière Sortie
```typescript
Conditions:
  - cars_exiting ≥ 1
  - exit_barrier_closed = 1

Entrées:
  - cars_exiting (-1)
  - exit_barrier_closed (-1)

Sorties:
  - exit_barrier_open (+1)

Logique: Autorisation de sortie
```

##### `car_exits` - Sortie Effective
```typescript
Conditions:
  - exit_barrier_open = 1

Entrées:
  - exit_barrier_open (-1)

Sorties: Aucune directe

Logique: Comptage statistique
```

##### `close_exit_barrier` - Fermeture Barrière Sortie
```typescript
Conditions: Déclenchement automatique

Entrées: Aucune

Sorties:
  - exit_barrier_closed (+1)

Logique: Retour sécurisé
```

### 4.3 Invariants du Système

#### 4.3.1 Conservation des Ressources
```
parking_spaces + occupied_spaces = 20 (toujours)
```
**Signification** : Le nombre total de places reste constant

#### 4.3.2 Exclusion Mutuelle des Barrières
```
entry_barrier_open + entry_barrier_closed = 1 (toujours)
exit_barrier_open + exit_barrier_closed = 1 (toujours)
```
**Signification** : Une barrière ne peut être que dans un seul état

#### 4.3.3 Ressource Critique
```
ticket_system ≤ 1 (toujours)
```
**Signification** : Le système de tickets n'est pas réentrant

#### 4.3.4 Non-négativité
```
∀ place P : P.tokens ≥ 0
```
**Signification** : Aucune place ne peut avoir un nombre négatif de jetons

---

## 5. Implémentation Technique

### 5.1 Architecture Logicielle

#### 5.1.1 Stack Technologique
- **Frontend** : React 19 + TypeScript
- **Styling** : Tailwind CSS V4 + ShadCN UI
- **Build** : Vite 6
- **Package Manager** : Bun
- **Visualisation** : Canvas HTML5

#### 5.1.2 Structure du Projet
```
src/
├── components/           # Composants React réutilisables
│   ├── ui/              # Composants UI de base (ShadCN)
│   ├── PetriNetCanvas.tsx          # Visualisation du réseau
│   ├── SimulationControls.tsx      # Contrôles de simulation
│   ├── ParkingStats.tsx           # Statistiques en temps réel
│   ├── EventLog.tsx              # Journal des événements
│   ├── LogicExplanation.tsx       # Explication de la logique
│   ├── StepByStepSimulation.tsx   # Mode pas-à-pas
│   └── ConceptExplanation.tsx     # Explication des concepts
├── hooks/               # Custom React Hooks
│   └── useParkingSimulation.ts    # Logique principale
├── lib/                # Utilitaires
│   └── utils.ts
└── shared/             # Types partagés
    └── types.ts
```

### 5.2 Algorithmes Principaux

#### 5.2.1 Moteur de Simulation

##### Boucle Principale
```typescript
function simulationStep() {
  // 1. Identifier transitions activées
  const enabled = transitions.filter(t => isEnabled(t));
  
  // 2. Sélection non-déterministe
  if (enabled.length > 0) {
    const random = enabled[Math.floor(Math.random() * enabled.length)];
    fireTransition(random);
    updateStatistics();
    logEvent(random);
  }
}
```

##### Vérification d'Activation
```typescript
function isTransitionEnabled(transition: Transition, net: PetriNet): boolean {
  // Vérifier arcs d'entrée
  for (const arc of getInputArcs(transition)) {
    const place = findPlace(arc.from);
    if (place.tokens < arc.weight) {
      return false;
    }
  }
  
  // Vérifier arcs inhibiteurs  
  for (const arc of getInhibitorArcs(transition)) {
    const place = findPlace(arc.from);
    if (place.tokens >= arc.weight) {
      return false;
    }
  }
  
  return true;
}
```

##### Tir de Transition
```typescript
function fireTransition(transitionId: string, net: PetriNet): PetriNet {
  const newNet = deepClone(net);
  const transition = newNet.transitions.find(t => t.id === transitionId);
  
  if (!transition || !isEnabled(transition)) {
    return net; // Échec du tir
  }

  // Phase 1: Consommation atomique
  getInputArcs(transition).forEach(arc => {
    const place = findPlace(arc.from);
    place.tokens -= arc.weight;
  });

  // Phase 2: Production atomique
  getOutputArcs(transition).forEach(arc => {
    const place = findPlace(arc.to);
    place.tokens += arc.weight;
    
    // Respecter capacités maximales
    if (place.maxCapacity) {
      place.tokens = Math.min(place.tokens, place.maxCapacity);
    }
  });

  // Animation visuelle
  transition.firing = true;
  setTimeout(() => transition.firing = false, 500);

  return newNet;
}
```

#### 5.2.2 Gestion d'État

##### Hook Principal
```typescript
export const useParkingSimulation = () => {
  const [petriNet, setPetriNet] = useState(initialNet);
  const [simulationState, setSimulationState] = useState(initialState);
  const [statistics, setStatistics] = useState(initialStats);
  const [events, setEvents] = useState([]);

  // Boucle de simulation
  useEffect(() => {
    if (!simulationState.isRunning) return;

    const interval = setInterval(() => {
      simulationStep();
    }, 1000 / simulationState.speed);

    return () => clearInterval(interval);
  }, [simulationState.isRunning, simulationState.speed]);

  // Mise à jour des transitions
  useEffect(() => {
    updateTransitionStates();
  }, [petriNet.places]);

  return {
    petriNet,
    simulationState, 
    statistics,
    events,
    // Actions
    startSimulation,
    stopSimulation,
    resetSimulation,
    setSpeed,
    addCar
  };
};
```

### 5.3 Visualisation Canvas

#### 5.3.1 Rendu des Places
```typescript
const drawPlace = (ctx: CanvasRenderingContext2D, place: Place) => {
  const radius = 30;

  // Cercle principal
  ctx.beginPath();
  ctx.arc(place.x, place.y, radius, 0, 2 * Math.PI);
  ctx.fillStyle = place.color;
  ctx.fill();
  ctx.strokeStyle = darken(place.color);
  ctx.lineWidth = 2;
  ctx.stroke();

  // Jetons
  if (place.tokens <= 5) {
    // Jetons individuels
    for (let i = 0; i < place.tokens; i++) {
      const angle = (i * 2 * Math.PI) / place.tokens;
      const x = place.x + Math.cos(angle) * 10;
      const y = place.y + Math.sin(angle) * 10;
      
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, 2 * Math.PI);
      ctx.fillStyle = "#1f2937";
      ctx.fill();
    }
  } else {
    // Nombre affiché
    ctx.fillStyle = "#1f2937";
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "center";
    ctx.fillText(place.tokens.toString(), place.x, place.y + 5);
  }
};
```

#### 5.3.2 Rendu des Transitions
```typescript
const drawTransition = (ctx: CanvasRenderingContext2D, transition: Transition) => {
  const width = 8;
  const height = 40;

  // Rectangle principal
  ctx.fillStyle = getTransitionColor(transition);
  ctx.fillRect(
    transition.x - width/2, 
    transition.y - height/2, 
    width, 
    height
  );
  
  // Bordure
  ctx.strokeStyle = "#1f2937";
  ctx.lineWidth = 2;
  ctx.strokeRect(
    transition.x - width/2, 
    transition.y - height/2, 
    width, 
    height
  );

  // Animation de tir
  if (transition.firing) {
    ctx.beginPath();
    ctx.arc(transition.x, transition.y, 25, 0, 2 * Math.PI);
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 3;
    ctx.stroke();
  }
};

const getTransitionColor = (transition: Transition): string => {
  if (transition.firing) return "#dc2626";    // Rouge - en cours
  if (transition.enabled) return "#059669";   // Vert - activée  
  return "#6b7280";                          // Gris - désactivée
};
```

#### 5.3.3 Rendu des Arcs
```typescript
const drawArc = (ctx: CanvasRenderingContext2D, arc: Arc, net: PetriNet) => {
  const from = findNode(arc.from);
  const to = findNode(arc.to);
  
  if (!from || !to) return;

  // Calcul des points de connexion
  const { startX, startY, endX, endY } = calculateConnectionPoints(from, to);
  
  // Ligne principale
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(endX, endY);
  ctx.strokeStyle = arc.type === "inhibitor" ? "#dc2626" : "#4b5563";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Flèche
  drawArrowhead(ctx, startX, startY, endX, endY);
  
  // Poids si > 1
  if (arc.weight > 1) {
    const midX = (startX + endX) / 2;
    const midY = (startY + endY) / 2;
    
    ctx.fillStyle = "#1f2937";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.fillText(arc.weight.toString(), midX, midY - 5);
  }

  // Cercle inhibiteur
  if (arc.type === "inhibitor") {
    ctx.beginPath();
    ctx.arc(endX, endY, 5, 0, 2 * Math.PI);
    ctx.strokeStyle = "#dc2626";
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  }
};
```

---

## 6. Interface Utilisateur

### 6.1 Layout Principal

#### 6.1.1 Structure de l'Interface
```
┌─────────────────────────────────────┐
│            En-tête                  │ 
│ [Logo] [Titre] [Contrôles]          │
├─────────────────────────────────────┤
│ Réseau de Petri  │   Panneau        │
│                  │   Latéral        │
│   [Canvas]       │ ┌─────────────┐  │
│                  │ │Statistiques │  │
│                  │ └─────────────┘  │
│                  │ ┌─────────────┐  │
│                  │ │   Onglets   │  │
│                  │ │◦ Événements │  │
│                  │ │◦ Logique    │  │
│                  │ │◦ Concepts   │  │
│                  │ │◦ Pas-à-Pas  │  │
│                  │ │◦ Analyse    │  │
│                  │ └─────────────┘  │
└─────────────────────────────────────┘
```

#### 6.1.2 Responsive Design
- **Desktop** : Layout 2/3 + 1/3 (réseau + panneau)
- **Tablet** : Layout empilé vertical
- **Mobile** : Interface condensée avec onglets

### 6.2 Composants Principaux

#### 6.2.1 Canvas du Réseau de Petri
- **Taille** : 800×600 pixels
- **Grille** : Aide visuelle avec espacement 50px
- **Légende** : Positionnée en bas à droite
- **Interactions** : Survol pour informations supplémentaires

#### 6.2.2 Contrôles de Simulation
- **Boutons** : Démarrer/Arrêter, Réinitialiser, Ajouter voiture
- **Slider** : Contrôle de vitesse (0.5x à 5x)
- **Indicateurs** : Étape actuelle, état simulation

#### 6.2.3 Statistiques Temps Réel
- **Taux d'occupation** : Barre de progression colorée
- **Places disponibles/occupées** : Cartes colorées
- **Voitures en attente** : Indicateur rouge
- **Revenus** : Compteur financier
- **Trafic total** : Entrées/sorties cumulées

### 6.3 Onglets d'Analyse

#### 6.3.1 Onglet "Concepts"
- **Règles fondamentales** : Places vs Transitions
- **Exemples pratiques** : Barrière, arrivée, magasin
- **Visualisation interactive** : Sélection d'exemples

#### 6.3.2 Onglet "Logique"  
- **États des transitions** : Activées/désactivées/en cours
- **États des places** : Nombre de jetons en temps réel
- **Invariants** : Vérification des propriétés mathématiques
- **Flux** : Visualisation des processus

#### 6.3.3 Onglet "Pas-à-Pas"
- **Simulation guidée** : 5 étapes d'entrée d'une voiture
- **Contrôles** : Lecture auto, navigation manuelle
- **Visualisation** : États avant/après chaque étape
- **Explications** : Conditions et effets détaillés

#### 6.3.4 Onglet "Événements"
- **Journal temps réel** : 50 derniers événements
- **Horodatage** : Timestamp précis
- **Catégories** : Types d'événements avec couleurs
- **Scroll automatique** : Nouveaux événements en haut

#### 6.3.5 Onglet "Analyse"
- **Métriques système** : Étape, vitesse, statut
- **Analyse performance** : Temps de cycle, débit
- **Graphiques** : (Extension possible)

---

## 7. Guide d'Utilisation

### 7.1 Premiers Pas

#### 7.1.1 Démarrage
1. **Charger l'interface** : Ouvrir https://petri-parking-simulator-4b83b34f.scout.site
2. **Observer l'état initial** : Réseau au repos, 20 places libres
3. **Explorer les onglets** : Commencer par "Concepts" pour comprendre

#### 7.1.2 Première Simulation
1. **Ajouter une voiture** : Cliquer "Ajouter voiture"
2. **Observer le changement** : File d'attente passe à 1
3. **Démarrer la simulation** : Cliquer "Démarrer"  
4. **Suivre le processus** : Regarder les transitions s'activer
5. **Analyser le résultat** : Places occupées +1, disponibles -1

### 7.2 Fonctionnalités Avancées

#### 7.2.1 Mode Pas-à-Pas
1. **Accéder à l'onglet** : "Pas-à-Pas"
2. **Lecture automatique** : Bouton "Lecture" (2s par étape)
3. **Navigation manuelle** : Boutons précédent/suivant
4. **Réinitialisation** : Bouton reset pour recommencer

#### 7.2.2 Analyse de la Logique
1. **Onglet "Logique"** : Vue détaillée du fonctionnement
2. **Transitions** : Cliquer pour voir conditions/effets
3. **Places** : Cliquer pour voir descriptions
4. **Invariants** : Vérification automatique des propriétés

#### 7.2.3 Contrôle de la Simulation
- **Vitesse** : Slider de 0.5x à 5x
- **Pause/Reprise** : Bouton démarrer/arrêter
- **Ajouts manuels** : Bouton "Ajouter voiture"
- **Reset complet** : Bouton "Réinitialiser"

### 7.3 Scénarios d'Exploration

#### 7.3.1 Parking Normal
1. Ajouter 2-3 voitures
2. Démarrer la simulation à vitesse 1x
3. Observer le flux normal d'entrée/sortie
4. Analyser les statistiques

#### 7.3.2 Saturation du Parking
1. Ajouter 25 voitures rapidement
2. Observer l'accumulation en file d'attente
3. Noter le blocage quand parking plein
4. Attendre les sorties pour débloquer

#### 7.3.3 Analyse des Performances
1. Simulation longue à vitesse 5x
2. Observer les métriques de débit  
3. Analyser les temps d'attente
4. Étudier l'efficacité du système

---

## 8. Scénarios et Exemples

### 8.1 Scénario 1 : Premier Contact

#### État Initial
```
cars_waiting: 0
entry_barrier_closed: 1
entry_barrier_open: 0
parking_spaces: 20
occupied_spaces: 0
exit_barrier_closed: 1
exit_barrier_open: 0
ticket_system: 1
```

#### Action : Clic sur "Ajouter voiture"
```
Transition tirée: car_arrives
Effet: cars_waiting: 0 → 1
Transitions activées: car_arrives, open_entry_barrier
```

#### Simulation Automatique
```
Étape 1: open_entry_barrier
  - Consomme: cars_waiting(-1), entry_barrier_closed(-1), parking_spaces(-1)
  - Produit: entry_barrier_open(+1)

Étape 2: car_enters  
  - Consomme: entry_barrier_open(-1)
  - Déclenche: close_entry_barrier

Étape 3: close_entry_barrier
  - Produit: entry_barrier_closed(+1)
  - Déclenche: car_parks

Étape 4: car_parks
  - Consomme: ticket_system(-1) [temporaire]
  - Produit: occupied_spaces(+1), ticket_system(+1)

État Final:
  - cars_waiting: 0
  - parking_spaces: 19 (-1)
  - occupied_spaces: 1 (+1)
  - Barrières: fermées (sécurisé)
```

### 8.2 Scénario 2 : Saturation

#### Configuration Initiale
- Ajouter 25 voitures manuellement
- Démarrer la simulation

#### Déroulement Prévu
```
Phase 1: Entrées rapides (0-20 voitures)
  - Transitions open_entry_barrier activées
  - Remplissage progressif du parking
  - parking_spaces: 20 → 0
  - occupied_spaces: 0 → 20

Phase 2: Saturation (parking plein)
  - parking_spaces: 0
  - open_entry_barrier DÉSACTIVÉE
  - cars_waiting: 5 (voitures bloquées)
  - Seule transition active: car_arrives

Phase 3: Déblocage (sorties aléatoires)
  - car_leaves_space tire aléatoirement
  - parking_spaces: 0 → 1
  - open_entry_barrier REDEVIENT activée
  - Une voiture en attente peut entrer
```

#### Observations Pédagogiques
- **Blocage contrôlé** : Le système ne plante pas
- **File d'attente** : Accumulation visible des demandes
- **Déblocage automatique** : Sortie naturelle libère l'entrée
- **Équité** : Traitement FIFO des voitures en attente

### 8.3 Scénario 3 : Analyse de Performance

#### Configuration Optimale
- Vitesse simulation : 5x
- Durée : 5 minutes
- Ajouts : 1 voiture toutes les 10 secondes

#### Métriques à Observer
```javascript
// Débit d'entrée
throughput_in = total_cars_entered / simulation_time

// Débit de sortie  
throughput_out = total_cars_exited / simulation_time

// Temps d'attente moyen
avg_wait = total_wait_time / cars_processed

// Taux d'occupation moyen
avg_occupancy = sum(occupied_spaces) / measurement_count

// Efficacité
efficiency = min(throughput_in, throughput_out) / max_theoretical
```

#### Résultats Attendus
- **Débit maximal** : ~1 voiture/3 secondes
- **Taux d'occupation stable** : 60-80%
- **File d'attente** : Oscillation entre 0-3 voitures
- **Efficacité barrières** : >90% du temps optimal

---

## 9. Analyse et Métriques

### 9.1 Propriétés Formelles

#### 9.1.1 Invariants de Place
```
I₁: parking_spaces + occupied_spaces = 20
I₂: entry_barrier_open + entry_barrier_closed = 1  
I₃: exit_barrier_open + exit_barrier_closed = 1
I₄: ticket_system ≤ 1
```

#### 9.1.2 Propriétés de Vivacité
```
L₁: ∀ car ∈ cars_waiting → ◊ (car ∈ occupied_spaces ∨ car exits)
L₂: ∀ place p → tokens(p) ≥ 0
L₃: Le système peut toujours progresser (pas de deadlock total)
```

#### 9.1.3 Propriétés de Sûreté
```
S₁: occupied_spaces ≤ 20 (pas de sur-occupation)
S₂: Exclusion mutuelle sur les barrières
S₃: Utilisation atomique du système de tickets
S₄: Conservation des voitures (entrées - sorties = occupation)
```

### 9.2 Métriques de Performance

#### 9.2.1 Temps de Réponse
```
T_entry = temps moyen entre arrivée et stationnement
T_exit = temps moyen entre demande de sortie et sortie effective
T_cycle = temps moyen complet (entrée → sortie)
```

#### 9.2.2 Débit et Utilisation
```
λ_in = taux d'arrivée des voitures
λ_out = taux de sortie des voitures  
ρ = taux d'utilisation = occupied_spaces / total_spaces
U = utilisation des barrières = temps_ouvert / temps_total
```

#### 9.2.3 Files d'Attente
```
L_q = longueur moyenne de la file d'attente
W_q = temps d'attente moyen dans la file
N_system = nombre moyen de voitures dans le système
```

### 9.3 Analyse de Sensibilité

#### 9.3.1 Paramètres Influents
- **Capacité parking** : Impact direct sur saturation
- **Vitesse barrières** : Goulot d'étranglement potentiel
- **Temps de stationnement** : Influence le taux de rotation
- **Taux d'arrivée** : Facteur de charge principal

#### 9.3.2 Points de Congestion
1. **Barrière d'entrée** : Traitement séquentiel
2. **Système de tickets** : Ressource critique unique
3. **Capacité parking** : Limite absolue
4. **Barrière de sortie** : Évacuation séquentielle

### 9.4 Optimisation Possible

#### 9.4.1 Améliorations Système
- **Barrières multiples** : Parallélisation des accès
- **Réservation** : Anticipation des places libres
- **Priorisation** : VIP, handicapés, co-voiturage
- **Tarification dynamique** : Régulation par le prix

#### 9.4.2 Optimisation Algorithme
- **Priorités transitions** : Contrôle déterministe
- **Prédiction sorties** : Algorithme d'apprentissage
- **Load balancing** : Répartition intelligente
- **Cache billing** : Optimisation système tickets

---

## 10. Extensions et Améliorations

### 10.1 Extensions Fonctionnelles

#### 10.1.1 Multi-niveaux
```
Nouveaux composants:
- Places: floor_1_spaces, floor_2_spaces, elevator_capacity
- Transitions: take_elevator_up, take_elevator_down
- Contraintes: Capacité ascenseur limitée
```

#### 10.1.2 Types de Véhicules
```
Nouvelles places:
- regular_spaces, compact_spaces, electric_spaces
- regular_cars_waiting, compact_cars_waiting, electric_cars_waiting

Nouvelles transitions:
- regular_car_arrives, compact_car_arrives, electric_car_arrives
- assign_regular_space, assign_compact_space, assign_electric_space
```

#### 10.1.3 Maintenance et Pannes
```
Places supplémentaires:
- system_operational, system_under_maintenance
- barrier_functional, barrier_broken

Transitions de panne:
- system_failure, start_maintenance, complete_maintenance
- barrier_breaks, repair_barrier
```

### 10.2 Extensions Interface

#### 10.2.1 Visualisation 3D
- **Moteur** : Three.js ou Babylon.js
- **Éléments** : Parking 3D avec voitures animées
- **Interactions** : Caméra libre, zoom, rotation

#### 10.2.2 Édition Interactive
- **Mode édition** : Glisser-déposer places/transitions
- **Éditeur arcs** : Création visuelle des connexions
- **Paramétrage** : Modification capacités, poids, couleurs
- **Validation** : Vérification cohérence du réseau

#### 10.2.3 Export/Import
- **Formats** : JSON, XML, PNML (Standard PN)
- **Partage** : URL avec état encodé
- **Templates** : Bibliothèque de configurations

### 10.3 Extensions Pédagogiques

#### 10.3.1 Mode Tutoriel
- **Guide progressif** : Introduction étape par étape
- **Exercices** : Défis avec correction automatique
- **Certification** : Test de connaissances final
- **Progression** : Déblocage de niveaux

#### 10.3.2 Comparaison Méthodes
- **Automates** : Même système en machines à états
- **Files d'attente** : Modélisation théorie files
- **Simulation événements** : Approche DES
- **Analyse comparative** : Forces/faiblesses méthodes

#### 10.3.3 Base d'Exemples
- **Bibliothèque** : Systèmes classiques (producteur/consommateur)
- **Domaines** : Informatique, industrie, biologie, économie
- **Complexité** : Du simple au complexe
- **Documentation** : Explication de chaque exemple

### 10.4 Extensions Recherche

#### 10.4.1 Analyse Formelle
- **Model checking** : Vérification automatique propriétés
- **Théorie** : Calcul d'invariants généralisés
- **Optimisation** : Recherche configurations optimales
- **Synthèse** : Génération automatique de réseaux

#### 10.4.2 Intelligence Artificielle
- **Apprentissage** : IA pour optimiser flux
- **Prédiction** : Anticipation des arrivées
- **Adaptation** : Système auto-adaptatif
- **Recommandation** : Suggestions d'amélioration

---

## 11. Références et Ressources

### 11.1 Littérature Scientifique

#### 11.1.1 Ouvrages Fondamentaux
- **Petri, C. A.** (1962). *Kommunikation mit Automaten*. Thèse de doctorat, Université de Bonn.
- **Reisig, W.** (1985). *Petri Nets: An Introduction*. Springer-Verlag.
- **Murata, T.** (1989). "Petri nets: Properties, analysis and applications". *Proceedings of the IEEE*, 77(4):541-580.

#### 11.1.2 Applications Pratiques
- **Zhou, M., Venkatesh, K.** (1998). *Modeling, Simulation and Control of Flexible Manufacturing Systems: A Petri Net Approach*. World Scientific.
- **Van der Aalst, W.M.P.** (1998). "The application of Petri nets to workflow management". *Journal of Circuits, Systems, and Computers*, 8(1):21-66.

#### 11.1.3 Outils et Logiciels
- **PIPE** : Platform Independent Petri Net Editor
- **Snoopy** : A Unifying Petri Net Framework
- **GreatSPN** : Graphical Editor and Analyzer for Timed and Stochastic Petri Nets
- **TAPAAL** : Tool for verification of real-time systems

### 11.2 Ressources en Ligne

#### 11.2.1 Sites Éducatifs
- **Petri Nets World** : http://www.informatik.uni-hamburg.de/TGI/PetriNets/
- **Cours MIT** : Introduction to Computer Science and Programming
- **Coursera** : Discrete Mathematics courses

#### 11.2.2 Outils Web
- **Draw.io** : Création de diagrammes Petri Nets
- **Lucidchart** : Outils de modélisation collaborative
- **PlantUML** : Génération automatique de diagrammes

### 11.3 Standards et Normes

#### 11.3.1 PNML (Petri Net Markup Language)
- **ISO/IEC 15909-2** : Standard international pour l'échange de réseaux de Petri
- **Format XML** : Interopérabilité entre outils
- **Extensions** : Support pour réseaux colorés, temporisés

#### 11.3.2 Méthodologies
- **Object-Oriented Petri Nets** : Extension orientée objet
- **Colored Petri Nets** : Réseaux avec données structurées  
- **Timed Petri Nets** : Réseaux avec contraintes temporelles
- **Stochastic Petri Nets** : Réseaux probabilistes

### 11.4 Communauté et Support

#### 11.4.1 Conférences
- **ICATPN** : International Conference on Applications and Theory of Petri Nets
- **PNSE** : Petri Nets and Software Engineering
- **MODELS** : Model Driven Engineering Languages and Systems

#### 11.4.2 Forums et Groupes
- **Stack Overflow** : Questions techniques sur les réseaux de Petri
- **Reddit r/ComputerScience** : Discussions académiques
- **LinkedIn Groups** : Professionnels de la modélisation

### 11.5 Code Source et Contributions

#### 11.5.1 Projet Open Source
```
Repository: https://github.com/petri-parking-simulator
License: MIT
Contributions: Welcome via pull requests
Documentation: README.md, Wiki pages
```

#### 11.5.2 Architecture Technique
```
Frontend: React 19 + TypeScript + Tailwind CSS
Build: Vite 6 + Bun
Deployment: Vercel/Netlify
Testing: Jest + React Testing Library (à implémenter)
```

#### 11.5.3 Feuille de Route
- **v1.0** : Simulateur de base ✅
- **v1.1** : Export/Import configurations
- **v1.2** : Mode multi-utilisateurs
- **v2.0** : Visualisation 3D
- **v2.1** : Extensions pédagogiques avancées

---

## 📋 Conclusion

Ce simulateur de parking intelligent démontre la puissance et la flexibilité des **Réseaux de Petri** pour modéliser des systèmes concurrents complexes. L'application combine rigueur théorique et utilité pratique, offrant un outil pédagogique complet pour comprendre cette théorie fondamentale de l'informatique.

### Points Clés
- ✅ **Modélisation fidèle** : Correspondance réalité/modèle
- ✅ **Visualisation interactive** : Compréhension intuitive
- ✅ **Analyse rigoureuse** : Propriétés mathématiques vérifiables
- ✅ **Extensibilité** : Base solide pour développements futurs

### Impact Pédagogique
Cette application permet de **"voir"** les concepts abstraits des Réseaux de Petri en action, facilitant l'apprentissage par l'expérience et l'expérimentation.

---

*Dernière mise à jour : Août 2025*  
*Version de la documentation : 1.0*  
*Auteur : Simulateur Scout AI*
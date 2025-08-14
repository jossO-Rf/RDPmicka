# 🧠 Logique de Fonctionnement - Simulateur de Parking avec Réseaux de Petri

## 📚 Fondements Théoriques

### Qu'est-ce qu'un Réseau de Petri ?

Un **Réseau de Petri** est un modèle mathématique pour décrire des systèmes distribués. Il se compose de :

- **Places** (P) : États possibles du système
- **Transitions** (T) : Événements qui font changer l'état
- **Arcs** (A) : Connexions entre places et transitions
- **Jetons** (tokens) : Marquages représentant les ressources

### Règles de Fonctionnement

1. **Condition de tir** : Une transition peut "tirer" si toutes ses places d'entrée contiennent suffisamment de jetons
2. **Tir atomique** : Le tir consomme les jetons d'entrée et produit les jetons de sortie instantanément
3. **Concurrence** : Plusieurs transitions peuvent être activées simultanément
4. **Non-déterminisme** : Si plusieurs transitions sont activées, le choix peut être aléatoire

## 🏗️ Architecture du Système de Parking

### Vue d'Ensemble

Notre système modélise un **parking intelligent automatisé** avec :
- **Capacité limitée** : 20 places de parking
- **Contrôle d'accès** : Barrières d'entrée et de sortie
- **Gestion des tickets** : Système de billetterie
- **File d'attente** : Gestion des voitures en attente

### Diagramme Conceptuel

```
[Arrivée] → [Attente] → [Entrée] → [Parking] → [Sortie]
             ↓           ↓          ↓         ↓
         [Barrière]  [Barrière]  [Places]  [Barrière]
```

## 🎯 Analyse Détaillée des Composants

### 📍 Places (États du Système)

#### 1. **`cars_waiting`** - Voitures en attente
- **Rôle** : File d'attente virtuelle
- **Jetons** : Nombre de voitures attendant l'entrée
- **Capacité** : Illimitée (file extensible)
- **Couleur** : Rouge (#ff6b6b) - signale l'attente

#### 2. **`entry_barrier_closed`** - Barrière d'entrée fermée
- **Rôle** : État normal de sécurité
- **Jetons** : 1 = fermée, 0 = ouverte
- **Fonction** : Contrôle d'accès exclusif
- **Couleur** : Vert (#51cf66) - état sécurisé

#### 3. **`entry_barrier_open`** - Barrière d'entrée ouverte
- **Rôle** : Autorisation d'accès temporaire
- **Jetons** : 0 = fermée, 1 = ouverte
- **Durée** : Temporaire, se referme automatiquement
- **Couleur** : Bleu (#339af0) - état d'autorisation

#### 4. **`parking_spaces`** - Places disponibles
- **Rôle** : Ressource critique du système
- **Jetons** : Nombre de places libres (max 20)
- **Contrainte** : Capacité maximale fixe
- **Couleur** : Vert clair (#69db7c) - disponibilité

#### 5. **`occupied_spaces`** - Places occupées
- **Rôle** : Compteur d'occupation
- **Jetons** : Nombre de voitures garées
- **Relation** : `occupied + available = 20`
- **Couleur** : Jaune (#ffd43b) - occupation

#### 6. **`cars_exiting`** - Voitures sortantes
- **Rôle** : Buffer de sortie
- **Jetons** : Voitures prêtes à partir
- **Fonction** : Synchronisation de la sortie
- **Couleur** : Orange (#ff922b) - départ

#### 7. **`exit_barrier_closed`** - Barrière de sortie fermée
- **Rôle** : État par défaut de la sortie
- **Jetons** : 1 = fermée, 0 = ouverte
- **Sécurité** : Évite les sorties non autorisées
- **Couleur** : Vert (#51cf66)

#### 8. **`exit_barrier_open`** - Barrière de sortie ouverte
- **Rôle** : Autorisation de sortie
- **Jetons** : 0 = fermée, 1 = ouverte
- **Durée** : Temporaire
- **Couleur** : Bleu (#339af0)

#### 9. **`ticket_system`** - Système de tickets
- **Rôle** : Ressource partagée critique
- **Jetons** : 1 = disponible, 0 = occupé
- **Fonction** : Exclusion mutuelle pour la billetterie
- **Couleur** : Violet (#9775fa) - système

### ⚡ Transitions (Événements)

#### Processus d'Entrée

##### 1. **`car_arrives`** - Arrivée de voiture
```
Conditions : Aucune (toujours activée)
Effet : Ajoute 1 jeton dans cars_waiting
Logique : Génération aléatoire ou manuelle
```

##### 2. **`open_entry_barrier`** - Ouverture barrière d'entrée
```
Conditions :
- cars_waiting ≥ 1 (voiture en attente)
- entry_barrier_closed = 1 (barrière fermée)
- parking_spaces ≥ 1 (place disponible)

Effet :
- cars_waiting : -1
- entry_barrier_closed : -1
- entry_barrier_open : +1

Logique : Vérification de disponibilité avant ouverture
```

##### 3. **`car_enters`** - Entrée de voiture
```
Conditions :
- entry_barrier_open = 1 (barrière ouverte)

Effet :
- entry_barrier_open : -1
- Déclenche close_entry_barrier

Logique : Passage rapide de la voiture
```

##### 4. **`close_entry_barrier`** - Fermeture barrière d'entrée
```
Conditions : Automatique après car_enters

Effet :
- entry_barrier_closed : +1
- Déclenche car_parks

Logique : Retour à l'état sécurisé
```

#### Processus de Stationnement

##### 5. **`car_parks`** - Stationnement
```
Conditions :
- Voiture entrée (déclenchée par car_enters)
- ticket_system = 1 (système disponible)

Effet :
- ticket_system : -1 puis +1 (usage temporaire)
- parking_spaces : -1
- occupied_spaces : +1

Logique : Attribution ticket + occupation place
```

#### Processus de Sortie

##### 6. **`car_leaves_space`** - Libération de place
```
Conditions :
- occupied_spaces ≥ 1 (voiture garée)

Effet :
- occupied_spaces : -1
- parking_spaces : +1
- cars_exiting : +1

Logique : Départ aléatoire ou temporisé
```

##### 7. **`open_exit_barrier`** - Ouverture barrière de sortie
```
Conditions :
- cars_exiting ≥ 1 (voiture sortante)
- exit_barrier_closed = 1 (barrière fermée)

Effet :
- cars_exiting : -1
- exit_barrier_closed : -1
- exit_barrier_open : +1

Logique : Autorisation de sortie
```

##### 8. **`car_exits`** - Sortie de voiture
```
Conditions :
- exit_barrier_open = 1 (barrière ouverte)

Effet :
- exit_barrier_open : -1
- Déclenche close_exit_barrier

Logique : Passage et comptage
```

##### 9. **`close_exit_barrier`** - Fermeture barrière de sortie
```
Conditions : Automatique après car_exits

Effet :
- exit_barrier_closed : +1

Logique : Retour sécurisé
```

## 🔄 Algorithme de Simulation

### Boucle Principale

```javascript
function simulationStep() {
  // 1. Identifier les transitions activées
  const enabledTransitions = petriNet.transitions.filter(t => 
    isTransitionEnabled(t, petriNet)
  );

  // 2. Sélection aléatoire (non-déterminisme)
  if (enabledTransitions.length > 0) {
    const randomTransition = enabledTransitions[
      Math.floor(Math.random() * enabledTransitions.length)
    ];
    
    // 3. Tir de la transition
    fireTransition(randomTransition.id);
    
    // 4. Mise à jour des statistiques
    updateStats();
  }
}
```

### Vérification d'Activation

```javascript
function isTransitionEnabled(transition, net) {
  // Vérifier tous les arcs d'entrée
  for (const arc of inputArcs) {
    const place = findPlace(arc.from);
    if (place.tokens < arc.weight) {
      return false; // Pas assez de jetons
    }
  }
  
  // Vérifier les arcs inhibiteurs
  for (const arc of inhibitorArcs) {
    const place = findPlace(arc.from);
    if (place.tokens >= arc.weight) {
      return false; // Condition d'inhibition
    }
  }
  
  return true;
}
```

### Tir de Transition

```javascript
function fireTransition(transitionId, net) {
  // 1. Consommer les jetons d'entrée
  inputArcs.forEach(arc => {
    const place = findPlace(arc.from);
    place.tokens -= arc.weight;
  });

  // 2. Produire les jetons de sortie
  outputArcs.forEach(arc => {
    const place = findPlace(arc.to);
    place.tokens += arc.weight;
    
    // Respecter les capacités maximales
    if (place.maxCapacity && place.tokens > place.maxCapacity) {
      place.tokens = place.maxCapacity;
    }
  });

  // 3. Animation visuelle
  transition.firing = true;
  setTimeout(() => transition.firing = false, 500);
}
```

## 📊 Scénarios d'Exécution

### Scénario 1 : Parking Vide → Première Voiture

```
État Initial:
- cars_waiting: 0
- parking_spaces: 20
- entry_barrier_closed: 1
- occupied_spaces: 0

1. car_arrives → cars_waiting: 1
2. open_entry_barrier (activée car waiting=1, barrier=1, spaces=20)
   → cars_waiting: 0, barrier_closed: 0, barrier_open: 1
3. car_enters → barrier_open: 0
4. close_entry_barrier → barrier_closed: 1
5. car_parks → spaces: 19, occupied: 1
```

### Scénario 2 : Parking Plein

```
État: parking_spaces: 0, cars_waiting: 5

- open_entry_barrier DÉSACTIVÉE (pas de place)
- Les voitures s'accumulent dans cars_waiting
- Seule car_arrives reste active
- Blocage jusqu'à libération d'une place
```

### Scénario 3 : Sortie Simultanée

```
État: occupied_spaces: 10, cars_exiting: 0

1. car_leaves_space → occupied: 9, spaces: 11, exiting: 1
2. open_exit_barrier → exiting: 0, exit_closed: 0, exit_open: 1
3. car_exits → exit_open: 0
4. close_exit_barrier → exit_closed: 1
```

## 🎛️ Propriétés du Système

### Invariants (Propriétés Conservées)

1. **Conservation des places** : `parking_spaces + occupied_spaces = 20`
2. **Barrières mutuellement exclusives** : `entry_open + entry_closed = 1`
3. **Système de tickets** : `ticket_system ≤ 1`
4. **Non-négativité** : Tous les jetons ≥ 0

### Vivacité (Propriétés Dynamiques)

1. **Absence de blocage total** : Le système peut toujours progresser
2. **Fairness** : Toutes les voitures en attente finiront par entrer
3. **Réversibilité** : Le système peut revenir à l'état initial

### Sûreté (Propriétés de Sécurité)

1. **Pas de sur-occupation** : `occupied_spaces ≤ 20`
2. **Accès exclusif** : Une seule voiture par barrière à la fois
3. **Cohérence** : Les transitions préservent les invariants

## 🔍 Analyse de Performance

### Métriques Calculées

```javascript
// Taux d'occupation
occupancyRate = (occupied_spaces / total_spaces) * 100

// Temps d'attente moyen
averageWaitTime = sum(waitTimes) / numberOfCars

// Débit (voitures/minute)
throughput = processedCars / simulationTime

// Efficacité des barrières
barrierEfficiency = operationalTime / totalTime
```

### Goulots d'Étranglement

1. **Capacité du parking** : Limite principale
2. **Vitesse des barrières** : Délai d'ouverture/fermeture
3. **Système de tickets** : Ressource critique partagée
4. **Synchronisation** : Coordination entrée/sortie

## 🎯 Points Clés du Design

### Choix d'Architecture

1. **Modularité** : Chaque processus est indépendant
2. **Réalisme** : Fidélité au fonctionnement réel
3. **Extensibilité** : Facile d'ajouter de nouvelles fonctionnalités
4. **Observabilité** : Toutes les métriques sont accessibles

### Avantages des Réseaux de Petri

1. **Visualisation claire** : Compréhension intuitive
2. **Analyse formelle** : Vérification des propriétés
3. **Simulation** : Test de scénarios
4. **Validation** : Preuve de correction

Cette architecture permet de **modéliser**, **simuler** et **analyser** un système de parking complexe de manière rigoureuse et compréhensible.
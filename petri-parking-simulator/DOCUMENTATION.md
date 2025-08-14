# Simulateur de Parking Intelligent - Réseaux de Petri

## 🎯 Présentation du Projet

Ce projet implémente un **simulateur de parking intelligent** utilisant la théorie des **Réseaux de Petri** pour modéliser et visualiser les processus de gestion automatisée d'un parking.

## 🏗️ Architecture du Système

### Modèle du Réseau de Petri

Le système de parking est modélisé par un réseau de Petri comprenant :

#### Places (États du système)
- **`cars_waiting`** : Voitures en attente d'entrée
- **`entry_barrier_closed/open`** : État de la barrière d'entrée
- **`parking_spaces`** : Places de parking disponibles (capacité : 20)
- **`occupied_spaces`** : Places de parking occupées
- **`cars_exiting`** : Voitures en processus de sortie
- **`exit_barrier_closed/open`** : État de la barrière de sortie
- **`ticket_system`** : Système de tickets disponible

#### Transitions (Événements)
- **`car_arrives`** : Arrivée d'une nouvelle voiture
- **`open_entry_barrier`** : Ouverture de la barrière d'entrée
- **`car_enters`** : Entrée de la voiture dans le parking
- **`close_entry_barrier`** : Fermeture de la barrière d'entrée
- **`car_parks`** : Stationnement de la voiture
- **`car_leaves_space`** : Libération d'une place de parking
- **`open_exit_barrier`** : Ouverture de la barrière de sortie
- **`car_exits`** : Sortie de la voiture du parking
- **`close_exit_barrier`** : Fermeture de la barrière de sortie

#### Arcs (Relations)
Les arcs définissent les conditions et les effets des transitions :
- **Arcs d'entrée** : Consomment des jetons des places
- **Arcs de sortie** : Produisent des jetons dans les places
- **Arcs inhibiteurs** : Empêchent le tir si la condition est vraie

## ⚙️ Fonctionnalités

### Interface Utilisateur

1. **Visualisation du Réseau de Petri**
   - Canvas interactif avec représentation graphique
   - Places représentées par des cercles colorés
   - Transitions représentées par des rectangles
   - Jetons visibles dans les places
   - Animation des transitions en cours

2. **Contrôles de Simulation**
   - Démarrage/Arrêt de la simulation
   - Contrôle de la vitesse (0.5x à 5x)
   - Réinitialisation du système
   - Ajout manuel de voitures

3. **Statistiques en Temps Réel**
   - Taux d'occupation du parking
   - Nombre de places disponibles/occupées
   - File d'attente
   - Revenus générés
   - Statistiques de trafic (entrées/sorties)

4. **Journal des Événements**
   - Historique des 50 derniers événements
   - Horodatage précis
   - Catégorisation par type d'événement

## 🔬 Logique de Fonctionnement

### Processus d'Entrée
1. Une voiture arrive (`car_arrives`) → jeton dans `cars_waiting`
2. Si conditions réunies (place disponible, barrière fermée) → ouverture barrière
3. Voiture entre → fermeture automatique de la barrière
4. Attribution d'un ticket et stationnement

### Processus de Sortie
1. Voiture quitte sa place → jeton dans `cars_exiting`
2. Libération de la place → jeton retourne dans `parking_spaces`
3. Ouverture barrière de sortie
4. Sortie et fermeture automatique

### Conditions de Blocage
- Parking plein : les voitures s'accumulent dans `cars_waiting`
- Une seule voiture peut passer à la fois (exclusion mutuelle)
- Le système de tickets doit être disponible

## 🚀 Technologies Utilisées

- **Frontend** : React 19 + TypeScript
- **Styling** : Tailwind CSS V4 + ShadCN UI
- **Build** : Vite
- **Visualisation** : Canvas HTML5 avec rendering custom
- **State Management** : React Hooks (useState, useEffect, useCallback)

## 📊 Métriques et Analyse

Le simulateur propose plusieurs métriques d'analyse :
- **Taux d'occupation** : Pourcentage d'utilisation du parking
- **Temps d'attente** : Simulation du temps d'attente en file
- **Débit** : Nombre de voitures traitées par unité de temps
- **Revenus** : Calcul théorique des revenus du parking

## 🎨 Design et UX

- **Interface moderne** : Design épuré avec glassmorphism
- **Responsive** : Adaptation mobile et desktop
- **Animations fluides** : Transitions et états visuels
- **Accessibilité** : Couleurs contrastées et navigation claire

## 🔧 Utilisation

1. **Lancer la simulation** : Cliquez sur "Démarrer"
2. **Ajouter des voitures** : Bouton "Ajouter voiture"
3. **Ajuster la vitesse** : Slider de vitesse de simulation
4. **Observer le comportement** : Visualisation en temps réel
5. **Analyser les métriques** : Onglets statistiques et événements

## 🎓 Concepts Pédagogiques

Ce simulateur illustre plusieurs concepts importants :

### Réseaux de Petri
- **Places et Transitions** : Modélisation d'états et d'événements
- **Jetons** : Représentation des ressources
- **Conditions de tir** : Logique de transition
- **Concurrence** : Gestion des processus parallèles

### Systèmes Distribués
- **Exclusion mutuelle** : Une seule voiture par barrière
- **Synchronisation** : Coordination des processus
- **Ressources partagées** : Places de parking limitées

### Gestion de Files d'Attente
- **FIFO** : Premier arrivé, premier servi
- **Capacité limitée** : Gestion de la surcharge
- **Temps de service** : Simulation de durées réalistes

## 🔮 Extensions Possibles

- **Priorités** : Voitures VIP, réservations
- **Tarification dynamique** : Prix selon la demande
- **Maintenance** : Simulation de pannes et réparations
- **Multi-niveaux** : Parking à plusieurs étages
- **IoT** : Capteurs et données en temps réel
- **ML** : Prédiction de la demande

## 📈 Analyse des Performances

Le système permet d'analyser :
- **Temps de cycle** : Durée complète entrée-sortie
- **Utilisation optimale** : Pourcentage d'occupation idéal
- **Points de congestion** : Identification des goulots d'étranglement
- **Efficacité énergétique** : Optimisation des barrières

---

*Ce projet démontre l'application pratique des Réseaux de Petri dans la modélisation de systèmes concurrents et la gestion de ressources partagées.*
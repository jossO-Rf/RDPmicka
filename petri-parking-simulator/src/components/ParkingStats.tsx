import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Car, Users, TrendingUp, DollarSign, Clock, CheckCircle } from "lucide-react";
import { ParkingStats as ParkingStatsType } from "../../shared/types";

interface ParkingStatsProps {
  stats: ParkingStatsType;
}

export const ParkingStats: React.FC<ParkingStatsProps> = ({ stats }) => {
  const occupancyRate = (stats.occupiedSpaces / stats.totalSpaces) * 100;
  const availableSpaces = stats.totalSpaces - stats.occupiedSpaces;

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Car className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-semibold">Statistiques du Parking</h2>
      </div>

      <div className="space-y-4">
        {/* Occupation Status */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Taux d'occupation</span>
            <Badge 
              variant={occupancyRate > 80 ? "destructive" : occupancyRate > 50 ? "default" : "secondary"}
            >
              {Math.round(occupancyRate)}%
            </Badge>
          </div>
          <Progress value={occupancyRate} className="h-2" />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0</span>
            <span>{stats.totalSpaces} places</span>
          </div>
        </div>

        {/* Current Status Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <div>
              <div className="font-semibold text-green-700">{availableSpaces}</div>
              <div className="text-xs text-green-600">Places libres</div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 bg-yellow-50 rounded-lg">
            <Car className="w-5 h-5 text-yellow-600" />
            <div>
              <div className="font-semibold text-yellow-700">{stats.occupiedSpaces}</div>
              <div className="text-xs text-yellow-600">Places occupées</div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 bg-red-50 rounded-lg">
            <Users className="w-5 h-5 text-red-600" />
            <div>
              <div className="font-semibold text-red-700">{stats.carsWaiting}</div>
              <div className="text-xs text-red-600">En attente</div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
            <DollarSign className="w-5 h-5 text-blue-600" />
            <div>
              <div className="font-semibold text-blue-700">{stats.revenue}€</div>
              <div className="text-xs text-blue-600">Revenus</div>
            </div>
          </div>
        </div>

        {/* Traffic Stats */}
        <div className="pt-4 border-t">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Trafic total</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <div>
                <div className="text-sm font-medium">{stats.totalCarsEntered}</div>
                <div className="text-xs text-gray-500">Entrées</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />
              <div>
                <div className="text-sm font-medium">{stats.totalCarsExited}</div>
                <div className="text-xs text-gray-500">Sorties</div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="pt-4 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">État du système</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-600 font-medium">Opérationnel</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
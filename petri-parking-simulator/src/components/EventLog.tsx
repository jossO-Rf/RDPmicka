import React from "react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Car, ArrowRight, ArrowLeft, BarChart3, AlertCircle } from "lucide-react";
import { ParkingEvent } from "../../shared/types";

interface EventLogProps {
  events: ParkingEvent[];
}

export const EventLog: React.FC<EventLogProps> = ({ events }) => {
  const getEventIcon = (type: ParkingEvent["type"]) => {
    switch (type) {
      case "car_arrival":
        return <Car className="w-4 h-4 text-green-600" />;
      case "car_entry":
        return <ArrowRight className="w-4 h-4 text-blue-600" />;
      case "car_exit":
        return <ArrowLeft className="w-4 h-4 text-purple-600" />;
      case "barrier_open":
      case "barrier_close":
        return <BarChart3 className="w-4 h-4 text-orange-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const getEventBadgeVariant = (type: ParkingEvent["type"]) => {
    switch (type) {
      case "car_arrival":
        return "default" as const;
      case "car_entry":
        return "secondary" as const;
      case "car_exit":
        return "outline" as const;
      default:
        return "outline" as const;
    }
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  };

  return (
    <div className="h-64">
      <ScrollArea className="h-full w-full">
        <div className="space-y-2">
          {events.length === 0 ? (
            <div className="flex items-center justify-center h-32 text-gray-500">
              <div className="text-center">
                <AlertCircle className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm">Aucun événement</p>
                <p className="text-xs">Démarrez la simulation pour voir les événements</p>
              </div>
            </div>
          ) : (
            events.map((event, index) => (
              <div
                key={`${event.timestamp}-${index}`}
                className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex-shrink-0 mt-0.5">
                  {getEventIcon(event.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={getEventBadgeVariant(event.type)} className="text-xs">
                      {event.type.replace("_", " ")}
                    </Badge>
                    <span className="text-xs text-gray-500">
                      {formatTime(event.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 break-words">
                    {event.message}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
};
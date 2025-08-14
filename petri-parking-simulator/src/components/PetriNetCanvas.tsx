import React, { useRef, useEffect } from "react";
import { PetriNet, PetriPlace, PetriTransition, PetriArc } from "../../shared/types";

interface PetriNetCanvasProps {
  petriNet: PetriNet;
}

export const PetriNetCanvas: React.FC<PetriNetCanvasProps> = ({ petriNet }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // Draw background
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    drawGrid(ctx, canvas.width, canvas.height);

    // Draw arcs first (so they appear behind nodes)
    petriNet.arcs.forEach(arc => drawArc(ctx, arc, petriNet));

    // Draw places
    petriNet.places.forEach(place => drawPlace(ctx, place));

    // Draw transitions
    petriNet.transitions.forEach(transition => drawTransition(ctx, transition));

    // Draw labels
    petriNet.places.forEach(place => drawLabel(ctx, place.name, place.x, place.y + 50));
    petriNet.transitions.forEach(transition => drawLabel(ctx, transition.name, transition.x, transition.y + 40));

  }, [petriNet]);

  const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;

    for (let x = 0; x <= width; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    for (let y = 0; y <= height; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  };

  const drawPlace = (ctx: CanvasRenderingContext2D, place: PetriPlace) => {
    const radius = 30;

    // Draw circle
    ctx.beginPath();
    ctx.arc(place.x, place.y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = place.color || "#3b82f6";
    ctx.fill();
    ctx.strokeStyle = "#1e40af";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw tokens
    if (place.tokens > 0) {
      if (place.tokens <= 5) {
        // Draw individual tokens
        for (let i = 0; i < place.tokens; i++) {
          const angle = (i * 2 * Math.PI) / place.tokens;
          const tokenX = place.x + Math.cos(angle) * 10;
          const tokenY = place.y + Math.sin(angle) * 10;
          
          ctx.beginPath();
          ctx.arc(tokenX, tokenY, 3, 0, 2 * Math.PI);
          ctx.fillStyle = "#1f2937";
          ctx.fill();
        }
      } else {
        // Draw token count for many tokens
        ctx.fillStyle = "#1f2937";
        ctx.font = "bold 14px Arial";
        ctx.textAlign = "center";
        ctx.fillText(place.tokens.toString(), place.x, place.y + 5);
      }
    }

    // Draw capacity indicator if exists
    if (place.maxCapacity) {
      ctx.fillStyle = "#6b7280";
      ctx.font = "10px Arial";
      ctx.textAlign = "center";
      ctx.fillText(`max: ${place.maxCapacity}`, place.x, place.y - 40);
    }
  };

  const drawTransition = (ctx: CanvasRenderingContext2D, transition: PetriTransition) => {
    const width = 8;
    const height = 40;

    // Draw rectangle
    ctx.fillStyle = transition.enabled ? "#059669" : "#6b7280";
    if (transition.firing) {
      ctx.fillStyle = "#dc2626";
    }
    
    ctx.fillRect(transition.x - width/2, transition.y - height/2, width, height);
    
    // Draw border
    ctx.strokeStyle = "#1f2937";
    ctx.lineWidth = 2;
    ctx.strokeRect(transition.x - width/2, transition.y - height/2, width, height);

    // Draw firing animation
    if (transition.firing) {
      ctx.beginPath();
      ctx.arc(transition.x, transition.y, 25, 0, 2 * Math.PI);
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  };

  const drawArc = (ctx: CanvasRenderingContext2D, arc: PetriArc, net: PetriNet) => {
    const fromNode = net.places.find(p => p.id === arc.from) || net.transitions.find(t => t.id === arc.from);
    const toNode = net.places.find(p => p.id === arc.to) || net.transitions.find(t => t.id === arc.to);

    if (!fromNode || !toNode) return;

    ctx.strokeStyle = arc.type === "inhibitor" ? "#dc2626" : "#4b5563";
    ctx.lineWidth = 2;

    // Calculate arrow position
    const dx = toNode.x - fromNode.x;
    const dy = toNode.y - fromNode.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance === 0) return;

    const unitX = dx / distance;
    const unitY = dy / distance;

    // Adjust start and end points to not overlap with nodes
    const startX = fromNode.x + unitX * 30;
    const startY = fromNode.y + unitY * 30;
    const endX = toNode.x - unitX * 30;
    const endY = toNode.y - unitY * 30;

    // Draw line
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    // Draw arrowhead
    const arrowSize = 10;
    const arrowX = endX - unitX * arrowSize;
    const arrowY = endY - unitY * arrowSize;

    ctx.beginPath();
    ctx.moveTo(endX, endY);
    ctx.lineTo(arrowX - unitY * arrowSize/2, arrowY + unitX * arrowSize/2);
    ctx.lineTo(arrowX + unitY * arrowSize/2, arrowY - unitX * arrowSize/2);
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle;
    ctx.fill();

    // Draw weight if > 1
    if (arc.weight > 1) {
      const midX = (startX + endX) / 2;
      const midY = (startY + endY) / 2;
      
      ctx.fillStyle = "#1f2937";
      ctx.font = "12px Arial";
      ctx.textAlign = "center";
      ctx.fillText(arc.weight.toString(), midX, midY - 5);
    }

    // Draw inhibitor circle
    if (arc.type === "inhibitor") {
      ctx.beginPath();
      ctx.arc(endX, endY, 5, 0, 2 * Math.PI);
      ctx.strokeStyle = "#dc2626";
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    }
  };

  const drawLabel = (ctx: CanvasRenderingContext2D, text: string, x: number, y: number) => {
    ctx.fillStyle = "#1f2937";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    
    // Draw background
    const metrics = ctx.measureText(text);
    const padding = 4;
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    ctx.fillRect(
      x - metrics.width/2 - padding, 
      y - 8, 
      metrics.width + padding * 2, 
      16
    );
    
    // Draw text
    ctx.fillStyle = "#1f2937";
    ctx.fillText(text, x, y + 4);
  };

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        className="border rounded-lg shadow-inner bg-white"
        width={800}
        height={600}
      />
      <div className="absolute bottom-4 right-4 bg-white/90 rounded-lg p-3 text-sm shadow-lg">
        <div className="font-semibold mb-2">Légende:</div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500"></div>
            <span>Places (cercles)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-green-600"></div>
            <span>Transitions activées</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-gray-500"></div>
            <span>Transitions désactivées</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-800"></div>
            <span>Jetons</span>
          </div>
        </div>
      </div>
    </div>
  );
};
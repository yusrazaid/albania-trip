import React from 'react';
import {
  Plane,
  Car,
  Hotel,
  Castle,
  Camera,
  UtensilsCrossed,
  Coffee,
  Mountain,
  Sandwich,
  Landmark,
  Compass,
  Sparkles,
  Clock,
} from 'lucide-react';

export function getScheduleIcon(iconType: string, className = 'w-3.5 h-3.5') {
  switch (iconType) {
    case 'plane':
      return <Plane className={className} />;
    case 'van':
    case 'car':
      return <Car className={className} />;
    case 'bed':
      return <Hotel className={className} />;
    case 'castle':
      return <Castle className={className} />;
    case 'camera':
      return <Camera className={className} />;
    case 'utensils':
      return <UtensilsCrossed className={className} />;
    case 'coffee':
      return <Coffee className={className} />;
    case 'mountain':
      return <Mountain className={className} />;
    case 'lunch':
      return <Sandwich className={className} />;
    case 'landmark':
      return <Landmark className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    default:
      return <Clock className={className} />;
  }
}

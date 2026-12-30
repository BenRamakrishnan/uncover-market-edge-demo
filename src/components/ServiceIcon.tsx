import React from 'react';
import {
  TrendingUp,
  BarChart3,
  SlidersHorizontal,
  Wheat,
  Coins,
  Layers,
  Flame,
  Briefcase,
} from 'lucide-react';
import type { ServiceItem } from '../data/firmData';

interface Props {
  name: ServiceItem['iconName'];
  size?: number;
}

export const ServiceIcon: React.FC<Props> = ({ name, size = 20 }) => {
  switch (name) {
    case 'TrendingUp':
      return <TrendingUp size={size} strokeWidth={1.75} />;
    case 'BarChart3':
      return <BarChart3 size={size} strokeWidth={1.75} />;
    case 'SlidersHorizontal':
      return <SlidersHorizontal size={size} strokeWidth={1.75} />;
    case 'Wheat':
      return <Wheat size={size} strokeWidth={1.75} />;
    case 'Coins':
      return <Coins size={size} strokeWidth={1.75} />;
    case 'Layers':
      return <Layers size={size} strokeWidth={1.75} />;
    case 'Flame':
      return <Flame size={size} strokeWidth={1.75} />;
    case 'Briefcase':
      return <Briefcase size={size} strokeWidth={1.75} />;
  }
};

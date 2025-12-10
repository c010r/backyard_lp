import React from 'react';

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: 'cocktail' | 'food';
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}
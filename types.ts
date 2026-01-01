
// Import React to resolve React namespace and ReactNode type
import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface CardProps {
  title: string;
  description: string;
  category?: string;
}

export interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  fullWidth?: boolean;
}
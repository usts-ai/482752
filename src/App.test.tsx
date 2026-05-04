import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le tableau de bord', () => {
  render(<App />);
  expect(screen.getAllByText(/Recherche Développeur/i).length).toBeGreaterThan(0);
});

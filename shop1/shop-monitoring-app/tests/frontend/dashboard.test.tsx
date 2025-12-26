import React from 'react';
import { render, screen } from '@testing-library/react';
import Dashboard from '../../src/pages/Dashboard';

describe('Dashboard Component', () => {
  test('renders dashboard heading', () => {
    render(<Dashboard />);
    const headingElement = screen.getByText(/Dashboard/i);
    expect(headingElement).toBeInTheDocument();
  });

  test('renders sales data chart', () => {
    render(<Dashboard />);
    const chartElement = screen.getByTestId('sales-chart');
    expect(chartElement).toBeInTheDocument();
  });

  test('renders stock overview', () => {
    render(<Dashboard />);
    const stockOverviewElement = screen.getByText(/Stock Overview/i);
    expect(stockOverviewElement).toBeInTheDocument();
  });

  test('renders profit and loss section', () => {
    render(<Dashboard />);
    const profitLossElement = screen.getByText(/Profit and Loss/i);
    expect(profitLossElement).toBeInTheDocument();
  });
});
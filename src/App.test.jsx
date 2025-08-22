import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import App from './App';

test('adds employee data and displays it in table', () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText(/EmpName/i), { target: { value: 'Bob' } });
  fireEvent.change(screen.getByLabelText(/EmpCode/i), { target: { value: 'B002' } });
  fireEvent.change(screen.getByLabelText(/Designation/i), { target: { value: 'Tester' } });
  fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: 'Gurgaon' } });

  fireEvent.click(screen.getByRole('button', { name: /submit/i }));

  expect(screen.getByText(/Bob/)).toBeInTheDocument();
  expect(screen.getByText(/B002/)).toBeInTheDocument();
  expect(screen.getByText(/Tester/)).toBeInTheDocument();
  expect(screen.getByText(/Gurgaon/)).toBeInTheDocument();
});

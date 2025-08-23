import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { vi } from 'vitest';
import EmpForm from './EmpForm';

test('renders form inputs and submits data', () => {
  const mockSubmit = vi.fn();

  render(<EmpForm onFormSubmit={mockSubmit} />);

  const nameInput = screen.getByLabelText(/EmpName/i);
  const codeInput = screen.getByLabelText(/EmpCode/i);
  const designationInput = screen.getByLabelText(/Designation/i);
  const addressInput = screen.getByLabelText(/Address/i);
  const submitButton = screen.getByRole('button', { name: /submit/i });

  fireEvent.change(nameInput, { target: { value: 'John Doe' } });
  fireEvent.change(codeInput, { target: { value: 'E123' } });
  fireEvent.change(designationInput, { target: { value: 'Developer' } });
  fireEvent.change(addressInput, { target: { value: 'Noida' } });

  fireEvent.click(submitButton);

  expect(mockSubmit).toHaveBeenCalledWith({
    EmpName: 'John Doe',
    EmpCode: 'E123',
    Designation: 'Developer',
    Address: 'Noida'
  });
});

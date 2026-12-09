import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ContactPreferenceFields, AddressFields, NameFields } from '../FormFields';

describe('ContactPreferenceFields', () => {
  it('defaults to Email with phone optional', () => {
    render(<ContactPreferenceFields idPrefix="t" />);
    expect(screen.getByLabelText('Email')).toBeChecked();
    expect(screen.getByLabelText(/Phone number/)).not.toBeRequired();
  });

  it.each(['Phone call', 'Text message'])(
    'requires a phone number once %s is chosen',
    async (method) => {
      const user = userEvent.setup();
      render(<ContactPreferenceFields idPrefix="t" />);

      await user.click(screen.getByLabelText(method));

      expect(screen.getByLabelText(/Phone number/)).toBeRequired();
    },
  );

  it('makes phone optional again when switching back to Email', async () => {
    const user = userEvent.setup();
    render(<ContactPreferenceFields idPrefix="t" />);

    await user.click(screen.getByLabelText('Text message'));
    await user.click(screen.getByLabelText('Email'));

    expect(screen.getByLabelText(/Phone number/)).not.toBeRequired();
  });
});

describe('AddressFields', () => {
  it('defaults the state to MD', () => {
    render(<AddressFields idPrefix="t" />);
    expect(screen.getByLabelText(/State/)).toHaveValue('MD');
  });

  it('submits the parts under separate field names', () => {
    render(<AddressFields idPrefix="t" />);
    const names = ['Street Address', 'Town', 'State', 'ZIP'];
    for (const name of names) {
      expect(document.querySelector(`[name="${name}"]`)).toBeInTheDocument();
    }
  });

  it('marks the parts required only when the address is required', () => {
    const { unmount } = render(<AddressFields idPrefix="a" />);
    expect(screen.getByLabelText(/Town/)).not.toBeRequired();
    unmount();

    render(<AddressFields idPrefix="b" required />);
    expect(screen.getByLabelText(/Town/)).toBeRequired();
  });
});

describe('NameFields', () => {
  it('collects first and last name separately', () => {
    render(<NameFields idPrefix="t" />);
    expect(screen.getByLabelText(/First name/)).toBeRequired();
    expect(screen.getByLabelText(/Last name/)).toBeRequired();
    expect(document.querySelector('[name="First Name"]')).toBeInTheDocument();
    expect(document.querySelector('[name="Last Name"]')).toBeInTheDocument();
  });
});

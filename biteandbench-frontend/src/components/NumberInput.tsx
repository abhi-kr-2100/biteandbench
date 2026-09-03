import React from 'react';
import { Input } from './Input';

export interface NumberInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  hint?: string;
  error?: string;
  endDecoration?: React.ReactNode;
}

export function NumberInput({
  value,
  onChangeText,
  placeholder = '0.0',
  hint,
  error,
  endDecoration,
}: NumberInputProps) {
  const handleTextChange = (raw: string) => {
    // Allow only digits and a single decimal point
    let sanitized = raw.replace(/[^0-9.]/g, '');
    const parts = sanitized.split('.');
    if (parts.length > 2) {
      sanitized = `${parts[0]}.${parts.slice(1).join('')}`;
    }

    if (sanitized.length > 6) {
      sanitized = sanitized.slice(0, 6);
    }

    onChangeText(sanitized);
  };

  return (
    <Input
      value={value}
      onChangeText={handleTextChange}
      placeholder={placeholder}
      hint={hint}
      error={error}
      endDecoration={endDecoration}
      onClear={() => onChangeText('')}
      keyboardType="decimal-pad"
      maxLength={6}
    />
  );
}

export default NumberInput;

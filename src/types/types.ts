import type { ReactNode } from 'react';
import type { ZodType } from 'zod';
import type { FieldValues } from 'react-hook-form';


export type AssetType = 'TRANSFORMER' | 'SECTION' | 'BREAKER';

export type FieldType = 'text' | 'number' | 'select' | 'switch';

interface BasicFieldProps {
  name: string;
  label: string;
  type: FieldType;
};

export interface SelectOption {
  value: string;
  label: string;
}

export interface InputFieldProps extends BasicFieldProps {
  type: 'text' | 'number';
}

export interface SelectFieldProps extends BasicFieldProps {
  type: 'select';
  data: readonly SelectOption[];
}

export interface SwitchFieldProps extends BasicFieldProps {
  type: 'switch';
}

export type FieldProps = InputFieldProps | SelectFieldProps | SwitchFieldProps;

export interface AssetTypeProps {
  value: AssetType;
  label: string;
  icon: ReactNode;
  schema: ZodType<FieldValues, FieldValues>;
  fields: FieldProps[];
};
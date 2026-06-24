
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import DynamicFields from "./index";
import { breakerSchema, sectionSchema, transformerSchema } from "../../schemas/epeForm.schemas";
import type { FieldProps } from "../../types/types";

const transformerFields:FieldProps[] = [
  {
    label: 'KVA Rating',
    name: 'kvaRating',
    type: 'number'
  },
  {
    data: [
      { 
        label: 'ONAN',
        value: 'ONAN'
      },
      {
        label: 'ONAF',
        value: 'ONAF'
      }
    ],
    label: 'Cooling Type',
    name: 'coolingType',
    type: 'select',
  }
];

const sectionFields:FieldProps[] = [
  {
    label: 'Grounded Neutral',
    name: 'groundedNeutral',
    type: 'switch'
  },
  {
    label: 'Conductor Type',
    name: 'conductorType',
    type: 'text'
  }
];

it('Shows validation errors for invalid inputs on Transformer asset',
  async() => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <DynamicFields
        asset='TRANSFORMER'
        fields={transformerFields}
        schema={transformerSchema}
        onSubmitted={onSubmit}
      />
    );
    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(
      await screen.findByText(/KVA Rating must be a positive number/i)
    ).toBeInTheDocument();

    expect(
      await screen.findByText(/Cooling Type is required/i)
    ).toBeInTheDocument();

    expect(onSubmit).not.toHaveBeenCalled();
  }
);

it('submits valid transformer',
  async() => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render (
      <DynamicFields
        asset='TRANSFORMER'
        fields={transformerFields}
        schema={transformerSchema}
        onSubmitted={onSubmit}
      />
    );

    await user.type(screen.getByLabelText(/KVA Rating/i), '250');
    await user.click(screen.getByLabelText(/Cooling Type/i));
    await user.click(screen.getByRole('option', { name: 'ONAN' }));
    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(onSubmit).toHaveBeenCalledWith({
      assetType: 'TRANSFORMER',
      kvaRating: 250,
      coolingType: 'ONAN',
    });
  }
);

it('Shows validation errors for invalid inputs on Section asset',
  async() => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <DynamicFields
        asset='SECTION'
        fields={sectionFields}
        schema={sectionSchema}
        onSubmitted={onSubmit}
      />
    );

    await user.type(screen.getByLabelText(/Conductor Type/i), 'AB');
    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(
      await screen.findByText(/Conductor Type must be at least 3 characters/i)
    ).toBeInTheDocument();

    expect(onSubmit).not.toHaveBeenCalled();
  }
);

it('Submit valid Section',
  async() => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render (
      <DynamicFields
        asset='SECTION'
        fields={sectionFields}
        schema={sectionSchema}
        onSubmitted={onSubmit}
      />
    );

    await user.type(screen.getByLabelText(/Conductor Type/i), 'Cooper');
    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(onSubmit).toHaveBeenCalledWith({
      assetType: 'SECTION',
      groundedNeutral: false,
      conductorType: 'Cooper'
    });
  }
);

it('Submit valid Breaker',
  async() => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <DynamicFields
        asset='BREAKER'
        fields={[]}
        schema={breakerSchema}
        onSubmitted={onSubmit}
      />
    );

    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(onSubmit).toHaveBeenCalledWith({
      assetType: 'BREAKER'
    });
  }
)
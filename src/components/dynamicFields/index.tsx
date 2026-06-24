
import {
  Box, Button, FormControl,
  FormControlLabel, FormHelperText, InputLabel,
  MenuItem, Select, Stack,
  Switch, TextField 
} from "@mui/material";
import type {
  AssetType, FieldProps, InputFieldProps,
  SelectFieldProps, SelectOption, SwitchFieldProps
} from "../../types/types";
import type { ZodType } from 'zod';
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, type FieldValues } from "react-hook-form";

export interface DynamicFieldsProps {
  asset: AssetType;
  fields: FieldProps[];
  onSubmitted: (values:Record<string, unknown>) => void;
  schema: ZodType<FieldValues, FieldValues>;
};

function DynamicFields(props:DynamicFieldsProps) {
  const { 
    control,
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm({
    resolver: zodResolver(props.schema),
    defaultValues: {
      assetType: props.asset
    }
  });

  function renderInput(inputProps:InputFieldProps) {
    return (
      <TextField
        error={!!errors[inputProps.name]}
        fullWidth
        helperText={errors[inputProps.name]?.message?.toString()}
        key={ inputProps.name }
        label={ inputProps.label }
        { ...register(inputProps.name) }
        type={inputProps.type}
      />
    )
  }

  function renderSelect(inputProps:SelectFieldProps) {
    const labelId = `${inputProps.name}-label`;
    const selectId = `${inputProps.name}-select`;
    return (
      <FormControl
        error={!!errors[inputProps.name]}
        fullWidth
        key={inputProps.name}
      >
        <InputLabel id={labelId}>
          { inputProps.label }
        </InputLabel>
        <Controller
          name={inputProps.name}
          control={control}
          defaultValue=""
          render={({ field }) => (
            <Select
              { ...field }
              label={inputProps.label}
              id={selectId}
              labelId={labelId}
            >
              { inputProps.data.map((item:SelectOption) => (
                  <MenuItem key={item.value} value={item.value}>
                    { item.label }
                  </MenuItem>
                ))
              }
            </Select>
          )}
        />
        <FormHelperText>
          {errors[inputProps.name]?.message?.toString()}
        </FormHelperText>
      </FormControl>
    )
  }

  function renderSwitch(inputProps:SwitchFieldProps) {
    return (
      <Controller
        key={inputProps.name}
        name={inputProps.name}
        control={control}
        defaultValue={false}
        render={({ field }) => (
          <FormControlLabel
            control={
              <Switch
                checked={!!field.value}
                onChange={field.onChange}
              />
            }
            label={inputProps.label}
          />
        )}
      />
    );
  }

  function submitForm(values:Record<string, unknown>) {
    const formValues = {
      assetType: props.asset,
      ...values
    };
    reset();
    props.onSubmitted(formValues);
  }

  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <input type="hidden" value={props.asset} { ...register('asset')} />
      <Stack spacing={3} sx={{ mt: 4 }}>
        { props.fields.map(field => {
          switch(field.type) {
            case 'number':
            case 'text':
              return (renderInput(field));
            case 'select':
              return(renderSelect(field));
            case 'switch':
              return(renderSwitch(field));
          }
        })}
        <Box sx={{ textAlign: 'right' }}>
          <Button type="submit">Submit</Button>
        </Box>
      </Stack>
    </form>
  );
}

export default DynamicFields;

import { useState } from 'react';
import type { AssetTypeProps, AssetType } from '../../types/types';
import {
  Alert, Box, Card,
  CardActionArea, CardContent, Grid,
  Snackbar, Typography
} from '@mui/material';
import { GiLightningArc } from "react-icons/gi";
import { TfiPanel } from "react-icons/tfi";
import { IoIosSwitch } from "react-icons/io";
import DynamicFields from '../dynamicFields';
import { breakerSchema, sectionSchema, transformerSchema } from '../../schemas/epeForm.schemas';

const assetTypes:AssetTypeProps[] = [
  {
    fields: [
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
    ],
    icon: <GiLightningArc />,
    label: 'Transformer',
    schema: transformerSchema,
    value: 'TRANSFORMER'
  },
  {
    fields: [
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
    ],
    icon: <TfiPanel />,
    label: 'Section',
    schema: sectionSchema,
    value: 'SECTION'
  },
  {
    value: 'BREAKER',
    label: 'Breaker',
    icon: <IoIosSwitch />,
    schema: breakerSchema,
    fields: []
  }
];

function EpeForm() {
  const [selectedAsset, setSelectedAsset] = useState<AssetType | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const selectedAssetConfig = selectedAsset ? assetTypes.find(asset => asset.value === selectedAsset) : null;

  return (
    <>
      <Typography variant='h4' component='h1' gutterBottom>
        EPE Dynamic Form assessment
      </Typography>
      <hr />
      <Grid container spacing={2} sx={{ mt: 3 }}>
        { assetTypes.map(asset => {
          const isSelected = selectedAsset === asset.value;
          return (
            <Grid size={{ xs: 12, md: 4 }} key={`item-${asset.value}`}>
              <Card 
                variant='outlined'
                sx={{
                  borderWidth: 2,
                  borderColor: isSelected ? 'primary.main' : 'divider',
                  backgroundColor: isSelected ? 'primary.light': 'background.paper'
                }}
              >
                <CardActionArea
                  aria-pressed={isSelected}
                  onClick={() => setSelectedAsset(asset.value)}
                  sx={{ minHeight: 140 }}
                >
                  <CardContent
                    sx={{
                      color: isSelected ? 'primary.dark' : 'text.primary'
                    }}
                  >
                    <Box
                      sx={{
                        color: 'inherit',
                        display: 'flex',
                        fontSize: '5rem',
                        justifyContent: 'center',
                        mb: 2
                      }}
                    >
                      { asset.icon }
                    </Box>
                    <Typography
                      align="center" 
                      sx={{ fontWeight: 'bold', fontSize: '1.125rem' }}
                      variant="body1"
                    >
                      { asset.label }
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          )
        })}
      </Grid>
      { selectedAssetConfig && 
        <DynamicFields
          asset={selectedAssetConfig.value}
          fields={selectedAssetConfig.fields}
          key={selectedAssetConfig.value}
          onSubmitted={(values:Record<string, unknown>) => {
            setShowSuccess(true);
            setSelectedAsset(null);
            console.log(values);
          }}
          schema={selectedAssetConfig.schema}
        />
      }
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        open={showSuccess}
      >
        <Alert onClose={() => setShowSuccess(false)} severity="success" variant="filled">
          Form submitted successfully
        </Alert>
      </Snackbar>
    </>
  );
}

export default EpeForm;
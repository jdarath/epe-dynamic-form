import { createTheme, darken, lighten } from "@mui/material";

const epeBlue = 'rgb(44, 139, 206)';

export const theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: {
        variant: 'contained',
      },
      styleOverrides: {
        root: {
          borderRadius: 6,
          textTransform: 'none',
        },
      },
    },
    MuiPaper:{
      defaultProps: {
        elevation: 8
      },
    },
    MuiTextField: {
      defaultProps: {
        fullWidth: true,
        margin: 'normal',
        variant: 'outlined',
      },
    },
  },
  palette: {
    mode: "light",
    primary: {
      main: epeBlue,
      light: lighten(epeBlue, 0.75),
      dark: darken(epeBlue, 0.45),
    },
  },
  shape: {
    borderRadius: 12,
  },
})
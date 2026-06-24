import { Box, Container, Paper } from "@mui/material";
import type { ReactNode } from "react"

interface formProps {
  children: ReactNode
}

function FormView(props:formProps) {

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Paper sx={{ p: 4 }}>
          { props.children }
        </Paper>
      </Box>
    </Container>
  )
}

export default FormView;
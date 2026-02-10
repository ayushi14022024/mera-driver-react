// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 0, // 🔥 Applies to all OutlinedInputs
        },
      },
    },
  },
});

export default theme;

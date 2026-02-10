import React from 'react';
import { Box, Typography } from '@mui/material';

const TrainerDashboard = () => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="calc(100vh - 64px)" // adjust this if AppBar height is different
      bgcolor="#f4f6f8"
    >
      <Box textAlign="center">
        <Typography
          variant="h4"
          sx={{
            fontWeight: 'bold',
            color: '#2c3e50',
            mb: 1,
          }}
        >
          Welcome to
        </Typography>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 600,
            color: '#3f51b5',
          }}
        >
          Trainer Dashboard
        </Typography>
      </Box>
    </Box>
  );
};

export default TrainerDashboard;

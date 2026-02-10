import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
} from "@mui/material";


function DriverHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    // Dummy Data (yaha API se replace kar sakti ho)
    const dummyData = [
      {
        id: 1,
        appliedOn: "2024-12-03",
        jobTitle: "Personal Driver",
        companyName: "Ola Cabs",
        city: "Delhi",
        status: "Active",
      },
      {
        id: 2,
        appliedOn: "2024-11-21",
        jobTitle: "Commercial Driver",
        companyName: "Uber",
        city: "Mumbai",
        status: "Inactive",
      },
      {
        id: 3,
        appliedOn: "2024-10-10",
        jobTitle: "Truck Driver",
        companyName: "Transport Corp",
        city: "Jaipur",
        status: "Active",
      },
    ];
    setHistory(dummyData);
  }, []);

  // Inline Styles (MUI Table Look)
  const styles = {
    container: {
      width: "95%",
      margin: "25px auto",
      padding: "20px",
      borderRadius: "10px",
      background: "#ffffff",
      boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
    },
    title: {
      fontSize: "22px",
      fontWeight: "600",
      marginBottom: "18px",
      color: "#333",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      fontFamily: "Arial, sans-serif",
    },
    theadRow: {
      backgroundColor: "#e3f2fd",
    },
    th: {
      padding: "10px",
      fontSize: "15px",
      fontWeight: "bold",
      borderBottom: "1px solid #ddd",
      textAlign: "left",
    },
    td: {
      padding: "10px",
      fontSize: "14px",
      borderBottom: "1px solid #eee",
    },
    stripedRow: {
      backgroundColor: "#f9f9f9",
    },
    statusBadge: {
      padding: "4px 10px",
      borderRadius: "12px",
      color: "white",
      fontSize: "12px",
      fontWeight: "500",
    },
  };

   return (
    <Box sx={{ p: 2 }}>
      {/* TITLE */}
      <Typography variant="h5" fontWeight={600} mb={2}>
        Driver Job History
      </Typography>

      {/* TABLE */}
      <Paper elevation={1} sx={{ borderRadius: "8px" }}>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
              <TableCell sx={{ fontWeight: "bold" }}>Applied On</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Job Title</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Company Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>City</TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="center">
                Status
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {history.map((item, index) => (
              <TableRow
                key={item.id}
                sx={{
                  backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                  "& td": { py: 1.2 },
                }}
              >
                <TableCell>{item.appliedOn}</TableCell>
                <TableCell>{item.jobTitle}</TableCell>
                <TableCell>{item.companyName}</TableCell>
                <TableCell>{item.city}</TableCell>

                <TableCell align="center">
                  <Chip
                    label={item.status}
                    sx={{
                      color: "#fff",
                      backgroundColor:
                        item.status === "Active" ? "#16a34a" : "#dc2626",
                      fontWeight: 600,
                      height: "22px",
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};


export default DriverHistory;

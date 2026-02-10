import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  CircularProgress,
} from "@mui/material";
import { UploadFile } from "@mui/icons-material";
import * as XLSX from "xlsx";
import Papa from "papaparse";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import { bulkUploadDrivers } from "../../redux/slices/addDriverSlice";
import { Download as DownloadIcon } from '@mui/icons-material';


const BulkUpload = () => {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);
  const dispatch = useDispatch();
 
  const { loading, success, error } = useSelector((state) => state.drivers);
 
  // ✅ Show toast messages automatically when success/error changes
  useEffect(() => {
    if (success) toast.success(success);
    if (error) toast.error(error);
 
    return
  }, [success, error, dispatch]);

const requiredColumns = [
  "firstName",
  "lastName",
  "email",
  "phone1",
  "dob",
  "gender",
  "smoking",
  "color",
  "maritalStatus"
];


const handleFileChange = (e) => {
  const input = e.target;
  const uploadedFile = input.files[0];
  if (!uploadedFile) return;

  const fileExtension = uploadedFile.name.split(".").pop().toLowerCase();

  const handleInvalid = (message) => {
    toast.error(message || "❌ Invalid file.");
    setData([]);      
    setFile(null);     
    
    input.value = "";
  };

  // CSV FILE
  if (fileExtension === "csv") {
    try {
      Papa.parse(uploadedFile, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
       
          if (!results || !results.data || results.data.length === 0) {
            handleInvalid("❌ CSV is empty or invalid.");
            return;
          }

          const uploadedColumns = Object.keys(results.data[0] || {});
          const isValid = requiredColumns.every((col) =>
            uploadedColumns.includes(col)
          );

          if (!isValid) {
            handleInvalid("❌ Invalid CSV format! Required columns missing.");
            return;
          }

          // ✅ all good — set file & data
          setFile(uploadedFile);
          setData(results.data);
        },
        error: (err) => {
          console.error("PapaParse error:", err);
          handleInvalid("❌ Error parsing CSV file.");
        },
      });
    } catch (err) {
      console.error(err);
      handleInvalid("❌ Error reading CSV file.");
    }
  }

  // EXCEL FILE
else if (["xlsx", "xls"].includes(fileExtension)) {
  const reader = new FileReader();

  reader.onload = (event) => {
    try {
      const data = event.target.result;

      let workbook;
      try {
        // Try to read as real Excel first
        workbook = XLSX.read(data, { type: "array" });
      } catch (excelErr) {
        console.warn("Excel failed, trying HTML mode...");

        // Try HTML mode (your file is HTML disguised as Excel)
        workbook = XLSX.read(data, { type: "binary" });
      }

      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const parsedData = XLSX.utils.sheet_to_json(sheet, { defval: "" });

      if (!parsedData || parsedData.length === 0) {
        toast.error("❌ Excel file is empty or invalid.");
        setData([]);
        setFile(null);
        return;
      }

      const uploadedColumns = Object.keys(parsedData[0] || {});
      const isValid = requiredColumns.every((col) =>
        uploadedColumns.includes(col)
      );

      if (!isValid) {
        toast.error("❌ Invalid Excel format! Required columns are missing.");
        setData([]);
        setFile(null);
        return;
      }

      // VALID FILE
      setFile(uploadedFile);
      setData(parsedData);
    } catch (err) {
      console.error("Excel Parse Error:", err);
      toast.error("❌ Unable to read this file. Not a valid Excel.");
      setData([]);
      setFile(null);
    }
  };

  reader.readAsArrayBuffer(uploadedFile);
}

  else {
    handleInvalid("❌ Unsupported file type! Please upload CSV or Excel file.");
  }
};


const handleDownload = () => {
  const worksheetData = [
    [
      "firstName",
      "lastName",
      "email",
      "phone1",
      "dob",
      "gender",
      "smoking",
      "color",
      "maritalStatus",
    ],
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Template");

  XLSX.writeFile(workbook, "BulkData.xlsx");
};


  // ✅ Handle submit - using Redux action
const handleSubmit = async () => {
  if (!data.length) {
    toast.error("Please upload a valid file first!");
    return;
  }

  try {
    const result = await dispatch(bulkUploadDrivers(data)).unwrap();

    console.log(result, "bulk upload final result");

    // ⭐ Group Success Messages
    let successMsg = "";
    if (result.success.length > 0) {
      successMsg = result.success
        .map((item) => `Row ${item.row} → Phone: ${item.phone1}`)
        .join("\n");
    }

    // ⭐ Group Failed Messages
    let failedMsg = "";
    if (result.failed.length > 0) {
      failedMsg = result.failed
        .map((item) => `Row ${item.row} → ${item.reason}`)
        .join("\n");
    }

    // ⭐ Show Success Toast (if success rows exist)
    if (successMsg) {
      toast.success(
        `✔ Upload Success (${result.successCount})\n\n${successMsg}`,
        {
          autoClose: false,
          closeOnClick: true,
          style: { whiteSpace: "pre-line" }
        }
      );
    }

    // ⭐ Show Failed Toast (if failed rows exist)
    if (failedMsg) {
      toast.error(
        `❌ Upload Failed (${result.failedCount})\n\n${failedMsg}`,
        {
          autoClose: false,
          closeOnClick: true,
          style: { whiteSpace: "pre-line" }
        }
      );
    }

  } catch (err) {
    toast.error(err || "Bulk upload failed!");
  }
};

  return (
    <Box sx={{ p: 4, backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
      <ToastContainer position="top-right" autoClose={2500} />
 
      <Typography variant="h6" fontWeight={600} mb={3}>
        Home / Bulk Upload
      </Typography>
 
      <Paper
        elevation={2}
        sx={{
          p: 4,
          borderRadius: 2,
          textAlign: "center",
          border: "2px dashed #90caf9",
          backgroundColor: "#ffffff",
        }}
      >
        <UploadFile sx={{ fontSize: 60, color: "#2196f3", mb: 2 }} />
        <Typography variant="h6" gutterBottom>
          Upload CSV or Excel File
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Upload driver details in CSV or Excel format
        </Typography>
 
      <Button
        variant="outlined"
        sx={{ borderRadius: 2, padding: "6px 2px" ,marginRight:"5px"}}
        onClick={handleDownload}
      >
        <DownloadIcon  />
      </Button>
        <Button variant="contained" component="label" sx={{ borderRadius: 2 }}>
          Choose File
          <input
            type="file"
            accept=".csv, .xlsx, .xls"
            hidden
            onChange={handleFileChange}
          />
        </Button>
 
  {file && data && data.length > 0 && (
  <Typography mt={2} color="text.secondary">
    📁 Selected File: <strong>{file.name}</strong>
  </Typography>
)}

 
        {data.length > 0 && (
          <Button
            variant="contained"
            color="success"
            sx={{ mt: 3, borderRadius: 2 }}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <CircularProgress size={24} sx={{ color: "white" }} />
            ) : (
              "Upload Data"
            )}
          </Button>
        )}
      </Paper>
 
      {data.length > 0 && (
        <Paper elevation={2} sx={{ mt: 4, p: 3, borderRadius: 2 }}>
          <Typography variant="h6" mb={2}>
            Preview Uploaded Data ({data.length} Records)
          </Typography>
 
          <TableContainer>
            <Table size="small">
              <TableHead sx={{ backgroundColor: "#e3f2fd" }}>
                <TableRow>
                  {Object.keys(data[0]).map((key, index) => (
                    <TableCell key={index} sx={{ fontWeight: "bold" }}>
                      {key}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {data.slice(0, 10).map((row, rowIndex) => (
                  <TableRow key={rowIndex}>
                    {Object.values(row).map((value, cellIndex) => (
                      <TableCell key={cellIndex}>{value}</TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
 
          <Typography mt={1} color="text.secondary" fontSize={14}>
            Showing first 10 rows only
          </Typography>
        </Paper>
      )}
    </Box>
  );
};
 
export default BulkUpload;
 
 
 
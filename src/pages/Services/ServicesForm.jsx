import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  Stack,
  MenuItem,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import {
  createService,
  getServiceById,
  updateService,
} from "../../redux/slices/ServiceSlice.js"; // ✅ make sure you have this slice

const ServiceForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); // ✅ Edit mode if ID exists
  const [errors, setErrors] = useState({});
  const { singleService, loading } = useSelector(
    (state) => state.ServiceSlice
  );

  const [ServiceData, setServiceData] = useState({
    name: "",
    amount:"",
    status: "active",
  });

  // ✅ Fetch Service data when editing
  useEffect(() => {
    if (id) {
      dispatch(getServiceById(id)).then(res=>{
        console.log(res);
        
      });
    }
  }, [id, dispatch]);

  // ✅ Prefill when data is available
  useEffect(() => {
    if (id && singleService && Object.keys(singleService).length > 0) {
      setServiceData({
        name: singleService.name || "",
        amount:singleService.amount || "",
        status: singleService.status || "active",
      });
    }
  }, [id, singleService]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setServiceData((prev) => ({ ...prev, [name]: value }));
  };


 const validateForm = () => {
  const newErr = {};

  const nameRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;
  const amountRegex = /^\d+$/; // only numbers (no range)

  // Validate name
  if (!ServiceData.name.trim()) {
    newErr.name = "⚠️ Please enter the Service name";
  } else if (!nameRegex.test(ServiceData.name)) {
    newErr.name =
      "⚠️ Name must be at least 3 characters (letters, numbers, . , ' - allowed)";
  }

  // Validate amount
  if (!ServiceData.amount.trim()) {
    newErr.amount = "⚠️ Please enter the Amount";
  } else if (!amountRegex.test(ServiceData.amount.trim())) {
    newErr.amount = "⚠️ Amount must be a valid number (e.g., 3000)";
  }

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};

  const handleSubmit = (e) => {
    e.preventDefault();
 if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    if (id) {
      // 🔄 Update
      dispatch(updateService({ id, formData: ServiceData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Service updated successfully!");
          navigate("/services-list");
        })
        .catch((err) => toast.error(err));
    } else {
      // ➕ Create
      dispatch(createService(ServiceData))
        .unwrap()
        .then(() => {
          toast.success("✅ Service added successfully!");
          navigate("/services-list");
        })
        .catch((err) => toast.error(err));
    }
  };
  const textFieldStyles = {
 
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    // height: 48,
  },
  "& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline": {
    borderRadius: "12px",
  },
};
const ButtonFieldStyles = {

    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
      "& fieldset": {
        borderRadius: "12px",
      },
      "&:hover fieldset": {
        borderRadius: "12px",
      },
      "&.Mui-focused fieldset": {
        borderRadius: "12px",
      },
    },
};
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        minHeight: "100vh",
        backgroundColor: "#f5f7fa",
        py: 6,
      }}
    >
      <ToastContainer position="top-right" autoClose={2000} />
      <Card sx={{ width: 450, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography
            variant="h5"
            sx={{ fontWeight: "bold", color: "#1976d2", mb: 3 }}
            align="center"
          >
            {id ? "✏️ Edit Service" : "➕ Add Service"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Service Name"
              name="name"
              value={ServiceData.name}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                     error={!!errors.name}
              helperText={errors.name}
                    onInput={(e) => {
                      e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                    }}
            />
 <TextField
  fullWidth
  type="number"
  label="Service Amount"
  name="amount"   // ✅ Correct key
  value={ServiceData.amount}
  onChange={handleChange}
  margin="normal"
        sx={ textFieldStyles}
         error={!!errors.amount}
              helperText={errors.amount}
/>


            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={ServiceData.status}
              onChange={handleChange}
              margin="normal"
                    sx={ ButtonFieldStyles}
              required
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>

            <Stack
              direction="row"
              spacing={2}
              justifyContent="space-between"
              mt={3}
            >
              <Button
                variant="outlined"
                color="primary"
                onClick={() => navigate("/services-list")}
                sx={{ width: "48%", textTransform: "none", borderRadius: 2 }}
              >
                Back
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading}
                sx={{ width: "48%", textTransform: "none", borderRadius: 2 }}
              >
                {id ? "Update" : "Save"}
              </Button>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ServiceForm;

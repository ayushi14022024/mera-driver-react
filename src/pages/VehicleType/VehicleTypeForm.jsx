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
  createVehicleType,
  getVehicleTypeById,
  updateVehicleType,
} from "../../redux/slices/VehicleTypeSlice.js"; // ✅ make sure you have this slice

const VehicleTypeForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); // ✅ Edit mode if ID exists
   const [errors, setErrors] = useState({});
  const { singleVehicleType, loading } = useSelector(
    (state) => state.VehicleTypeSlice
  );

  const [VehicleTypeData, setVehicleTypeData] = useState({
    name: "",
    status: "active",
  });

  // ✅ Fetch Vehicle Type data when editing
  useEffect(() => {
    if (id) {
      dispatch(getVehicleTypeById(id)).then(res=>{
        console.log(res);
        
      });
    }
  }, [id, dispatch]);

  // ✅ Prefill when data is available
  useEffect(() => {
    if (id && singleVehicleType && Object.keys(singleVehicleType).length > 0) {
      setVehicleTypeData({
        name: singleVehicleType.name || "",
        status: singleVehicleType.status || "active",
      });
    }
  }, [id, singleVehicleType]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setVehicleTypeData((prev) => ({ ...prev, [name]: value }));
  };

   const validateForm = () => {
  const newErr = {};

  const nameRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;

  if (!VehicleTypeData.name.trim())
    newErr.name = "⚠️ Please enter the Vehicle Type name";
  else if (!nameRegex.test(VehicleTypeData.name))
    newErr.name = "⚠️ name must be at least 3 characters (letters, numbers, . , ' - allowed)";

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};

  const handleSubmit = (e) => {
    e.preventDefault();
       if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    if (id) {
      // 🔄 Update
      dispatch(updateVehicleType({ id, formData: VehicleTypeData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Vehicle Type updated successfully!");
          navigate("/vehicle-type-list");
        })
        .catch((err) => toast.error(err));
    } else {
      // ➕ Create
      dispatch(createVehicleType(VehicleTypeData))
        .unwrap()
        .then(() => {
          toast.success("✅ Vehicle Type added successfully!");
          navigate("/vehicle-type-list");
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
            {id ? "✏️ Edit Vehicle Type" : "➕ Add Vehicle Type"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Vehicle Type Name"
              name="name"
              value={VehicleTypeData.name}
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
              select
              fullWidth
              label="Status"
              name="status"
              value={VehicleTypeData.status}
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
                onClick={() => navigate("/vehicle-type-list")}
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

export default VehicleTypeForm;

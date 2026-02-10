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
  createPermission,
  getPermissionById,
  updatePermission,
} from "../../redux/slices/PermissionSlice.js"; // ✅ make sure you have this slice

const PermissionForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); // ✅ Edit mode if ID exists
  const [errors, setErrors] = useState({});
  const { singlePermission, loading } = useSelector(
    (state) => state.PermissionSlice
  );

  const [PermissionData, setPermissionData] = useState({
    name: "",
    status: "active",
  });

  // ✅ Fetch Permission data when editing
  useEffect(() => {
    if (id) {
      dispatch(getPermissionById(id)).then(res=>{
        console.log(res);
        
      });
    }
  }, [id, dispatch]);

  // ✅ Prefill when data is available
  useEffect(() => {
    if (id && singlePermission && Object.keys(singlePermission).length > 0) {
      setPermissionData({
        name: singlePermission.name || "",
        status: singlePermission.status || "active",
      });
    }
  }, [id, singlePermission]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPermissionData((prev) => ({ ...prev, [name]: value }));
  };


   const validateForm = () => {
  const newErr = {};

  const nameRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;

  if (!PermissionData.name.trim())
    newErr.name = "⚠️ Please enter the Permission name";
  else if (!nameRegex.test(PermissionData.name))
    newErr.name = "⚠️ name must be at least 3 characters (letters, numbers, . , ' - allowed)";

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};

  const handleSubmit = (e) => {
    e.preventDefault();
  if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    if (id) {
      // 🔄 Update
      dispatch(updatePermission({ id, formData: PermissionData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Permission updated successfully!");
          navigate("/permission-list");
        })
        .catch((err) => toast.error(err));
    } else {
      // ➕ Create
      dispatch(createPermission(PermissionData))
        .unwrap()
        .then(() => {
          toast.success("✅ Permission added successfully!");
          navigate("/permission-list");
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
            {id ? "✏️ Edit Permission" : "➕ Add Permission"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Permission Name"
              name="name"
              value={PermissionData.name}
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
              value={PermissionData.status}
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
                onClick={() => navigate("/permission-list")}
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

export default PermissionForm;

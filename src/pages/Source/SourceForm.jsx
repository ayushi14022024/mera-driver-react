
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
  createSource,
  getSourceById,
  updateSource,
} from "../../redux/slices/sourceSlice.js";

const SourceForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); // If ID exists => Edit mode
  const [errors, setErrors] = useState({});
  const { singleSource, loading } = useSelector((state) => state.sourceSlice);

  const [SourceData, setSourceData] = useState({
    name: "",
    status: "active",
  });

  // ✅ Fetch data for edit mode
  useEffect(() => {
    if (id) {
      dispatch(getSourceById(id));
    }
  }, [id, dispatch]);

  // ✅ Pre-fill form when singleSource is fetched
  useEffect(() => {
    if (id && singleSource && Object.keys(singleSource).length > 0) {
      setSourceData({
        name: singleSource.name || "",
        status: singleSource.status || "active",
      });
    }
  }, [id, singleSource]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSourceData((prev) => ({ ...prev, [name]: value }));
  };


  const validateForm = () => {
  const newErr = {};

  const nameRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;

  if (!SourceData.name.trim())
    newErr.name = "⚠️ Please enter the name";
  else if (!nameRegex.test(SourceData.name))
    newErr.name = "⚠️ name must be at least 3 characters (letters, numbers, . , ' - allowed)";

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};

  const handleSubmit = (e) => {
       e.preventDefault();
     if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    if (id) {
      // 🔄 Update
      dispatch(updateSource({ id, formData: SourceData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Source updated successfully!");
          navigate("/source-list");
          // setTimeout(() => navigate("/source-list"), 1500);
        })
        .catch((err) => toast.error(err));
    } else {
      // ➕ Create new
      dispatch(createSource(SourceData))
        .unwrap()
        .then(() => {
          toast.success("✅ Source added successfully!");
          navigate("/source-list");
          // setTimeout(() => navigate("/source-list"), 1500);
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
            {id ? "✏️ Edit Source" : "➕ Add Source"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Source Name"
              name="name"
              value={SourceData.name}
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
              value={SourceData.status}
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
                onClick={() => navigate("/source-list")}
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

export default SourceForm;

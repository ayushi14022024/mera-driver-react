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
  createJobType,
  getJobTypeById,
  updateJobType,
} from "../../redux/slices/JobTypeSlice.js"; // ✅ make sure you have this slice

const JobTypeForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
   const [errors, setErrors] = useState({});
  const { id } = useParams(); // ✅ Edit mode if ID exists

  const { singleJobType, loading } = useSelector(
    (state) => state.JobTypeSlice
  );

  const [JobTypeData, setJobTypeData] = useState({
    name: "",
    status: "active",
  });

  // ✅ Fetch Job Type data when editing
  useEffect(() => {
    if (id) {
      dispatch(getJobTypeById(id)).then(res=>{
        console.log(res);
        
      });
    }
  }, [id, dispatch]);

  // ✅ Prefill when data is available
  useEffect(() => {
    if (id && singleJobType && Object.keys(singleJobType).length > 0) {
      setJobTypeData({
        name: singleJobType.name || "",
        status: singleJobType.status || "active",
      });
    }
  }, [id, singleJobType]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setJobTypeData((prev) => ({ ...prev, [name]: value }));
  };

   const validateForm = () => {
  const newErr = {};

  const nameRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;

  if (!JobTypeData.name.trim())
    newErr.name = "⚠️ Please enter the Job Type name";
  else if (!nameRegex.test(JobTypeData.name))
    newErr.name = "⚠️ name must be at least 3 characters (letters, numbers, . , ' - allowed)";

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    if (id) {
      // 🔄 Update
      dispatch(updateJobType({ id, formData: JobTypeData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Job Type updated successfully!");
          navigate("/job-type-list");
        })
        .catch((err) => toast.error(err));
    } else {
      // ➕ Create
      dispatch(createJobType(JobTypeData))
        .unwrap()
        .then(() => {
          toast.success("✅ Job Type added successfully!");
          navigate("/job-type-list");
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
            {id ? "✏️ Edit Job Type" : "➕ Add Job Type"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Job Type Name"
              name="name"
              value={JobTypeData.name}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                   error={!!errors.name}
              helperText={errors.name}
            />

            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={JobTypeData.status}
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
                onClick={() => navigate("/job-type-list")}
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

export default JobTypeForm;

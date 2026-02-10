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
  createExpectedSalary,
  getExpectedSalaryById,
  updateExpectedSalary,
} from "../../redux/slices/ExpectedSalarySlice.js"; // ✅ make sure you have this slice

const ExpectedSalaryForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); // ✅ Edit mode if ID exists
   const [errors, setErrors] = useState({});
  const { singleExpectedSalary, loading } = useSelector(
    (state) => state.ExpectedSalarySlice
  );

  const [ExpectedSalaryData, setExpectedSalaryData] = useState({
    name: "",
    salary:"",
    status: "active",
  });

  // ✅ Fetch ExpectedSalary data when editing
  useEffect(() => {
    if (id) {
      dispatch(getExpectedSalaryById(id)).then(res=>{
        console.log(res);
        
      });
    }
  }, [id, dispatch]);

  // ✅ Prefill when data is available
  useEffect(() => {
    if (id && singleExpectedSalary && Object.keys(singleExpectedSalary).length > 0) {
      setExpectedSalaryData({
        name: singleExpectedSalary.name || "",
        salary:singleExpectedSalary.salary || "",
        status: singleExpectedSalary.status || "active",
      });
    }
  }, [id, singleExpectedSalary]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpectedSalaryData((prev) => ({ ...prev, [name]: value }));
  };

 const validateForm = () => {
  const newErr = {};

  const nameRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;
  const salaryRegex = /^\d+(-\d+)?$/; 

  // Validate name
  if (!ExpectedSalaryData.name.trim()) {
    newErr.name = "⚠️ Please enter the Expected Salary name";
  } else if (!nameRegex.test(ExpectedSalaryData.name)) {
    newErr.name =
      "⚠️ Name must be at least 3 characters (letters, numbers, . , ' - allowed)";
  }

  // Validate salary
  if (!ExpectedSalaryData.salary.trim()) {
    newErr.salary = "⚠️ Please enter the Expected Salary";
  } else if (!salaryRegex.test(ExpectedSalaryData.salary.trim())) {
    newErr.salary =
      "⚠️ Salary must be a number (e.g., 3000) or a range (e.g., 2000-3000)";
  }

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};

  // ✅ Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
      if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    if (id) {
      // 🔄 Update
      dispatch(updateExpectedSalary({ id, formData: ExpectedSalaryData }))
        .unwrap()
        .then(() => {
          toast.success("✅ ExpectedSalary updated successfully!");
          navigate("/expected-salary-list");
        })
        .catch((err) => toast.error(err));
    } else {
      // ➕ Create
      dispatch(createExpectedSalary(ExpectedSalaryData))
        .unwrap()
        .then(() => {
          toast.success("✅ ExpectedSalary added successfully!");
          navigate("/expected-salary-list");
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
            {id ? "✏️ Edit Expected Salary" : "➕ Add Expected Salary"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={ExpectedSalaryData.name}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
              error={!!errors.name}
              helperText={errors.name}
            />
 <TextField
  fullWidth
  label="Salary"
  name="salary"   // ✅ Correct key
  value={ExpectedSalaryData.salary}
  onChange={handleChange}
  margin="normal"
        sx={ textFieldStyles}
      error={!!errors.salary}
              helperText={errors.salary}
/>

            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={ExpectedSalaryData.status}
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
                onClick={() => navigate("/expected-salary-list")}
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

export default ExpectedSalaryForm;

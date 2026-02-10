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
import { useDispatch, useSelector } from "react-redux";
import "react-toastify/dist/ReactToastify.css";
import {
  createCountry,
  getCountryById,
  updateCountry,
} from "../../redux/slices/CountrySlice.js";

// 🌍 Country list (You can expand this or fetch from API)
const countryList = [
  { name: "India", code: "IN" },
  { name: "United States", code: "US" },
  { name: "United Kingdom", code: "UK" },
  { name: "Canada", code: "CA" },
  { name: "Australia", code: "AU" },
  { name: "Germany", code: "GR" },
  { name: "France", code: "FR" },
  { name: "Japan", code: "JP" },
  { name: "China", code: "CN" },
  { name: "Brazil", code: "BR" },
];

const CountryForm = () => {
  const dispatch = useDispatch();
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const { singleCountry, loading } = useSelector((state) => state.CountrySlice);
  const [CountryData, setCountryData] = useState({
    name: "",
    code: "",
    status: "active",
  });

  useEffect(() => {
    if (id) {
      dispatch(getCountryById(id));
    }
  }, [id, dispatch]);


  useEffect(() => {
    if (id && singleCountry && Object.keys(singleCountry).length > 0) {
      setCountryData({
        name: singleCountry.name || "",
        code: singleCountry.code || "",
        status: singleCountry.status || "active",
      });
    }
  }, [id, singleCountry]);

  // 🧠 Handle country selection
  const handleCountryChange = (e) => {
    const selectedCountry = countryList.find(
      (c) => c.name === e.target.value
    );
    setCountryData({
      ...CountryData,
      name: selectedCountry.name,
      code: selectedCountry.code,
    });
  };



const validateForm = () => {
  const newErr = {};

  const nameRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;

  // ✅ name Validation
  if (!CountryData.name.trim())
    newErr.name = "⚠️ Please enter the country name";
  else if (!nameRegex.test(CountryData.name))
    newErr.name = "⚠️ name must be at least 3 characters (letters, numbers, . , ' - allowed)";

  // ✅ ALT Tag Validation
  if (!CountryData.code.trim())
    newErr.code = "⚠️ Please enter Country Code";

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};


  const handleSubmit = (e) => {
      e.preventDefault();
   if (!validateForm()) return toast.warn("⚠️ Please fix errors!");
  
    if (id) {
      // 🔄 Update
      dispatch(updateCountry({ id, formData: CountryData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Country updated successfully!");
          navigate("/country-list");
        })
        .catch((err) => toast.error(err));
    } else {
      // ➕ Create
      dispatch(createCountry(CountryData))
        .unwrap()
        .then(() => {
          toast.success("✅ Country added successfully!");
          navigate("/country-list");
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
            {id ? "✏️ Edit Country" : "➕ Add Country"}
          </Typography>

          <form onSubmit={handleSubmit}>
            {/* 🌍 Country Dropdown */}
            <TextField
              select
              fullWidth
              label="Select Country"
              name="name"
              value={CountryData.name}
              onChange={handleCountryChange}
              margin="normal"
                    sx={ ButtonFieldStyles}
               error={!!errors.name}
              helperText={errors.name}
            >
              {countryList.map((item) => (
                <MenuItem key={item.code} value={item.name}>
                  {item.name}
                </MenuItem>
              ))}
            </TextField>

            {/* 🧩 Auto-filled Country Code */}
            <TextField
              fullWidth
              label="Country Code"
              name="code"
              value={CountryData.code}
              margin="normal"
                    sx={ textFieldStyles}
              InputProps={{
                readOnly: true, // keep read-only
              }}
                error={!!errors.code}
              helperText={errors.code}
            />

            {/* Buttons */}
            <Stack
              direction="row"
              spacing={2}
              justifyContent="space-between"
              mt={3}
            >
              <Button
                variant="outlined"
                color="primary"
                onClick={() => navigate("/country-list")}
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

export default CountryForm;

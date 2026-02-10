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
  getStateById,
  createState,
  updateState,
} from "../../redux/slices/StateSlice";
import { getAllActiveCountry } from "../../redux/slices/CountrySlice";

const StateForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
 const [errors, setErrors] = useState({});
  const { singleState, loading } = useSelector((state) => state.StateSlice);
  const { activeCountryList = [] } = useSelector((state) => state.CountrySlice);

  const [stateData, setStateData] = useState({
    name: "",
    code: "",
    countryId: "",
  });

  // ✅ Load active countries
  useEffect(() => {
    dispatch(getAllActiveCountry());
  }, [dispatch]);

  // ✅ Load single state if editing
  useEffect(() => {
    if (id) {
      dispatch(getStateById(id)).then(res=>{
      console.log(res);
      
    });;
    }
  }, [id, dispatch]);

  // ✅ Populate form when editing
  useEffect(() => {
    if (singleState && id) {
      setStateData({
        name: singleState.name || "",
        code: singleState.code || "",
        countryId: singleState.countryId ? String(singleState.countryId) : "", // ✅ Ensure string
      });
    }
  }, [singleState, id]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setStateData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 const validateForm = () => {
  const newErr = {};

  const nameRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;

  // ✅ name Validation
  if (!stateData.name.trim())
    newErr.name = "⚠️ Please enter the State name";
  else if (!nameRegex.test(stateData.name))
    newErr.name = "⚠️ name must be at least 3 characters (letters, numbers, . , ' - allowed)";

  if (!stateData.code.trim())
    newErr.code = "⚠️ Please enter State Code";

    if (!stateData.countryId.trim())
    newErr.countryId = "⚠️ Please enter Country";

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};

  const handleSubmit = (e) => {
    e.preventDefault();
if (!validateForm()) return toast.warn("⚠️ Please fix errors!");


    const payload = {
      ...stateData,
      countryId: Number(stateData.countryId), // ✅ Convert back to number for API
    };

    if (id) {
      dispatch(updateState({ id, formData: payload }))
        .unwrap()
        .then(() => {
          toast.success("✅ State updated successfully!");
          navigate("/state-list");
        })
        .catch((err) => toast.error(err));
    } else {
      dispatch(createState(payload))
        .unwrap()
        .then(() => {
          toast.success("✅ State added successfully!");
          navigate("/state-list");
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
            {id ? "✏️ Edit State" : "➕ Add State"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="State Name"
              name="name"
              value={stateData.name}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                error={!!errors.name}
              helperText={errors.name}
            />

            <TextField
              fullWidth
              label="State Code"
              name="code"
              value={stateData.code}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                error={!!errors.code}
              helperText={errors.code}
            />

            <TextField
              select
              fullWidth
              label="Select Country"
              name="countryId"
              value={stateData.countryId}
              onChange={handleChange}
              margin="normal"
                    sx={ ButtonFieldStyles}
                error={!!errors.countryId}
              helperText={errors.countryId}
            >
              {activeCountryList.length > 0 ? (
                activeCountryList.map((country) => (
                  <MenuItem key={country.id} value={String(country.id)}>
                    {country.name}
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled>No countries available</MenuItem>
              )}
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
                onClick={() => navigate("/state-list")}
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

export default StateForm;

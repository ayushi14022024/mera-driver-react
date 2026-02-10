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
  getSubServiceById,
  createSubService,
  updateSubService,
} from "../../redux/slices/SubServiceSlice";
import { getAllActiveService } from "../../redux/slices/ServiceSlice";

const SubServiceForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
 const [errors, setErrors] = useState({});
  const { singleSubService, loading } = useSelector((SubService) => SubService.SubServiceSlice);
  const { activeServiceList = [] } = useSelector((SubService) => SubService.ServiceSlice);

  const [SubServiceData, setSubServiceData] = useState({
    name: "",
    serviceId: "",
  });

  // ✅ Load active countries
  useEffect(() => {
    dispatch(getAllActiveService());
  }, [dispatch]);

  // ✅ Load single SubService if editing
  useEffect(() => {
    if (id) {
      dispatch(getSubServiceById(id)).then(res=>{
      console.log(res);
      
    });;
    }
  }, [id, dispatch]);

  // ✅ Populate form when editing
  useEffect(() => {
    if (singleSubService && id) {
      setSubServiceData({
        name: singleSubService.name || "",
        serviceId: singleSubService.serviceId ? String(singleSubService.serviceId) : "", // ✅ Ensure string
      });
    }
  }, [singleSubService, id]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSubServiceData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
  const newErr = {};

  const nameRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;

  // ✅ name Validation
  if (!SubServiceData.name.trim())
    newErr.name = "⚠️ Please enter the name";
  else if (!nameRegex.test(SubServiceData.name))
    newErr.name = "⚠️ name must be at least 3 characters (letters, numbers, . , ' - allowed)";

    if (!SubServiceData.serviceId.trim())
    newErr.serviceId = "⚠️ Please enter Service";

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};


  const handleSubmit = (e) => {
    e.preventDefault();
if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    const payload = {
      ...SubServiceData,
      serviceId: Number(SubServiceData.serviceId), // ✅ Convert back to number for API
    };

    if (id) {
      dispatch(updateSubService({ id, formData: payload }))
        .unwrap()
        .then(() => {
          toast.success("✅ SubService updated successfully!");
          navigate("/sub-services-list");
        })
        .catch((err) => toast.error(err));
    } else {
      dispatch(createSubService(payload))
        .unwrap()
        .then(() => {
          toast.success("✅ SubService added successfully!");
          navigate("/sub-services-list");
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
            {id ? "✏️ Edit Sub Service" : "➕ Add Sub Service"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Sub Service Name"
              name="name"
              value={SubServiceData.name}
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
              label="Select Service"
              name="serviceId"
              value={SubServiceData.serviceId}
              onChange={handleChange}
              margin="normal"
                    sx={ ButtonFieldStyles}
                 error={!!errors.serviceId}
              helperText={errors.serviceId}
            >
              {activeServiceList.length > 0 ? (
                activeServiceList.map((Service) => (
                  <MenuItem key={Service.id} value={String(Service.id)}>
                    {Service.name}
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
                onClick={() => navigate("/sub-services-list")}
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

export default SubServiceForm;

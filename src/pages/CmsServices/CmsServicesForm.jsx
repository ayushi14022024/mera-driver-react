import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  Stack,
  MenuItem,
  InputLabel,
} from '@mui/material';
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useDispatch, useSelector } from "react-redux";
import {
  createCmsService,
  getCmsServiceById,
  updateCmsService,
} from "../../redux/slices/CmsServiceSlice.js";

const CmsServicesForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
 const [errors, setErrors] = useState({});
   const { id } = useParams();
  const [previewImage, setPreviewImage] = useState(null);
  const [CmsServicesData, setCmsServicesData] = useState({
   name: '',
    image: null,
    details:"",
    status: 'active',
  });

  useEffect(() => {
    if (id) {
      dispatch(getCmsServiceById(id))
        .unwrap()
        .then((res) => {
        
          const data = res?.data || res; 
          setCmsServicesData({
            name: data.name || "",
            details: data.details || "",
            image: null,
            status: data.status || "active",
          });
  
          if (data.image) {
           setPreviewImage(data.image);
          }
        })
        .catch((err) => console.error("Error fetching Blogs:", err));
    }
  }, [id, dispatch]);


  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files.length > 0) {
      setCmsServicesData((prev) => ({ ...prev, image: files[0] }));
      setPreviewImage(URL.createObjectURL(files[0]));
      
    } else {
      setCmsServicesData((prev) => ({ ...prev, [name]: value }));
    }
     setErrors((prev) => ({ ...prev, [name]: "" }));
  };
  
const validateForm = () => {
  const newErr = {};

  const nameRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;

  // ✅ name Validation
  if (!CmsServicesData.name.trim())
    newErr.name = "⚠️ Please enter the Cms Service name";
  else if (!nameRegex.test(CmsServicesData.name))
    newErr.name = "⚠️ name must be at least 3 characters (letters, numbers, . , ' - allowed)";

  // ✅ Image Required Validation (only Add mode)
  if (!id && !CmsServicesData.image)
    newErr.image = "⚠️ Please upload a Cms Service image (JPG / PNG required)";

  // ✅ Blog Details (Editor content)
  if (!CmsServicesData.details || CmsServicesData.details.trim() === "" || CmsServicesData.details === "<p><br></p>")
    newErr.details = "⚠️ Cms Service content/details are required";

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};


  const handleDetailsChange = (value) => {
    setCmsServicesData((prev) => ({
      ...prev,
      details: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
 if (!validateForm()) return toast.warn("⚠️ Please fix errors!");


    // prepare FormData for backend
    const formData = new FormData();
    Object.entries(CmsServicesData).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    if (id) {
      dispatch(updateCmsService({ id, formData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Cms Service updated successfully!");
          navigate("/cms-service-list");
        })
        .catch((err) => toast.error(err));
    } else {
      for (let [key, value] of formData.entries()) {
  console.log(key, value);
}

      dispatch(createCmsService(formData))
        .unwrap()
        .then(() => {
          toast.success("✅ Cms Service added successfully!");
          navigate("/cms-service-list");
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
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        minHeight: '100vh',
        backgroundColor: '#f5f7fa',
        py: 6,
      }}
    >
      <ToastContainer position="top-right" autoClose={2000} />
      <Card sx={{ width: 450, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography
            variant="h5"
            sx={{ fontWeight: 'bold', color: '#1976d2', mb: 3 }}
            align="center"
          >
            Add Services
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={CmsServicesData.name}
              onChange={handleChange}
              margin="normal"
                    error={!!errors.name}
              helperText={errors.name}
               sx={ textFieldStyles}
                onInput={(e) => {
                      e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                    }}
            />


  
             <Box sx={{ mt: 3 }}>
              <InputLabel sx={{ mb: 1 }}><strong>Details</strong></InputLabel>
              <ReactQuill
                theme="snow"
                value={CmsServicesData.details}
                onChange={handleDetailsChange}
                style={{ height: '100px', marginBottom: '50px' }}
              />
                {errors.details && (
                  <Typography color="error" variant="caption">
                    {errors.details}
                  </Typography>
                )}
            </Box>
            
      <Grid item xs={12} sx={{ mt: 2 }}>
        <InputLabel sx={{ mb: 1 }}>Upload Image</InputLabel>
        <Button
          variant="contained"
          component="label"
          fullWidth
          sx={ButtonFieldStyles }
        >
          Choose file
          <input
            type="file"
            accept="image/*"
            hidden
            name="image"
            onChange={handleChange}
          />
        </Button>
      
        {/* ✅ Preview */}
        {previewImage && (
          <Box sx={{ mt: 2, textAlign: "center" }}>
            <img
              src={previewImage}
              alt="Preview"
              style={{
                width: 100,
                height: 100,
                borderRadius: "12px",
                objectFit: "cover",
              }}
            />
          </Box>
        )}
      
        {/* ✅ Show error manually */}
        {errors.image && (
          <Typography color="error" variant="caption">
            {errors.image}
          </Typography>
        )}
      </Grid>

    

            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={CmsServicesData.status}
              onChange={handleChange}
              margin="normal"
               sx={ ButtonFieldStyles}
              required
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>

            <Stack direction="row" spacing={2} justifyContent="space-between" mt={3}>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => navigate('/cms-service-list')}
                sx={{ width: '48%', textTransform: 'none', borderRadius: 2 }}
              >
                Back
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                sx={{ width: '48%', textTransform: 'none', borderRadius: 2 }}
              >
                Save
              </Button>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default CmsServicesForm;

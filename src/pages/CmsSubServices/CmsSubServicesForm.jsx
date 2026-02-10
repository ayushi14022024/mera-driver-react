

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
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import ReactQuill from "react-quill";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import {
  createCmsSubService,
  getCmsSubServiceById,
  updateCmsSubService,
} from "../../redux/slices/CmsSubServiceSlice.js";
import { getAllActiveCmsService } from "../../redux/slices/CmsServiceSlice";

const CmsSubServiceForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
 const [errors, setErrors] = useState({});
  const { CmsSubService, loading } = useSelector((state) => state.CmsSubServiceSlice);
  const { activeCmsServiceList = [] } = useSelector((state) => state.CmsServiceSlice);

  const [CmsSubServiceData, setCmsSubServiceData] = useState({
    cmsserviceId:"",
       title: '',
       h1:"",
       h2:"",
    image: null,
     image_one: null,
    details:"",
       details_one:"",
    status: 'active',
  });

  const [previewImage, setPreviewImage] = useState(null);
 const [previewImageOne, setPreviewImageOne] = useState(null);
    useEffect(() => {
      dispatch(getAllActiveCmsService());
    }, [dispatch]);
  useEffect(() => {
    if (id) {
      dispatch(getCmsSubServiceById(id)).then(res=>{
      console.log(res);
      
    });;
    }
  }, [id, dispatch]);

useEffect(() => {
  if (CmsSubService && id) {
    dispatch(getCmsSubServiceById(id))
      .unwrap()
      .then((res) => {
        // Directly prefill data when API resolves
        const data = res?.data || res; // depends on your slice return
        setCmsSubServiceData({
          cmsserviceId: data.cmsserviceId ? String(data.cmsserviceId) : "",
          title: data.title || "",
          h1: data.h1 || "",
          h2: data.h2 || "",
          details: data.details || "",
            details_one: data.details_one || "",
          image: null,
            image_one: null,
          status: data.status || "active",
        });

        if (data.image) {
          console.log(data.image);
          
          setPreviewImage(data.image);
        }
          if (data.image_one) {
          console.log(data.image_one);
          
          setPreviewImageOne(data.image_one);
        }
      })
      .catch((err) => console.error("Error fetching CmsSubService:", err));
  }
}, [id, dispatch]);


  // ✅ Handle simple input
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files.length > 0) {
      setCmsSubServiceData((prev) => ({ ...prev, image: files[0] }));
      setPreviewImage(URL.createObjectURL(files[0]));
    }
      if (name === "image_one" && files.length > 0) {
      setCmsSubServiceData((prev) => ({ ...prev, image_one: files[0] }));
      setPreviewImageOne(URL.createObjectURL(files[0]));
    } else {
      setCmsSubServiceData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleDetailsChange = (value) => {
    setCmsSubServiceData((prev) => ({ ...prev, details: value }));
  };
  const handleDetailsOneChange = (value) => {
    setCmsSubServiceData((prev) => ({ ...prev, details_one: value }));
  };

  const validateForm = () => {
  const newErr = {};

  const titleRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;
  const hRegex = /^[A-Za-z0-9\s.,'-]{2,}$/;


  if (!CmsSubServiceData.cmsserviceId.trim())
    newErr.cmsserviceId = "⚠️ Please enter the Service";

  if (!CmsSubServiceData.title.trim())
    newErr.title = "⚠️ Please enter the Sub Service title";
  else if (!titleRegex.test(CmsSubServiceData.title))
    newErr.title = "⚠️ Title must be at least 3 characters (letters, numbers, . , ' - allowed)";


  if (!CmsSubServiceData.h1.trim())
    newErr.h1 = "⚠️ Please enter an h1 tag";
  else if (!hRegex.test(CmsSubServiceData.h1))
    newErr.h1 = "⚠️ h1 tag must be at least 2 characters (letters, numbers allowed)";


  if (!CmsSubServiceData.h2.trim())
    newErr.h2 = "⚠️ Please enter an h2 tag";
  else if (!hRegex.test(CmsSubServiceData.h2))
    newErr.h2 = "⚠️ h2 tag must be at least 2 characters (letters, numbers allowed)";


  if (!id && !CmsSubServiceData.image)
    newErr.image = "⚠️ Please upload a Sub Service image (JPG / PNG required)";

  if (!id && !CmsSubServiceData.image_one)
    newErr.image_one = "⚠️ Please upload a Sub Service image one (JPG / PNG required)";


  if (!CmsSubServiceData.details || CmsSubServiceData.details.trim() === "" || CmsSubServiceData.details === "<p><br></p>")
    newErr.details = "⚠️ Sub Service content/details are required";

    if (!CmsSubServiceData.details_one || CmsSubServiceData.details_one.trim() === "" || CmsSubServiceData.details_one === "<p><br></p>")
    newErr.details_one = "⚠️ Sub Service content/details are required";

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};


  // ✅ Handle submit
  const handleSubmit = (e) => {
      e.preventDefault();
   if (!validateForm()) return toast.warn("⚠️ Please fix errors!");
  

    const payload = {
      ...CmsSubServiceData,
      cmsserviceId: Number(CmsSubServiceData.cmsserviceId), // ✅ Convert back to number for API
    };
    // prepare FormData for backend
    const formData = new FormData();
    Object.entries(CmsSubServiceData).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    if (id) {
      dispatch(updateCmsSubService({ id, formData }))
        .unwrap()
        .then(() => {
          toast.success("✅ CmsSubService updated successfully!");
          navigate("/cms-sub-service-list");
        })
        .catch((err) => toast.error(err));
    } else {
      for (let [key, value] of formData.entries()) {
  console.log(key, value);
}

      dispatch(createCmsSubService(formData))
        .unwrap()
        .then(() => {
          toast.success("✅ CmsSubService added successfully!");
          navigate("/cms-sub-service-list");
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
      <Card sx={{ width: 600, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography
            variant="h5"
            sx={{ fontWeight: "bold", color: "#1976d2", mb: 3 }}
            align="center"
          >
            {id ? "✏️ Edit Cms Sub Service" : "➕ Add Cms Sub Service"}
          </Typography>

          <form onSubmit={handleSubmit}>

                <TextField
                          select
                          fullWidth
                          label="Select Service Name"
                          name="cmsserviceId"
                          value={CmsSubServiceData.cmsserviceId}
                          onChange={handleChange}
                          margin="normal"
                            sx={ ButtonFieldStyles}
                           error={!!errors.cmsserviceId}
              helperText={errors.cmsserviceId}
                        >
                          {activeCmsServiceList.length > 0 ? (
                            activeCmsServiceList.map((service) => (
                              <MenuItem key={service.id} value={String(service.id)}>
                                {service.name}
                              </MenuItem>
                            ))
                          ) : (
                            <MenuItem disabled>No services available</MenuItem>
                          )}
                        </TextField>

            <TextField
              fullWidth
              label="Title"
              name="title"
              value={CmsSubServiceData.title}
              onChange={handleChange}
              margin="normal"
                sx={ textFieldStyles}
                error={!!errors.title}
              helperText={errors.title}
            />
    <TextField
              fullWidth
              label="h1"
              name="h1"
              value={CmsSubServiceData.h1}
              onChange={handleChange}
              margin="normal"
                 sx={ textFieldStyles}
              error={!!errors.h1}
              helperText={errors.h1}
            />
                <TextField
              fullWidth
              label="h2"
              name="h2"
              value={CmsSubServiceData.h2}
              onChange={handleChange}
              margin="normal"
                 sx={ textFieldStyles}
          error={!!errors.h2}
              helperText={errors.h2}
            />

            <Grid item xs={12} sx={{ mt: 2 }}>
              <InputLabel sx={{ mb: 1 }}>Upload Image</InputLabel>
              <Button
                variant="contained"
                component="label"
                fullWidth
                 sx={ ButtonFieldStyles}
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
              {previewImage && (
                <Box sx={{ mt: 2, textAlign: "center" }}>
                  <img
                    src={previewImage}
                    alt="Preview"
                    style={{
                      width: 100,
                      height: 100,
                      borderRadius: "50%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              )}
                {errors.image && (
                  <Typography color="error" variant="caption">
                    {errors.image}
                  </Typography>
                )}
            </Grid>
 <Grid item xs={12} sx={{ mt: 2 }}>
              <InputLabel sx={{ mb: 1 }}>Upload Image One</InputLabel>
              <Button
                variant="contained"
                component="label"
                fullWidth
                sx={ ButtonFieldStyles}
              >
                Choose file
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  name="image_one"
                  onChange={handleChange}
                />
              </Button>
              {previewImageOne && (
                <Box sx={{ mt: 2, textAlign: "center" }}>
                  <img
                    src={previewImageOne}
                    alt="Preview"
                    style={{
                      width: 100,
                      height: 100,
                      borderRadius: "50%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              )}
                {errors.image_one && (
                  <Typography color="error" variant="caption">
                    {errors.image_one}
                  </Typography>
                )}
            </Grid>

            <Box sx={{ mt: 3 }}>
              <InputLabel sx={{ mb: 1 }}>Details</InputLabel>
              <ReactQuill
                theme="snow"
                value={CmsSubServiceData.details}
                onChange={handleDetailsChange}
                style={{ height: "120px", marginBottom: "50px" }}
              />
                {errors.details && (
                  <Typography color="error" variant="caption">
                    {errors.details}
                  </Typography>
                )}
            </Box>
   <Box sx={{ mt: 3 }}>
              <InputLabel sx={{ mb: 1 }}>Details One</InputLabel>
              <ReactQuill
                theme="snow"
                value={CmsSubServiceData.details_one}
                onChange={handleDetailsOneChange}
                style={{ height: "120px", marginBottom: "50px" }}
              />
                {errors.details_one && (
                  <Typography color="error" variant="caption">
                    {errors.details_one}
                  </Typography>
                )}
            </Box>
            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={CmsSubServiceData.status}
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
                onClick={() => navigate("/cms-sub-service-list")}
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

export default CmsSubServiceForm;

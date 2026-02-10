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
  createTestimonial,
  getTestimonialById,
  updateTestimonial,
} from "../../redux/slices/TestimonialSlice.js";

const TestimonialForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
 const [errors, setErrors] = useState({});
  const { Testimonial, loading } = useSelector((state) => state.TestimonialSlice);

  const [TestimonialData, setTestimonialData] = useState({
    name: "",
    designation: "",
    location: "",
    review_link: "",
    meta_tags: "",
    profile_pic: null,
    meta_description: "",
    details: "",
    status: "active",
  });

  const [previewImage, setPreviewImage] = useState(null);

  // ✅ Fetch for edit
  useEffect(() => {
    if (id) {
      dispatch(getTestimonialById(id));
    }
  }, [id, dispatch]);

  // ✅ Prefill for edit
// ✅ Fetch data when editing
useEffect(() => {
  if (id) {
    dispatch(getTestimonialById(id))
      .unwrap()
      .then((res) => {
        // Directly prefill data when API resolves
        const data = res?.data || res; // depends on your slice return
        setTestimonialData({
          name: data.name || "",
          designation: data.designation || "",
          location: data.location || "",
          review_link: data.review_link || "",
          meta_tags: data.meta_tags || "",
          meta_description: data.meta_description || "",
          details: data.details || "",
          profile_pic: null,
          status: data.status || "active",
        });

        if (data.profile_pic) {
          console.log(data.profile_pic);
          
          setPreviewImage(data.profile_pic);
        }
      })
      .catch((err) => console.error("Error fetching testimonial:", err));
  }
}, [id, dispatch]);


  // ✅ Handle simple input
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profile_pic" && files.length > 0) {
      setTestimonialData((prev) => ({ ...prev, profile_pic: files[0] }));
      setPreviewImage(URL.createObjectURL(files[0]));
    } else {
      setTestimonialData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // ✅ Handle ReactQuill changes
  const handleMetaChange = (value) => {
    setTestimonialData((prev) => ({ ...prev, meta_description: value }));
  };
  const handleDetailsChange = (value) => {
    setTestimonialData((prev) => ({ ...prev, details: value }));
  };
  const validateForm = () => {
  const newErr = {};

  const nameRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;
 const hRegex = /^[A-Za-z0-9\s.,'-]{2,}$/;
  const urlRegex = /^(https?:\/\/)?([\w\-])+\.{1}[a-zA-Z]{2,}.*$/;

  // ✅ name Validation
  if (!TestimonialData.name.trim())
    newErr.name = "⚠️ Please enter the name";
  else if (!nameRegex.test(TestimonialData.name))
    newErr.name = "⚠️ name must be at least 3 characters (letters, numbers, . , ' - allowed)";

    if (!TestimonialData.designation.trim())
    newErr.designation = "⚠️ Please enter Designation";

     if (!TestimonialData.location.trim())
    newErr.location = "⚠️ Please enter Location";

        if (!TestimonialData.review_link)
      newErr.review_link = "Review link is required";
    else if (!urlRegex.test(TestimonialData.review_link))
      newErr.review_link = "Enter a valid Review Link (https://review.com/...)";

      if (!TestimonialData.meta_tags.trim())
    newErr.meta_tags = "⚠️ Please enter an Meta tag";
  else if (!hRegex.test(TestimonialData.meta_tags))
    newErr.meta_tags = "⚠️ Meta tag must be at least 2 characters (letters, numbers allowed)";


   if (!TestimonialData.meta_description.trim())
    newErr.meta_description = "⚠️ Meta description is required";
  else if (TestimonialData.meta_description.length < 10)
    newErr.meta_description = "⚠️ Meta description must be minimum 10 characters long";

  if (!TestimonialData.details || TestimonialData.details.trim() === "" || TestimonialData.details === "<p><br></p>")
    newErr.details = "⚠️ Testimonial content/details are required";

   if (!id && !TestimonialData.profile_pic)
    newErr.profile_pic = "⚠️ Please upload a Profile Pic (JPG / PNG required)";

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};

  const handleSubmit = (e) => {
    e.preventDefault();
if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    // prepare FormData for backend
    const formData = new FormData();
    Object.entries(TestimonialData).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    if (id) {
      dispatch(updateTestimonial({ id, formData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Testimonial updated successfully!");
          navigate("/testimonial-list");
        })
        .catch((err) => toast.error(err));
    } else {
      for (let [key, value] of formData.entries()) {
  console.log(key, value);
}

      dispatch(createTestimonial(formData))
        .unwrap()
        .then(() => {
          toast.success("✅ Testimonial added successfully!");
          navigate("/testimonial-list");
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
            {id ? "✏️ Edit Testimonial" : "➕ Add Testimonial"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={TestimonialData.name}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                 error={!!errors.name}
              helperText={errors.name}
            />

            <TextField
              fullWidth
              label="Designation"
              name="designation"
              value={TestimonialData.designation}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                 error={!!errors.designation}
              helperText={errors.designation}
            />

            <TextField
              fullWidth
              label="Location"
              name="location"
              value={TestimonialData.location}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                 error={!!errors.location}
              helperText={errors.location}
            />

            <TextField
              fullWidth
              label="Review Link"
              name="review_link"
              value={TestimonialData.review_link}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                 error={!!errors.review_link}
              helperText={errors.review_link}
            />

            <TextField
              fullWidth
              label="Meta Tag"
              name="meta_tags"
              value={TestimonialData.meta_tags}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                 error={!!errors.meta_tags}
              helperText={errors.meta_tags}
            />

            <Grid item xs={12} sx={{ mt: 2 }}>
              <InputLabel sx={{ mb: 1 }}>Upload Profile Picture</InputLabel>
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
                  name="profile_pic"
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

               {errors.profile_pic && (
                  <Typography color="error" variant="caption">
                    {errors.profile_pic}
                  </Typography>
                )}
            </Grid>

            <Box sx={{ mt: 3 }}>
              <InputLabel sx={{ mb: 1 }}>Meta Description</InputLabel>
              <ReactQuill
                theme="snow"
                value={TestimonialData.meta_description}
                onChange={handleMetaChange}
                style={{ height: "120px", marginBottom: "50px" }}
              />
               {errors.meta_description && (
                  <Typography color="error" variant="caption">
                    {errors.meta_description}
                  </Typography>
                )}
            </Box>

            <Box sx={{ mt: 3 }}>
              <InputLabel sx={{ mb: 1 }}>Details</InputLabel>
              <ReactQuill
                theme="snow"
                value={TestimonialData.details}
                onChange={handleDetailsChange}
                style={{ height: "120px", marginBottom: "50px" }}
              />
               {errors.details && (
                  <Typography color="error" variant="caption">
                    {errors.details}
                  </Typography>
                )}
            </Box>

            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={TestimonialData.status}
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
                onClick={() => navigate("/testimonial-list")}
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

export default TestimonialForm;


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
  createBlogs,
  getBlogsById,
  updateBlogs,
} from "../../redux/slices/BlogsSlice.js";

const BlogsForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
 const [errors, setErrors] = useState({});
  const { Blogs, loading } = useSelector((state) => state.BlogsSlice);

  const [BlogsData, setBlogsData] = useState({
       title: '',
    alt_tag: '',
    meta_tags: '',
    image: null,
    meta_description: '',
    details:"",
    status: 'active',
  });

  const [previewImage, setPreviewImage] = useState(null);

  // useEffect(() => {
  //   if (id) {
  //     dispatch(getBlogsById(id));
  //   }
  // }, [id, dispatch]);


useEffect(() => {
  if (id) {
    dispatch(getBlogsById(id))
      .unwrap()
      .then((res) => {
        // Directly prefill data when API resolves
        const data = res?.data || res; // depends on your slice return
        setBlogsData({
          title: data.title || "",
          alt_tag: data.alt_tag || "",
          meta_tags: data.meta_tags || "",
          meta_description: data.meta_description || "",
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


  // ✅ Handle simple input
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files.length > 0) {
      setBlogsData((prev) => ({ ...prev, image: files[0] }));
      setPreviewImage(URL.createObjectURL(files[0]));
      
    } else {
      setBlogsData((prev) => ({ ...prev, [name]: value }));
    }
     setErrors((prev) => ({ ...prev, [name]: "" }));
  };

const validateForm = () => {
  const newErr = {};

  const titleRegex = /^[A-Za-z0-9\s.,'-]{3,}$/;
  const altTagRegex = /^[A-Za-z0-9\s.,'-]{2,}$/;

  // ✅ Title Validation
  if (!BlogsData.title.trim())
    newErr.title = "⚠️ Please enter the blog title";
  else if (!titleRegex.test(BlogsData.title))
    newErr.title = "⚠️ Title must be at least 3 characters (letters, numbers, . , ' - allowed)";

  // ✅ ALT Tag Validation
  if (!BlogsData.alt_tag.trim())
    newErr.alt_tag = "⚠️ Please enter an ALT tag";
  else if (!altTagRegex.test(BlogsData.alt_tag))
    newErr.alt_tag = "⚠️ ALT tag must be at least 2 characters (letters, numbers allowed)";

  // ✅ Meta Tags Validation
  if (!BlogsData.meta_tags.trim())
    newErr.meta_tags = "⚠️ Please provide meta keywords/tags";

  // ✅ Meta Description Validation
  if (!BlogsData.meta_description.trim())
    newErr.meta_description = "⚠️ Meta description is required";
  else if (BlogsData.meta_description.length < 10)
    newErr.meta_description = "⚠️ Meta description must be minimum 10 characters long";

  // ✅ Image Required Validation (only Add mode)
  if (!id && !BlogsData.image)
    newErr.image = "⚠️ Please upload a blog image (JPG / PNG required)";

  // ✅ Blog Details (Editor content)
  if (!BlogsData.details || BlogsData.details.trim() === "" || BlogsData.details === "<p><br></p>")
    newErr.details = "⚠️ Blog content/details are required";

  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};


  // ✅ Handle ReactQuill changes
  const handleMetaChange = (value) => {
    setBlogsData((prev) => ({ ...prev, meta_description: value }));
  };
  const handleDetailsChange = (value) => {
    setBlogsData((prev) => ({ ...prev, details: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
 if (!validateForm()) return toast.warn("⚠️ Please fix errors!");


    // prepare FormData for backend
    const formData = new FormData();
    Object.entries(BlogsData).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    if (id) {
      dispatch(updateBlogs({ id, formData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Blogs updated successfully!");
          navigate("/blogs-list");
        })
        .catch((err) => toast.error(err));
    } else {
      for (let [key, value] of formData.entries()) {
  console.log(key, value);
}

      dispatch(createBlogs(formData))
        .unwrap()
        .then(() => {
          toast.success("✅ Blogs added successfully!");
          navigate("/blogs-list");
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
            {id ? "✏️ Edit Blogs" : "➕ Add Blogs"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Title"
              name="title"
              value={BlogsData.title}
              onChange={handleChange}
              margin="normal"
                error={!!errors.title}
              helperText={errors.title}
               sx={ textFieldStyles}
            />

            <TextField
              fullWidth
              label="Alt Tag"
              name="alt_tag"
              value={BlogsData.alt_tag}
              onChange={handleChange}
              margin="normal"
                error={!!errors.alt_tag}
              helperText={errors.alt_tag}
               sx={ textFieldStyles}
            />

            <TextField
              fullWidth
              label="Meta Tags"
              name="meta_tags"
              value={BlogsData.meta_tags}
              onChange={handleChange}
              margin="normal"
                error={!!errors.meta_tags}
              helperText={errors.meta_tags}
               sx={ textFieldStyles}
            />

         {/* ✅ Image Upload */}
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


{/* ✅ Meta Description */}
<Box sx={{ mt: 3 }}>
  <InputLabel sx={{ mb: 1 }}>Meta Description</InputLabel>
  <ReactQuill
    theme="snow"
    value={BlogsData.meta_description}
    onChange={handleMetaChange}
    style={{ height: "120px", marginBottom: "10px" }}
  />
  {errors.meta_description && (
    <Typography color="error" variant="caption">
      {errors.meta_description}
    </Typography>
  )}
</Box>


{/* ✅ Details */}
<Box sx={{ mt: 3 }}>
  <InputLabel sx={{ mb: 1 }}>Details</InputLabel>
  <ReactQuill
    theme="snow"
    value={BlogsData.details}
    onChange={handleDetailsChange}
    style={{ height: "120px", marginBottom: "10px" }}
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
              value={BlogsData.status}
              onChange={handleChange}
              margin="normal"
               sx={{ ...ButtonFieldStyles, mt: "50px" }}
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>

            <Stack direction="row" spacing={2} justifyContent="space-between" mt={3}>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => navigate("/blogs-list")}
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

export default BlogsForm;

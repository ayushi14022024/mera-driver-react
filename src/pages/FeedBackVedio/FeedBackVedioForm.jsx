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
  createFeedBackVedio,
  getFeedBackVedioById,
  updateFeedBackVedio,
} from "../../redux/slices/FeedBackVedioSlice.js"; // ✅ make sure you have this slice

const FeedBackVedioForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); // ✅ Edit mode if ID exists
 const [errors, setErrors] = useState({});
  const { singleFeedBackVedio, loading } = useSelector(
    (state) => state.FeedBackVedioSlice
  );

  const [FeedBackVedioData, setFeedBackVedioData] = useState({
    category: "",
      youTubeLink: "",
        metaTag: "",
          metaDescription: "",
    status: "active",
  });

  // ✅ Fetch Feed Back Vedio data when editing
  useEffect(() => {
    if (id) {
      dispatch(getFeedBackVedioById(id)).then(res=>{
        console.log(res);
        
      });
    }
  }, [id, dispatch]);

  // ✅ Prefill when data is available
  useEffect(() => {
    if (id && singleFeedBackVedio && Object.keys(singleFeedBackVedio).length > 0) {
      setFeedBackVedioData({
        category: singleFeedBackVedio.category || "",
          youTubeLink: singleFeedBackVedio.youTubeLink || "",
            metaTag: singleFeedBackVedio.metaTag || "",
              metaDescription: singleFeedBackVedio.metaDescription || "",
        status: singleFeedBackVedio.status || "active",
      });
    }
  }, [id, singleFeedBackVedio]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFeedBackVedioData((prev) => ({ ...prev, [name]: value }));
  };

  
const validateForm = () => {
  const newErr = {};

  const altTagRegex = /^[A-Za-z0-9\s.,'-]{2,}$/;
 const urlRegex = /^(https?:\/\/)?([\w\-])+\.{1}[a-zA-Z]{2,}.*$/;


  // ✅ category Validation
  if (!FeedBackVedioData.category.trim())
    newErr.category = "⚠️ Please enter the category";
 
  // ✅ Meta Tags Validation
  if (!FeedBackVedioData.metaTag.trim())
    newErr.metaTag = "⚠️ Please provide meta keywords/tags";

  // ✅ Meta Description Validation
  if (!FeedBackVedioData.metaDescription.trim())
    newErr.metaDescription = "⚠️ Meta description is required";
  else if (FeedBackVedioData.metaDescription.length < 10)
    newErr.metaDescription = "⚠️ Meta description must be minimum 10 characters long";

     if (!FeedBackVedioData.youTubeLink)
      newErr.youTubeLink = "YouTube link is required";
    else if (!urlRegex.test(FeedBackVedioData.youTubeLink))
      newErr.youTubeLink = "Enter a valid YouTube URL (https://utube.com/...)";

 
  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};


  const handleSubmit = (e) => {
    e.preventDefault();
 if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    if (id) {
      // 🔄 Update
      dispatch(updateFeedBackVedio({ id, formData: FeedBackVedioData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Feed Back Vedio updated successfully!");
          navigate("/feed-back-vedio-list");
        })
        .catch((err) => toast.error(err));
    } else {
      // ➕ Create
      dispatch(createFeedBackVedio(FeedBackVedioData))
        .unwrap()
        .then(() => {
          toast.success("✅ Feed Back Vedio added successfully!");
          navigate("/feed-back-vedio-list");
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
            {id ? "✏️ Edit Feed Back Vedio" : "➕ Add Feed Back Vedio"}
          </Typography>

          <form onSubmit={handleSubmit}>
              <TextField
              select
              fullWidth
              label="Category"
              name="category"
              value={FeedBackVedioData.category}
              onChange={handleChange}
              margin="normal"
                    sx={ ButtonFieldStyles}
                error={!!errors.category}
              helperText={errors.category}
            >
              <MenuItem value="Students">Students</MenuItem>
              <MenuItem value="Recruitment Partners">Recruitment Partners</MenuItem>
               <MenuItem value="Partner Institution">Partner Institution</MenuItem>
            </TextField>

            <TextField
              fullWidth
              label="YouTube Link"
              name="youTubeLink"
              value={FeedBackVedioData.youTubeLink}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                error={!!errors.youTubeLink}
              helperText={errors.youTubeLink}
            />
   <TextField
              fullWidth
              label="Meta Tag"
              name="metaTag"
              value={FeedBackVedioData.metaTag}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                error={!!errors.metaTag}
              helperText={errors.metaTag}
            />

             <TextField
              fullWidth
              label="Meta Description"
              name="metaDescription"
              value={FeedBackVedioData.metaDescription}
              onChange={handleChange}
              margin="normal"
              multiline
              minRows={4}        // ✅ shows 4 lines initially
              maxRows={10}       // ✅ allows expansion up to 10 lines
              variant="outlined"
                    sx={ textFieldStyles}
                      error={!!errors.metaDescription}
              helperText={errors.metaDescription}
            />
            


            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={FeedBackVedioData.status}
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
                onClick={() => navigate("/feed-back-vedio-list")}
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

export default FeedBackVedioForm;

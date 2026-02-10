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
  createInstagram,
  getInstagramById,
  updateInstagram,
} from "../../redux/slices/InstagramSlice.js"; // ✅ make sure you have this slice

const InstagramForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); // ✅ Edit mode if ID exists
   const [errors, setErrors] = useState({});
  const { singleInstagram, loading } = useSelector(
    (state) => state.InstagramSlice
  );

  const [InstagramData, setInstagramData] = useState({
    url: "",
    status: "active",
  });

  // ✅ Fetch Instagram data when editing
  useEffect(() => {
    if (id) {
      dispatch(getInstagramById(id)).then(res=>{
        console.log(res);
        
      });
    }
  }, [id, dispatch]);

  // ✅ Prefill when data is available
  useEffect(() => {
    if (id && singleInstagram && Object.keys(singleInstagram).length > 0) {
      setInstagramData({
        url: singleInstagram.url || "",
        status: singleInstagram.status || "active",
      });
    }
  }, [id, singleInstagram]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInstagramData((prev) => ({ ...prev, [name]: value }));
  };

const validateForm = () => {
  const newErr = {};

 const urlRegex = /^(https?:\/\/)?([\w\-])+\.{1}[a-zA-Z]{2,}.*$/;

     if (!InstagramData.url)
      newErr.url = "Instagram URL is required";
    else if (!urlRegex.test(InstagramData.url))
      newErr.url = "Enter a valid Instagram URL (https://instagram.com/...)";

 
  setErrors(newErr);
  return Object.keys(newErr).length === 0;
};

  const handleSubmit = (e) => {
    e.preventDefault();
  if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    if (id) {
      // 🔄 Update
      dispatch(updateInstagram({ id, formData: InstagramData }))
        .unwrap()
        .then(() => {
          toast.success("✅ Instagram updated successfully!");
          navigate("/instagram-list");
        })
        .catch((err) => toast.error(err));
    } else {
      // ➕ Create
      dispatch(createInstagram(InstagramData))
        .unwrap()
        .then(() => {
          toast.success("✅ Instagram added successfully!");
          navigate("/instagram-list");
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
            {id ? "✏️ Edit Instagram" : "➕ Add Instagram"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Instagram Url"
              name="url"
              value={InstagramData.url}
              onChange={handleChange}
              margin="normal"
                    sx={ textFieldStyles}
                error={!!errors.url}
              helperText={errors.url}
            />

            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={InstagramData.status}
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
                onClick={() => navigate("/instagram-list")}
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

export default InstagramForm;

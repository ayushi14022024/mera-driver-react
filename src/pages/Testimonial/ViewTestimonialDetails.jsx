import React, { useEffect } from "react";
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
    CircularProgress,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import ReactQuill from "react-quill";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import { getTestimonialById } from "../../redux/slices/TestimonialSlice.js";

const TestimonialViewForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();

    const { singleTestimonial, loading } = useSelector(
        (state) => state.TestimonialSlice
    );

    // ✅ Fetch Data
    useEffect(() => {
        if (id) {
            dispatch(getTestimonialById(id));
        }
    }, [id, dispatch]);

    // const textFieldStyles = {
    //     "& .MuiInputBase-input.Mui-disabled": {
    //         WebkitTextFillColor: "#000",
    //     },
    //     "& .MuiInputLabel-root": {
    //         color: "#000 !important",
    //     },
    // };


       const textFieldStyles = {
     "& .MuiInputBase-input.Mui-disabled": {
            WebkitTextFillColor: "#000",
        },
        "& .MuiInputLabel-root": {
            color: "#000 !important",
        },
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
      // height: 48,
    },
    "& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline": {
      borderRadius: "12px",
    },
  };
  const ButtonFieldStyles = {
    width: "200px",
    mt: "1px",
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
                minHeight: "100vh",
                backgroundColor: "#f5f7fa",
                py: 6,
            }}
        >
            <ToastContainer position="top-right" autoClose={2000} />

            {loading ? (
                <CircularProgress size={50} sx={{ mt: 5 }} />
            ) : (
                <Card sx={{ width: 600, borderRadius: 3, boxShadow: 4 }}>
                    <CardContent>
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: "bold", color: "#1976d2", mb: 3 }}
                            align="center"
                        >
                            View Testimonial
                        </Typography>

                        <TextField
                            fullWidth
                            label="Name"
                            value={singleTestimonial?.name || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        />


                        <TextField
                            fullWidth
                            label="Designation"
                            value={singleTestimonial?.designation || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        />

                        <TextField
                            fullWidth
                            label="Location"
                            value={singleTestimonial?.location || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        />

                        <TextField
                            fullWidth
                            label="Review Link"
                            value={singleTestimonial?.review_link || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        />

                        <TextField
                            fullWidth
                            label="Meta Tag"
                            value={singleTestimonial?.meta_tags || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        />

                        {/* Profile Pic */}
                        <Grid item xs={12} sx={{ mt: 2 }}>
                            <InputLabel sx={{ mb: 1 }}>Profile Picture</InputLabel>
                            <Box sx={{ mt: 2, textAlign: "center" }}>
                                <img
                                    src={singleTestimonial?.profile_pic || ""}
                                    alt="Profile"
                                    style={{
                                        width: 100,
                                        height: 100,
                                        borderRadius: "50%",
                                        objectFit: "cover",
                                        border: "2px solid #ddd",
                                    }}
                                />
                            </Box>
                        </Grid>

                        {/* Meta Description */}
                        <Box sx={{ mt: 3 }}>
                            <InputLabel sx={{ mb: 1 }}>Meta Description</InputLabel>
                            <ReactQuill
                                theme="snow"
                                value={singleTestimonial?.meta_description || ""}
                                readOnly={true}
                                modules={{ toolbar: false }}
                                style={{ backgroundColor: "#f1f1f1", minHeight: "100px" }}
                            />
                        </Box>

                        {/* Details */}
                        <Box sx={{ mt: 3 }}>
                            <InputLabel sx={{ mb: 1 }}>Details</InputLabel>
                            <ReactQuill
                                theme="snow"
                                value={singleTestimonial?.details || ""}
                                readOnly={true}
                                modules={{ toolbar: false }}
                                style={{ backgroundColor: "#f1f1f1", minHeight: "100px" }}
                            />
                        </Box>

                        <TextField
                            select
                            fullWidth
                            label="Status"
                            value={singleTestimonial?.status || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        >
                            <MenuItem value="active">Active</MenuItem>
                            <MenuItem value="inactive">Inactive</MenuItem>
                        </TextField>

                        <Stack direction="row" spacing={2} justifyContent="center" mt={3}>
                            <Button
                                variant="outlined"
                                color="primary"
                                onClick={() => navigate("/testimonial-list")}
                                sx={{ width: "50%", textTransform: "none", borderRadius: 2 }}
                            >
                                Back
                            </Button>
                        </Stack>
                    </CardContent>
                </Card>
            )}
        </Box>
    );
};

export default TestimonialViewForm;

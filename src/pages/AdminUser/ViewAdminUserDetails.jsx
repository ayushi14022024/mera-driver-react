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
import { getAdminUserById } from "../../redux/slices/AdminUserSlice.js";

const AdminUserViewForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();

    const { singleAdminUser, loading } = useSelector(
        (state) => state.AdminUserSlice
    );

    // ✅ Fetch Data
    useEffect(() => {
        if (id) {
            dispatch(getAdminUserById(id)).then(res=>{
                console.log(res);
                
            });
        }
    }, [id, dispatch]);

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
                            View Profile
                        </Typography>

                        <TextField
                            fullWidth
                            label="Name"
                            value={singleAdminUser?.name || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        />


                        <TextField
                            fullWidth
                            label="Email"
                            value={singleAdminUser?.email || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        />

                        <TextField
                            fullWidth
                            label="Phone Number"
                            value={singleAdminUser?.phone_number || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        />

 {/* <TextField
                            fullWidth
                            label="Password"
                            value={singleAdminUser?.password || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        /> */}

 <TextField
                            fullWidth
                            label="Role"
                            value={singleAdminUser?.rolepermission.role.name || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        />

                        <TextField
                            select
                            fullWidth
                            label="Status"
                            value={singleAdminUser?.status || ""}
                            margin="normal"
                            sx={textFieldStyles}
                            disabled
                        >
                            <MenuItem value="active">Active</MenuItem>
                            <MenuItem value="inactive">Inactive</MenuItem>
                        </TextField>

                        <Stack direction="row" spacing={2} justifyContent="center" mt={3}>
                            {/* <Button
                                variant="outlined"
                                color="primary"
                                onClick={() => navigate("/admin-user-list")}
                                sx={{ width: "50%", textTransform: "none", borderRadius: 2 }}
                            >
                                Back
                            </Button> */}
                        </Stack>
                    </CardContent>
                </Card>
            )}
        </Box>
    );
};

export default AdminUserViewForm;

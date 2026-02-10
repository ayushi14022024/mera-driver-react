

import React, { useState } from 'react';
import { useDispatch } from "react-redux";
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  CircularProgress,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { useFormik } from 'formik';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { loginAdminUser } from "../redux/slices/AdminUserSlice.js";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const redirectBasedOnRole = (roleId) => {
    switch (roleId) {
      case 1:
        navigate('/dashboard');
        break;
    
      default:
          //  navigate('/enroller-dashboard');
//         break;
//       case '3':
//         navigate('/trainer-dashboard');
//         break;
//       case '4':
//         navigate('/assessor-dashboard');
//         break;
//       default:
//         navigate('/dashboard');
        navigate('/dashboard');
    }
  };


  const formik = useFormik({
    initialValues: {
      loginID: '',
      password: '',
    },
    validate: (values) => {
      let errors = {};
      if (!values.loginID.trim()) {
        errors.loginID = "Enter phone or email";
      }
      if (!values.password.trim()) {
        errors.password = "Password required";
      }
      return errors;
    },

onSubmit: async (values) => {
  setIsLoading(true);

  const loginPayload = {
    email: values.loginID.includes("@") ? values.loginID.trim() : null,
    phone_number: !values.loginID.includes("@") ? values.loginID.trim() : null,
    password: values.password.trim(),
  };

  try {
    const response = await dispatch(loginAdminUser(loginPayload)).unwrap();
    const data = response.data;

    if (!data) throw new Error("Invalid response");

    const roleInfo = data.rolepermission?.role;
    const roleId = roleInfo?.id;
    const roleName = roleInfo?.name;

    // ✅ Save previous login only if a user was logged in
    if (localStorage.getItem("userId")) {
      const currentUser = {
        userId: localStorage.getItem("userId"),
        roleId: localStorage.getItem("roleId"),
        roleName: localStorage.getItem("roleName"),
        userName: localStorage.getItem("userName"),
        email: localStorage.getItem("email"),
        phone_number: localStorage.getItem("phone_number"),
        permissions: localStorage.getItem("permissions"),
        lastLogin: localStorage.getItem("lastLogin"),
         token: localStorage.getItem("token"),
      };

      localStorage.setItem("originalUser", JSON.stringify(currentUser));
    }

    // ✅ Now store new login details
    localStorage.setItem("userId", data.id);
    localStorage.setItem("roleId", roleId);
    localStorage.setItem("roleName", roleName);
    localStorage.setItem("userName", data.name);
    localStorage.setItem("email", data.email);
    localStorage.setItem("phone_number", data.phone_number);
    localStorage.setItem("lastLogin", data.updatedAt);
    localStorage.setItem("permissions", JSON.stringify(data.rolepermission.permissions));
    localStorage.setItem("token", data.token);


    toast.success("✅ Login Successful");
    redirectBasedOnRole(roleId);

  } catch (error) {
    toast.error(error?.message || "Login Failed");
  } finally {
    setIsLoading(false);
  }
}

  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#dfe9f3"
      }}
    >
      <Paper elevation={3} sx={{ p: 4, width: 350, borderRadius: 2 }}>
        <Typography variant="h5" fontWeight={700} align="center" mb={1}>
          Login
        </Typography>

        <form onSubmit={formik.handleSubmit}>
          <TextField
            label="Email or Phone"
            fullWidth
            margin="normal"
            name="loginID"
            value={formik.values.loginID}
            onChange={formik.handleChange}
            error={formik.touched.loginID && Boolean(formik.errors.loginID)}
            helperText={formik.touched.loginID && formik.errors.loginID}
          />

          <TextField
            label="Password"
            name="password"
            fullWidth
            margin="normal"
            autoComplete="off"
            type={showPassword ? "text" : "password"}
            value={formik.values.password}
            onChange={formik.handleChange}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            disabled={isLoading}
          >
            {isLoading ? <CircularProgress size={22} color="inherit" /> : "Login"}
          </Button>
        </form>
      </Paper>

      <ToastContainer position="top-right" autoClose={2000} />
    </Box>
  );
};

export default LoginPage;

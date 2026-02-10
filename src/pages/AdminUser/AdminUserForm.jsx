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
import {  IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import {
  getAdminUserById,
  createAdminUser,
  updateAdminUser,
} from "../../redux/slices/AdminUserSlice.js";
import { getAllActiveRolePermission } from "../../redux/slices/RolePermissionSlice.js";

const AdminUserForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
 const [showPassword, setShowPassword] = useState(false);
 const [errors, setErrors] = useState({});
  const { singleAdminUser, loading } = useSelector(
    (state) => state.AdminUserSlice
  );
  const { activeRolePermissionList = [] } = useSelector(
    (state) => state.RolePermissionSlice
  );

  const [AdminUserData, setAdminUserData] = useState({
    name: "",
    email: "",
    phone_number: "",
    password: "",
    rolepermissionId: "",
    status: "active",
  });

  // ✅ Fetch active roles
  useEffect(() => {
    dispatch(getAllActiveRolePermission());
  }, [dispatch]);

  // ✅ Load single user when editing
  useEffect(() => {
    if (id) {
      dispatch(getAdminUserById(id));
    }
  }, [id, dispatch]);

  // ✅ Populate form when editing
  useEffect(() => {
    if (singleAdminUser && id) {
      setAdminUserData({
        name: singleAdminUser.name || "",
        email: singleAdminUser.email || "",
        phone_number: singleAdminUser.phone_number || "",
        password: singleAdminUser.password || "",
        rolepermissionId: singleAdminUser.rolepermissionId ? String(singleAdminUser.rolepermissionId) : "",
        status: singleAdminUser.status || "active",
      });
    }
  }, [singleAdminUser, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdminUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

 const validateForm = () => {
    const newErr = {};
    const nameRegex = /^[A-Za-z\s.'-]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!AdminUserData.name.trim())
      newErr.name = "User name is required";
    else if (!nameRegex.test(AdminUserData.name))
      newErr.name = "Only alphabets, space, . ' - allowed";

 if (!AdminUserData.email.trim()) {
  newErr.email = "Email is required";
} 
else if (!emailRegex.test(AdminUserData.email)) {
  newErr.email = "Please enter a valid email (e.g., test@gmail.com)";
} 
else if (!AdminUserData.email.endsWith(".com")) {
  newErr.email = "Email must end with .com only";
}

    if (!AdminUserData.phone_number.trim())
      newErr.phone_number = "Phone number is required";
    else if (!phoneRegex.test(AdminUserData.phone_number))
      newErr.phone_number = "Phone number must be exactly 10 digits";


      if (!AdminUserData.password.trim())
        newErr.password = "Password is required";
      else if (AdminUserData.password.trim().length < 6)
        newErr.password = "Min 6 characters required";


    if (!AdminUserData.rolepermissionId)
      newErr.rolepermissionId = "Please select a role";

    setErrors(newErr);

    return Object.keys(newErr).length === 0;
  };

  // ✅ Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return toast.warn("⚠️ Please fix errors!");

    const payload = {
      ...AdminUserData,
      rolepermissionId: Number(AdminUserData.rolepermissionId),
      status: AdminUserData.status.toLowerCase(), // normalize
    };

    if (id) {
      dispatch(updateAdminUser({ id, formData: payload }))
        .unwrap()
        .then(() => {
          toast.success("✅ Admin user updated successfully!");
          navigate("/admin-user-list");
        })
        .catch((err) => toast.error(err || "Error updating user"));
    } else {
      dispatch(createAdminUser(payload))
        .unwrap()
        .then(() => {
          toast.success("✅ Admin user added successfully!");
          navigate("/admin-user-list");
        })
        .catch((err) => toast.error(err || "Error creating user"));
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
    <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
      <ToastContainer />
      <Card sx={{ width: 500, borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 3 }} align="center">
            {id ? "✏️ Edit Admin User" : "➕ Add Admin User"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="User Name"
              name="name"
              value={AdminUserData.name}
              onChange={handleChange}
              margin="normal"
              error={!!errors.name}
              helperText={errors.name}
              sx={ textFieldStyles}
               onInput={(e) => {
                      e.target.value = e.target.value.replace(/[^A-Za-z ]/g, ""); // only letters
                    }}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              value={AdminUserData.email}
            onChange={(e) => {
    let val = e.target.value;
      if (val.includes(".com") && val.split(".com")[1] !== "") {
      return; 
    }

    handleChange(e);
  }}
              margin="normal"
              error={!!errors.email}
              helperText={errors.email}
              sx={ textFieldStyles}
            />

            <TextField
              fullWidth
              label="Phone Number"
              name="phone_number"
              value={AdminUserData.phone_number}
              onChange={handleChange}
              margin="normal"
              error={!!errors.phone_number}
              helperText={errors.phone_number}
              sx={ textFieldStyles}
                  inputProps={{
    maxLength: 10
  }}
                         onInput={(e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
  }}
            />

            {/* {!id && ( */}
              <TextField
                fullWidth
                label="Password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={AdminUserData.password}
                onChange={handleChange}
                margin="normal"
                error={!!errors.password}
                helperText={errors.password}
                sx={ textFieldStyles}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            {/* )} */}

           <TextField
  select
  fullWidth
  label="Select Role"
  name="rolepermissionId"
  value={AdminUserData.rolepermissionId}
  onChange={handleChange}
  margin="normal"
  error={!!errors.rolepermissionId}
  helperText={errors.rolepermissionId}
  sx={ButtonFieldStyles}
  disabled={!!id}   // disable when editing
>
  {activeRolePermissionList.length > 0 ? (
    activeRolePermissionList
      .filter((role) => (role.role.name !== "Driver" && role.role.name !== "Client" && role.role.name !== "Franchise")) // 👈 DRIVER KO HIDE KAR DIYA
      .map((role) => (
        <MenuItem value={String(role.id)} key={role.id}>
          {role.role.name}
        </MenuItem>
      ))
  ) : (
    <MenuItem disabled>No roles found</MenuItem>
  )}
</TextField>


            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={AdminUserData.status}
              onChange={handleChange}
              margin="normal"
                 sx={ ButtonFieldStyles}
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>

            <Stack direction="row" justifyContent="space-between" mt={3}>
              <Button variant="outlined" onClick={() => navigate("/admin-user-list")}>
                Back
              </Button>
              <Button type="submit" variant="contained" disabled={loading}>
                {id ? "Update" : "Save"}
              </Button>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AdminUserForm;

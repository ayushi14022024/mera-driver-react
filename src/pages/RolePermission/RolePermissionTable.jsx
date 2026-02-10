import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  Grid,
  IconButton,
  Paper,
  CircularProgress,
} from "@mui/material";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PersonIcon from "@mui/icons-material/Person";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  createRolePermission,
  deleteRolePermission,
  getAllRolePermission,
} from "../../redux/slices/RolePermissionSlice.js";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const RoleMaster = () => {
   const navigate = useNavigate();
  const dispatch = useDispatch();
  const { RolePermission, loading } = useSelector(
    (state) => state.RolePermissionSlice
  );

  const [newRole, setNewRole] = useState("");

    const { singleAdminUserProfile } = useSelector(
      (state) => state.AdminUserSlice
    );
    useEffect(() => {
      if (localStorage.getItem("userId")) {
        dispatch(getAdminUserProfile(localStorage.getItem("userId")))
      }
    }, [localStorage.getItem("userId"), dispatch]);
  
    const [PermissionItemData, setPermissionItemData] = useState(null);
  
    useEffect(() => {
      if (singleAdminUserProfile?.rolepermission?.permissions) {
        const RoleList = singleAdminUserProfile.rolepermission.permissions;
        const sourcePerm = RoleList.find((p) => p.name === "Role Permission");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  // ✅ Fetch roles on mount
  useEffect(() => {
    dispatch(getAllRolePermission()).then(res=>{
      console.log(res);
      
    });
  }, [dispatch]);

 const handleEdit = (RolePermission) => {
    if (RolePermission.status === "inactive") {
      toast.warn("⚠️ Please activate the RolePermission before editing.");
      return;
    }
    navigate(`/role-permission-edit/${RolePermission.id}`);
  };

  // ✅ Handle Delete Role
  const handleDeleteRole = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this role?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteRolePermission(id)).unwrap();
      toast.success("🗑️ Role deleted successfully");
      dispatch(getAllRolePermission()); // Refresh list
    } catch (error) {
      toast.error("❌ Failed to delete role");
    }
  };

  return (
    <Box p={4} sx={{ backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      <ToastContainer position="top-right" autoClose={2000} />

      <Typography variant="h5" fontWeight={600} mb={3}>
        Role Master Management
      </Typography>

      {/* Add New Role */}
      <Paper
        elevation={3}
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 3,
          backgroundColor: "white",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          alignItems="center"
        >
          {PermissionItemData?.add && (
           <Button
                   variant="contained"
                   onClick={() => navigate("/role-permission-form")}
                   sx={{ textTransform: "none", borderRadius: 2 }}
                 >
                   Add New Permission Role
                 </Button>
          )}
        </Stack>
      </Paper>

      {/* Role Cards */}
      {loading ? (
        <Box textAlign="center" mt={6}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {RolePermission && RolePermission.length > 0 ? (
            RolePermission.map((role) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                lg={3}
                display="flex"
                justifyContent="center"
              >
                <Card
                  sx={{
                    width: 230,
                    borderRadius: 3,
                    boxShadow: 3,
                    position: "relative",
                    textAlign: "center",
                    backgroundColor: "white",
                  }}
                >
                  <CardContent
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <PersonIcon sx={{ fontSize: 40, color: "#1976d2", mb: 1 }} />
                    <Typography variant="h6" fontWeight={600}>
                      {role?.role?.name || "—"}
                    </Typography>
  {PermissionItemData?.update && (
                    <Typography variant="body2" color="text.secondary" mt={1}>
                      Status:{" "}
                      <span
                        style={{
                          color: role.status === "active" ? "green" : "red",
                        }}
                      >
                        {role.status}
                      </span>
                    </Typography>
                    )}
                  </CardContent>

                  {/* Delete Button */}
                    {PermissionItemData?.delete && (
                  <IconButton
                    onClick={() => handleDeleteRole(role.id)}
                    sx={{
                      position: "absolute",
                      top: 5,
                      right: 5,
                      color: "red",
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
             )}

  {PermissionItemData?.update && (
                                          <IconButton onClick={() => handleEdit(role)}  sx={{
                      position: "absolute",
                      top: 5,
                      right: 25,
                    }}>
                                            <EditIcon color="primary" />
                                          </IconButton>
                                          )}
                                      
                </Card>
              </Grid>
            ))
          ) : (
            <Typography
              textAlign="center"
              color="text.secondary"
              width="100%"
              mt={4}
            >
              No roles available
            </Typography>
          )}
        </Grid>
      )}
    </Box>
  );
};

export default RoleMaster;

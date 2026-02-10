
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
  Checkbox,
  FormControlLabel,
  Divider
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import "react-toastify/dist/ReactToastify.css";
import {
  createRolePermission,
  getRolePermissionById,
  updateRolePermission,
  getAllActiveRolePermission
} from "../../redux/slices/RolePermissionSlice.js";

import { getAllActiveRole } from "../../redux/slices/RoleSlice.js";
import { getAllActivePermission } from "../../redux/slices/PermissionSlice.js";

const RolePermissionForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { singleRolePermission } = useSelector(
    (state) => state.RolePermissionSlice
  );
  const { activeRolePermissionList } = useSelector(
    (state) => state.RolePermissionSlice
  );
  
  const { activeRoleList = [] } = useSelector((state) => state.RoleSlice);
  const { activePermissionList = [] } = useSelector((state) => state.PermissionSlice);
  const [formData, setFormData] = useState({
    roleId: "",
    permissions: [],
    status: "active",
  });
  const [selectAll, setSelectAll] = useState(false);
  useEffect(() => {
    dispatch(getAllActiveRolePermission());
  }, [dispatch]);

  const permissionConfig = {
    Profile: ["view", "update", "show"],
     Dashboard: [
    "view",
    "show",
    "read",
    ...activeRolePermissionList.flatMap((p) => {
      const name = p?.role?.name;
      return [`Total_${name}_view`];
    }),
  ],
    "Driver Dashboard": [
      "view", "total_drivers", "verified_drivers", "non_verified_drivers","not_usefull_drivers",
      "blocked_drivers", "closed_drivers","active_drivers", "in_active_drivers","new_drivers",
      "partial_verified_drivers(KYC)", "partial_verified_drivers(Payment)", "show","read"
    ],
     "View Profile": ["show"],
    "Add Driver": ["show"],
     "Driver List": ["add", "login","view", "update", "delete", "show","history","call","whatsapp","followup","relocate"],
    "Bulk Upload": ["show"],
    "Franchise": ["add", "login","view", "update", "delete", "show"],
     "Client": ["add", "login","view", "update", "delete", "show"],
    Source: ["add", "update", "delete", "show"],
    "Driver Type": ["add", "update", "delete", "show"],
    "Job Type": ["add", "update", "delete", "show"],
    "Licence Type": ["add", "update", "delete", "show"],
    "Vehicle Type": ["add", "update", "delete", "show"],
    "Document Type": ["add", "update", "delete", "show"],
    Country: ["add", "update", "delete", "show"],
    State: ["add", "update", "delete", "show"],
    "Master Service": ["add", "update", "delete", "show"],
    "Master Sub Service": ["add", "update", "delete", "show"],
    FAQs: ["add", "update", "delete", "show"],
    "Expected Salary": ["add", "update", "delete", "show"],
    Instagram: ["add", "update", "delete", "show"],
    "Admin User": ["add", "login", "update", "delete", "show"],
    "Role Permission": ["add", "update", "delete", "show"],
    Permission: ["add", "update", "delete", "show"],
    Role: ["add", "update", "delete", "show"],




  };

  const getAllowedCheckboxes = (permName) => {
    return permissionConfig[permName] || ["add", "update", "view", "delete", "show"];
  };

  // Load Roles & Permissions
  useEffect(() => {
    dispatch(getAllActiveRole());
    dispatch(getAllActivePermission());
  }, [dispatch]);

  // Load Single Edit Data
  useEffect(() => {
    if (id) dispatch(getRolePermissionById(id));
  }, [id, dispatch]);

  // Default for Add
  useEffect(() => {
    if (activePermissionList.length > 0 && !id) {
      setFormData((prev) => ({
        ...prev,
        permissions: activePermissionList.map((p) => {
          const allowed = getAllowedCheckboxes(p.name);
          const obj = {
            permissionId: p.id,
            name: p.name,
            status: p.status,
          };
          allowed.forEach((chk) => (obj[chk] = false));
          return obj;
        }),
      }));
    }
  }, [activePermissionList, id]);

  // Default for Edit
  useEffect(() => {
    if (id && singleRolePermission?.permissions) {
      const updated = activePermissionList.map((p) => {
        const found = singleRolePermission.permissions.find(
          (item) => item.permissionId === p.id
        );
        const allowed = getAllowedCheckboxes(p.name);
        const obj = {
          permissionId: p.id,
          name: p.name,
          status: p.status,
        };
        allowed.forEach((chk) => (obj[chk] = found?.[chk] || false));
        return obj;
      });
      setFormData({
        roleId: singleRolePermission.roleId,
        status: singleRolePermission.status,
        permissions: updated,
      });
    }
  }, [singleRolePermission, id, activePermissionList]);

  // ✅ GLOBAL SELECT ALL (Top)
  const handleSelectAll = () => {
    const checked = !selectAll;
    setSelectAll(checked);

    const updated = formData.permissions.map((perm) => {
      const allowed = getAllowedCheckboxes(perm.name);
      const newPerm = { ...perm };
      allowed.forEach((chk) => (newPerm[chk] = checked));
      return newPerm;
    });

    setFormData((prev) => ({ ...prev, permissions: updated }));
  };

  // ✅ Module Wise Select All
  const handleModuleSelectAll = (index) => {
    const updated = [...formData.permissions];
    const perm = updated[index];
    const allowed = getAllowedCheckboxes(perm.name);
    const allChecked = allowed.every((chk) => perm[chk]);

    allowed.forEach((chk) => {
      perm[chk] = !allChecked;
    });

    setFormData((prev) => ({ ...prev, permissions: updated }));
    setSelectAll(false);
  };

  const handleCheckboxChange = (index, field) => {
    const updatedPermissions = [...formData.permissions];
    updatedPermissions[index][field] = !updatedPermissions[index][field];
    setFormData((prev) => ({ ...prev, permissions: updatedPermissions }));
    setSelectAll(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.roleId) {
      toast.warn("Select a role!");
      return;
    }

    const apiCall = id
      ? updateRolePermission({ id, formData })
      : createRolePermission(formData);

    dispatch(apiCall)
      .unwrap()
      .then(() => {
        toast.success(id ? "✅ Updated Successfully!" : "✅ Added Successfully!");
        navigate("/role-permission-list");
      })
      .catch((err) => toast.error(err));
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
    <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
      <ToastContainer autoClose={2000} />
      <Card sx={{ width: 750, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography variant="h5" align="center" fontWeight="bold">
            {id ? "Edit Role Permissions" : "Add Role Permissions"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              select
              fullWidth
              label="Select Role"
              value={formData.roleId}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, roleId: e.target.value }))
              }
              margin="normal"
                    sx={ ButtonFieldStyles}
              required
            >
              {activeRoleList.map((role) => (
                <MenuItem key={role.id} value={role.id}>
                  {role.name}
                </MenuItem>
              ))}
            </TextField>

            <Divider sx={{ my: 2 }} />

            {/* ✅ GLOBAL SELECT ALL */}
            <FormControlLabel
              control={
                <Checkbox checked={selectAll} onChange={handleSelectAll} />
              }
              label="Select All"
              sx={{ mb: 2, fontWeight: 700 }}
            />

            {/* ✅ Module Wise Permissions */}
            {formData.permissions.map((p, index) => {
              const allowed = getAllowedCheckboxes(p.name);
              const moduleSelected = allowed.every((chk) => p[chk]);

              return (
                <Box
                  key={p.permissionId}
                  sx={{
                    mb: 2,
                    p: 1,
                    border: "1px solid #ddd",
                    borderRadius: "8px"
                  }}
                >
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography sx={{ fontWeight: 600 }}>{p.name}</Typography>

                    {/* ✅ Module Select All */}
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={moduleSelected}
                          onChange={() => handleModuleSelectAll(index)}
                        />
                      }
                      label="Module Select All"
                      sx={{ "& .MuiFormControlLabel-label": { fontSize: "12px" } }}
                    />
                  </Box>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                      gap: 1,
                      mt: 1,
                    }}
                  >
                    {allowed.map((perm) => (
                      <FormControlLabel
                        key={perm}
                        control={
                          <Checkbox
                            checked={p[perm] || false}
                            onChange={() => handleCheckboxChange(index, perm)}
                          />
                        }
                      label={
  perm
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase())
}

                        sx={{
                          "& .MuiFormControlLabel-label": {
                            fontSize: "13px",
                            whiteSpace: "normal",
                            lineHeight: "14px",
                          }
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              );
            })}

            <Divider sx={{ my: 2 }} />

            <Stack direction="row" spacing={2} mt={3}>
              <Button variant="outlined" fullWidth onClick={() => navigate("/role-permission-list")}>
                Back
              </Button>
              <Button variant="contained" fullWidth type="submit">
                {id ? "Update" : "Save"}
              </Button>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RolePermissionForm;

import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Button,
  Switch,
  TextField,
  TablePagination,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { Delete } from "@mui/icons-material";
import LoginIcon from "@mui/icons-material/Login";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  getAllAdminUser,
  deleteAdminUser,
  toggleStatus,
  loginAdminUser
} from "../../redux/slices/AdminUserSlice";

import { getAllActiveRolePermission } from "../../redux/slices/RolePermissionSlice";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";
import { getAllFranchiseComponyByFilter } from "../../redux/slices/FranchiseComponyInfoSlice";

const AdminUserTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { role } = useParams(); // ★ URL PARAM

  const { AdminUser = [] } = useSelector((state) => state.AdminUserSlice);
  const { singleAdminUserProfile } = useSelector((state) => state.AdminUserSlice);

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [PermissionItemData, setPermissionItemData] = useState(null);
  const [AdminRoleList, setAdminRoleList] = useState("");

  // Load logged user profile
  useEffect(() => {
    if (localStorage.getItem("userId")) {
      dispatch(getAdminUserProfile(localStorage.getItem("userId")));
    }
  }, [dispatch]);

  // Load all admin users + roles
  useEffect(() => {
    dispatch(getAllAdminUser());
    dispatch(getAllActiveRolePermission());
  }, [dispatch]);

  // Extract permissions & role
  useEffect(() => {
    if (singleAdminUserProfile?.rolepermission?.permissions) {
      const PermissionList = singleAdminUserProfile.rolepermission.permissions;
      const sourcePerm = PermissionList.find((p) => p.name === "Admin User");

      const roleName = singleAdminUserProfile.rolepermission.role.name;
      setAdminRoleList(roleName);
      setPermissionItemData(sourcePerm);
    }
  }, [singleAdminUserProfile]);

  // ------------------------- ROLE BASED FILTER (PARAM) -------------------------
  const roleFilteredUsers = role
    ? AdminUser.filter(
        (u) =>
          u?.rolepermission?.role?.name?.toLowerCase() ===
          role.toLowerCase()
      )
    : AdminUser;

  // ------------------------- SUPER ADMIN FILTER -------------------------
  const loggedUserEmail = localStorage.getItem("email");
  const loggedUserPhone = localStorage.getItem("phone_number");
  const loggedUserId = localStorage.getItem("userId");

  const matchedUsers = roleFilteredUsers.filter(
    (u) =>
      u.email === loggedUserEmail ||
      u.phone_number === loggedUserPhone ||
      u.id?.toString() === loggedUserId?.toString()
  );

  const visibleUsers =
    AdminRoleList === "Super Admin" ? roleFilteredUsers : matchedUsers;

  // ------------------------- SEARCH FILTER -------------------------
  const filteredAdminUser = visibleUsers.filter(
    (s) =>
      s.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.rolepermission?.role?.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const paginatedAdminUser = filteredAdminUser.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // ------------------------- STATUS CHANGE -------------------------
  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllAdminUser());
    } catch {
      toast.error("Error updating status");
    }
  };

  // ------------------------- EDIT -------------------------
  const handleEdit = (AdminUserData) => {
    if (AdminUserData.status === "inactive") {
      toast.warn("⚠️ Please activate the AdminUser before editing.");
      return;
    }
    navigate(`/admin-user-edit/${AdminUserData.id}`);
  };

  // ------------------------- DELETE -------------------------
  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete?");
    if (!confirmed) return;

    try {
      await dispatch(deleteAdminUser(id)).unwrap();
      toast.success("🗑️ AdminUser deleted successfully");
      dispatch(getAllAdminUser());
    } catch {
      toast.error("Error deleting AdminUser");
    }
  };

  const handleLogin = async (data) => {
    try {
      // localStorage.clear();
      const loginPayload = {
        email: data.email || null,
        phone_number: data.phone_number || null,
        password: data.password || null,
      };

      const response = await dispatch(loginAdminUser(loginPayload)).unwrap();
      const loginData = response.data;
      if (!loginData) throw new Error("Invalid user login data");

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
      const roleInfo = loginData.rolepermission?.role;
      localStorage.setItem("userId", loginData.id);
      localStorage.setItem("roleId", roleInfo?.id);
      localStorage.setItem("roleName", roleInfo?.name);
      localStorage.setItem("userName", loginData.name);
      localStorage.setItem("email", loginData.email);
      localStorage.setItem("phone_number", loginData.phone_number);
      localStorage.setItem("permissions", JSON.stringify(loginData.rolepermission?.permissions));
      localStorage.setItem("lastLogin",loginData.updatedAt);
        localStorage.setItem("token",loginData.token)

        if (roleInfo?.name === "Franchise") {
 
const componyresponse = await dispatch(
  getAllFranchiseComponyByFilter({ adminuserId: loginData.id }) // ✅ FIX
).unwrap();

      const componyData = componyresponse[0]; 
      if (!componyData) throw new Error("Franchise not found by admin user id");

      toast.success("✅ Login successful (Franchise)!");
      navigate(`/franchise-edit/${componyData.id}`);

    } else {
      toast.success("✅ Login successful!");
      navigate("/dashboard");
    }

     window.location.reload();
    } catch (err) {
      toast.error("Login failed");
    }
  };

  
  return (
    <Box>
      <ToastContainer position="top-right" autoClose={2500} />

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" fontWeight={600}>
          Admin User List {role ? `(${role})` : ""}
        </Typography>

        <Box display="flex" gap={2}>
          <TextField
            size="small"
            label="Search by Name or Role"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {PermissionItemData?.add && (
            <Button
              variant="contained"
              onClick={() => navigate("/admin-user-form")}
            >
              Add New Admin User
            </Button>
          )}
        </Box>
      </Box>

      <TableContainer component={Paper} elevation={1}>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
              <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Role</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Email</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Phone</TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="center">Status</TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="center">Action</TableCell>
            </TableRow>
          </TableHead>

          {/* <TableBody>
            {paginatedAdminUser.length > 0 ? (
              paginatedAdminUser.map((user, index) => (
                <TableRow
                  key={user.id}
                  sx={{
                    backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                    "& td": { py: 0.8 },
                  }}
                >
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.rolepermission?.role?.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.phone_number}</TableCell>

                  <TableCell align="center">
                    {PermissionItemData?.update && (
                      <Switch
                        checked={user.status === "active"}
                        onChange={() => handleStatusToggle(user.id, user.status)}
                        size="small"
                        color="success"
                      />
                    )}
                  </TableCell>

                  <TableCell align="center">
                    {PermissionItemData?.login && ( 
                      <Tooltip title="Login"> 
                      <IconButton sx={{ p: "4px", mx: "2px" }} 
                      onClick={() => handleLogin(user)}>
                         <LoginIcon color="primary" /> 
                         </IconButton> 
                         </Tooltip> )}


                    {PermissionItemData?.update && (
                      <Tooltip title="Edit">
                        <IconButton onClick={() => handleEdit(user)}>
                          <EditIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                    )}

                    {PermissionItemData?.delete && (
                      <Tooltip title="Delete">
                        <IconButton onClick={() => handleDelete(user.id)}>
                          <Delete color="primary" />
                        </IconButton>
                      </Tooltip>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No Users Found
                </TableCell>
              </TableRow>
            )}
          </TableBody> */}

{/* franchise ko chod kr sare show honge  */}
<TableBody>
  {paginatedAdminUser.length > 0 ? (
    paginatedAdminUser
      .filter((user) => user.rolepermission?.role?.name !== "Franchise") // filter here
      .map((user, index) => (
        <TableRow
          key={user.id}
          sx={{
            backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
            "& td": { py: 0.8 },
          }}
        >
          <TableCell>{user.name}</TableCell>
          <TableCell>{user.rolepermission?.role?.name}</TableCell>
          <TableCell>{user.email}</TableCell>
          <TableCell>{user.phone_number}</TableCell>

          <TableCell align="center">
            {PermissionItemData?.update && (
              <Switch
                checked={user.status === "active"}
                onChange={() => handleStatusToggle(user.id, user.status)}
                size="small"
                color="success"
              />
            )}
          </TableCell>

          <TableCell align="center">
            {PermissionItemData?.login && (
              <Tooltip title="Login">
                <IconButton sx={{ p: "4px", mx: "2px" }} onClick={() => handleLogin(user)}>
                  <LoginIcon color="primary" />
                </IconButton>
              </Tooltip>
            )}

            {PermissionItemData?.update && (
              <Tooltip title="Edit">
                <IconButton onClick={() => handleEdit(user)}>
                  <EditIcon color="primary" />
                </IconButton>
              </Tooltip>
            )}

            {PermissionItemData?.delete && (
              <Tooltip title="Delete">
                <IconButton onClick={() => handleDelete(user.id)}>
                  <Delete color="primary" />
                </IconButton>
              </Tooltip>
            )}
          </TableCell>
        </TableRow>
      ))
  ) : (
    <TableRow>
      <TableCell colSpan={6} align="center">
        No Users Found
      </TableCell>
    </TableRow>
  )}
</TableBody>

   </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredAdminUser.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(+e.target.value);
          setPage(0);
        }}
      />
    </Box>
  );
};

export default AdminUserTable;

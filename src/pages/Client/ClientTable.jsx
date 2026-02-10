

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
  CircularProgress,
  Drawer,
  Divider,
  Checkbox
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { Delete, Refresh, Call, WhatsApp, EventNote, Handshake as HandshakeIcon, } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { deleteClient, getAllClient, toggleStatus } from "../../redux/slices/ClientSlice.js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PersonIcon from '@mui/icons-material/Person';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { getAllActiveRolePermissionByFilters } from "../../redux/slices/RolePermissionSlice.js";
import {
  getAllActiveAdminUser
} from "../../redux/slices/AdminUserSlice";
const ClientTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { ClientList, loading, error } = useSelector((state) => state.ClientSlice);
  const [adminUsers, setAdminUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [retryCount, setRetryCount] = useState(0);
  const [PermissionItemData, setPermissionItemData] = useState(null);
 
  const [filterName, setFilterName] = useState("");
  const [filterPhone, setFilterPhone] = useState("");

  useEffect(() => {
    dispatch(getAllClient());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getAllActiveRolePermissionByFilters({
      rolename: localStorage.getItem("roleName")
    })).then(res => {
      if (res?.payload[0]?.permissions) {
        const RoleList = res?.payload[0]?.permissions;
        const ClientPerm = RoleList.find((p) => p.name === "Client");
        setPermissionItemData(ClientPerm);
      }
    });
  }, [dispatch]);

  useEffect(() => {
    if (error && retryCount < 3) {
      const retryTimer = setTimeout(() => {
        setRetryCount((prev) => prev + 1);
        dispatch(getAllClient());
      }, 3000);
      return () => clearTimeout(retryTimer);
    }
  }, [error, retryCount, dispatch]);

  // ------------------------- SEARCH FILTER -------------------------

  const filteredClients = React.useMemo(() => {
    return ClientList.filter((d) => {
      const name = `${d.firstName} ${d.middleName || ""} ${d.lastName}`.toLowerCase();
  
      return (
        name.includes(searchTerm.toLowerCase()) ||
        d.phone?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  }, [ClientList, searchTerm]);


  // ------------------------- PAGINATION -------------------------
  const paginatedClients = filteredClients.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  // ✅ Drawer open handler
  const handleViewClient = (Client) => {
    navigate(`/client-view/${Client?.id}`);
 
  };

  const handleLogin = async (data) => {
    try {
      
      const res = await dispatch(
        getAllActiveRolePermissionByFilters({ rolename: "Client" })
      );

      const roleData = res?.payload?.[0];
    console.log(data,"client data...............");
        console.log(roleData,"roleData...............");
      
      if (!roleData) {
        toast.error("❌ No role found for 'Client'");
        return;
      }

      const ClientPermissions = roleData.permissions || [];

      // If user already exists in localStorage, store a backup
      const existingUser = localStorage.getItem("userId");
      if (existingUser) {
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

      localStorage.setItem("userId", data.id);
      localStorage.setItem("roleId", roleData.roleId); // roleId from rolepermission
      localStorage.setItem("roleName", roleData.role?.name || "Client");
      localStorage.setItem("userName", data.firstName);
      localStorage.setItem("email", data.email);
      localStorage.setItem("phone_number", data.phone);
      localStorage.setItem("permissions", JSON.stringify(ClientPermissions));
      localStorage.setItem("lastLogin", data.updatedAt);

      if (roleData.role?.name === "Client") {
        toast.success("✅ Login successful (Client)!");
        navigate(`/client-edit/${data.id}`);

      } else {
        toast.success("✅ Login successful!");
        navigate("/dashboard");
      }
      window.location.reload();

    } catch (err) {
      console.error("Login error:", err);
      toast.error("❌ Login failed. Please try again.");
    }
  };
  const handleDelete = (ClientId) => {
    if (window.confirm("Are you sure you want to delete this Client?")) {

      try {
        dispatch(deleteClient(ClientId));
        toast.success("🗑️ Client deleted successfully!");
        // dispatch(getAllClient());
        window.location.reload();
      } catch {
        toast.error("Error deleting Client");
      }

    }
  };
  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllClient());
    } catch (error) {
      toast.error("Error updating status");
    }
  };
  const handleApplyFilters = () => {
    dispatch(
      getAllClient({
        name: filterName,
        phone: filterPhone
      })
    );
  };

  return (
    <Box>
      <ToastContainer position="top-right" autoClose={2500} />

      {/* Header */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h5" fontWeight={600} sx={{ ml: 1 }}>
          Client List
        </Typography>

        <Box display="flex" gap={2} alignItems="center">

          {/* Filters Row */}
          <Box display="flex" gap={2} alignItems="center">

            <TextField
              variant="outlined"
              size="small"
              label="Client Name"
              value={filterName}
              onChange={(e) => setFilterName(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-notchedOutline": {
                  borderRadius: "6px",    // change radius here
                },
                "& .MuiOutlinedInput-root": {
                  borderRadius: "6px",    // keep root rounded too
                }
              }}
            />


            <TextField
              size="small"
              label="Phone Number"
              value={filterPhone}
              onChange={(e) => setFilterPhone(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-notchedOutline": {
                  borderRadius: "6px",    // change radius here
                },
                "& .MuiOutlinedInput-root": {
                  borderRadius: "6px",    // keep root rounded too
                }
              }}
            />

            <Button variant="contained" onClick={handleApplyFilters}>
              Search
            </Button>
          </Box>

          {/* Add Button */}
          {PermissionItemData?.add  && (
            <Button
              variant="contained"
              onClick={() => navigate("/client-form")}
              sx={{ textTransform: "none", borderRadius: 2 }}
            >
              Add New Client
            </Button>
          )}

        </Box>
      </Box>

      {/* Loading / Error / Table */}
      {loading ? (
        <Box textAlign="center" py={5}>
          <CircularProgress color="primary" />
          <Typography mt={2}>Loading Clients...</Typography>
        </Box>
      ) : error ? (
        <Box textAlign="center" py={5}>
          <Typography color="error" mb={1}>
            ❌ {error}
          </Typography>
          <Button variant="outlined" color="error" onClick={() => dispatch(getAllClient())}>
            Retry
          </Button>
        </Box>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
              
                <TableCell sx={{ fontWeight: "bold" }}>Profile</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Client Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Job Type</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Vehicle TYpe</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Phone</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedClients?.length > 0 ? (
                paginatedClients.map((Client, index) => {
                  return (
                    <TableRow
                      key={Client?.id}
                      sx={{
                        backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                        "& td": { py: 1 },
                      }}
                    >
                    
                      <TableCell>
                        <img
                          src={`${Client?.profilePhoto}`}
                          alt="Profile"
                          width="50"
                          height="50"
                          style={{ borderRadius: "50%", objectFit: "cover" }}
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/50?text=No+Image";
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        {`${Client?.firstName || ""} ${Client?.middleName || ""} ${Client?.lastName || ""}`}
                      </TableCell>
                      <TableCell>{Client?.jobtype?.name || "N/A"}</TableCell>
                      <TableCell>
                        {Client?.vehicletype?.name || "N/A"}
                      </TableCell>
                      <TableCell>{Client?.phone}</TableCell>
                      <TableCell align="center">
                        {PermissionItemData?.update && (
                          <Tooltip title={Client?.status}>
                            <Switch
                              checked={Client?.status === "active"}
                              onChange={() => handleStatusToggle(Client?.id, Client?.status)}
                              size="small"
                              color="success"
                            />
                          </Tooltip>
                        )}
                      </TableCell>
                      <TableCell align="center">
                    
                        {PermissionItemData?.login && (
                          <Tooltip title={`Login as ${Client?.firstName || "Client"}`}>
                            <IconButton sx={{ p: 0.5 }} color="info" onClick={() => handleLogin(Client)}>
                              <PersonIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {PermissionItemData?.update && (
                          <Tooltip title="Edit">
                            <IconButton sx={{ p: 0.5 }} onClick={() => navigate(`/client-edit/${Client?.id}`)}>
                              <EditIcon color="primary" fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {PermissionItemData?.view && (
                          <Tooltip title="View">
                            <IconButton sx={{ p: 0.5 }} onClick={() => handleViewClient(Client)}>
                              <VisibilityIcon color="primary" fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {PermissionItemData?.delete && (
                          <Tooltip title="Delete">
                            <IconButton sx={{ p: 0.5 }} onClick={() => handleDelete(Client?.id)}>
                              <Delete color="primary" fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                      </TableCell>

                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No Clients found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Pagination */}
      <TablePagination
        component="div"
        count={filteredClients?.length || 0}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />

    </Box>
  );
};

export default ClientTable;

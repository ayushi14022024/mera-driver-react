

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
import { Delete, Refresh, Call, WhatsApp, EventNote, Handshake as HandshakeIcon,Search as SearchIcon,
Add as AddIcon , Edit as EditIcon,

 } from "@mui/icons-material";
 import { MdWorkHistory } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteDriver, getAllDrivers, toggleStatus } from "../../redux/slices/addDriverSlice.js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PersonIcon from '@mui/icons-material/Person';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { getAllActiveRolePermissionByFilters } from "../../redux/slices/RolePermissionSlice.js";
import { SaveRelocateDriver, getAllRelocateDriverByFilters } from "../../redux/slices/RelocateDriverSlice.js";
import {
  getAllActiveAdminUser
} from "../../redux/slices/AdminUserSlice";

const DriverList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { categoryStatus } = useParams();
  const { driverList, loading, error } = useSelector((state) => state.drivers);
  const { RelocateDriverListByIds } = useSelector((state) => state.RelocateDriverSlice);
  const [categoryStatusDrivers, setcategoryStatusDrivers] = useState("");
  const [adminUsers, setAdminUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [retryCount, setRetryCount] = useState(0);
  const [PermissionItemData, setPermissionItemData] = useState(null);
  const [addDriverPermissionItemData, setAddDriverPermissionItemData] = useState(null);
  // ✅ Drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);

  const [filterName, setFilterName] = useState("");
  const [filterPhone, setFilterPhone] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
   const [filterPincode, setFilterPincode] = useState("");

  const [selectedCheckboxDrivers, setSelectedCheckboxDrivers] = useState([]);

  useEffect(() => {
    if (localStorage.getItem("roleName") === "Super Admin" || localStorage.getItem("roleName") === "Driver") {
      dispatch(getAllDrivers()).then(res => {
        console.log(res, "Super admin drivers...........");

      });
    } else {
      dispatch(getAllDrivers());
      dispatch(getAllRelocateDriverByFilters({ adminUserId: localStorage.getItem("userId") })).then(res => {
        console.log(res, "relocate............");

      });
    }
  }, [dispatch]);

  useEffect(() => {
    dispatch(getAllActiveRolePermissionByFilters({
      rolename: localStorage.getItem("roleName")
    })).then(res => {
      if (res?.payload[0]?.permissions) {
        const RoleList = res?.payload[0]?.permissions;
        const driverPerm = RoleList.find((p) => p.name === "Driver List");
        const adddriverPerm = RoleList.find((p) => p.name === "Add Driver");
        setcategoryStatusDrivers(res?.payload[0]?.categoryStatus);
        setPermissionItemData(driverPerm);
        setAddDriverPermissionItemData(adddriverPerm);
      }
    });
  }, [dispatch]);

  useEffect(() => {
    if (error && retryCount < 3) {
      const retryTimer = setTimeout(() => {
        setRetryCount((prev) => prev + 1);
        dispatch(getAllDrivers());
      }, 3000);
      return () => clearTimeout(retryTimer);
    }
  }, [error, retryCount, dispatch]);

  // ---------------------------------------- route according to categoryStatus---------------------------------------------
   
  const allowedDriverIds = React.useMemo(() => {
    if (!RelocateDriverListByIds || !Array.isArray(RelocateDriverListByIds)) return [];
    return RelocateDriverListByIds.map((item) => item.driverId);
  }, [RelocateDriverListByIds]);

  const accessibleDrivers = React.useMemo(() => {
    if (!driverList) return [];

    if (localStorage.getItem("roleName") === "Super Admin" || localStorage.getItem("roleName") === "Driver") {
      return driverList; // Show all
    }
    return driverList.filter((driver) => allowedDriverIds.includes(driver.id));

  }, [driverList, allowedDriverIds, localStorage.getItem("roleName")]);

  const categoryStatusFilteredUsers = React.useMemo(() => {
    if (!accessibleDrivers) return [];

    if (!categoryStatus || categoryStatus === "All") {
      return accessibleDrivers;
    }
  if (categoryStatus === "Active") {
     return accessibleDrivers.filter(
      (u) => u.status?.toLowerCase() === categoryStatus.toLowerCase()
    );
    }
  if (categoryStatus === "Inactive") {
     return accessibleDrivers.filter(
      (u) => u.status?.toLowerCase() === categoryStatus.toLowerCase()
    );
    }

    return accessibleDrivers.filter(
      (u) => u.categoryStatus?.toLowerCase() === categoryStatus.toLowerCase()
    );
  }, [categoryStatus, accessibleDrivers]);

  // ------------------------- SEARCH FILTER -------------------------

  const filteredDrivers = React.useMemo(() => {
    return categoryStatusFilteredUsers.filter((d) => {
      const name = `${d.firstName} ${d.middleName || ""} ${d.lastName}`.toLowerCase();
      const license = d.driverDocuments?.[0]?.licenseNumber?.toLowerCase() || "";

      return (
        name.includes(searchTerm.toLowerCase()) ||
        d.phone1?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.licenseType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        license.includes(searchTerm.toLowerCase()) ||
        d.categoryStatus?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  }, [categoryStatusFilteredUsers, searchTerm]);


  // ------------------------- PAGINATION -------------------------
  const paginatedDrivers = filteredDrivers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleRefresh = () => {
    toast.info("🔄 Refreshing driver list...");
    dispatch(getAllDrivers());
  };

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };


  // ✅ Handle call, WhatsApp, follow-up
  const handleCall = (phone) => {
    window.open(`tel:${phone}`, "_self");
  };

  const handleWhatsApp = (phone) => {
    window.open(`https://wa.me/${phone}`, "_blank");
  };

const handleHistory = (driver) => {
   navigate(`/driver-history/${driver?.id}`);
  };


  const handleFollowUp = (driver) => {
    navigate(`/driver-followup/${driver?.id}`, { state: { driver } });
  };

  // ✅ Drawer open handler
  const handleViewDriver = (driver) => {
    navigate(`/driver-view/${driver?.id}`);
    // setSelectedDriver(driver);
    // setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedDriver(null);
  };

  // ✅ Helper function to get driver documents safely
  const getDriverDocuments = (driver) => {
    return driver.driverDocuments?.[0] || {};
  };

  const handleLogin = async (data) => {
    try {
      const res = await dispatch(
        getAllActiveRolePermissionByFilters({ rolename: "Driver" })
      );

      const roleData = res?.payload?.[0];
      if (!roleData) {
        toast.error("❌ No role found for 'Driver'");
        return;
      }

      const driverPermissions = roleData.permissions || [];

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
      localStorage.setItem("roleName", roleData.role?.name || "Driver");
      localStorage.setItem("userName", data.firstName);
      localStorage.setItem("email", data.email);
      localStorage.setItem("phone_number", data.phone1);
      localStorage.setItem("permissions", JSON.stringify(driverPermissions));
      localStorage.setItem("lastLogin", data.updatedAt);

      if (roleData.role?.name === "Driver") {
        toast.success("✅ Login successful (Driver)!");
        navigate(`/driver-edit/${data.id}`);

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
  const handleDelete = (driverId) => {
    if (window.confirm("Are you sure you want to delete this driver?")) {

      try {
        dispatch(deleteDriver(driverId));
        toast.success("🗑️ Driver deleted successfully!");
        // dispatch(getAllDrivers());
        window.location.reload();
      } catch {
        toast.error("Error deleting Driver");
      }

    }
  };
  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllDrivers());
    } catch (error) {
      toast.error("Error updating status");
    }
  };

const handleApplyFilters = () => {
  dispatch(
    getAllDrivers({
      name: filterName,
      phone1: filterPhone,
      categoryStatus: filterCategory,

      pincode: filterPincode
    })
  );
};

const categoryClassMap = {
  "New": {
    backgroundColor: "#0d6efd",
    color: "#fff",
  },
  "Blocklisted": {
    backgroundColor: "#dc3545",
    color: "#fff",
  },
  "Closed": {
    backgroundColor: "#198754",
    color: "#fff",
  },
  "Non Verified": {
    backgroundColor: "#ffc107",
    color: "#000",
  },
  "Not Useful": {
    backgroundColor: "#212529",
    color: "#fff",
  },
  "Partially Verified(K)": {
    backgroundColor: "#6f42c1", // purple
    color: "#fff",
  },
  "Partially Verified(P)": {
    backgroundColor: "#fd7e14", // orange
    color: "#fff",
  },
  "Verified": {
    backgroundColor: "#20c997", // teal
    color: "#fff",
  },
};

    const handleresetFilters = () => {
    dispatch(
      getAllDrivers()
    );
  };
  
  const handleCheckboxSelect = (id, isSelectAll = false) => {
    if (isSelectAll) {
      // SELECT ALL
      if (selectedCheckboxDrivers.length !== paginatedDrivers.length) {
        setSelectedCheckboxDrivers(paginatedDrivers.map((d) => d.id));
      } else {
        setSelectedCheckboxDrivers([]);
      }
      return;
    }

   
    setSelectedCheckboxDrivers((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };
  const handleRelocate = () => {
    if (selectedCheckboxDrivers.length <= 0) {
      toast.error("Please Select Atleast One Record.");
      return;
    }

    setDrawerOpen(true);

    dispatch(getAllActiveAdminUser()).then((res) => {
      if (res?.payload) {
        setAdminUsers(res.payload);
      }
    });
  };

  const handleRelocateUser = async (user) => {

    let obj = {
      driverIds: selectedCheckboxDrivers,
      adminUserId: user?.id
    }

    const result = await dispatch(SaveRelocateDriver(obj)).unwrap();
    toast.success(result || `${selectedCheckboxDrivers.length} Driver Rolocate successfully! To ${user?.name}, ${user?.rolepermission?.role?.name} Role. `);
    navigate('/driver-list');
    setDrawerOpen(false);
    //  window.location.reload();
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
        <Typography variant="h5" fontWeight={600} sx={{ ml: 1 }} >
          Driver List
        </Typography>
  <Box display="flex" gap={1} alignItems="center">
      
            <TextField
              variant="outlined"
              size="small"
              label="Driver Name"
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

  {/* Address - Pincode */}
  <TextField
    size="small"
    label="Pincode"
    value={filterPincode}
    onChange={(e) => setFilterPincode(e.target.value)}
    sx={{
      minWidth: 120,
      "& .MuiOutlinedInput-notchedOutline": { borderRadius: "6px" },
      "& .MuiOutlinedInput-root": { borderRadius: "6px" }
    }}
  />



            {/* Category Select */}
            <Box>
              <select
                className="form-select"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                style={{
                  height: "34px",
                  padding: "0px 12px",
                  borderRadius: "6px",
                  border: "1px solid #c4c4c4",
                  fontSize: "13px",
                  minWidth: "180px",
                  cursor: "pointer",
                  backgroundColor: "#f5f6fa"
                }}
              >

                <option value="">Select Followup Status</option>
                <option value="New">New</option>
                <option value="Blocklisted">Blocklisted</option>
                <option value="Closed">Closed</option>
                <option value="Non Verified">Non Verified</option>
                <option value="Not Useful">Not Useful</option>
                <option value="Partially Verified(K)">Partially Verified(K)</option>
                <option value="Partially Verified(P)">Partially Verified(P)</option>
                <option value="Verified">Verified</option>
              </select>
            </Box>

     <IconButton
  color="primary"
  onClick={handleApplyFilters}
   sx={{
    backgroundColor: "#1976d2",
    color: "#fff",
    p: 0.5,
    borderRadius: 
    2,
    "&:hover": {
      backgroundColor: "#115293",
      color: "#fff"         
    }
  }}
>
  <SearchIcon />
</IconButton>
            {/* <Button variant="contained" onClick={handleresetFilters}>
              Reset
            </Button> */}


              {/* Add Button */}
          {PermissionItemData?.add && addDriverPermissionItemData?.show && (
          <IconButton
  color="primary"
  onClick={() => navigate("/add-driver")}
  sx={{
    backgroundColor: "#1976d2",
    color: "#fff",
    p: 0.5,
    borderRadius: 2,
    "&:hover": {
      backgroundColor: "#115293",
      color: "#fff"         
    }
  }}
>
  <AddIcon />
</IconButton>
          )}

          <Tooltip title="Refresh">
            <IconButton color="primary" onClick={handleRefresh}>
              <Refresh />
            </IconButton>
          </Tooltip>
          </Box>
      </Box>

      {/* Loading / Error / Table */}
      {loading ? (
        <Box textAlign="center" py={5}>
          <CircularProgress color="primary" />
          <Typography mt={2}>Loading drivers...</Typography>
        </Box>
      ) : error ? (
        <Box textAlign="center" py={5}>
          <Typography color="error" mb={1}>
            ❌ {error}
          </Typography>
          <Button variant="outlined" color="error" onClick={() => dispatch(getAllDrivers())}>
            Retry
          </Button>
        </Box>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                {PermissionItemData?.relocate && (
                  <TableCell sx={{ width: "20px", p: 0, textAlign: "center" }}>
                    <Checkbox
                      checked={selectedCheckboxDrivers.length === paginatedDrivers.length}
                      onChange={() => handleCheckboxSelect(null, true)}
                      size="small"
                      sx={{ p: 0 }}
                    />
                    <IconButton
                      onClick={() => handleRelocate()}
                      size="small"
                      sx={{ p: 0, color: selectedCheckboxDrivers.length > 0 ? "green" : "#1976d2" }}
                    >
                      <HandshakeIcon fontSize="small" />
                    </IconButton>

                  </TableCell>
                )}
                {/* <TableCell sx={{ fontWeight: "bold" }}>Profile</TableCell> */}
                <TableCell sx={{ fontWeight: "bold" }}>Driver Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>License Type</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>License Number</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Phone</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Pincode</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Followup Status</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedDrivers?.length > 0 ? (
                paginatedDrivers.map((driver, index) => {
                  const documents = getDriverDocuments(driver);

                  return (
                    <TableRow
                      key={driver?.id}
                      sx={{
                        backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                        "& td": { py: 1 },
                      }}
                    >
                      {PermissionItemData?.relocate && (
                        <TableCell sx={{ width: "40px", p: 0, textAlign: "center" }}>
                          <Checkbox
                            checked={selectedCheckboxDrivers.includes(driver?.id)}
                            onChange={() => handleCheckboxSelect(driver?.id)}
                            size="small"
                            sx={{ p: 0 }}
                          />
                        </TableCell>
                      )}

                      {/* <TableCell>
                        <img
                          src={`${driver?.profilePhoto}`}
                          alt="Profile"
                          width="50"
                          height="50"
                          style={{ borderRadius: "50%", objectFit: "cover" }}
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/50?text=No+Image";
                          }}
                        />
                      </TableCell> */}
                      <TableCell>
                        {`${driver?.firstName || ""} ${driver?.middleName || ""} ${driver?.lastName || ""}`}
                      </TableCell>
                      <TableCell>{driver?.licensetype?.name || "N/A"}</TableCell>
                      <TableCell>
                        {documents?.licenseNumber || "N/A"}
                      </TableCell>
                      <TableCell>{driver?.phone1}</TableCell>
                      <TableCell>{driver?.pincode}</TableCell>
                       <TableCell>
                      <span
  style={{
    padding: "4px 8px",
    borderRadius: "20px",
    fontSize: "10px",
    fontWeight: 500,
    ...categoryClassMap[driver?.categoryStatus],
  }}
>
  {driver?.categoryStatus}
</span>
 </TableCell>
                      <TableCell align="center">
                        {PermissionItemData?.update && (
                          <Tooltip title={driver?.status}>
                            <Switch
                              checked={driver?.status === "active"}
                              onChange={() => handleStatusToggle(driver?.id, driver?.status)}
                              size="small"
                              color="success"
                            />
                          </Tooltip>
                        )}
                      </TableCell>

                      <TableCell align="center">
  {PermissionItemData?.history && (
                          <Tooltip title="History">
                            <IconButton sx={{ p: 0.5 }} color="primary"  onClick={() => handleHistory(driver)}>
                              <MdWorkHistory fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {PermissionItemData?.call && (
                          <Tooltip title="Call">
                            <IconButton sx={{ p: 0.5 }} color="primary" onClick={() => handleCall(driver?.phone1)}>
                              <Call fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {PermissionItemData?.whatsapp && (
                          <Tooltip title="WhatsApp">
                            <IconButton sx={{ p: 0.5, color: "#25D366" }} onClick={() => handleWhatsApp(driver?.phone1)}>
                              <WhatsApp fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {PermissionItemData?.followup && (
                          <Tooltip title="Follow Up">
                            <IconButton sx={{ p: 0.5 }} color="secondary" onClick={() => handleFollowUp(driver)}>
                              <EventNote fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {PermissionItemData?.login && (
                          <Tooltip title={`Login as ${driver?.firstName || "Driver"}`}>
                            <IconButton sx={{ p: 0.5 }} color="info" onClick={() => handleLogin(driver)}>
                              <PersonIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {PermissionItemData?.update && (
                          <Tooltip title="Edit">
                            <IconButton sx={{ p: 0.5 }} onClick={() => navigate(`/driver-edit/${driver?.id}`)}>
                              <EditIcon color="primary" fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {PermissionItemData?.view && (
                          <Tooltip title="View">
                            <IconButton sx={{ p: 0.5 }} onClick={() => handleViewDriver(driver)}>
                              <VisibilityIcon color="primary" fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {PermissionItemData?.delete && (
                          <Tooltip title="Delete">
                            <IconButton sx={{ p: 0.5 }} onClick={() => handleDelete(driver?.id)}>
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
                    No drivers found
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
        count={filteredDrivers?.length || 0}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />

      {/* ✅ Drawer for View Driver Details */}
      {selectedCheckboxDrivers.length > 0 && (
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={handleCloseDrawer}
          PaperProps={{ sx: { width: 400, p: 3, marginTop: 8, marginBottom: "90px" } }}
        >
          <Typography variant="h6" fontWeight="bold" mb={2}  >
            Relocate Users
          </Typography>

          {loading ? (
            <Typography>Loading...</Typography>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, marginBottom: "90px" }}>
              {adminUsers.length > 0 ? (
                adminUsers
                  .filter(
                    (user) =>
                      ["Agent Driver", "Agent Customer"].includes(
                        user.rolepermission?.role?.name
                      )
                  )
                  .map((user) => (
                    <Box
                      key={user.id}
                      sx={{
                        border: "1px solid #ddd",
                        padding: "12px",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        boxShadow: "0px 3px 6px rgba(0,0,0,0.05)",
                      }}
                    >
                      {/* LEFT SIDE USER DETAILS */}
                      <Box >
                        <Typography fontWeight="bold" fontSize="15px">
                          {user.name}
                        </Typography>
                        <Typography fontSize="13px" color="gray">
                          {user.email}
                        </Typography>
                        <Typography fontSize="13px" color="primary.main">
                          {user.rolepermission?.role?.name || "No Role"}
                        </Typography>
                      </Box>

                      {/* RELOCATE BUTTON */}
                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          textTransform: "none",
                          borderRadius: "8px",
                          backgroundColor: "#3b82f6",
                        }}
                        onClick={() => handleRelocateUser(user)}
                      >
                        Relocate
                      </Button>
                    </Box>
                  ))
              ) : (
                <Typography>No users found.</Typography>
              )}
            </Box>

          )}
        </Drawer>

      )}
    </Box>
  );
};

export default DriverList;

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
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllService,
  deleteService,
  toggleStatus,
} from "../../redux/slices/ServiceSlice"; // ✅ Make sure this slice exists
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const ServiceTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { Service = [], loading } = useSelector(
    (state) => state.ServiceSlice
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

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
        const sourcePerm = RoleList.find((p) => p.name === "Master Service");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  // ✅ Fetch all Services on mount
  useEffect(() => {
    dispatch(getAllService()).then(res=>{
      console.log(res);
      
    });
  }, [dispatch]);

  // ✅ Toggle Status (Active/Inactive)
  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllService());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  // ✅ Edit Service
  const handleEdit = (Service) => {
    if (Service.status === "inactive") {
      toast.warn("⚠️ Please activate the Service before editing.");
      return;
    }
    navigate(`/services-edit/${Service.id}`);
  };

  // ✅ Delete Service
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this Service?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteService(id)).unwrap();
      toast.success("🗑️ Service deleted successfully");
      dispatch(getAllService());
    } catch (error) {
      toast.error("Error deleting Service");
    }
  };

  // ✅ Filter Service by Search
  const filteredService = Service.filter((s) =>
    s.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedService = filteredService.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box>
      <ToastContainer position="top-right" autoClose={2500} />
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h5" fontWeight={600}>
          Services List
        </Typography>
        <Box display="flex" gap={2}>
          <TextField
            size="small"
            label="Search by Name"
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
            {PermissionItemData?.add && (
          <Button
            variant="contained"
            onClick={() => navigate("/services-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Service
          </Button>
          )}
        </Box>
      </Box>

      {loading ? (
        <Typography align="center">Loading Services...</Typography>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Service Name</TableCell>
                 <TableCell sx={{ fontWeight: "bold" }}>Service Amount</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedService.length > 0 ? (
                paginatedService.map((Service, index) => (
                  <TableRow
                    key={Service.id}
                    sx={{
                      backgroundColor:
                        index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                      "& td": { py: 0.8 },
                    }}
                  >
                    <TableCell>{Service.name}</TableCell>
                      <TableCell>{Service.amount}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={Service.status}>
                          {PermissionItemData?.update && (
                        <Switch
                          checked={Service.status === "active"}
                          onChange={() =>
                            handleStatusToggle(Service.id, Service.status)
                          }
                          color="success"
                          size="small"
                        />
                        )}
                      </Tooltip>
                    </TableCell>
                    <TableCell align="center">
                        {PermissionItemData?.update && (
                      <Tooltip title="Edit">
                        <IconButton  sx={{ p: "4px", mx: "2px" }}  onClick={() => handleEdit(Service)}>
                          <EditIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
                        {PermissionItemData?.delete && (
                      <Tooltip title="Delete">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleDelete(Service.id)}>
                          <Delete color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} align="center">
                    No Services found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredService.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default ServiceTable;

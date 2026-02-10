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
  getAllVehicleType,
  deleteVehicleType,
  toggleStatus,
} from "../../redux/slices/VehicleTypeSlice"; // ✅ Make sure this slice exists
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const VehicleTypeTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { VehicleType = [], loading } = useSelector(
    (state) => state.VehicleTypeSlice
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
        const sourcePerm = RoleList.find((p) => p.name === "Vehicle Type");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  // ✅ Fetch all Vehicle Types on mount
  useEffect(() => {
    dispatch(getAllVehicleType()).then(res=>{
      console.log(res);
      
    });
  }, [dispatch]);

  // ✅ Toggle Status (Active/Inactive)
  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllVehicleType());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  // ✅ Edit VehicleType
  const handleEdit = (VehicleType) => {
    if (VehicleType.status === "inactive") {
      toast.warn("⚠️ Please activate the VehicleType before editing.");
      return;
    }
    navigate(`/vehicle-type-edit/${VehicleType.id}`);
  };

  // ✅ Delete VehicleType
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this VehicleType?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteVehicleType(id)).unwrap();
      toast.success("🗑️ VehicleType deleted successfully");
      dispatch(getAllVehicleType());
    } catch (error) {
      toast.error("Error deleting VehicleType");
    }
  };

  // ✅ Filter VehicleType by Search
  const filteredVehicleType = VehicleType.filter((s) =>
    s.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedVehicleType = filteredVehicleType.slice(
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
          Vehicle Types List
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
            onClick={() => navigate("/vehicle-type-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Vehicle Type
          </Button>
          )}
        </Box>
      </Box>

      {loading ? (
        <Typography align="center">Loading Vehicle Types...</Typography>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Vehicle Type Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedVehicleType.length > 0 ? (
                paginatedVehicleType.map((VehicleType, index) => (
                  <TableRow
                    key={VehicleType.id}
                    sx={{
                      backgroundColor:
                        index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                      "& td": { py: 0.8 },
                    }}
                  >
                    <TableCell>{VehicleType.name}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={VehicleType.status}>
                          {PermissionItemData?.update && (
                        <Switch
                          checked={VehicleType.status === "active"}
                          onChange={() =>
                            handleStatusToggle(VehicleType.id, VehicleType.status)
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
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleEdit(VehicleType)}>
                          <EditIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
                        {PermissionItemData?.delete && (
                      <Tooltip title="Delete">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleDelete(VehicleType.id)}>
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
                    No Vehicle Types found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredVehicleType.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default VehicleTypeTable;

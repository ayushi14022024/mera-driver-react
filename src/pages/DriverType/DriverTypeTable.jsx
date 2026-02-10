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
  getAllDriverType,
  deleteDriverType,
  toggleStatus,
} from "../../redux/slices/DriverTypeSlice"; // ✅ Make sure this slice exists
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const DriverTypeTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { DriverType = [], loading } = useSelector(
    (state) => state.DriverTypeSlice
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
          const sourcePerm = RoleList.find((p) => p.name === "Driver Type");
          setPermissionItemData(sourcePerm);
        }
      }, [singleAdminUserProfile]);
  
      
  // ✅ Fetch all driver types on mount
  useEffect(() => {
    dispatch(getAllDriverType()).then(res=>{
      console.log(res);
      
    });
  }, [dispatch]);

  // ✅ Toggle Status (Active/Inactive)
  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllDriverType());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  // ✅ Edit DriverType
  const handleEdit = (DriverType) => {
    if (DriverType.status === "inactive") {
      toast.warn("⚠️ Please activate the DriverType before editing.");
      return;
    }
    navigate(`/driver-type-edit/${DriverType.id}`);
  };

  // ✅ Delete DriverType
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this DriverType?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteDriverType(id)).unwrap();
      toast.success("🗑️ DriverType deleted successfully");
      dispatch(getAllDriverType());
    } catch (error) {
      toast.error("Error deleting DriverType");
    }
  };

  // ✅ Filter DriverType by Search
  const filteredDriverType = DriverType.filter((s) =>
    s.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedDriverType = filteredDriverType.slice(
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
          Driver Types List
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
            onClick={() => navigate("/driver-type-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Driver Type
          </Button>
          )}
        </Box>
      </Box>

      {loading ? (
        <Typography align="center">Loading driver types...</Typography>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Driver Type Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedDriverType.length > 0 ? (
                paginatedDriverType.map((DriverType, index) => (
                  <TableRow
                    key={DriverType.id}
                    sx={{
                      backgroundColor:
                        index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                      "& td": { py: 0.8 },
                    }}
                  >
                    <TableCell>{DriverType.name}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={DriverType.status}>
                         {PermissionItemData?.update && (
                        <Switch
                          checked={DriverType.status === "active"}
                          onChange={() =>
                            handleStatusToggle(DriverType.id, DriverType.status)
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
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleEdit(DriverType)}>
                          <EditIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
                       {PermissionItemData?.delete && (
                      <Tooltip title="Delete">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleDelete(DriverType.id)}>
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
                    No Driver Types found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredDriverType.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default DriverTypeTable;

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
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  getAllSubService,
  deleteSubService,
  toggleStatus,
} from "../../redux/slices/SubServiceSlice";
import { getAllActiveService } from "../../redux/slices/ServiceSlice";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const SubServiceTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { SubService = [], loading } = useSelector((SubService) => SubService.SubServiceSlice);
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
        const sourcePerm = RoleList.find((p) => p.name === "Master Sub Service");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  useEffect(() => {
    dispatch(getAllSubService()).then(res=>{
      console.log(res);
      
    });
    dispatch(getAllActiveService());
  }, [dispatch]);

  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllSubService());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  const handleEdit = (SubServiceData) => {
    if (SubServiceData.status === "inactive") {
      toast.warn("⚠️ Please activate the SubService before editing.");
      return;
    }
    navigate(`/sub-services-edit/${SubServiceData.id}`);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this SubService?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteSubService(id)).unwrap();
      toast.success("🗑️ SubService deleted successfully");
      dispatch(getAllSubService());
    } catch (error) {
      toast.error("Error deleting SubService");
    }
  };

  // ✅ Search & Filter
  const filteredSubService = SubService.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.service?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedSubService = filteredSubService.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box>
      <ToastContainer position="top-right" autoClose={2500} />

      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" fontWeight={600}>
          Sub Service List
        </Typography>
        <Box display="flex" gap={2}>
          <TextField
            size="small"
            label="Search by Name or Service"
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
            {PermissionItemData?.add && (
          <Button
            variant="contained"
            onClick={() => navigate("/sub-services-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Sub Service
          </Button>
          )}
        </Box>
      </Box>

      {/* Table */}
      <TableContainer component={Paper} elevation={1}>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
              <TableCell sx={{ fontWeight: "bold" }}>Sub Service Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Service</TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="center">
                Status
              </TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="center">
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedSubService.length > 0 ? (
              paginatedSubService.map((SubServiceData, index) => (
                <TableRow
                  key={SubServiceData.id}
                  sx={{
                    backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                    "& td": { py: 0.8 },
                  }}
                >
                  <TableCell>{SubServiceData.name}</TableCell>
                  <TableCell>{SubServiceData.service?.name || "N/A"}</TableCell>
                  <TableCell align="center">
                    <Tooltip title={SubServiceData.status === "active" ? "Active" : "Inactive"}>
                        {PermissionItemData?.update && (
                      <Switch
                        checked={SubServiceData.status === "active"}
                        onChange={() =>
                          handleStatusToggle(SubServiceData.id, SubServiceData.status)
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
                      <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleEdit(SubServiceData)}>
                        <EditIcon color="primary" />
                      </IconButton>
                    </Tooltip>
                    )}
                      {PermissionItemData?.delete && (
                    <Tooltip title="Delete">
                      <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleDelete(SubServiceData.id)}>
                        <Delete color="primary" />
                      </IconButton>
                    </Tooltip>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No Sub Services found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <TablePagination
        component="div"
        count={filteredSubService.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default SubServiceTable;

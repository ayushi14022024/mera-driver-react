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
  getAllState,
  deleteState,
  toggleStatus,
} from "../../redux/slices/StateSlice";
import { getAllActiveCountry } from "../../redux/slices/CountrySlice";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const StateTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { State = [], loading } = useSelector((state) => state.StateSlice);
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
        const sourcePerm = RoleList.find((p) => p.name === "State");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  useEffect(() => {
    dispatch(getAllState()).then(res=>{
      console.log(res);
      
    });
    dispatch(getAllActiveCountry());
  }, [dispatch]);

  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllState());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  const handleEdit = (stateData) => {
    if (stateData.status === "inactive") {
      toast.warn("⚠️ Please activate the State before editing.");
      return;
    }
    navigate(`/state-edit/${stateData.id}`);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this State?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteState(id)).unwrap();
      toast.success("🗑️ State deleted successfully");
      dispatch(getAllState());
    } catch (error) {
      toast.error("Error deleting state");
    }
  };

  // ✅ Search & Filter
  const filteredState = State.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.country?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedState = filteredState.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box>
      <ToastContainer position="top-right" autoClose={2500} />

      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" fontWeight={600}>
          State List
        </Typography>
        <Box display="flex" gap={2}>
          <TextField
            size="small"
            label="Search by Name, Code or Country"
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
            {PermissionItemData?.add && (
          <Button
            variant="contained"
            onClick={() => navigate("/state-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New State
          </Button>
          )}
        </Box>
      </Box>

      {/* Table */}
      <TableContainer component={Paper} elevation={1}>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
              <TableCell sx={{ fontWeight: "bold" }}>State Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>State Code</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Country</TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="center">
                Status
              </TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="center">
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedState.length > 0 ? (
              paginatedState.map((stateData, index) => (
                <TableRow
                  key={stateData.id}
                  sx={{
                    backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                    "& td": { py: 0.8 },
                  }}
                >
                  <TableCell>{stateData.name}</TableCell>
                  <TableCell>{stateData.code}</TableCell>
                  <TableCell>{stateData.country?.name || "N/A"}</TableCell>
                  <TableCell align="center">
                    <Tooltip title={stateData.status === "active" ? "Active" : "Inactive"}>
                        {PermissionItemData?.update && (
                      <Switch
                        checked={stateData.status === "active"}
                        onChange={() =>
                          handleStatusToggle(stateData.id, stateData.status)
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
                      <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleEdit(stateData)}>
                        <EditIcon color="primary" />
                      </IconButton>
                    </Tooltip>
                    )}
                      {PermissionItemData?.delete && (
                    <Tooltip title="Delete">
                      <IconButton  sx={{ p: "4px", mx: "2px" }}  onClick={() => handleDelete(stateData.id)}>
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
                  No states found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <TablePagination
        component="div"
        count={filteredState.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default StateTable;

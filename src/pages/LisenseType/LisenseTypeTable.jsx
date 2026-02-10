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
  getAllLisenseType,
  deleteLisenseType,
  toggleStatus,
} from "../../redux/slices/LisenseTypeSlice"; // ✅ Make sure this slice exists
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const LisenseTypeTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { LisenseType = [], loading } = useSelector(
    (state) => state.LisenseTypeSlice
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
        const sourcePerm = RoleList.find((p) => p.name === "Licence Type");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  // ✅ Fetch all Lisense Types on mount
  useEffect(() => {
    dispatch(getAllLisenseType()).then(res=>{
      console.log(res);
      
    });
  }, [dispatch]);

  // ✅ Toggle Status (Active/Inactive)
  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllLisenseType());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  // ✅ Edit LisenseType
  const handleEdit = (LisenseType) => {
    if (LisenseType.status === "inactive") {
      toast.warn("⚠️ Please activate the LisenseType before editing.");
      return;
    }
    navigate(`/lisense-type-edit/${LisenseType.id}`);
  };

  // ✅ Delete LisenseType
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this LisenseType?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteLisenseType(id)).unwrap();
      toast.success("🗑️ LisenseType deleted successfully");
      dispatch(getAllLisenseType());
    } catch (error) {
      toast.error("Error deleting LisenseType");
    }
  };

  // ✅ Filter LisenseType by Search
  const filteredLisenseType = LisenseType.filter((s) =>
    s.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedLisenseType = filteredLisenseType.slice(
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
          Lisense Types List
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
            onClick={() => navigate("/lisense-type-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Lisense Type
          </Button>
          )}
        </Box>
      </Box>

      {loading ? (
        <Typography align="center">Loading Lisense Types...</Typography>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Lisense Type Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedLisenseType.length > 0 ? (
                paginatedLisenseType.map((LisenseType, index) => (
                  <TableRow
                    key={LisenseType.id}
                    sx={{
                      backgroundColor:
                        index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                      "& td": { py: 0.8 },
                    }}
                  >
                    <TableCell>{LisenseType.name}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={LisenseType.status}>
                         {PermissionItemData?.update && (
                        <Switch
                          checked={LisenseType.status === "active"}
                          onChange={() =>
                            handleStatusToggle(LisenseType.id, LisenseType.status)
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
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleEdit(LisenseType)}>
                          <EditIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
                       {PermissionItemData?.delete && (
                      <Tooltip title="Delete">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleDelete(LisenseType.id)}>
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
                    No Lisense Types found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredLisenseType.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default LisenseTypeTable;

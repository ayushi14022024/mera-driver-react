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
  getAllExpectedSalary,
  deleteExpectedSalary,
  toggleStatus,
} from "../../redux/slices/ExpectedSalarySlice"; // ✅ Make sure this slice exists
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const ExpectedSalaryTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { ExpectedSalary = [], loading } = useSelector(
    (state) => state.ExpectedSalarySlice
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
        const sourcePerm = RoleList.find((p) => p.name === "Expected Salary");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  // ✅ Fetch all ExpectedSalarys on mount
  useEffect(() => {
    dispatch(getAllExpectedSalary()).then(res=>{
      console.log(res);
      
    });
  }, [dispatch]);

  // ✅ Toggle Status (Active/Inactive)
  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllExpectedSalary());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  // ✅ Edit ExpectedSalary
  const handleEdit = (ExpectedSalary) => {
    if (ExpectedSalary.status === "inactive") {
      toast.warn("⚠️ Please activate the ExpectedSalary before editing.");
      return;
    }
    navigate(`/expected-salary-edit/${ExpectedSalary.id}`);
  };

  // ✅ Delete ExpectedSalary
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this Expected Salary?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteExpectedSalary(id)).unwrap();
      toast.success("🗑️ ExpectedSalary deleted successfully");
      dispatch(getAllExpectedSalary());
    } catch (error) {
      toast.error("Error deleting Expected Salary");
    }
  };

  // ✅ Filter ExpectedSalary by Search
  const filteredExpectedSalary = ExpectedSalary.filter((s) =>
    s.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedExpectedSalary = filteredExpectedSalary.slice(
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
          Expected Salary List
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
            onClick={() => navigate("/expected-salary-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Expected Salary
          </Button>
          )}
        </Box>
      </Box>

      {loading ? (
        <Typography align="center">Loading Expected Salarys...</Typography>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
                 <TableCell sx={{ fontWeight: "bold" }}>Salary</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedExpectedSalary.length > 0 ? (
                paginatedExpectedSalary.map((ExpectedSalary, index) => (
                  <TableRow
                    key={ExpectedSalary.id}
                    sx={{
                      backgroundColor:
                        index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                      "& td": { py: 0.8 },
                    }}
                  >
                    <TableCell>{ExpectedSalary.name}</TableCell>
                      <TableCell>{ExpectedSalary.salary}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={ExpectedSalary.status}>
                         {PermissionItemData?.update && (
                        <Switch
                          checked={ExpectedSalary.status === "active"}
                          onChange={() =>
                            handleStatusToggle(ExpectedSalary.id, ExpectedSalary.status)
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
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleEdit(ExpectedSalary)}>
                          <EditIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
                       {PermissionItemData?.delete && (
                      <Tooltip title="Delete">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleDelete(ExpectedSalary.id)}>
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
                    No Expected Salary found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredExpectedSalary.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default ExpectedSalaryTable;

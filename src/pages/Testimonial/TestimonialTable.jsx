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
import ViewIcon from "@mui/icons-material/Visibility";
import { Delete } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllTestimonial,
  deleteTestimonial,
  toggleStatus,
} from "../../redux/slices/TestimonialSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const TestimonialTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { Testimonial = [], loading } = useSelector((state) => state.TestimonialSlice);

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
        const sourcePerm = RoleList.find((p) => p.name === "Testimonial");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  // ✅ Fetch all Testimonial on mount
  useEffect(() => {
    dispatch(getAllTestimonial());
  }, [dispatch]);

  // ✅ Toggle Status (Active/Inactive)
  const handleStatusToggle = async (id, currentStatus) => {
    try {
       const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllTestimonial());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  // ✅ Edit Testimonial
  const handleEdit = (Testimonial) => {
    if (Testimonial.status === "inactive") {
      toast.warn("⚠️ Please activate the Testimonial before editing.");
      return;
    }
    navigate(`/testimonial-edit/${Testimonial.id}`);
  };
    const handleView = (Testimonial) => {
    navigate(`/testimonial-view/${Testimonial.id}`);
  };

  // ✅ Delete Testimonial
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this Testimonial?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteTestimonial(id)).unwrap();
      toast.success("🗑️ Testimonial deleted successfully");
      dispatch(getAllTestimonial());
    } catch (error) {
      toast.error("Error deleting Testimonial");
    }
  };

  // ✅ Filter Testimonials by Search
  const filteredTestimonial = Testimonial.filter((s) =>
    s.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedTestimonial = filteredTestimonial.slice(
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
          Testimonial List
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
            onClick={() => navigate("/testimonial-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Testimonial
          </Button>
          )}
        </Box>
      </Box>

      {loading ? (
        <Typography align="center">Loading Testimonial...</Typography>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Testimonial Name</TableCell>
                 <TableCell sx={{ fontWeight: "bold" }}>Designation</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Location</TableCell>
                 
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedTestimonial.length > 0 ? (
                paginatedTestimonial.map((Testimonial, index) => (
                  <TableRow
                    key={Testimonial.id}
                    sx={{
                      backgroundColor:
                        index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                      "& td": { py: 0.8 },
                    }}
                  >
                    <TableCell>{Testimonial.name}</TableCell>
                    <TableCell>{Testimonial.designation}</TableCell>
                     <TableCell>{Testimonial.location}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={Testimonial.status}>
                          {PermissionItemData?.update && (
                        <Switch
                          checked={Testimonial.status === "active"}
                          onChange={() =>
                            handleStatusToggle(Testimonial.id, Testimonial.status)
                          }
                          color="success"
                          size="small"
                        />
                        )}
                      </Tooltip>
                    </TableCell>
                    <TableCell align="center">
                        {PermissionItemData?.view && (
                       <Tooltip title="View">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleView(Testimonial)}>
                          <ViewIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
                        {PermissionItemData?.update && (
                      <Tooltip title="Edit">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleEdit(Testimonial)}>
                          <EditIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
                        {PermissionItemData?.delete && (
                      <Tooltip title="Delete">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleDelete(Testimonial.id)}>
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
                    No Testimonial found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredTestimonial.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default TestimonialTable;

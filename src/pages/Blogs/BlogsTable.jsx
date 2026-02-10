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
  getAllBlogs,
  deleteBlogs,
  toggleStatus,
} from "../../redux/slices/BlogsSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const BlogsTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { Blogs = [], loading } = useSelector((state) => state.BlogsSlice);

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
        const sourcePerm = RoleList.find((p) => p.name === "Blogs");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  // ✅ Fetch all Blogs on mount
  useEffect(() => {
    dispatch(getAllBlogs());
  }, [dispatch]);

  // ✅ Toggle Status (Active/Inactive)
  const handleStatusToggle = async (id, currentStatus) => {
    try {
       const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllBlogs());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  // ✅ Edit Blogs
  const handleEdit = (Blogs) => {
    if (Blogs.status === "inactive") {
      toast.warn("⚠️ Please activate the Blogs before editing.");
      return;
    }
    navigate(`/blogs-edit/${Blogs.id}`);
  };

      const handleView = (data) => {
    navigate(`/blogs-view/${data.id}`);
  };

  // ✅ Delete Blogs
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this Blogs?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteBlogs(id)).unwrap();
      toast.success("🗑️ Blogs deleted successfully");
      dispatch(getAllBlogs());
    } catch (error) {
      toast.error("Error deleting Blogs");
    }
  };

  // ✅ Filter Blogss by Search
  const filteredBlogs = Blogs.filter((s) =>
    s.title?.toLowerCase().includes(searchTerm.toLowerCase()) 
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedBlogs = filteredBlogs.slice(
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
          Blogs List
        </Typography>
        <Box display="flex" gap={2}>
          <TextField
            size="small"
            label="Search by Title"
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
           {PermissionItemData?.add && (
          <Button
            variant="contained"
            onClick={() => navigate("/blogs-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Blogs
          </Button>
          )}
        </Box>
      </Box>

      {loading ? (
        <Typography align="center">Loading Blogs...</Typography>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Title</TableCell>
                 <TableCell sx={{ fontWeight: "bold" }}>Alt Tag</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Meta Tag</TableCell>
                 
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedBlogs.length > 0 ? (
                paginatedBlogs.map((Blogs, index) => (
                  <TableRow
                    key={Blogs.id}
                    sx={{
                      backgroundColor:
                        index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                      "& td": { py: 0.8 },
                    }}
                  >
                    <TableCell>{Blogs.title}</TableCell>
                    <TableCell>{Blogs.alt_tag}</TableCell>
                     <TableCell>{Blogs.meta_tags}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={Blogs.status}>
                         {PermissionItemData?.update && (
                        <Switch
                          checked={Blogs.status === "active"}
                          onChange={() =>
                            handleStatusToggle(Blogs.id, Blogs.status)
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
                                              <IconButton  sx={{ p: "4px", mx: "2px" }}  onClick={() => handleView(Blogs)}>
                                                <ViewIcon color="primary" />
                                              </IconButton>
                                            </Tooltip>
                                            )}
 {PermissionItemData?.update && (
                      <Tooltip title="Edit">
                        <IconButton  sx={{ p: "4px", mx: "2px" }}  onClick={() => handleEdit(Blogs)}>
                          <EditIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
 {PermissionItemData?.delete && (
                      <Tooltip title="Delete">
                        <IconButton  sx={{ p: "4px", mx: "2px" }}  onClick={() => handleDelete(Blogs.id)}>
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
                    No Blogs found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredBlogs.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default BlogsTable;

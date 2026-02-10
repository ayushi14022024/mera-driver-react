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
  getAllFeedBackVedio,
  deleteFeedBackVedio,
  toggleStatus,
} from "../../redux/slices/FeedBackVedioSlice"; // ✅ Make sure this slice exists
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const FeedBackVedioTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { FeedBackVedio = [], loading } = useSelector(
    (state) => state.FeedBackVedioSlice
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
        const sourcePerm = RoleList.find((p) => p.name === "Feed Back Video");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  // ✅ Fetch all Feed Back Vedios on mount
  useEffect(() => {
    dispatch(getAllFeedBackVedio()).then(res=>{
      console.log(res);
      
    });
  }, [dispatch]);

  // ✅ Toggle Status (Active/Inactive)
  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllFeedBackVedio());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  // ✅ Edit FeedBackVedio
  const handleEdit = (FeedBackVedio) => {
    if (FeedBackVedio.status === "inactive") {
      toast.warn("⚠️ Please activate the FeedBackVedio before editing.");
      return;
    }
    navigate(`/feed-back-vedio-edit/${FeedBackVedio.id}`);
  };
  const handleView = (data) => {
    navigate(`/feed-back-vedio-view/${data.id}`);
  };
  // ✅ Delete FeedBackVedio
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this FeedBackVedio?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteFeedBackVedio(id)).unwrap();
      toast.success("🗑️ FeedBackVedio deleted successfully");
      dispatch(getAllFeedBackVedio());
    } catch (error) {
      toast.error("Error deleting FeedBackVedio");
    }
  };

  // ✅ Filter FeedBackVedio by Search
  const filteredFeedBackVedio = FeedBackVedio.filter((s) =>
    s.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedFeedBackVedio = filteredFeedBackVedio.slice(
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
          Feed Back Vedios List
        </Typography>
        <Box display="flex" gap={2}>
          <TextField
            size="small"
            label="Search by Category"
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
           {PermissionItemData?.add && (
          <Button
            variant="contained"
            onClick={() => navigate("/feed-back-vedio-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Feed Back Vedio
          </Button>
          )}
        </Box>
      </Box>

      {loading ? (
        <Typography align="center">Loading Feed Back Vedios...</Typography>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Category</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedFeedBackVedio.length > 0 ? (
                paginatedFeedBackVedio.map((FeedBackVedio, index) => (
                  <TableRow
                    key={FeedBackVedio.id}
                    sx={{
                      backgroundColor:
                        index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                      "& td": { py: 0.8 },
                    }}
                  >
                    <TableCell>{FeedBackVedio.category}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={FeedBackVedio.status}>
                         {PermissionItemData?.update && (
                        <Switch
                          checked={FeedBackVedio.status === "active"}
                          onChange={() =>
                            handleStatusToggle(FeedBackVedio.id, FeedBackVedio.status)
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
                                              <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleView(FeedBackVedio)}>
                                                <ViewIcon color="primary" />
                                              </IconButton>
                                            </Tooltip>
                                            )}
                                             {PermissionItemData?.update && (
                      <Tooltip title="Edit">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleEdit(FeedBackVedio)}>
                          <EditIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
                       {PermissionItemData?.delete && (
                      <Tooltip title="Delete">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleDelete(FeedBackVedio.id)}>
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
                    No Feed Back Vedios found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredFeedBackVedio.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default FeedBackVedioTable;

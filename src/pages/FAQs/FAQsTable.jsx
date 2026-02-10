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
  getAllFaq,
  deleteFaq,
  toggleStatus,
} from "../../redux/slices/FaqSlice"; // ✅ Make sure this slice exists
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const FaqTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { Faq = [], loading } = useSelector(
    (state) => state.FaqSlice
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
        const sourcePerm = RoleList.find((p) => p.name === "FAQs");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  // ✅ Fetch all Faqs on mount
  useEffect(() => {
    dispatch(getAllFaq()).then(res=>{
      console.log(res);
      
    });
  }, [dispatch]);

  // ✅ Toggle Status (Active/Inactive)
  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllFaq());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  // ✅ Edit Faq
  const handleEdit = (Faq) => {
    if (Faq.status === "inactive") {
      toast.warn("⚠️ Please activate the Faq before editing.");
      return;
    }
    navigate(`/faqs-edit/${Faq.id}`);
  };

  // ✅ Delete Faq
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this Faq?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteFaq(id)).unwrap();
      toast.success("🗑️ Faq deleted successfully");
      dispatch(getAllFaq());
    } catch (error) {
      toast.error("Error deleting Faq");
    }
  };

  // ✅ Filter Faq by Search
  const filteredFaq = Faq.filter((s) =>
    s.qustion?.toLowerCase().includes(searchTerm.toLowerCase()) ||
   s.answer?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedFaq = filteredFaq.slice(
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
          Faqs List
        </Typography>
        <Box display="flex" gap={2}>
          <TextField
            size="small"
            label="Search by Qustion"
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
           {PermissionItemData?.add && (
          <Button
            variant="contained"
            onClick={() => navigate("/faqs-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Faq
          </Button>
          )}
        </Box>
      </Box>

      {loading ? (
        <Typography align="center">Loading Faqs...</Typography>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Qustion</TableCell>
                 <TableCell sx={{ fontWeight: "bold" }}>Answer</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedFaq.length > 0 ? (
                paginatedFaq.map((Faq, index) => (
                  <TableRow
                    key={Faq.id}
                    sx={{
                      backgroundColor:
                        index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                      "& td": { py: 0.8 },
                    }}
                  >
                    <TableCell>{Faq.qustion}</TableCell>
                      <TableCell>{Faq.answer}</TableCell>
                    <TableCell align="center">
                      <Tooltip title={Faq.status}>
                         {PermissionItemData?.update && (
                        <Switch
                          checked={Faq.status === "active"}
                          onChange={() =>
                            handleStatusToggle(Faq.id, Faq.status)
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
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleEdit(Faq)}>
                          <EditIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
                       {PermissionItemData?.delete && (
                      <Tooltip title="Delete">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleDelete(Faq.id)}>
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
                    No Faqs found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredFaq.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default FaqTable;

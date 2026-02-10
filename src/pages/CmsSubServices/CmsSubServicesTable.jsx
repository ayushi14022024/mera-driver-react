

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
  getAllCmsSubService,
  deleteCmsSubService,
  toggleStatus,
} from "../../redux/slices/CmsSubServiceSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAllActiveCmsService } from "../../redux/slices/CmsServiceSlice";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const CmsSubServiceTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { CmsSubService = [], loading } = useSelector((state) => state.CmsSubServiceSlice);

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
        const sourcePerm = RoleList.find((p) => p.name === "CMS Sub Service");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  // ✅ Fetch all CmsSubService on mount
  useEffect(() => {
    dispatch(getAllCmsSubService()).then(res=>{
      console.log(res);
    });
     dispatch(getAllActiveCmsService());
  }, [dispatch]);

  // ✅ Toggle Status (Active/Inactive)
  const handleStatusToggle = async (id, currentStatus) => {
    try {
       const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllCmsSubService());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  // ✅ Edit CmsSubService
  const handleEdit = (CmsSubService) => {
    if (CmsSubService.status === "inactive") {
      toast.warn("⚠️ Please activate the CmsSubService before editing.");
      return;
    }
    navigate(`/cms-sub-service-edit/${CmsSubService.id}`);
  };
  
  const handleView = (data) => {
    navigate(`/cms-sub-service-view/${data.id}`);
  };
  
  // ✅ Delete CmsSubService
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this CmsSubService?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteCmsSubService(id)).unwrap();
      toast.success("🗑️ CmsSubService deleted successfully");
      dispatch(getAllCmsSubService());
    } catch (error) {
      toast.error("Error deleting CmsSubService");
    }
  };

  // ✅ Filter CmsSubServices by Search
  const filteredCmsSubService = CmsSubService.filter((s) =>
    s.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.cmsservice?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedCmsSubService = filteredCmsSubService.slice(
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
          Cms Sub Service List
        </Typography>
        <Box display="flex" gap={2}>
          <TextField
            size="small"
            label="Search by Title & Service Name"
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
           {PermissionItemData?.add && (
          <Button
            variant="contained"
            onClick={() => navigate("/cms-sub-service-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Cms Sub Service
          </Button>
          )}
        </Box>
      </Box>

      {loading ? (
        <Typography align="center">Loading Cms Sub Service...</Typography>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                  <TableCell sx={{ fontWeight: "bold" }}>Service Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Title</TableCell>
                 <TableCell sx={{ fontWeight: "bold" }}>Details</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Image</TableCell>
                 
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Status
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedCmsSubService.length > 0 ? (
                paginatedCmsSubService.map((CmsSubService, index) => (
                  <TableRow
                    key={CmsSubService.id}
                    sx={{
                      backgroundColor:
                        index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                      "& td": { py: 0.8 },
                    }}
                  >
                      <TableCell>{CmsSubService.cmsservice?.name || "N/A"}</TableCell>
                    <TableCell>{CmsSubService.title}</TableCell>
                    <TableCell>{CmsSubService.details}</TableCell>
               <TableCell>
  {CmsSubService.image ? (
    <img
      src={CmsSubService.image}
      alt="Service"
      style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" }}
    />
  ) : (
    "No Image"
  )}
</TableCell>

                    <TableCell align="center">
                      <Tooltip title={CmsSubService.status}>
                         {PermissionItemData?.update && (
                        <Switch
                          checked={CmsSubService.status === "active"}
                          onChange={() =>
                            handleStatusToggle(CmsSubService.id, CmsSubService.status)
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
      <IconButton 
        sx={{ p: "4px", mx: "2px" }} 
        onClick={() => handleView(CmsSubService)}
      >
        <ViewIcon color="primary" fontSize="small" />
      </IconButton>
    </Tooltip>
  )}

  {PermissionItemData?.update && (
    <Tooltip title="Edit">
      <IconButton 
        sx={{ p: "4px", mx: "2px" }} 
        onClick={() => handleEdit(CmsSubService)}
      >
        <EditIcon color="primary" fontSize="small" />
      </IconButton>
    </Tooltip>
  )}

  {PermissionItemData?.delete && (
    <Tooltip title="Delete">
      <IconButton 
        sx={{ p: "4px", mx: "2px" }} 
        onClick={() => handleDelete(CmsSubService.id)}
      >
        <Delete color="primary" fontSize="small" />
      </IconButton>
    </Tooltip>
  )}
</TableCell>

                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} align="center">
                    No Cms Sub Service found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredCmsSubService.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default CmsSubServiceTable;

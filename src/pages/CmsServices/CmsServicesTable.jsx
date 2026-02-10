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
  getAllCmsService,
  deleteCmsService,
  toggleStatus,
} from "../../redux/slices/CmsServiceSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const CmsServiceTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { CmsService = [], loading } = useSelector((state) => state.CmsServiceSlice);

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
        const sourcePerm = RoleList.find((p) => p.name === "CMS Service");
        setPermissionItemData(sourcePerm);
      }
    }, [singleAdminUserProfile]);

    
  // ✅ Fetch all CmsService on mount
  useEffect(() => {
    dispatch(getAllCmsService()).then(res=>{
      console.log(res);
    });
  }, [dispatch]);

  // ✅ Toggle Status (Active/Inactive)
  const handleStatusToggle = async (id, currentStatus) => {
    try {
       const newStatus = currentStatus === "active" ? "inactive" : "active";
      await dispatch(toggleStatus({ id, status: newStatus })).unwrap();
      toast.success(`Status updated to ${newStatus}`);
      dispatch(getAllCmsService());
    } catch (error) {
      console.error("Error toggling status:", error);
      toast.error("Error updating status");
    }
  };

  // ✅ Edit CmsService
  const handleEdit = (CmsService) => {
    if (CmsService.status === "inactive") {
      toast.warn("⚠️ Please activate the CmsService before editing.");
      return;
    }
    navigate(`/cms-service-edit/${CmsService.id}`);
  };
     const handleView = (data) => {
    navigate(`/cms-service-view/${data.id}`);
  };
  // ✅ Delete CmsService
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this CmsService?"
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteCmsService(id)).unwrap();
      toast.success("🗑️ CmsService deleted successfully");
      dispatch(getAllCmsService());
    } catch (error) {
      toast.error("Error deleting CmsService");
    }
  };

  // ✅ Filter CmsServices by Search
  const filteredCmsService = CmsService.filter((s) =>
    s.name?.toLowerCase().includes(searchTerm.toLowerCase()) 
  );

  // ✅ Pagination
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedCmsService = filteredCmsService.slice(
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
          Cms Service List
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
            onClick={() => navigate("/cms-service-form")}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add New Cms Service
          </Button>
          )}
        </Box>
      </Box>

      {loading ? (
        <Typography align="center">Loading Cms Service...</Typography>
      ) : (
        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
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
              {paginatedCmsService.length > 0 ? (
                paginatedCmsService.map((CmsService, index) => (
                  <TableRow
                    key={CmsService.id}
                    sx={{
                      backgroundColor:
                        index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                      "& td": { py: 0.8 },
                    }}
                  >
                    <TableCell>{CmsService.name}</TableCell>
                    <TableCell>{CmsService.details}</TableCell>
               <TableCell>
  {CmsService.image ? (
    <img
      src={CmsService.image}
      alt="Service"
      style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" }}
    />
  ) : (
    "No Image"
  )}
</TableCell>

                    <TableCell align="center">
                      <Tooltip title={CmsService.status}>
                         {PermissionItemData?.update && (
                        <Switch
                          checked={CmsService.status === "active"}
                          onChange={() =>
                            handleStatusToggle(CmsService.id, CmsService.status)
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
                                              <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleView(CmsService)}>
                                                <ViewIcon color="primary" />
                                              </IconButton>
                                            </Tooltip>
                                            )}
                                             {PermissionItemData?.update && (
                      <Tooltip title="Edit">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleEdit(CmsService)}>
                          <EditIcon color="primary" />
                        </IconButton>
                      </Tooltip>
                      )}
                       {PermissionItemData?.delete && (
                      <Tooltip title="Delete">
                        <IconButton   sx={{ p: "4px", mx: "2px" }} onClick={() => handleDelete(CmsService.id)}>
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
                    No Cms Service found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredCmsService.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default CmsServiceTable;

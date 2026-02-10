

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
import LoginIcon from "@mui/icons-material/Login";
import ViewIcon from "@mui/icons-material/Visibility";
import { Delete } from "@mui/icons-material";
import CircularProgress from "@mui/material/CircularProgress";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllFranchiseComponyInfo,
  deleteFranchiseComponyInfo,
  toggleStatus,
} from "../../redux/slices/FranchiseComponyInfoSlice";
import {
  getAllActiveFranchiseContactInfoByComponyId,
} from "../../redux/slices/FranchiseContactInfoSlice.js";
import {
  getAllActiveFranchiseBankInfoByContactId,
} from "../../redux/slices/FranchiseBankInfoSlice.js";
import {
  getAllActiveFranchiseAdminSectionInfoByBankId,
} from "../../redux/slices/FranchiseAdminSectionSlice.js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { loginAdminUser } from "../../redux/slices/AdminUserSlice.js";
import { getAdminUserProfile } from "../../redux/slices/AdminUserSlice";

const FranchiseTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { FranchiseComponyInfo = [], loading } = useSelector(
    (state) => state.FranchiseComponyInfoSlice
  );
  const { ActiveFranchiseContactInfoByIds = [] } = useSelector(
    (state) => state.FranchiseContactInfoSlice
  );
  const { ActiveFranchiseBankInfoByIds = [] } = useSelector(
    (state) => state.FranchiseBankInfoSlice
  );
  const { ActiveFranchiseAdminSectionInfoByIds = [] } = useSelector(
    (state) => state.FranchiseAdminSectionSlice
  );
  const isLoading =
    loading ||
     FranchiseComponyInfo.length === 0 
    // ActiveFranchiseContactInfoByIds.length === 0 ||
    // ActiveFranchiseBankInfoByIds.length === 0 ||
    // ActiveFranchiseAdminSectionInfoByIds.length === 0;

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const { singleAdminUserProfile } = useSelector(
    (state) => state.AdminUserSlice
  );
  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (userId) dispatch(getAdminUserProfile(userId));
  }, [dispatch]);


  const [PermissionItemData, setPermissionItemData] = useState(null);

  useEffect(() => {
    if (singleAdminUserProfile?.rolepermission?.permissions) {
      const RoleList = singleAdminUserProfile.rolepermission.permissions;
      const sourcePerm = RoleList.find((p) => p.name === "Franchise");
      setPermissionItemData(sourcePerm);
    }
  }, [singleAdminUserProfile]);


  useEffect(() => {
    dispatch(getAllFranchiseComponyInfo()).then(res=>{
      console.log(res,"compony response............");
      
    })
  }, [dispatch]);

  useEffect(() => {
    if (!FranchiseComponyInfo?.length) return;

    FranchiseComponyInfo.forEach((company) => {
      dispatch(getAllActiveFranchiseContactInfoByComponyId(
        company.id
      )).then(
        (res) => {
          const contacts = Array.isArray(res?.payload)
            ? res.payload
            : res?.payload || [];

          contacts.forEach((contact) => {
            dispatch(getAllActiveFranchiseBankInfoByContactId(contact.id)).then(
              (res2) => {
                const banks = Array.isArray(res2?.payload)
                  ? res2.payload
                  : res2?.payload || [];

                banks.forEach((bank) => {
                  dispatch(
                    getAllActiveFranchiseAdminSectionInfoByBankId(bank.id)
                  );
                });
              }
            );
          });
        }
      );
    });
  }, [FranchiseComponyInfo, dispatch]);


  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    await dispatch(toggleStatus({ id, status: newStatus }));
    dispatch(getAllFranchiseComponyInfo());
    toast.success(`Status updated to ${newStatus}`);
  };

  const handleEdit = (Franchise) => {

    if (Franchise.status === "inactive") {
      toast.warn("⚠️ Please activate the Franchise before editing.");
      return;
    }
    navigate(`/franchise-edit/${Franchise.id}`);
    window.location.reload();
  };
  const handleAdd = () => {
    navigate("/franchise-form")
    window.location.reload();
  };
  const handleView = (data) => {
    navigate(`/franchise-view/${data.id}`);
     window.location.reload();
  };
  const handleLogin = async (user) => {

    let data = user.adminuser;
    try {

      // localStorage.clear();


      const loginPayload = {
        email: data.email || null,
        phone_number: data.phone_number || null,
        password: data.password || null,
      };

      const response = await dispatch(loginAdminUser(loginPayload)).unwrap();
      const loginData = response.data;

      if (!loginData) throw new Error("Invalid user login data");
      if (localStorage.getItem("userId")) {
        const currentUser = {
          userId: localStorage.getItem("userId"),
          roleId: localStorage.getItem("roleId"),
          roleName: localStorage.getItem("roleName"),
          userName: localStorage.getItem("userName"),
          email: localStorage.getItem("email"),
          phone_number: localStorage.getItem("phone_number"),
          permissions: localStorage.getItem("permissions"),
          lastLogin: localStorage.getItem("lastLogin"),
          token: localStorage.getItem("token"),
        };

        localStorage.setItem("originalUser", JSON.stringify(currentUser));
      }
      const roleInfo = loginData.rolepermission?.role;
      const roleId = roleInfo?.id;
      const roleName = roleInfo?.name;


      localStorage.setItem("userId", loginData.id);
      localStorage.setItem("roleId", roleId);
      localStorage.setItem("roleName", roleName);
      localStorage.setItem("userName", loginData.name);
      localStorage.setItem("email", loginData.email);
      localStorage.setItem("phone_number", loginData.phone_number);
      localStorage.setItem("permissions", JSON.stringify(loginData.rolepermission?.permissions));
  localStorage.setItem("token", loginData.token);

      if (roleName === "Franchise") {
        toast.success("✅ Login successful (Franchise)!");
        navigate(`/franchise-edit/${user.id}`);

      } else {
        toast.success("✅ Login successful!");
        navigate("/dashboard");
      }
      window.location.reload();
    } catch (err) {
      console.error(err);
      toast.error("Login failed");
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure want to delete this Franchise?")) return;
    await dispatch(deleteFranchiseComponyInfo(id));
    dispatch(getAllFranchiseComponyInfo());
    toast.success("Franchise deleted successfully");
     window.location.reload();
  };

  const filteredFranchise = FranchiseComponyInfo.filter((s) =>
    s.compony_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedFranchise = filteredFranchise.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const getContactData = (componyId) =>
    ActiveFranchiseContactInfoByIds.find(
      (c) => c.franchisecomponyinfoId === componyId
    ) || {};

  const getBankData = (contactId) =>
    ActiveFranchiseBankInfoByIds.find((b) => b.franchisecontactinfoId === contactId
    ) || {};

  const getAdminData = (bankId) =>
    ActiveFranchiseAdminSectionInfoByIds.find(
      (a) => a.franchisebankinfoId === bankId
    ) || {};

  return (
    <Box>
      <ToastContainer />
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Typography variant="h5" fontWeight={600}>
          Franchises List
        </Typography>

        <Box display="flex" gap={2}>
          <TextField
            size="small"
            label="Search Company Name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {PermissionItemData?.add && (
            <Button variant="contained" onClick={() => handleAdd()}>
              Add New Franchise
            </Button>
          )}
        </Box>
      </Box>



      {isLoading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
          <CircularProgress />
        </Box>
      ) : (

        <TableContainer component={Paper} elevation={1}>
          <Table size="small">
            <TableHead >
              <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                <TableCell sx={{ fontWeight: "bold" }}>Company</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Email</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Phone</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Bank Account</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Commission Pay</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">Status</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {paginatedFranchise.map((company, i) => {

                const contact = getContactData(company.id);
                const bank = getBankData(contact.id);
                const admin = getAdminData(bank.id);



                return (
                  <TableRow sx={{
                    backgroundColor:
                      i % 2 === 0 ? "#f9f9f9" : "#ffffff",
                    "& td": { py: 0.8 },
                  }} key={company.id}>
                    <TableCell>{company.compony_name}</TableCell>
                    <TableCell>{company.email}</TableCell>
                    <TableCell>{contact.phone || "-"}</TableCell>
                    <TableCell>{bank.account_number || "-"}</TableCell>
                    <TableCell>{admin.commission_pay || "-"}</TableCell>

                    <TableCell align="center">
                      {PermissionItemData?.update && (
                        <Switch
                          checked={company.status === "active"}
                          onChange={() => handleStatusToggle(company.id, company.status)}
                          color="success"
                          size="small"
                        />
                      )}
                    </TableCell>

                    <TableCell align="center">

                      {PermissionItemData?.login && (
                        <Tooltip title="Login">
                          <IconButton sx={{ p: "4px", mx: "2px" }} onClick={() => handleLogin(company)}>
                            <LoginIcon color="primary" />
                          </IconButton>
                        </Tooltip>
                      )}
                      {PermissionItemData?.view && (
                        <Tooltip title="View">
                          <IconButton sx={{ p: "4px", mx: "2px" }} onClick={() => handleView(company)}>
                            <ViewIcon color="primary" />
                          </IconButton>
                        </Tooltip>
                      )}
                      {PermissionItemData?.update && (
                        <Tooltip title="Edit">
                          <IconButton sx={{ p: "4px", mx: "2px" }} onClick={() => handleEdit(company)}>
                            <EditIcon color="primary" />
                          </IconButton>
                        </Tooltip>
                      )}
                      {PermissionItemData?.delete && (
                        <Tooltip title="Delete">
                          <IconButton sx={{ p: "4px", mx: "2px" }} onClick={() => handleDelete(company.id)}>
                            <Delete color="primary" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filteredFranchise.length}
        page={page}
        onPageChange={(e, p) => setPage(p)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(+e.target.value);
          setPage(0);
        }}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
};

export default FranchiseTable;

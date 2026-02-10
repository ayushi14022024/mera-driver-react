import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/slices/authSlice.js";
import sourceSlice from "../redux/slices/sourceSlice.js";
import DriverTypeSlice from "../redux/slices/DriverTypeSlice.js";
import JobTypeSlice from "../redux/slices/JobTypeSlice.js";
import LisenseTypeSlice from "../redux/slices/LisenseTypeSlice.js";
import VehicleTypeSlice from "../redux/slices/VehicleTypeSlice.js";
import DocumentTypeSlice from "../redux/slices/DocumentTypeSlice.js";
import CountrySlice from "../redux/slices/CountrySlice.js";
import StateSlice from "../redux/slices/StateSlice.js";
import ServiceSlice from "../redux/slices/ServiceSlice.js";
import SubServiceSlice from "../redux/slices/SubServiceSlice.js";
import FaqSlice from "../redux/slices/FaqSlice.js";
import ExpectedSalarySlice from "../redux/slices/ExpectedSalarySlice.js";
import BlogsSlice from "../redux/slices/BlogsSlice.js";
import CmsServiceSlice from "../redux/slices/CmsServiceSlice.js";
import CmsSubServiceSlice from "../redux/slices/CmsSubServiceSlice.js";
import FeedBackVedioSlice from "../redux/slices/FeedBackVedioSlice.js";
import InstagramSlice from "../redux/slices/InstagramSlice.js";
import TestimonialSlice from "../redux/slices/TestimonialSlice.js";
import RolePermissionSlice from "../redux/slices/RolePermissionSlice.js";
import AdminUserSlice from "../redux/slices/AdminUserSlice.js";
import FranchiseAdminSectionSlice from "../redux/slices/FranchiseAdminSectionSlice.js";
import FranchiseBankInfoSlice from "../redux/slices/FranchiseBankInfoSlice.js";
import FranchiseComponyInfoSlice from "../redux/slices/FranchiseComponyInfoSlice.js";
import FranchiseContactInfoSlice from "../redux/slices/FranchiseContactInfoSlice.js";
import RoleSlice from "../redux/slices/RoleSlice.js";
import PermissionSlice from "../redux/slices/PermissionSlice.js";
import addDriverSlice from "../redux/slices/addDriverSlice.js";
import RelocateDriverSlice from "../redux/slices/RelocateDriverSlice.js";
import ClientSlice from "../redux/slices/ClientSlice.js";
import OtherSlice from "../redux/slices/OtherSlice.js";
export const store = configureStore({
    reducer:{
        auth:authReducer,
        sourceSlice:sourceSlice,
        DriverTypeSlice:DriverTypeSlice,
        JobTypeSlice:JobTypeSlice,
        LisenseTypeSlice:LisenseTypeSlice,
        VehicleTypeSlice:VehicleTypeSlice,
        DocumentTypeSlice:DocumentTypeSlice,
        CountrySlice:CountrySlice,
        ServiceSlice:ServiceSlice,
        StateSlice:StateSlice,
        SubServiceSlice:SubServiceSlice,
FaqSlice:FaqSlice,
ExpectedSalarySlice:ExpectedSalarySlice,
BlogsSlice:BlogsSlice,
CmsServiceSlice:CmsServiceSlice,
CmsSubServiceSlice:CmsSubServiceSlice,
FeedBackVedioSlice:FeedBackVedioSlice,
InstagramSlice:InstagramSlice,
TestimonialSlice:TestimonialSlice,
RolePermissionSlice:RolePermissionSlice,
AdminUserSlice:AdminUserSlice,
FranchiseAdminSectionSlice:FranchiseAdminSectionSlice,
FranchiseBankInfoSlice:FranchiseBankInfoSlice,
FranchiseComponyInfoSlice:FranchiseComponyInfoSlice,
FranchiseContactInfoSlice:FranchiseContactInfoSlice,
RoleSlice:RoleSlice,
PermissionSlice:PermissionSlice,
drivers:addDriverSlice,
RelocateDriverSlice:RelocateDriverSlice,
ClientSlice:ClientSlice,
OtherSlice:OtherSlice,







    }
})
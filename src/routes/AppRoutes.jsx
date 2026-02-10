import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import LoginPage from "../pages/LoginPage";
import Dashboard from "../pages/Dashboard/Dashboard";
import TrainerDashboard from "../pages/Dashboard/TrainerDashboard";
import EnrollerDashboard from "../pages/Dashboard/EnrollerDashboard";
import AssessorDashboard from "../pages/Dashboard/AssessorDashboard";

import AdminUserForm from "../pages/AdminUser/AdminUserForm";
import AdminUserTable from "../pages/AdminUser/AdminUserTable";
import ViewAdminUserDetails from "../pages/AdminUser/ViewAdminUserDetails";
import BlogsForm from "../pages/Blogs/BlogsForm";
import BlogsTable from "../pages/Blogs/BlogsTable";
import ViewBlogsDetails from "../pages/Blogs/ViewBlogsDetails";
import CmsServicesForm from "../pages/CmsServices/CmsServicesForm";
import CmsServicesTable from "../pages/CmsServices/CmsServicesTable";
import ViewCmsServicesDetails from "../pages/CmsServices/ViewCmsServicesDetails";
import CmsSubServicesForm from "../pages/CmsSubServices/CmsSubServicesForm";
import CmsSubServicesTable from "../pages/CmsSubServices/CmsSubServicesTable";
import ViewCmsSubServicesDetails from "../pages/CmsSubServices/ViewCmsSubServicesDetails";
import CountryForm from "../pages/Country/CountryForm";
import CountryTable from "../pages/Country/CountryTable";
import DocumentTypeForm from "../pages/DocumentType/DocumentTypeForm";
import DocumentTypeTable from "../pages/DocumentType/DocumentTypeTable";
import DriverTypeForm from "../pages/DriverType/DriverTypeForm";
import DriverTypeTable from "../pages/DriverType/DriverTypeTable";
import DriverList from "../pages/Drivers/DriverList";
import AddDriver from "../pages/Drivers/AddDriver";
import EditDriver from "../pages/Drivers/EditDriver";
import ViewDriver from "../pages/Drivers/ViewDriver";
import BulkUpload from "../pages/Drivers/BulkUpload";
import DriverHistory from "../pages/Drivers/DriverHistory";
import DriverDashboard from "../pages/Drivers/DriverDashboard";
import ExpectedSalaryForm from "../pages/ExpectedSalary/ExpectedSalaryForm";
import ExpectedSalaryTable from "../pages/ExpectedSalary/ExpectedSalaryTable";
import FAQsForm from "../pages/FAQs/FAQsForm";
import FAQsTable from "../pages/FAQs/FAQsTable";
import FeedBackVedioForm from "../pages/FeedBackVedio/FeedBackVedioForm";
import FeedBackVedioTable from "../pages/FeedBackVedio/FeedBackVedioTable";
import ViewFeedBackVedioDetails from "../pages/FeedBackVedio/ViewFeedBackVedioDetails";
import FranchiseForm from "../pages/Franchise/FranchiseForm";
import FranchiseTable from "../pages/Franchise/FranchiseTable";
import ViewFranchiseDetails from "../pages/Franchise/ViewFranchiseDetails";
import InstagramForm from "../pages/Instagram/InstagramForm";
import InstagramTable from "../pages/Instagram/InstagramTable";
import JobTypeForm from "../pages/JobType/JobTypeForm";
import JobTypeTable from "../pages/JobType/JobTypeTable";
import LisenseTypeForm from "../pages/LisenseType/LisenseTypeForm";
import LisenseTypeTable from "../pages/LisenseType/LisenseTypeTable";
import MessagesForm from "../pages/Messages/MessagesForm";
import MessagesTable from "../pages/Messages/MessagesTable";
import RolePermissionForm from "../pages/RolePermission/RolePermissionForm";
import RolePermissionTable from "../pages/RolePermission/RolePermissionTable";
import ServicesForm from "../pages/Services/ServicesForm";
import ServicesTable from "../pages/Services/ServicesTable";
import SourceForm from "../pages/Source/SourceForm";
import SourceTable from "../pages/Source/SourceTable";
import StateForm from "../pages/State/StateForm";
import StateTable from "../pages/State/StateTable";
import SubServicesForm from "../pages/SubServices/SubServicesForm";
import SubServicesTable from "../pages/SubServices/SubServicesTable";
import TestimonialForm from "../pages/Testimonial/TestimonialForm";
import TestimonialTable from "../pages/Testimonial/TestimonialTable";
import ViewTestimonialDetails from "../pages/Testimonial/ViewTestimonialDetails";
import VehicleTypeForm from "../pages/VehicleType/VehicleTypeForm";
import VehicleTypeTable from "../pages/VehicleType/VehicleTypeTable";
import RoleTable from "../pages/Role/RoleTable";
import RoleForm from "../pages/Role/RoleForm";
import PermissionTable from "../pages/Permission/PermissionTable";
import PermissionForm from "../pages/Permission/PermissionForm";
import FollowUpForm from "../pages/FollowUp/FollowUpForm";
import LocationMap from "../pages/LocationMap/LocationMap"
import ProtectedRoute from "./ProtechtedRoute";
import ClientForm from "../pages/Client/ClientForm";
import ClientTable from "../pages/Client/ClientTable";
import ViewClientDetails from "../pages/Client/ViewClientDetails";
import SignUpForm from "../web/Signup/SignUpForm";
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<SignUpForm />} /> 
      <Route path="/login" element={<LoginPage />} />
 <Route element={<ProtectedRoute />}>
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/trainer-dashboard" element={<TrainerDashboard />} />
        <Route path="/enroller-dashboard" element={<EnrollerDashboard />} />
        <Route path="assessor-dashboard" element={<AssessorDashboard />} />

        <Route path="/admin-user-list" element={<AdminUserTable />} />
         <Route path="/admin-user-list/:role" element={<AdminUserTable />} />
        <Route path="/admin-user-form" element={<AdminUserForm />} />
        <Route path="/admin-user-edit/:id" element={<AdminUserForm />} />
        <Route path="/admin-user-view/:id" element={<ViewAdminUserDetails />} />

        <Route path="/blogs-list" element={<BlogsTable />} />
        <Route path="/blogs-form" element={<BlogsForm />} />
        <Route path="/blogs-edit/:id" element={<BlogsForm />} />
          <Route path="/blogs-view/:id" element={<ViewBlogsDetails />} />

        <Route path="/cms-service-list" element={<CmsServicesTable />} />
        <Route path="/cms-service-form" element={<CmsServicesForm />} />
        <Route path="/cms-service-edit/:id" element={<CmsServicesForm />} />
         <Route path="/cms-service-view/:id" element={<ViewCmsServicesDetails />} />

        <Route path="/cms-sub-service-list" element={<CmsSubServicesTable />} />
        <Route path="/cms-sub-service-form" element={<CmsSubServicesForm />} />
        <Route path="/cms-sub-service-edit/:id" element={<CmsSubServicesForm />} />
        <Route path="/cms-sub-service-view/:id" element={<ViewCmsSubServicesDetails />} />

      <Route path="/client-list" element={<ClientTable />} />
        <Route path="/client-form" element={<ClientForm />} />
        <Route path="/client-edit/:id" element={<ClientForm />} />
        <Route path="/client-view/:id" element={<ViewClientDetails />} />


        <Route path="/country-list" element={<CountryTable />} />
        <Route path="/country-form" element={<CountryForm />} />
        <Route path="/country-edit/:id" element={<CountryForm />} />

        <Route path="/document-type-list" element={<DocumentTypeTable />} />
        <Route path="/document-type-form" element={<DocumentTypeForm />} />
        <Route path="/document-type-edit/:id" element={<DocumentTypeForm />} />

        <Route path="/driver-type-list" element={<DriverTypeTable />} />
        <Route path="/driver-type-form" element={<DriverTypeForm />} />
        <Route path="/driver-type-edit/:id" element={<DriverTypeForm />} />

        <Route path="/expected-salary-list" element={<ExpectedSalaryTable />} />
        <Route path="/expected-salary-form" element={<ExpectedSalaryForm />} />
        <Route path="/expected-salary-edit/:id" element={<ExpectedSalaryForm />} />

        <Route path="/faqs-list" element={<FAQsTable />} />
        <Route path="/faqs-form" element={<FAQsForm />} />
        <Route path="/faqs-edit/:id" element={<FAQsForm />} />

        <Route path="/feed-back-vedio-list" element={<FeedBackVedioTable />} />
        <Route path="/feed-back-vedio-form" element={<FeedBackVedioForm />} />
        <Route path="/feed-back-vedio-edit/:id" element={<FeedBackVedioForm />} />
 <Route path="/feed-back-vedio-view/:id" element={<ViewFeedBackVedioDetails />} />

        <Route path="/franchise-list" element={<FranchiseTable />} />
        <Route path="/franchise-form" element={<FranchiseForm />} />
        <Route path="/franchise-edit/:id" element={<FranchiseForm />} />
<Route path="/franchise-view/:id" element={<ViewFranchiseDetails />} />

        <Route path="/instagram-list" element={<InstagramTable />} />
        <Route path="/instagram-form" element={<InstagramForm />} />
        <Route path="/instagram-edit/:id" element={<InstagramForm />} />

        <Route path="/job-type-list" element={<JobTypeTable />} />
        <Route path="/job-type-form" element={<JobTypeForm />} />
        <Route path="/job-type-edit/:id" element={<JobTypeForm />} />

        <Route path="/lisense-type-list" element={<LisenseTypeTable />} />
        <Route path="/lisense-type-form" element={<LisenseTypeForm />} />
        <Route path="/lisense-type-edit/:id" element={<LisenseTypeForm />} />

        <Route path="/messages-list" element={<MessagesTable />} />
        <Route path="/messages-form" element={<MessagesForm />} />
        <Route path="/messages-edit/:id" element={<MessagesForm />} />

        <Route path="/services-list" element={<ServicesTable />} />
        <Route path="/services-form" element={<ServicesForm />} />
        <Route path="/services-edit/:id" element={<ServicesForm />} />

        <Route path="/sub-services-list" element={<SubServicesTable />} />
        <Route path="/sub-services-form" element={<SubServicesForm />} />
        <Route path="/sub-services-edit/:id" element={<SubServicesForm />} />

        <Route path="/state-list" element={<StateTable />} />
        <Route path="/state-form" element={<StateForm />} />
        <Route path="/state-edit/:id" element={<StateForm />} />

        <Route path="/testimonial-list" element={<TestimonialTable />} />
        <Route path="/testimonial-form" element={<TestimonialForm />} />
        <Route path="/testimonial-edit/:id" element={<TestimonialForm />} />
         <Route path="/testimonial-view/:id" element={<ViewTestimonialDetails />} />
        

        <Route path="/vehicle-type-list" element={<VehicleTypeTable />} />
        <Route path="/vehicle-type-form" element={<VehicleTypeForm />} />
        <Route path="/vehicle-type-edit/:id" element={<VehicleTypeForm />} />

        <Route path="/source-list" element={<SourceTable />} />
        <Route path="/source-form" element={<SourceForm />} />
        <Route path="/source-edit/:id" element={<SourceForm />} />

        <Route path="/role-list" element={<RoleTable />} />
        <Route path="/role-form" element={<RoleForm />} />
        <Route path="/role-edit/:id" element={<RoleForm />} />

        <Route path="/permission-list" element={<PermissionTable />} />
        <Route path="/permission-form" element={<PermissionForm />} />
        <Route path="/permission-edit/:id" element={<PermissionForm />} />


        <Route path="/role-permission-list" element={<RolePermissionTable />} />
           <Route path="/role-permission-form" element={<RolePermissionForm />} />
        <Route path="/role-permission-edit/:id" element={<RolePermissionForm />} />

        <Route path="/driver-list" element={<DriverList />} />
         <Route path="/driver-list/:categoryStatus" element={<DriverList />} />
        <Route path="/add-driver" element={<AddDriver />} />
         <Route path="/driver-edit/:id" element={<EditDriver />} />
           <Route path="/driver-view/:id" element={<ViewDriver />} />
        <Route path="/driver-dashboard" element={<DriverDashboard />} />
         <Route path="/driver-history/:id" element={<DriverHistory />} />
        <Route path="/bulk-upload" element={<BulkUpload />} />

 <Route path="/driver-followup/:id" element={<FollowUpForm />}/>



 <Route path="/LocationMap" element={<LocationMap />}/>
      </Route>
</Route>
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;

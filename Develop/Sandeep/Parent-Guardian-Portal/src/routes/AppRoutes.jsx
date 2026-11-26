import React from 'react';
import {Routes,Route,Navigate} from 'react-router-dom';
import PortalShell from '../components/layout/PortalShell';
import OverviewPage from '../pages/OverviewPage';
import WardsPage from '../pages/WardsPage';
import AttendancePage from '../pages/AttendancePage';
import AcademicPage from '../pages/AcademicPage';
import ExaminationsPage from '../pages/ExaminationsPage';
import TimetablePage from '../pages/TimetablePage';
import FeesPage from '../pages/FeesPage';
import NoticesPage from '../pages/NoticesPage';
import InboxPage from '../pages/InboxPage';
import MeetingsPage from '../pages/MeetingsPage';
import MentorPage from '../pages/MentorPage';
import LeavePage from '../pages/LeavePage';
import ServicesPage from '../pages/ServicesPage';
import HelpPage from '../pages/HelpPage';
import SurveysPage from '../pages/SurveysPage';
import AlertsPage from '../pages/AlertsPage';
import DocumentsPage from '../pages/DocumentsPage';
import ProfilePage from '../pages/ProfilePage';
export default function AppRoutes(){return <Routes><Route element={<PortalShell/>}>
 <Route index element={<Navigate to="/overview" replace/>}/><Route path="/overview" element={<OverviewPage/>}/>
 <Route path="/wards" element={<WardsPage/>}/><Route path="/attendance" element={<AttendancePage/>}/>
 <Route path="/academics" element={<AcademicPage/>}/><Route path="/examinations" element={<ExaminationsPage/>}/>
 <Route path="/timetable" element={<TimetablePage/>}/><Route path="/fees" element={<FeesPage/>}/>
 <Route path="/notices" element={<NoticesPage/>}/><Route path="/inbox" element={<InboxPage/>}/>
 <Route path="/meetings" element={<MeetingsPage/>}/><Route path="/mentor" element={<MentorPage/>}/>
 <Route path="/leave" element={<LeavePage/>}/><Route path="/services" element={<ServicesPage/>}/>
 <Route path="/help" element={<HelpPage/>}/><Route path="/surveys" element={<SurveysPage/>}/>
 <Route path="/alerts" element={<AlertsPage/>}/><Route path="/documents" element={<DocumentsPage/>}/>
 <Route path="/profile" element={<ProfilePage/>}/>
 <Route path="*" element={<Navigate to="/overview" replace/>}/>
 </Route></Routes>}

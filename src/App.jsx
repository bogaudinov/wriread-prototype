import { Routes, Route, Navigate } from 'react-router-dom'
import PhoneFrame from './components/PhoneFrame.jsx'
import Register from './screens/Register.jsx'
import Login from './screens/Login.jsx'
import ForgotPassword from './screens/ForgotPassword.jsx'
import Feed from './screens/Feed.jsx'
import Post from './screens/Post.jsx'
import Profile from './screens/Profile.jsx'
import CreatePost from './screens/CreatePost.jsx'
import ShareProfile from './screens/ShareProfile.jsx'
import Notifications from './screens/Notifications.jsx'
import Bookmarks from './screens/Bookmarks.jsx'
import Settings from './screens/Settings.jsx'
import EditProfile from './screens/EditProfile.jsx'
import SelectorVariants from './screens/SelectorVariants.jsx'
import CoverVariants from './screens/CoverVariants.jsx'
import PublishedPost from './screens/PublishedPost.jsx'
import Certificates from './screens/Certificates.jsx'
import GetCertificate from './screens/GetCertificate.jsx'
import CertificateDetail from './screens/CertificateDetail.jsx'
import SelectWork from './screens/SelectWork.jsx'
import CertificateConfirm from './screens/CertificateConfirm.jsx'
import CertificateProcessing from './screens/CertificateProcessing.jsx'
import Support from './screens/Support.jsx'
import SupportNew from './screens/SupportNew.jsx'
import SupportTicket from './screens/SupportTicket.jsx'
import ChangeUsername from './screens/ChangeUsername.jsx'
import ChangePassword from './screens/ChangePassword.jsx'
import SelectLanguage from './screens/SelectLanguage.jsx'
import SelectTheme from './screens/SelectTheme.jsx'
import About from './screens/About.jsx'
import ProfileVariants from './screens/ProfileVariants.jsx'
import ProfileVariants2 from './screens/ProfileVariants2.jsx'
import CreateVariants from './screens/CreateVariants.jsx'

function AuthFrame({ children }) {
  return <PhoneFrame backdrop={true}>{children}</PhoneFrame>
}
function AppFrame({ children }) {
  return <PhoneFrame backdrop={false}>{children}</PhoneFrame>
}
function ImmersiveFrame({ children }) {
  return <PhoneFrame immersive={true}>{children}</PhoneFrame>
}

export default function App() {
  return (
    <Routes>
      <Route path="/register"                    element={<AuthFrame><Register /></AuthFrame>} />
      <Route path="/login"                       element={<AuthFrame><Login /></AuthFrame>} />
      <Route path="/forgot"                      element={<AuthFrame><ForgotPassword /></AuthFrame>} />
      <Route path="/feed"                        element={<AppFrame><Feed /></AppFrame>} />
      <Route path="/post/:id"                    element={<AppFrame><Post /></AppFrame>} />
      <Route path="/create"                      element={<AppFrame><CreatePost /></AppFrame>} />
      <Route path="/profile/:username"           element={<AppFrame><Profile /></AppFrame>} />
      <Route path="/profile"                     element={<AppFrame><Profile /></AppFrame>} />
      <Route path="/share-profile"               element={<ImmersiveFrame><ShareProfile /></ImmersiveFrame>} />
      <Route path="/notifications"               element={<AppFrame><Notifications /></AppFrame>} />
      <Route path="/bookmarks"                   element={<AppFrame><Bookmarks /></AppFrame>} />
      <Route path="/settings"                    element={<AppFrame><Settings /></AppFrame>} />
      <Route path="/profile/edit"                element={<AppFrame><EditProfile /></AppFrame>} />
      <Route path="/selector-variants"           element={<AppFrame><SelectorVariants /></AppFrame>} />
      <Route path="/cover-variants"              element={<AppFrame><CoverVariants /></AppFrame>} />
      <Route path="/published"                   element={<AppFrame><PublishedPost /></AppFrame>} />
      <Route path="/certificates"                element={<AppFrame><Certificates /></AppFrame>} />
      <Route path="/certificates/select"         element={<AppFrame><SelectWork /></AppFrame>} />
      <Route path="/certificates/confirm/:id"    element={<AppFrame><CertificateConfirm /></AppFrame>} />
      <Route path="/certificates/processing/:id" element={<AppFrame><CertificateProcessing /></AppFrame>} />
      <Route path="/certificates/create"         element={<AppFrame><GetCertificate /></AppFrame>} />
      <Route path="/certificates/:id"            element={<AppFrame><CertificateDetail /></AppFrame>} />
      <Route path="/settings/username"           element={<AppFrame><ChangeUsername /></AppFrame>} />
      <Route path="/settings/password"           element={<AppFrame><ChangePassword /></AppFrame>} />
      <Route path="/settings/language"           element={<AppFrame><SelectLanguage /></AppFrame>} />
      <Route path="/settings/theme"              element={<AppFrame><SelectTheme /></AppFrame>} />
      <Route path="/support"                     element={<AppFrame><Support /></AppFrame>} />
      <Route path="/support/new"                 element={<AppFrame><SupportNew /></AppFrame>} />
      <Route path="/support/:id"                 element={<AppFrame><SupportTicket /></AppFrame>} />
      <Route path="/about"                       element={<AppFrame><About /></AppFrame>} />
      <Route path="/profile-variants"              element={<AppFrame><ProfileVariants /></AppFrame>} />
      <Route path="/profile-variants-2"            element={<AppFrame><ProfileVariants2 /></AppFrame>} />
      <Route path="/create-variants"               element={<AppFrame><CreateVariants /></AppFrame>} />
      <Route path="*"                            element={<Navigate to="/register" replace />} />
    </Routes>
  )
}

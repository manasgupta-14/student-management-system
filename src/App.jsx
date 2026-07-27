import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Component/Navbar/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import ProtectedRoute from "./Component/Protected_Route/ProtectedRoute";
import Dashboard from "./Component/Dashboard/Dashboard";
import Courses from "./Component/Courses/Courses";
import Profile from "./Component/Profile/Profile";
import EditProfile from "./Component/Profile/EditProfile";
import CourseDetails from "./Component/Courses/CourseDetails";

const App = () => {
  return(
    <>
    
      <BrowserRouter>
          <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path="/about" element={<About/>} />
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard/>
            </ProtectedRoute>
          }/>

          <Route path="/courses" element={
            <ProtectedRoute>
              <Courses/>
            </ProtectedRoute>
          }/>

          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile/>
            </ProtectedRoute>
          }/>

          <Route path="/edit-profile" element={
            <ProtectedRoute>
              <EditProfile/>
            </ProtectedRoute>
          }/>
          
          <Route path="/course-details/:id" element={
            <ProtectedRoute>
              <CourseDetails/>
            </ProtectedRoute>
          } />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
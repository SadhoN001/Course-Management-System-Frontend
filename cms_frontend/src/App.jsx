import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import { AuthProvider } from './contexts/AuthProvider'
import Navbar from './components/Navbar'
import Profile from './components/Profile'
import CourseList from './components/CourseList'
import CourseCreate from './components/CourseCreate'
import CourseDetail from './components/CourseDetail'
import Home from './components/Home'
import CourseEdit from './components/CourseEdit'
import LessonList from './components/LessonList'
import LessonManage from './components/LessonManage'
import LessonCreate from './components/LessonCreate'
import LessonEdit from './components/LessonEdit'
import MyEnrollment from './components/MyEnrollment'
import LessonViewer from './components/LessonViewer'
import About from './components/About'
import Footer from './components/Footer'

function App() {
  
  return (
  <AuthProvider>
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/profile' element={<Profile/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        {/* <Route path='/footer' element={<Footer/>}></Route> */}
        
        <Route path='/course-list' element={<CourseList/>}></Route>
        <Route path='/course-create' element={<CourseCreate/>}></Route>
        <Route path='/course-detail/:id' element={<CourseDetail/>}></Route>
        <Route path='/course-edit/:id' element={<CourseEdit/>}></Route>

        <Route path='/lesson-list/:id' element={<LessonList/>}></Route>
        <Route path='/lesson-create/:courseId' element={<LessonCreate/>}></Route>
        <Route path='//lesson-edit/:courseId/:lessonId' element={<LessonEdit/>}></Route>
        <Route path='/courses/:courseId/manage-lessons' element={<LessonManage/>}></Route>

        <Route path='/my-learning' element={<MyEnrollment/>}></Route>
        <Route path='/courses/:courseId/lessons' element={<LessonViewer/>}></Route>
      </Routes>
      <Footer/>
   </BrowserRouter>
  </AuthProvider>
   
  )
}

export default App

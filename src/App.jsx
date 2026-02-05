import AboutPage from "./pages/AboutPage"
import NotFound from "./pages/errors/NotFound"
import HomePage from "./pages/HomePage"
import LocationExtraPage from "./pages/LocationExtraPage"
import LocationPage from "./pages/LocationPage"

import {Routes, Route, Link} from "react-router-dom"
import Profile from "./pages/Profile"
import { useState } from "react"
import AllUsersPage from "./pages/AllUsersPage"
import UserDetailsPage from "./pages/UserDetailsPage"

function App() {

  const [userProfile, setUserProfile] = useState({
    name: "bob",
    location: "spain",
    course: "web",
    id: 1010
  })

  return (
    <>

      <nav>
        <Link to="/">Home</Link>
        <br />
        <Link to="/about">Learn about us!</Link>
        <br />
        <Link to="/location/primary">Primary Location</Link>
        <br />
        <Link to="/location/outside">International Location</Link>
        <br />
        <Link to="/profile">See your profile!</Link>
        <br />
        <Link to="/all-users">See all our users!</Link>
      </nav>

      <hr />


      <Routes>

        <Route path="/" element={ <HomePage /> }/>
        <Route path="/about" element={ <AboutPage /> }/>
        <Route path="/location/primary" element={ <LocationPage /> }/>
        <Route path="/location/outside" element={ <LocationExtraPage /> }/>
        <Route path="/profile" element={ <Profile userProfile={userProfile}/> }/>
        <Route path="/all-users" element={ <AllUsersPage /> }/>
        <Route path="/user-details/:userId" element={ <UserDetailsPage /> }/>

        {/* error pages */}
        <Route path="*" element={ <NotFound /> }/>

      </Routes>
  
    </>
  )
}

export default App

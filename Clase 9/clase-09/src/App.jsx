import { BrowserRouter as Router, Routes, Route  } from "react-router-dom"
import { AuthProvider } from "./AuthContext"
import { PrivateRoute } from "./PrivateRoute"
import { Login } from "./Login"
import { DashBoard } from "./DashBoard"
import { NavBar } from "./NavBar"

function App() {
  

  return (
    <AuthProvider>
      <Router>
        <NavBar />

        <Routes>

          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={
            <PrivateRoute>
              <DashBoard />
            </PrivateRoute>
          } 
          />
          <Route path="*" element={<Login />} />

        </Routes>
      </Router>
      
    </AuthProvider>
  )
}

export default App

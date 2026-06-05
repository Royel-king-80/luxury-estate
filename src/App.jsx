import { Routes, Route } from "react-router-dom";

import MainLayout from "./LayOut/MainLayout";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import UpdateProfile from "./Pages/UpdateProfile";
import EstateDetails from "./Pages/EstateDetails";
import MyProfile from "./Pages/MyProfile";
import ErrorPage from "./Pages/ErrorPage";

import PrivateRouts from "./Routes/PrivateRouts";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>

        {/* Home */}
        <Route
          index
          element={<Home />}
        />

        {/* Login */}
        <Route
          path="login"
          element={<Login />}
        />

        {/* Register */}
        <Route
          path="register"
          element={<Register />}
        />

        {/* Update Profile */}
        <Route
          path="update-profile"
          element={
            <PrivateRouts>
              <UpdateProfile />
            </PrivateRouts>
          }
        />

        {/* Estate Details */}
        <Route
          path="estate/:id"
          element={
            <PrivateRouts>
              <EstateDetails />
            </PrivateRouts>
          }
        />

        {/* Extra Private Route */}
        <Route
          path="my-profile"
          element={
            <PrivateRouts>
              <MyProfile />
            </PrivateRouts>
          }
        />

      </Route>

      {/* 404 Page */}
      <Route
        path="*"
        element={<ErrorPage />}
      />
    </Routes>
  );
}

export default App;

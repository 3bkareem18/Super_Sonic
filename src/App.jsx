import { useState } from "react";
import "./App.css";
import Navigation from "./Components/NavigationTemplates/Navigation";
import { ThemeContext } from "./ThemeContext";
import Main from "./Main/Main";
import Header from "./Components/HeaderTemplate/Header";
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import Customers from "./Pages/Customers/Customers";
import CreateC from "./Pages/Customers/CreateC"
import CreateP from "./Pages/Partners/CreateP";
import Partners from "./Pages/Partners/Partners";
import SignUp from "./Users/Signup/SignUp";
import Users from "./Pages/Users/Users";




// Layout فيه Navigation + Header
function DefaultLayout() {
  return (
    <div className="App">
      <Navigation />
      <div className="Header-app">
        <Header />
        <Outlet />
      </div>
    </div>
  );
}

// Layout فاضي (لصفحات خاصة زي Create)
function EmptyLayout() {
  return <Outlet />;
}

function App() {
  const [DarkTheme, setDarkTheme] = useState(true);

  return (
    <ThemeContext.Provider value={{ DarkTheme, setDarkTheme }}>
      <Router>
        <Routes>
          {/* Layout فيه Sidebar + Header */}
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<Main />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/users" element={<Users />} />
          </Route>

          {/* Layout فاضي (من غير Sidebar/Header) */}
          <Route element={<EmptyLayout />}>
            <Route path="/create-customer" element={<CreateC />} />
            <Route path="/create-partner" element={<CreateP />} />
            <Route path="/signup" element={<SignUp />} />
          </Route>
        </Routes>
      </Router>
    </ThemeContext.Provider>
  );
}

export default App;

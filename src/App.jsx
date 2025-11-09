// import { useState } from "react";
// import {
//   Box,
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemText,
//   Toolbar,
//   Typography,
//   Button,
//   AppBar,
//   IconButton,
// } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import FormAdd from "./components/FormAdd";

// import DashboardPage from "./pages/DashboardPage";
// import ProductsPage from "./pages/ProductsPage";
// import OrdersPage from "./pages/OrdersPage";
// import UsersPage from "./pages/UsersPage";
// import SettingsPage from "./pages/SettingsPage";

// const drawerWidth = 220;

// function App() {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [activePage, setActivePage] = useState("Dashboard");
//   const [openForm, setOpenForm] = useState(false);

//   const menuItems = ["Dashboard", "Products", "Orders", "Users", "Settings"];

//   const handleDrawerToggle = () => setMobileOpen(!mobileOpen);


//   const drawer = (
//     <Box sx={{ textAlign: "center", mt: 2 }}>
//       <Typography variant="h6" sx={{ mb: 2 }}>
//         My Admin
//       </Typography>
//       <List>
//         {menuItems.map((item, index) => (
//           <ListItem key={index} disablePadding>
//             <ListItemButton onClick={() => setActivePage(item)}>
//               <ListItemText primary={item} />
//             </ListItemButton>
//           </ListItem>
//         ))}
//       </List>
//     </Box>
//   );


//   const renderPage = () => {
//     switch (activePage) {
//       case "Dashboard": return <DashboardPage />;
//       case "Products": return <ProductsPage />;
//       case "Orders": return <OrdersPage />;
//       case "Users": return <UsersPage />;
//       case "Settings": return <SettingsPage />;
//       default: return <DashboardPage />;
//     }
//   };

//   return (
//     <Box sx={{ display: "flex" }}>

//       <AppBar
//         position="fixed"
//         sx={{
//           width: { sm: `calc(100% - ${drawerWidth}px)` },
//           ml: { sm: `${drawerWidth}px` },
//         }}
//       >
//         <Toolbar>
//           <IconButton
//             color="inherit"
//             edge="start"
//             onClick={handleDrawerToggle}
//             sx={{ mr: 2, display: { sm: "none" } }}
//           >
//             <MenuIcon />
//           </IconButton>
//           <Typography variant="h6" noWrap>
//             {activePage}
//           </Typography>
//         </Toolbar>
//       </AppBar>


//       <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
//         <Drawer
//           variant="temporary"
//           open={mobileOpen}
//           onClose={handleDrawerToggle}
//           ModalProps={{ keepMounted: true }}
//           sx={{
//             display: { xs: "block", sm: "none" },
//             "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box", backgroundColor: "#1976d2", color: "white" },
//           }}
//         >
//           {drawer}
//         </Drawer>

//         <Drawer
//           variant="permanent"
//           sx={{
//             display: { xs: "none", sm: "block" },
//             "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box", backgroundColor: "#1976d2", color: "white" },
//           }}
//           open
//         >
//           {drawer}
//         </Drawer>
//       </Box>


//       <Box
//         component="main"
//         sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }}
//       >
//         <Toolbar />



//         {renderPage()}


//         <FormAdd
//           open={openForm}
//           onClose={() => setOpenForm(false)}
//           title={`Add New ${activePage}`}
//         />
//       </Box>
//     </Box>
//   );
// }

// export default App;

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Carousel from "./components/Carousel";
import Footer from "./components/Footer";
import Menu from "./components/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";



const items = [
  {
    image: "https://m.media-amazon.com/images/I/51jWb13mXuL._UF350,350_QL80_.jpg",
    title: "Slide 1",
    description: "This is the first slide",
  },
  {
    image: "https://m.media-amazon.com/images/I/51CCfDwLnWL.jpg",
    title: "Slide 2",
    description: "This is the second slide",
  },
  {
    image: "https://m.media-amazon.com/images/I/61nbWHQDXbL._UF894,1000_QL80_.jpg",
    title: "Slide 3",
    description: "This is the third slide",
  },
];

export default function App() {



  return (

    <>


      <BrowserRouter> {/* This is crucial */}
        <Menu />       {/* Menu contains Link components */}
        <div style={{ width: "100%", margin: "0 auto", marginBottom: 10 }}>
          <Carousel items={items} />
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </>

  );
}


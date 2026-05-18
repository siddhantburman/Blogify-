import { createBrowserRouter } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Articles from "./pages/Articles";
import Categories from "./pages/Categories";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import MainOutlet from "./MainOutlet";
import Blogdetails from "./pages/Blogdetails";
import Home2 from "./pages/Home2";
import Home3 from "./pages/Home3";
import ProductDetails from "./pages/ProductDetails";

 const router = createBrowserRouter([
    {
        path:"/", element:<MainOutlet/>,
        children:[
          {index:true, element:<Homepage/>},
           { path:"Articles", element:<Articles/> },
            { path:"Categories", element:<Categories/> },
            {  path:"About",  element:<About/>},
               { path:"Shop", element:<Shop/>},
          {  path:"Contact",element:<Contact/> },
          {path:":title" , element:<Blogdetails/>},
           {path:"Home2" , element:<Home2/>},
            {path:"Home3" , element:<Home3/>},
             {path:"product/:product" , element:<ProductDetails/>}

        ]
    }
   
    
     
  
    
])
export default router
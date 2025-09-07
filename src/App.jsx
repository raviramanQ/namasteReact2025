
import React,{Suspense, lazy, useEffect, useState} from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header.jsx";
import Body from "./components/Body.jsx";
import About from "./components/About.jsx";
import Error from "./components/Error.jsx";
import Contact from "./components/Contact.jsx";
import RestaurantMenu from "./components/RestaurantMenu.jsx";
import {createBrowserRouter, RouterProvider,Outlet} from "react-router-dom";
// import Grocery from "./components/Grocery.jsx";

import UserContext from "./utils/UseContext.jsx";
import {Provider} from "react-redux";
import appStore from "./utils/appStore.jsx";
import Cart from "./components/Cart.jsx";

const Grocery = lazy(()=> import("./components/Grocery.jsx"));


const AppLayout = () => {
    const [userName,setUserName] = useState();

    const [userName2,setUserName2] = useState();



    useEffect(()=>{

        const data ={
            name:'vicky',
            naam:'Ravi Raman'
        };

        setUserName(data.name);
        setUserName2(data.naam)
    },[]);

     return (
        <Provider store={appStore}>
        <UserContext.Provider value={{loggedInUser:userName,setUserName}}>

        <div className ="app">
                    <UserContext.Provider value={{loggedInUser:userName2}}>

                    <Header/>
                    </UserContext.Provider>

            <Outlet />

        </div>
        </UserContext.Provider>

     </Provider>

    
     );
};

const appRouter = createBrowserRouter([
     {
          path: "/",
          element: <AppLayout/>,
          children:[
          {
              path:"/",
              element: <Body />,
          },
          {
               path:"/about",
               element: <About />,
           },
           {
               path:"/contact",
               element: <Contact />,
           },
           {
               path:"/restaurant/:resId",
               element: <RestaurantMenu />,
           },
           {
               path:"/grocery",
               element: <Suspense fallback={<h1>Loading.....</h1>}><Grocery /></Suspense>,
           },
           {
               path:"/cart",
               element: <Cart />,
           },
          
          ],
          errorElement: <Error/>
     },
]);


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);   // render a function

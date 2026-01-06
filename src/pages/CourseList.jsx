import React from "react";

const CourseList = () => {
  return <div>CourseList</div>;
};

export default CourseList;
// // import axios from "axios";
// import React, { useState } from "react";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import { v4 } from "uuid";
// const Login = () => {
//   let navigate = useNavigate();
//   let [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     role: "",
//   });
//   let { email, password, role } = formData;

//   let handleChange = (e) => {
//     let name = e.target.name;
//     setFormData({ ...formData, [name]: e.target.value });
//   };

//   let handleSubmit = async (e) => {
//     e.preventDefault();
//     if (email.trim() && password.trim()) {
//       let res = await axios.get(
//         `http://localhost:3000/users?email=${email}&password=${password}&role=${role}`
//       );
//       if (res.status == 200) {
//         toast.success("SucessFully Logged In");
//         navigate("/");
//       }
//     }
//     setFormData({
//       email: "",
//       password: "",
//       role: "",
//     });
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-amber-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md space-y-5"
//       >
//         <h2 className="text-2xl font-bold text-center text-amber-600">
//           Welcome Back
//         </h2>

//         {/* Email */}
//         <div className="flex flex-col">
//           <label className="text-sm font-medium text-gray-700 mb-1">
//             Email
//           </label>
//           <input
//             type="email"
//             value={email}
//             name="email"
//             onChange={handleChange}
//             className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
//           />
//         </div>

//         {/* Password */}
//         <div className="flex flex-col">
//           <label className="text-sm font-medium text-gray-700 mb-1">
//             Password
//           </label>
//           <input
//             type="password"
//             value={password}
//             name="password"
//             onChange={handleChange}
//             className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
//           />
//         </div>

//         {/* Role */}
//         <div>
//           Role : Admin
//           <input
//             type="radio"
//             name="role"
//             value="admin"
//             id=""
//             onChange={handleChange}
//           />
//           User:
//           <input
//             type="radio"
//             value="user"
//             name="role"
//             onChange={handleChange}
//           />
//         </div>

//         {/* Button */}
//         <button
//           type="submit"
//           className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 rounded-lg transition duration-200"
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;




// import axios from "axios";
// import React, { useState } from "react";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import { v4 } from "uuid";
// const SignUp = () => {
//   let navigate = useNavigate();
//   let [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     id: v4(),
//     role: "user",
//   });
//   let { username, email, password, confirmPassword } = formData;

//   let handleChange = (e) => {
//     let name = e.target.name;
//     setFormData({ ...formData, [name]: e.target.value });
//   };

//   let handleSubmit = async (e) => {
//     e.preventDefault();
//     if (
//       username.trim() &&
//       email.trim() &&
//       password.trim().length &&
//       confirmPassword.trim()
//     ) {
//       if (password == confirmPassword) {
//         let alreadyExist = await axios.get(
//           `http://localhost:3000/users?email=${email}`
//         );
//         if (alreadyExist.data.length > 0) {
//           toast.error("User already exist");
//         } else {
//           console.log(formData);

//           let res = await axios.post("http://localhost:3000/users", formData);
//           if (res.status == 201) {
//             toast.success("Sucessfully crerated");
//             navigate("/login");
//           }
//         }
//       }
//     }
//     setFormData({
//       username: "",
//       email: "",
//       password: "",
//       confirmPassword: "",
//     });
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-amber-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md space-y-5"
//       >
//         <h2 className="text-2xl font-bold text-center text-amber-600">
//           Create Account
//         </h2>

//         {/* Username */}
//         <div className="flex flex-col">
//           <label className="text-sm font-medium text-gray-700 mb-1">
//             Username
//           </label>
//           <input
//             type="text"
//             value={username}
//             name="username"
//             onChange={handleChange}
//             className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
//           />
//         </div>

//         {/* Email */}
//         <div className="flex flex-col">
//           <label className="text-sm font-medium text-gray-700 mb-1">
//             Email
//           </label>
//           <input
//             type="email"
//             value={email}
//             name="email"
//             onChange={handleChange}
//             className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
//           />
//         </div>

//         {/* Password */}
//         <div className="flex flex-col">
//           <label className="text-sm font-medium text-gray-700 mb-1">
//             Password
//           </label>
//           <input
//             type="password"
//             value={password}
//             name="password"
//             onChange={handleChange}
//             className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
//           />
//         </div>

//         {/* Confirm Password */}
//         <div className="flex flex-col">
//           <label className="text-sm font-medium text-gray-700 mb-1">
//             Confirm Password
//           </label>
//           <input
//             type="password"
//             value={confirmPassword}
//             name="confirmPassword"
//             onChange={handleChange}
//             className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
//           />
//         </div>

//         {/* Button */}
//         <button
//           type="submit"
//           className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 rounded-lg transition duration-200"
//         >
//           Sign Up
//         </button>
//       </form>
//     </div>
//   );
// };

// export default SignUp;



// import React from "react";
// import { Link, NavLink } from "react-router-dom";

// const Navbar = () => {
//   const linkClasses =
//     "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200";

//   return (
//     <nav className="bg-white border-b border-gray-200">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="flex h-16 items-center justify-between">
//           {/* Logo / Brand */}
//           <Link
//             to="/"
//             className="text-xl font-bold text-indigo-600 hover:text-indigo-700"
//           >
//             CourseHub
//           </Link>

//           {/* Links */}
//           <div className="flex items-center space-x-2">
//             <NavLink
//               to="/"
//               className={({ isActive }) =>
//                 `${linkClasses} ${
//                   isActive
//                     ? "bg-indigo-100 text-indigo-700"
//                     : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
//                 }`
//               }
//             >
//               Courses
//             </NavLink>

//             <NavLink
//               to="/add"
//               className={({ isActive }) =>
//                 `${linkClasses} ${
//                   isActive
//                     ? "bg-indigo-100 text-indigo-700"
//                     : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
//                 }`
//               }
//             >
//               Add Course
//             </NavLink>

//             <NavLink
//               to="/cart"
//               className={({ isActive }) =>
//                 `${linkClasses} ${
//                   isActive
//                     ? "bg-indigo-100 text-indigo-700"
//                     : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
//                 }`
//               }
//             >
//               Cart
//             </NavLink>

//             <NavLink
//               to="/login"
//               className={({ isActive }) =>
//                 `${linkClasses} ${
//                   isActive
//                     ? "bg-indigo-100 text-indigo-700"
//                     : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
//                 }`
//               }
//             >
//               Login
//             </NavLink>

//             <NavLink
//               to="/signup"
//               className="ml-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition"
//             >
//               Sign Up
//             </NavLink>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import React from "react";
// import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import Layout from "./pages/Layout";
// import CourseList from "./pages/CourseList";
// import Login from "./pages/Login";
// import Cart from "./pages/Cart";
// import EditCourse from "./pages/EditCourse";
// import AddCourse from "./pages/AddCourse";
// import SignUp from "./pages/SignUp";
// import "./App.css";
// const App = () => {
//   let myRouter = createBrowserRouter([
//     {
//       path: "/",
//       element: <Layout />,
//       children: [
//         {
//           path: "/",
//           element: <CourseList />,
//         },
//         {
//           path: "/login",
//           element: <Login />,
//         },
//         {
//           path: "/signup",
//           element: <SignUp />,
//         },
//         {
//           path: "/add",
//           element: <AddCourse />,
//         },
//         {
//           path: "/cart",
//           element: <Cart />,
//         },
//       ],
//     },
//   ]);
//   return <RouterProvider router={myRouter}></RouterProvider>;
// };

// export default App;


// import React from "react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import { Outlet } from "react-router-dom";

// const Layout = () => {
//   return (
//     <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
//       {/* Navbar */}
//       <header className="sticky top-0 z-50 bg-white shadow-sm">
//         <Navbar />
//       </header>

//       {/* Main Content */}
//       <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
//         <div className="mx-auto w-full max-w-7xl">
//           <Outlet />
//         </div>
//       </main>

//       {/* Footer */}
//       <footer className="bg-white border-t border-gray-200">
//         <Footer />
//       </footer>
//     </div>
//   );
// };

// export default Layout;

//! https://codeshare.io/21vBxm



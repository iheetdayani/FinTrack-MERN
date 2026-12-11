import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import ExpenseDashboard from "./COMPONENETS/RetailSalesDashBoard";
import AddTransection from "./COMPONENETS/AddTransection";
import './App.css'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ExpenseDashboard />} />
          <Route
            path="/AddTransection"
            element={<AddTransection />}
          />
        </Routes>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          theme="colored"
        />
      </BrowserRouter>
    </>
  )
}

export default App

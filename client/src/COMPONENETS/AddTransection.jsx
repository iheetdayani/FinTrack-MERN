
import { useState } from 'react';
import { createSales } from '../services/SalesService';
import { toast } from "react-toastify";
function AddTransection() {

  const [data, setdata] = useState({
    title: "",
    amount: "",
    type: "",
    category: "",
    description: "",
    date: "",
    paymentMethod: ""
  });

  // Handle Input Changes
  const Handlechange = (e) => {
    setdata({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  // Handle Form Submit
  const HandleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await createSales(data);

      alert("Transaction created successfully!");
      toast.success("Transaction added successfully!");
      console.log(response);

      // Reset Form
      setdata({
        title: "",
        amount: "",
        type: "",
        category: "",
        description: "",
        date: "",
        paymentMethod: ""
      });

    } catch (error) {
      console.log(error);
      console.log(error.message);
      toast.error(error.message || "Something went wrong!");
    }
  };

  return (
    <div className="container mt-4">

      <div className="card shadow-lg">

        <div className="card-body">

          <h3 className="mb-4">Add Transaction</h3>

          <form onSubmit={HandleSubmit}>

            {/* Title */}
            <label>Title</label>
            <input
              type="text"
              name="title"
              className="form-control mb-3"
              value={data.title}
              onChange={Handlechange}
              required
            />

            {/* Amount */}
            <label>Amount</label>
            <input
              type="number"
              name="amount"
              className="form-control mb-3"
              value={data.amount}
              onChange={Handlechange}
              min="0.01"
              step="0.01"
              required
            />

            {/* Type */}
            <label>Transaction Type</label>
            <select
              name="type"
              className="form-control mb-3"
              value={data.type}
              onChange={Handlechange}
              required
            >
              <option value="">Select Type</option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>

            {/* Category */}
            <label>Category</label>
            <select
              name="category"
              className="form-control mb-3"
              value={data.category}
              onChange={Handlechange}
              required
            >
              <option value="">Select Category</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Salary">Salary</option>
              <option value="Education">Education</option>
              <option value="Bills">Bills</option>
              <option value="Other">Other</option>
            </select>

            {/* Description */}
            <label>Description</label>
            <textarea
              name="description"
              className="form-control mb-3"
              value={data.description}
              onChange={Handlechange}
              rows="3"
            />

            {/* Date */}
            <label>Date</label>
            <input
              type="date"
              name="date"
              className="form-control mb-3"
              value={data.date}
              onChange={Handlechange}
              required
            />

            {/* Payment Method */}
            <label>Payment Method</label>
            <select
              name="paymentMethod"
              className="form-control mb-3"
              value={data.paymentMethod}
              onChange={Handlechange}
              required
            >
              <option value="">Select Payment Method</option>
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>

            {/* Submit */}
            <button
              type="submit"
              className="btn btn-primary w-100"
            >
              Add Transaction
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default AddTransection;

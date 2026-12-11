import { Link } from 'react-router-dom';
import { useEffect, useState } from "react";
import { GetAllSales, DeleteSales } from "../services/SalesService";
import { toast } from "react-toastify";
function ExpenseDashboard() {
  const [Sales, SetSales] = useState([]);
  const [Search, SetSearch] = useState("");
  // Your existing loadSales function

  const filteredSales = Sales.filter((Sale) => {
    return Sale.title.toLowerCase().includes(Search.toLowerCase());
  })
  useEffect(() => {
    const loadSales = async () => {
      try {
        const response = await GetAllSales();
        SetSales(response.data);
      } catch (error) {
        console.log(error);
        console.log("Error while Fetch Transactions");
      }
    };
    loadSales();
  }, []);
  const TotalIncome = Sales.reduce((total, Sale) => {
    if (Sale.type === "Income") {
      return total + Sale.amount;
    }
    return total;
  }, 0);
  const TotalExpenses = Sales.reduce((total, Sale) => {
    if (Sale.type === "Expense") {
      return total + Sale.amount
    }
    return total;
  }, 0);
  const Availablebalance = () => {
    return TotalIncome - TotalExpenses;
  }
  const categoryData = Object.values(

    Sales
      .filter((sale) => sale.type === "Expense")
      .reduce((acc, sale) => {

        const category = sale.category;

        if (!acc[category]) {
          acc[category] = {
            name: category,
            amount: 0
          };
        }

        acc[category].amount += Number(sale.amount);

        return acc;

      }, {})

  );
  const chartData = [
    {
      name: "Income",
      amount: TotalIncome,
      color: "bg-success"
    },
    {
      name: "Expenses",
      amount: TotalExpenses,
      color: "bg-danger"
    }
  ];
  const deleteTransections = async (id) => {
    try {
      await DeleteSales(id);

      toast.success("Transaction Deleted successfully!");

    } catch (error) {
      toast.error("Error while deleting Transaction");
      console.log(error);
    }
  };
  const colors = [
    "#0d6efd",
    "#dc3545",
    "#198754",
    "#ffc107",
    "#6f42c1",
    "#fd7e14"
  ];

  const totalCategoryExpense = categoryData.reduce(
    (total, item) => total + item.amount,
    0
  );

  let currentPercentage = 0;

  const gradient = categoryData.map((item, index) => {

    const percentage =
      totalCategoryExpense > 0
        ? (item.amount / totalCategoryExpense) * 100
        : 0;

    const start = currentPercentage;

    currentPercentage += percentage;

    return `${colors[index % colors.length]} ${start}% ${currentPercentage}%`;

  }).join(", ");
  const maxAmount = Math.max(TotalIncome, TotalExpenses, 1);
  return (
    <div className="container-fluid bg-light min-vh-100 p-0">
      <div className="row g-0">

        {/* Sidebar */}
        <aside className="col-lg-2 bg-dark text-white min-vh-100 p-4">

          <h4 className="fw-bold mb-5">
            <span className="text-primary">◆</span> FinTrack
          </h4>

          <p className="text-secondary small fw-bold">
            MAIN MENU
          </p>

          <nav className="nav nav-pills flex-column gap-2">

            <a href="#" className="nav-link active">
              Dashboard
            </a>

            <a href="#" className="nav-link text-white">
              Transactions
            </a>

            <a href="#" className="nav-link text-white">
              Analytics
            </a>

            <a href="#" className="nav-link text-white">
              Budgets
            </a>

            <a href="#" className="nav-link text-white">
              Settings
            </a>

          </nav>

          <div className="mt-5 pt-4 border-top border-secondary">
            <h6 className="mb-1">User Account</h6>
            <small className="text-secondary">
              Personal Finance
            </small>
          </div>

        </aside>

        {/* Main Dashboard */}
        <main className="col-lg-10 p-3 p-md-4">

          {/* Header */}
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

            <div>
              <h3 className="fw-bold mb-1">
                Dashboard Overview
              </h3>

              <p className="text-secondary mb-0">
                Welcome back! Here's your financial overview.
              </p>
            </div>

            <Link to="/AddTransection" className="btn btn-primary">
              + Add Transaction
            </Link>
            <button
              className="btn btn-outline-primary"
              onClick={GetAllSales}
            >
              Refresh
            </button>
          </div>

          {/* Summary Cards */}
          <div className="row g-3 mb-4">

            <div className="col-xl-3 col-md-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <p className="text-secondary mb-2">
                    Total Income
                  </p>
                  <h3 className="fw-bold text-success">
                    ₹ {TotalIncome}
                  </h3>
                  <small className="text-secondary">
                    Money received
                  </small>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <p className="text-secondary mb-2">
                    Total Expenses
                  </p>
                  <h3 className="fw-bold text-danger">
                    ₹ {TotalExpenses}
                  </h3>
                  <small className="text-secondary">
                    Money spent
                  </small>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <p className="text-secondary mb-2">
                    Available Balance
                  </p>
                  <h3 className="fw-bold text-primary">
                    ₹ {Availablebalance()}
                  </h3>
                  <small className="text-secondary">
                    Current balance
                  </small>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <p className="text-secondary mb-2">
                    Total Transactions
                  </p>
                  <h3 className="fw-bold">
                    {Sales.length}
                  </h3>
                  <small className="text-secondary">
                    Total records
                  </small>
                </div>
              </div>
            </div>

          </div>

          {/* Analytics Section */}
          <div className="row g-3 mb-4">

            <div className="col-lg-8">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">

                  <div className="mb-3">
                    <h5 className="fw-bold mb-1">
                      Income vs Expenses
                    </h5>
                    <small className="text-secondary">
                      Monthly financial overview
                    </small>
                  </div>
                  <div className="mt-4">

                    {chartData.map((item) => (

                      <div className="mb-4" key={item.name}>

                        <div className="d-flex justify-content-between mb-2">

                          <span className="fw-semibold">
                            {item.name}
                          </span>

                          <span className="fw-bold">
                            ₹ {item.amount.toLocaleString("en-IN")}
                          </span>

                        </div>

                        <div
                          className="progress"
                          style={{ height: "18px" }}
                        >

                          <div
                            className={`progress-bar ${item.color}`}
                            style={{
                              width: `${(item.amount / maxAmount) * 100}%`
                            }}
                          />

                        </div>

                      </div>

                    ))}

                  </div>

                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">

                  <h5 className="fw-bold mb-1">
                    Expense Categories
                  </h5>

                  <small className="text-secondary">
                    Spending distribution
                  </small>

                  <div className="d-flex flex-column align-items-center mt-4">

                    <div
                      style={{
                        width: "190px",
                        height: "190px",
                        borderRadius: "50%",
                        background: totalCategoryExpense > 0
                          ? `conic-gradient(${gradient})`
                          : "#dee2e6"
                      }}
                    />

                    <div className="w-100 mt-4">

                      {categoryData.map((item, index) => (

                        <div
                          className="d-flex justify-content-between align-items-center mb-2"
                          key={item.name}
                        >

                          <span>
                            <span
                              className="d-inline-block rounded-circle me-2"
                              style={{
                                width: "12px",
                                height: "12px",
                                backgroundColor: colors[index % colors.length]
                              }}
                            />

                            {item.name}
                          </span>

                          <strong>
                            ₹ {item.amount.toLocaleString("en-IN")}
                          </strong>

                        </div>

                      ))}

                      {categoryData.length === 0 && (
                        <p className="text-secondary text-center">
                          No expense data available.
                        </p>
                      )}

                    </div>

                  </div>

                </div>
              </div>
            </div>

          </div>

          {/* Recent Transactions */}
          <div className="card border-0 shadow-sm">

            <div className="card-body">

              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">

                <div>
                  <h5 className="fw-bold mb-1">
                    Recent Transactions
                  </h5>

                  <small className="text-secondary">
                    Your latest financial activities
                  </small>
                </div>

                <button type="button" className="btn btn-outline-primary btn-sm">
                  View All
                </button>

              </div>

              {/* Search and Filters */}
              <div className="row g-2 mb-3">

                <div className="col-md-6">
                  <input
                    type="text"
                    value={Search}
                    onChange={(e) => SetSearch(e.target.value)}
                    className="form-control"
                    placeholder="Search transactions..."
                  />
                </div>

                <div className="col-md-3">
                  <select className="form-select">
                    <option>All Types</option>
                    <option>Income</option>
                    <option>Expense</option>
                  </select>
                </div>

                <div className="col-md-3">
                  <select className="form-select">
                    <option>All Categories</option>
                    <option>Salary</option>
                    <option>Food</option>
                    <option>Housing</option>
                    <option>Bills</option>
                    <option>Entertainment</option>
                  </select>
                </div>

              </div>

              {/* Transactions Table */}
              <div className="table-responsive">

                <table className="table table-hover align-middle">

                  <thead className="table-light">
                    <tr>
                      <th>Transaction</th>
                      <th>Category</th>
                      <th>Date</th>
                      <th>Payment Method</th>
                      <th>Type</th>
                      <th>Actions</th>
                      <th className="text-end">Amount</th>
                    </tr>
                  </thead>

                  <tbody>

                    {Sales.length === 0 ? (
                      <tr>
                        <td
                          colSpan="6"
                          className="text-center text-secondary py-5"
                        >
                          No transactions found.
                        </td>
                      </tr>
                    ) : (

                      filteredSales.map((Sale) => (
                        <tr key={Sale._id}>

                          <td className="fw-semibold">
                            {Sale.title}
                          </td>

                          <td>
                            {Sale.category}
                          </td>

                          <td>
                            {Sale.date}
                          </td>

                          <td>
                            {Sale.paymentMethod}
                          </td>

                          <td>
                            <span
                              className={`badge ${Sale.type === "Income"
                                ? "bg-success-subtle text-success"
                                : "bg-danger-subtle text-danger"
                                }`}
                            >
                              {Sale.type}
                            </span>
                          </td>

                          <td className="text-end fw-semibold">
                            ₹ {Sale.amount}
                          </td>
                          <td>
                            <button onClick={() => deleteTransections(Sale._id)} className='btn btn-danger'>Delete Transection</button>
                          </td>
                        </tr>
                      ))

                    )}

                  </tbody>

                </table>

              </div>

            </div>
          </div>

          {/* Footer */}
          <footer className="text-center text-secondary small py-4">
            © 2026 FinTrack | Smart Expense & Budget Analytics
          </footer>

        </main>
      </div>
    </div>
  );
}

export default ExpenseDashboard;

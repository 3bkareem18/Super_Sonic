import { useContext, useMemo, useState } from 'react';
import { ThemeContext } from '../../ThemeContext';
import { useNavigate } from "react-router-dom";
import './Customers.css';


const Customer = () => {
  const navigate = useNavigate();

  const data = [
    {
      name: "Jane Cooper",
      email: "jane@gmail.com",
      phone: "(225) 555-0118",
      investment: "500,000 EGP",
      status: "Active",
      customers: 12,
    },
    {
      name: "Floyd Miles",
      email: "floyd@yahoo.com",
      phone: "(205) 555-0100",
      investment: "500,000 EGP",
      status: "Suspended",
      customers: 55,
    },
    {
      name: "Ronald Richards",
      email: "ronald@adobe.com",
      phone: "(302) 555-0104",
      investment: "500,000 EGP",
      status: "Suspended",
      customers: 66,
    },
    {
      name: "Marvin McKinney",
      email: "marvin@tesla.com",
      phone: "(252) 555-0126",
      investment: "500,000 EGP",
      status: "Active",
      customers: 66,
    },
    {
      name: "Jerome Bell",
      email: "jerome@google.com",
      phone: "(629) 555-0129",
      investment: "500,000 EGP",
      status: "Active",
      customers: 12,
    },
    {
      name: "Kathryn Murphy",
      email: "kathryn@microsoft.com",
      phone: "(406) 555-0120",
      investment: "500,000 EGP",
      status: "Active",
      customers: 11,
    },
    {
      name: "Jacob Jones",
      email: "jacob@yahoo.com",
      phone: "(208) 555-0112",
      investment: "500,000 EGP",
      status: "Active",
      customers: 20,
    },
  ];

  return (
    <div className="customer-page">
      
      {/* Buttons */}
      <div className="customer-actions">
        <button className="btn-new" onClick={() => navigate("/create-customer")}>
          + New
          </button>
        <button className="btn-export">Export Table</button>
      </div>

      {/* Table */}
      <div className="customer-table-wrapper">
        <table className="customer-table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Investment</th>
              <th>Phone Number</th>
              <th>Email</th>
              <th>Customers</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((customer, index) => (
              <tr key={index}>
                <td>{customer.name}</td>
                <td>{customer.investment}</td>
                <td>{customer.phone}</td>
                <td>{customer.email}</td>
                <td>{customer.customers}</td>
                <td>
                  <span
                    className={`status-badge ${
                      customer.status === "Active" ? "active" : "suspended"
                    }`}
                  >
                    {customer.status}
                  </span>
                </td>
                <td className="actions">
                  <button className="btn-action view">View</button>
                  <button className="btn-action edit">Edit</button>
                  <button className="btn-action delete">Delete</button>
                  <button className="btn-action more">More</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customer;
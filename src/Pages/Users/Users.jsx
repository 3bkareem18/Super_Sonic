import { useNavigate } from "react-router-dom";
import './Users.css';

const Users = () => {
  const navigate = useNavigate();

  const data = [
    {
      name: "Jane Cooper",
      email: "jane@gmail.com",
      phone: "(225) 555-0118",
      investment: "500,000 EGP",
      status: "Active",
      users: 12,
    },
    {
      name: "Floyd Miles",
      email: "floyd@yahoo.com",
      phone: "(205) 555-0100",
      investment: "500,000 EGP",
      status: "Suspended",
      users: 55,
    },
    {
      name: "Ronald Richards",
      email: "ronald@adobe.com",
      phone: "(302) 555-0104",
      investment: "500,000 EGP",
      status: "Suspended",
      users: 66,
    },
    {
      name: "Marvin McKinney",
      email: "marvin@tesla.com",
      phone: "(252) 555-0126",
      investment: "500,000 EGP",
      status: "Active",
      users: 66,
    },
    {
      name: "Jerome Bell",
      email: "jerome@google.com",
      phone: "(629) 555-0129",
      investment: "500,000 EGP",
      status: "Active",
      users: 12,
    },
    {
      name: "Kathryn Murphy",
      email: "kathryn@microsoft.com",
      phone: "(406) 555-0120",
      investment: "500,000 EGP",
      status: "Active",
      users: 11,
    },
    {
      name: "Jacob Jones",
      email: "jacob@yahoo.com",
      phone: "(208) 555-0112",
      investment: "500,000 EGP",
      status: "Active",
      users: 20,
    },
  ];

  return (
    <div className="user-page">
      {/* Buttons */}
      <div className="user-actions">
        <button className="btn-new" onClick={() => navigate("/signup")}>
          + New
        </button>
        <button className="btn-export">Export Table</button>
      </div>

      {/* Table */}
      <div className="user-table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th>user Name</th>
              <th>Investment</th>
              <th>Phone Number</th>
              <th>Email</th>
              <th>Users</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((user, index) => (
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.investment}</td>
                <td>{user.phone}</td>
                <td>{user.email}</td>
                <td>{user.users}</td>
                <td>
                  <span
                    className={`status-badge ${
                      user.status === "Active" ? "active" : "suspended"
                    }`}
                  >
                    {user.status}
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

export default Users;

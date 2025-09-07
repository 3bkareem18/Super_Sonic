import { useNavigate } from "react-router-dom";
import './Partners.css';

const Partners = () => {
  const navigate = useNavigate();

  const data = [
    {
      name: "Jane Cooper",
      email: "jane@gmail.com",
      phone: "(225) 555-0118",
      investment: "500,000 EGP",
      status: "Active",
      partners: 12,
    },
    {
      name: "Floyd Miles",
      email: "floyd@yahoo.com",
      phone: "(205) 555-0100",
      investment: "500,000 EGP",
      status: "Suspended",
      partners: 55,
    },
    {
      name: "Ronald Richards",
      email: "ronald@adobe.com",
      phone: "(302) 555-0104",
      investment: "500,000 EGP",
      status: "Suspended",
      partners: 66,
    },
    {
      name: "Marvin McKinney",
      email: "marvin@tesla.com",
      phone: "(252) 555-0126",
      investment: "500,000 EGP",
      status: "Active",
      partners: 66,
    },
    {
      name: "Jerome Bell",
      email: "jerome@google.com",
      phone: "(629) 555-0129",
      investment: "500,000 EGP",
      status: "Active",
      partners: 12,
    },
    {
      name: "Kathryn Murphy",
      email: "kathryn@microsoft.com",
      phone: "(406) 555-0120",
      investment: "500,000 EGP",
      status: "Active",
      partners: 11,
    },
    {
      name: "Jacob Jones",
      email: "jacob@yahoo.com",
      phone: "(208) 555-0112",
      investment: "500,000 EGP",
      status: "Active",
      partners: 20,
    },
  ];

  return (
    <div className="partner-page">
      {/* Buttons */}
      <div className="partner-actions">
        <button className="btn-new" onClick={() => navigate("/create-partner")}>
          + New
        </button>
        <button className="btn-export">Export Table</button>
      </div>

      {/* Table */}
      <div className="partner-table-wrapper">
        <table className="partner-table">
          <thead>
            <tr>
              <th>Partner Name</th>
              <th>Investment</th>
              <th>Phone Number</th>
              <th>Email</th>
              <th>partners</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((partner, index) => (
              <tr key={index}>
                <td>{partner.name}</td>
                <td>{partner.investment}</td>
                <td>{partner.phone}</td>
                <td>{partner.email}</td>
                <td>{partner.partners}</td>
                <td>
                  <span
                    className={`status-badge ${
                      partner.status === "Active" ? "active" : "suspended"
                    }`}
                  >
                    {partner.status}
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

export default Partners;

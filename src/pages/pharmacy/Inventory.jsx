import { useState } from "react";
import "./Inventory.css";

import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Link } from "react-router-dom";

import { usePharmacy } from "../../context/usePharmacy";

export default function Inventory() {

  const {
    medicines,
    deleteMedicine,
  } = usePharmacy();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // =================================
  // PAGINATION
  // =================================

  const [currentPage, setCurrentPage] = useState(1);

  const medicinesPerPage = 10;

  // =================================
  // SEARCH + FILTER
  // =================================

  const filteredMedicines = medicines.filter((item) => {

    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "All" ||
      item.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // =================================
  // PAGES
  // =================================

  const totalPages = Math.ceil(
    filteredMedicines.length / medicinesPerPage
  );

  const startIndex =
    (currentPage - 1) * medicinesPerPage;

  const currentMedicines =
    filteredMedicines.slice(
      startIndex,
      startIndex + medicinesPerPage
    );

  // =================================
  // STATUS
  // =================================

  const getStatusBadge = (status) => {

    if (status === "In Stock") {
      return (
        <span className="status-success">
          In Stock
        </span>
      );
    }

    if (status === "Low Stock") {
      return (
        <span className="status-warning">
          Low Stock
        </span>
      );
    }

    return (
      <span className="status-danger">
        Out of Stock
      </span>
    );
  };

  // =================================
  // PAGE
  // =================================

  const goToPage = (page) => {

    if (
      page >= 1 &&
      page <= totalPages
    ) {
      setCurrentPage(page);
    }
  };

  // =================================
  // SEARCH
  // =================================

  const handleSearch = (e) => {

    setSearchTerm(e.target.value);

    setCurrentPage(1);
  };

  // =================================
  // FILTER
  // =================================

  const handleFilter = (e) => {

    setFilterStatus(e.target.value);

    setCurrentPage(1);
  };

  // =================================
  // DELETE
  // =================================

  const handleDelete = (id) => {

    deleteMedicine(id);
  };

  console.log(medicines[0]);
  return (

    <div>

      {/* =================================
          HEADER
      ================================= */}

      <div className="page-header">

        <div>

          <h1>
            Inventory
          </h1>

          <p>
            Manage medicine items and stock availability
          </p>

        </div>

       <Link
  to="/pharmacy/add-medicine"
  className="primary-btn"
>

          <Plus size={18} />

          Add Medicine

        </Link>

      </div>


      {/* =================================
          SEARCH + FILTER
      ================================= */}

      <div className="inventory-toolbar">

        <div className="search-box">

          <Search size={18} />

          <input
            className="search-input"
            type="text"
            placeholder="Search medicine..."
            value={searchTerm}
            onChange={handleSearch}
          />

        </div>


        <div className="filter-box">

          <Filter size={17} />

          <select
            className="form-select"
            value={filterStatus}
            onChange={handleFilter}
          >

            <option value="All">
              All Status
            </option>

            <option value="In Stock">
              In Stock
            </option>

            <option value="Low Stock">
              Low Stock
            </option>

            <option value="Out of Stock">
              Out of Stock
            </option>

          </select>

        </div>

      </div>


      {/* =================================
          TABLE
      ================================= */}

      <div className="data-table-wrapper">

        <table className="data-table">

          <thead>

            <tr>

              <th>
                Medicine Name
              </th>

              <th>
                Category
              </th>

              <th>
                Price
              </th>

              <th>
                Stock
              </th>

              <th>
                Status
              </th>

              <th>
                Actions
              </th>

            </tr>

          </thead>


          <tbody>

            {currentMedicines.length > 0 ? (

              currentMedicines.map((item) => (

                <tr key={item.id}>

                  {/* MEDICINE */}

                  <td className="medicine-name">

                    <div className="medicine-info">

                      {item.image ? (

                        <img
                          src={item.image}
                          alt={item.name}
                          className="medicine-image"
                        />

                      ) : (

                        <div className="medicine-image-placeholder">
                          No Image
                        </div>

                      )}

                      <span className="medi-name">
                        {item.name}
                      </span>

                    </div>

                  </td>


                  {/* CATEGORY */}

                  <td>
                    {item.category}
                  </td>


                  {/* PRICE */}

                  <td className="price">
                    {item.price} EGP
                  </td>


                  {/* STOCK */}

                  <td>
                    {item.stock}
                  </td>


                  {/* STATUS */}

                  <td>
                    {getStatusBadge(item.status)}
                  </td>


                  {/* ACTIONS */}

                  <td>

                    <div className="table-actions">

                      {/* EDIT */}

                      <Link
  to={`/pharmacy/add-medicine/${item.id}`}
  className="icon-btn"
  title="Edit medicine"
>
  <Edit size={16} />
</Link>


                      {/* DELETE */}

                      <button
                        className="icon-btn delete"
                        onClick={() =>
                          handleDelete(item.id)
                        }
                        title="Delete medicine"
                      >

                        <Trash2 size={16} />

                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="6"
                  className="empty-table"
                >

                  No medicines found

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>


      {/* =================================
          PAGINATION
      ================================= */}

      {totalPages > 1 && (

        <div className="pagination">

          <button
            className="pagination-btn"
            disabled={currentPage === 1}
            onClick={() =>
              goToPage(currentPage - 1)
            }
          >

            <ChevronLeft size={17} />

            Previous

          </button>


          <div className="pagination-pages">

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (

              <button
                key={page}
                onClick={() =>
                  goToPage(page)
                }
                className={`pagination-number ${
                  currentPage === page
                    ? "active"
                    : ""
                }`}
              >

                {page}

              </button>

            ))}

          </div>


          <button
            className="pagination-btn"
            disabled={
              currentPage === totalPages
            }
            onClick={() =>
              goToPage(currentPage + 1)
            }
          >

            Next

            <ChevronRight size={17} />

          </button>

        </div>

      )}


      {/* =================================
          RESULTS
      ================================= */}

      <div className="pagination-info">

        Showing{" "}

        {filteredMedicines.length === 0
          ? 0
          : startIndex + 1}

        -

        {Math.min(
          startIndex + medicinesPerPage,
          filteredMedicines.length
        )}

        {" "}of{" "}

        {filteredMedicines.length}

        {" "}medicines

      </div>

    </div>
  );
}
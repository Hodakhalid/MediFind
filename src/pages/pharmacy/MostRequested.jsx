import "./MostRequested.css";

import {
  Pill,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";

import { Link } from "react-router-dom";


const requestedMedicines = [
  {
    id: 1,
    name: "Panadol Extra",
    category: "Pain Relief",
    orders: 42,
  },

  {
    id: 2,
    name: "Brufen 400mg",
    category: "Pain Relief",
    orders: 31,
  },

  {
    id: 3,
    name: "Augmentin 1g",
    category: "Antibiotic",
    orders: 19,
  },

  {
    id: 4,
    name: "Otrivin",
    category: "Nasal Care",
    orders: 16,
  },

  {
    id: 5,
    name: "Gaviscon",
    category: "Digestive",
    orders: 12,
  },
];


export default function MostRequested() {

  return (

    <div className="most-requested">


      {/* ================================
          HEADER
      ================================= */}

      <div className="most-requested-header">

        <div>

          <h1>
            Most Requested Medicines
          </h1>

          <p>
            View all medicines requested by patients
          </p>

        </div>


        <Link
          to="/dashboard"
          className="back-dashboard"
        >

          <ArrowLeft size={17} />

          <span>
            Back to Dashboard
          </span>

        </Link>

      </div>



      {/* ================================
          REQUESTED MEDICINES CARD
      ================================= */}

      <div className="medicines-card">


        {/* Card Header */}

        <div className="medicines-card-header">

          <div className="requested-title-icon">
            <ShoppingBag size={19} />
          </div>

          <div>

            <h2>
              Requested Medicines
            </h2>

            <p>
              Medicines most frequently requested by patients
            </p>

          </div>

        </div>



        {/* ================================
            MEDICINES LIST
        ================================= */}

        <div className="medicines-list">

          {requestedMedicines.map((medicine, index) => (

            <div
              className="medicine-row"
              key={medicine.id}
            >


              {/* Number */}

              <div className="medicine-number">
                {index + 1}
              </div>



              {/* Medicine Info */}

              <div className="medicine-details">

                <div className="medicine-page-icon">
                  <Pill size={20} />
                </div>

                <div>

                  <h3>
                    {medicine.name}
                  </h3>

                  <span>
                    {medicine.category}
                  </span>

                </div>

              </div>



              {/* Orders */}

              <div className="medicine-orders">

                <strong>
                  {medicine.orders}
                </strong>

                <span>
                  orders
                </span>

              </div>


            </div>

          ))}

        </div>

      </div>

    </div>

  );
}
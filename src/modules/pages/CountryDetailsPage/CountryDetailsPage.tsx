import { Link } from "react-router-dom";
import { CountryDetails } from "../../CountryDetails/CountryDetails";
import "./CountryDetailsPage.scss";

export const CountryDetailsPage = () => {
  return (
    <section className="details">
      <div className="container">
        <button className="details__btn">
          <svg
            width="23"
            height="22"
            viewBox="0 0 23 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="call-made">
              <path
                id="Shape"
                fillRule="evenodd"
                clipRule="evenodd"
                d="M6.93514 3.97748L8.32216 5.3033L3.745 9.67852L21.2214 9.67852L21.2214 11.5347L3.745 11.5347L8.32216 15.9099L6.93514 17.2357L5.55931e-05 10.6066L6.93514 3.97748Z"
                fill="#111517"
              />
            </g>
          </svg>
          <Link to="/">Back</Link>
        </button>
        <CountryDetails />
      </div>
    </section>
  );
};

import type { Country } from "../types/Country";
import "./CountryItem.scss";
import { Link } from "react-router-dom";

type Props = {
  country: Country;
};

export const CountryItem: React.FC<Props> = ({ country }) => {
  return (
    <>
      <Link
        to={`${country.name.common}`}
        className="card"
        key={country.name.common}
      >
        <div className="card__image">
          <img src={country.flags.svg} alt={country.flags.alt} />
        </div>
        <div className="card__content">
          <h2 className="card__title">{country.name.common}</h2>
          <ul className="card__list">
            <li className="card__item">
              Population:
              <span>
                {" "}
                {}
                {country.population}
              </span>
            </li>
            <li className="card__item">
              Region:
              <span>
                {" "}
                {} {country.region}
              </span>
            </li>
            <li className="card__item">
              Capital:<span> {country.capital}</span>
            </li>
          </ul>
        </div>
      </Link>
    </>
  );
};

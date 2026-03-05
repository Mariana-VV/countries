import type { Country } from "../types/Country";
import "./CountryItem.scss";
import { Link, Outlet } from "react-router-dom";

type Props = {
  country: Country;
};

export const CountryItem: React.FC<Props> = ({ country }) => {
  return (
    <>
      <Link to={`${country.name}`} className="card" key={country.name}>
        <div className="card__image">
          <img src={country.image.src} alt={country.image.alt} />
        </div>
        <div className="card__content">
          <h2 className="card__title">{country.name}</h2>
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

import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Country } from "../types/Country";
import { getCountry } from "../../api/countries/countries";
import "./CountryDetails.scss";

export const CountryDetails = () => {
  const { cca2 } = useParams();

  const [country, setCountry] = useState<Country | null>(null);

  useEffect(() => {
    getCountry(cca2 || "").then((value: Country) => setCountry(value));
  }, [cca2]);
  console.log(country);

  return (
    <section className="details">
      <div className="container">
        <div className="details__block">
          <div className="details__image">
            <img src={country?.flags?.svg} alt={country?.flags?.alt} />
          </div>
          <div className="details__content">
            <h1 className="details__title">{country?.name?.common}</h1>
            <p>Native Name:{}</p>
            <p>Population: {country?.population}</p>
            <p>Region:{country?.region}</p>
            <p>Sub Region:{country?.subregion}</p>
            <p>Top Level Domain:{country?.tld}</p>
            <p>Currencies:{}</p>
            <p>Languages:{}</p>
            <div className="details__borders">
              Border Countries:
              {country?.borders?.map((border) => (
                <Link
                  to={`/${border}`}
                  className="details__neighbor"
                  key={border}
                >
                  {border}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

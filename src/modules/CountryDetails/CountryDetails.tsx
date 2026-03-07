import { useParams } from "react-router-dom";

import { useEffect, useState } from "react";
import type { Country } from "../types/Country";
import { getCountry } from "../../api/countries/countries";

export const CountryDetails = () => {
  const { name } = useParams();
  console.log(name);

  const [countra, setCountry] = useState<Country>({
    capital: "",
    flags: {
      svg: "",
      alt: "",
    },
    name: {
      common: "",
    },
    population: "",
    region: "",
  });

  useEffect(() => {
    getCountry(name || "").then((value: Country) => setCountry(value));
  }, [name]);
  console.log(countra);

  return (
    <section className="details">
      <div className="container">
        <div className="details__block">
          <div className="details__image">{/* <img src="" alt="" /> */}</div>
          <div className="details__content">{countra?.name.common}</div>
          <p>{countra?.population}</p>
        </div>
      </div>
    </section>
  );
};

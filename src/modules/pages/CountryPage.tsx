import { useEffect, useState } from "react";
import { CountryList } from "../CountryList/CountryList";
import type { Country } from "../types/Country";
import "./CountryPage.scss";
import { SearchInput } from "../../ui/search-input/SearchInput";
import { getCountries, getCountry } from "../../api/countries/countries";

export const CountryPage: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  // const [countryName, setCountryName] = useState("");

  // const foundedCountries = countries.filter((country) =>
  //   country.name.includes(countryName),
  // );

  useEffect(() => {
    getCountries().then((countries) => {
      setCountries(countries);
    });
  }, []);

  const items: Country[] = [];
  countries.forEach((c) => {
    const country: Country = {
      capital: c["capital"][0],
      flags: {
        svg: c["flags"].svg,
        alt: c["flags"].alt,
      },
      name: {
        common: c.name["common"],
      },
      population: c["population"],
      region: c.region,
    };
    items.push(country);
  });

  return (
    <section className="countries">
      <div className="container">
        {/* <SearchInput setSearchField={setCountryName} /> */}

        <div className="countries__block">
          {countries && <CountryList countries={items} />}
        </div>
      </div>
    </section>
  );
};

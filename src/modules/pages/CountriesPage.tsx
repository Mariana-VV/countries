import { useEffect, useState } from "react";
import { CountryList } from "../CountryList/CountryList";
import type { Country } from "../types/Country";
import "./CountryPage.scss";
import { SearchInput } from "../../ui/search-input/SearchInput";
import { getCountries } from "../../api/countries/countries";
import { FilterList } from "../../ui/filter-list/FilterList";

function filterCountries(
  countries: Country[],
  countryName: string,
  continent: string,
) {
  let filteredCountries = [...countries];

  if (countryName) {
    filteredCountries = filteredCountries.filter((country) =>
      country.name.common.includes(countryName),
    );
  }

  if (continent) {
    if (continent === "America") {
      filteredCountries = filteredCountries.filter((country) => {
        // return country.continents.filter((c) => {
        //   console.log(c);

        //   return c.toLowerCase().includes(continent.toLowerCase()) ? c : "";
        // });

        return country.region === "Americas";
      });
    } else {
      filteredCountries = filteredCountries.filter((country) =>
        country.continents.includes(continent),
      );
    }
  }
  return filteredCountries;
}

export const CountryPage: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [countryName, setCountryName] = useState("");
  const [continent, setContinent] = useState("");

  useEffect(() => {
    getCountries().then((countries: Country[]) => {
      setCountries(countries);
    });
  }, []);

  const filteredCountries = filterCountries(countries, countryName, continent);

  return (
    <section className="countries">
      <div className="container">
        <div className="countries__head">
          <SearchInput setSearchField={setCountryName} />
          <FilterList addChoosenContinent={setContinent} />
        </div>
        <div className="countries__block">
          {filteredCountries && <CountryList countries={filteredCountries} />}
        </div>
      </div>
    </section>
  );
};

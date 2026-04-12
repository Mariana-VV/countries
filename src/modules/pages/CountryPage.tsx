import { useEffect, useState } from "react";
import { CountryList } from "../CountryList/CountryList";
import type { Country } from "../types/Country";
import "./CountryPage.scss";
import { SearchInput } from "../../ui/search-input/SearchInput";
import { getCountries } from "../../api/countries/countries";
import { FilterList } from "../../ui/filter-list/FilterList";

function filterCountries(
  searchedCountry: string,
  continent: string,
  countries: Country[],
) {
  let filteredCountries = [...countries];

  if (searchedCountry) {
    filteredCountries = filteredCountries.filter((country) =>
      country.name.common.includes(searchedCountry),
    );
  }
  if (continent) {
    filteredCountries = filteredCountries.filter(
      (country) => country.region === continent,
    );
  }

  return filteredCountries;
}

export const CountryPage: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [countryName, setCountryName] = useState("");
  const [continent, setContinent] = useState("");

  const foundedCountries = filterCountries(countryName, continent, countries);

  useEffect(() => {
    getCountries().then((countries) => {
      setCountries(countries);
    });
  }, []);

  return (
    <section className="countries">
      <div className="container">
        <div className="filter">
          <SearchInput setSearchField={setCountryName} />
          <FilterList addChoosenContinent={setContinent} />
        </div>

        <div className="countries__block">
          <CountryList countries={foundedCountries} />
        </div>
      </div>
    </section>
  );
};

import { useEffect, useState } from "react";
import { CountryList } from "../CountryList/CountryList";
import type { Country } from "../types/Country";
import "./CountryPage.scss";
import { SearchInput } from "../../ui/search-input/SearchInput";

export const CountryPage: React.FC = () => {
  const [countries, setCountries] = useState<Country[] | []>([]);
  const [countryName, setCountryName] = useState("");

  const foundedCountry = countries.filter((country) =>
    country.name.includes(countryName),
  );

  useEffect(() => {
    const urls = [
      // endpoints.flags,
      // endpoints.name,
      // endpoints.poputation,
      // endpoints.region,
      // endpoints.capital,

      "https://restcountries.com/v3.1/all?fields=flags",
      "https://restcountries.com/v3.1/all?fields=name",
      "https://restcountries.com/v3.1/all?fields=population",
      "https://restcountries.com/v3.1/all?fields=region",
      "https://restcountries.com/v3.1/all?fields=capital",
    ];

    async function fetchData() {
      try {
        // Fetch all URLs in parallel
        const responses = await Promise.all(urls.map((url) => fetch(url)));

        // Check for HTTP errors
        responses.forEach((res, i) => {
          if (!res.ok) {
            throw new Error(
              `Request ${i + 1} failed with status ${res.status}`,
            );
          }
        });

        const data = await Promise.all(responses.map((res) => res.json()));

        const items = [];

        for (let i = 0; i < data[0].length; i++) {
          const image = {
            src: data[0][i].flags["png"],
            alt: data[0][i].flags["alt"],
          };

          const new_name = data[1][i].name["common"];

          const population = data[2][i]["population"];

          const region = data[3][i]["region"];

          const capital = data[4][i]["capital"];

          const newCountry: Country = {
            image: image,
            name: new_name,
            population: population,
            region: region,
            capital: capital,
          };
          items.push(newCountry);
        }

        setCountries(items);
      } catch (err) {
        console.log(err);
      }
    }

    fetchData();
  }, []);
  return (
    <section className="countries">
      <div className="container">
        <SearchInput setSearchField={setCountryName} />

        <div className="countries__block">
          {foundedCountry && <CountryList countries={foundedCountry} />}
        </div>
      </div>
    </section>
  );
};

import { CountryItem } from "../CountryItem/CountryItem";
import type { Country } from "../types/Country";

type Props = {
  countries: Country[];
};

export const CountryList: React.FC<Props> = ({ countries }) => {
  return countries.map((country) => (
    <CountryItem country={country} key={country.name.common} />
  ));
};

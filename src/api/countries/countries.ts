import type { Country } from "../../modules/types/Country";
import { endpoints } from "../../lib/endpoints";
import { client } from "../httpClient";

export const getCountries = async () => {
  return client
    .get<Country[]>(endpoints.all)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      throw new Error(error.message);
    });
};

export const getCountry = async (
  // name: Readonly<Params<string>> | undefined | string,
  name: string,
) => {
  return client
    .get<Country[]>(endpoints.details)
    .then((response) => {
      return response.data;
    })
    .then((countries) => {
      return countries.find((c) => {
        console.log(c);

        return c.name.common == name;
      });
    })
    .catch((error) => {
      throw new Error(error.message);
    });
};

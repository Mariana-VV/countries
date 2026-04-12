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

export const getCountry = async (name: string) => {
  return client
    .get<Country[]>(endpoints.details(name))
    .then((response) => {
      console.log(response);
      console.log(response.data);

      return response.data;
    })

    .catch((error) => {
      throw new Error(error.message);
    });
};

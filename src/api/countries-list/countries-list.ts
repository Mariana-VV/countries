// import type { Country } from "../../modules/types/Country";

// const BASE_URL = "https://restcountries.com/v3.1";

// export function getData<T>(url: string): Promise<T> {
//   return fetch(BASE_URL + url).then((response) => {
//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }

//     return response.json();
//   });
// }

// export function getCountries(url: string) {
//   return getData<Country[]>(`/${url}`).then((countries) => {
//     return countries;
//   });
// }

import axios from "axios";
import type { Country } from "../../modules/types/Country";

const client = axios.create({
  baseURL: import.meta.env.BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getCountries = async () => {
  return client
    .get<Country[]>("https://restcountries.com/v3.1/all?fields=flags")
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      throw new Error(error.message);
    });
};

export interface Country {
  capital: string;
  flags: {
    svg: string;
    alt: string;
  };
  name: {
    common: string;
    // nativeName: {
    //   aym: {
    //     official: string;
    //   };
    // };
  };
  population: string;
  region: string;
  subregion: string;
  cca2: string;
  tld: string;
  currencies: object;
  borders: string[];
  continents: string;
}

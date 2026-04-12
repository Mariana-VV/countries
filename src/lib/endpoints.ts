export const endpoints = {
  all: "all?fields=flags,name,population,region,capital,cca2",
  details: (cca2: string) =>
    `alpha/${cca2}?fields=name,capital,currencies,flags,population,region,subregion,tld,languages,borders,continents`,
};

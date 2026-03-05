import { HashRouter, Route, Routes } from "react-router-dom";
import App from "./src/App";

import { CountryPage } from "./src/modules/pages/CountryPage";
import { CountryDetailsPage } from "./src/modules/pages/CountryDetailsPage/CountryDetailsPage";

export const Root = () => (
  <HashRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route path="/countries" element={<CountryPage />} />
        <Route index element={<CountryPage />} />
        <Route path="/:name" element={<CountryDetailsPage />} />
      </Route>
    </Routes>
  </HashRouter>
);

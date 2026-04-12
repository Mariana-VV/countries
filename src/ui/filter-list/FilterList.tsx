import { useState } from "react";
import "./FilterList.scss";

const continents = ["Africa", "America", "Asia", "Europe", "Oceania"];

type Props = {
  addChoosenContinent: (continent: string) => void;
};

export const FilterList: React.FC<Props> = ({ addChoosenContinent }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleIsOpen = () => setIsOpen(!isOpen);

  return (
    <div className="filter">
      <button onClick={handleIsOpen} className="filter__btn">
        <span className="filter__label">Filter by Region</span>

        <svg
          width="9"
          height="6"
          viewBox="0 0 9 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id="expand-more">
            <path
              id="Shape"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.95 0L4.5 3.45L1.05 0L0 1.05L4.5 5.55L9 1.05L7.95 0Z"
              fill="black"
            />
          </g>
        </svg>
      </button>
      {isOpen && (
        <ul className="filter__list" onBlur={() => setIsOpen(false)}>
          {continents.map((continent) => (
            <li
              className="filter__item"
              key={continent}
              onClick={() => {
                addChoosenContinent(continent);
                setIsOpen(false);
              }}
            >
              {continent}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

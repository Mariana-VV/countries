import { ThemeSwitcher } from "../../ui/theme-switcher/ThemeSwitcher";
import "./Header.scss";

export const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header__content">
          <h1 className="header__title">Where in the world?</h1>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
};

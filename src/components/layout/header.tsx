import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import { Login } from "../auth/login";

export const Header = () => {
  return (
    <header className="flex items-center justify-between px-4 py-2">
      <div className="text-lg font-bold">My website</div>
      <nav>
        <ul className="flex justify-center space-x-4 mt-2">
          <li>
            <a href="/" className="hover:underline">Home</a>
          </li>
          <li>
            <a href="/about" className="hover:underline">About</a>
          </li>
          <li>
            <a href="/contact" className="hover:underline">Contact</a>
          </li>
        </ul>
      </nav>
      <Login />
    </header>
  );
};

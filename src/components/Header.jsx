import logo from "../assets/logo.svg"; // App logo

// Header receives children (Taskmate text) from parent
const Header = ({ children }) => {
  return (
    <header>
      <div className="logo">
        <img src={logo} alt="App Logo" />
        <h1>{children}</h1>
      </div>
    </header>
  );
};

export default Header;

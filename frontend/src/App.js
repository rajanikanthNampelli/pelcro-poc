import logo from "./logo.svg";
import "./App.css";
import UserProfile from "./userProfile";
import StaticTextContent from "./staticText";
import TopUsers from "./topUsers";

function App() {
  return (
    <div className="App">
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Pelcro - POC</p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
          <div className="grid-container">
      <div className="grid-item">
        <StaticTextContent />
      </div>
      <div className="grid-item">
        <UserProfile />
      </div>
      <div className="grid-item">
        <TopUsers />
      </div>
    </div>
    </div>
  );
}

export default App;

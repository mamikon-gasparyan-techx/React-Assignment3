import "./App.css";
import { UserProvider } from "./components/UserProvider/UserProvider.jsx";
import AppContent from "./components/AppComponent/AppComponent.jsx";

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;

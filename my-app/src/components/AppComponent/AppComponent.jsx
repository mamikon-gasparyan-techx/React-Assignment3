import { UserContext } from "../UserProvider/UserProvider";
import { useContext } from "react";
import Header from "../Header/header";
import Welcome from "../WelcomeMessage/welcome";
import SignIn from "../SignInCard/signin";
import Dashboard from "../Dashboard/Dashboard";

export default function AppContent() {
  const { user } = useContext(UserContext);

  return (
    <>
      <Header logoUrl="sparkles.svg" />
      <div className="main">
        <Welcome />
        {user ? <Dashboard /> : <SignIn />}
      </div>
    </>
  );
}
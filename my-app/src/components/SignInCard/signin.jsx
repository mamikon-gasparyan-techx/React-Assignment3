import "./signin.css";
import Input from "./Input/input";
import { useState, useContext } from "react";
import { UserContext } from "../UserProvider/UserProvider";

export default function SignIn() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const { setUser } = useContext(UserContext);

  const validEmail = (email) =>
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim() || !email.trim()) {
      console.log("Please fill out both fields.");
      return;
    }

    if (!validEmail(email)) {
      console.log("Invalid email format.");
      return;
    }

    const newUser = { username, email };
    setUser(newUser); 
    console.log("User signed in:", newUser);

    setUsername("");
    setEmail("");
  };

  return (
    <form className="signin-wrapper" onSubmit={handleSubmit}>
      <Input
        inputLogo="user.svg"
        inputPlaceholder="Enter your username"
        inputPurpose="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <Input
        inputLogo="mail.svg"
        inputPlaceholder="Enter your email"
        inputPurpose="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit" className="signin-btn">
        Sign-in
      </button>
    </form>
  );
}

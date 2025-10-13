import { useState } from "react";

const StatefulForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(email, password);
  };
  const handleEmailChange = (event) => {
    console.log(event.target.value);
    setEmail(event.target.value);
  };

  const handlePassChange = (event) => {
    console.log(event.target.value);
    setPassword(event.target.value);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" />
        <br />
        <input onChange={handleEmailChange} type="email" name="email" />
        <br />
        <input onChange={handlePassChange} type="password" name="password" autoCapitalize="123" />
        <br />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
};

export default StatefulForm;

import useInputState from "../hooks/useInputState";

const HookForm = () => {
  const [name, handleNameChange] = useInputState("rojoni");

  const handleSubmit = (e) => {
    console.log("form data", name);
    e.preventDefault();
    // Access form values here if needed
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={name}
          onChange={handleNameChange}
        />
        <br />
        <input type="email" name="email" />
        <br />
        <input type="password" name="password" />
        <br />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
};

export default HookForm;

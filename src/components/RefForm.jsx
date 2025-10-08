import { useEffect, useRef } from "react";

const RefForm = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(nameRef.current.value);
    console.log(emailRef.current.value);
    console.log(passRef.current.value);
  };
    useEffect(() => {
        nameRef.current.focus();
    }, []);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          ref={nameRef}
          type="text"
          defaultValue={"rojoni"}
          name="name"
        />
        <br />
        <input
          ref={emailRef}
          type="email"
          defaultValue={"sojoni@rojoni.com"}
          name="email"
        />
        <br />
        <input
          ref={passRef}
          type="password"
          name="password"
          autoComplete="true"
        />
        <br />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
};

export default RefForm;

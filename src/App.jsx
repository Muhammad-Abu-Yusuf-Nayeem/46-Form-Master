import "./App.css";
import Grandpa from "./components/Grandpa"
// import HookForm from "./components/HookForm";
// // import RefForm from "./components/RefForm";
// // import SimpleForm from "./components/SimpleForm";
// // import StatefulForm from "./components/StatefulForm";
// import ReusableForm from "./components/ReusableForm";


function App() {
//   const handleSignUpSubmit = (data) => {
//     console.log("sign up data", data);
//   };

//   const handleUpdateProfile = (data) => {
//     console.log("update profile", data);
//   };

  return (
    < >
      <h2>Form Master</h2>
      <Grandpa></Grandpa>
      {/* <SimpleForm></SimpleForm> */}
      {/* <StatefulForm></StatefulForm> */}
      {/* <RefForm></RefForm> */}
      {/* <HookForm></HookForm> */}
      {/* <ReusableForm
        formTitle={"Sign UP"}
        submitBtnText={"Submit"}
        handleSubmit={handleSignUpSubmit}
      >
        <div>
          <h2>sign up chilldren</h2>
          <p>i got you</p>
        </div>
      </ReusableForm>
      <ReusableForm
        formTitle={"Profile Update"}
        submitBtnText={"Update"}
        handleSubmit={handleUpdateProfile}
      ></ReusableForm> */}
    </>
  );
}

export default App;

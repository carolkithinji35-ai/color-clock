import "./App.css";
import { format } from "date-fns";
function App() {
  const now = new Date();
  const formattedDate = format(now, "MMMM do, yyyy");
  const formattedTime = format(now, "H:mm a");
  

  return (
    <>
      <h1 className="text-5xl font-semibold text-center text-cyan-950 ">
        Color Clock
      </h1>
      <div className="text-center space-y-5 mt-4 text-xl font-semibold">
        <p className="  "> {formattedDate}</p>
        <p className=" ">{formattedTime} </p>
      </div>
    </>
  );
}

export default App;

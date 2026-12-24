import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./Pages/Home";
import Confirmation from "./Pages/Confirmation";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/">
            <Route index element={<Home />} />
            <Route path="confirmation" element={<Confirmation />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import AppRoute from "./Routes/AppRoute";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
    
      <AppRoute />
    </BrowserRouter>
  );
}

export default App;

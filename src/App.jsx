import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";
import Main from "./Components/Main/Main";
import ScrollToTopButton from "./Components/Section/ScrollToTopButton";


function App() {
  return (
    <>
      <Header />
      <ScrollToTopButton />
      <Routes>
        <Route path="/" element={<Main />} />
       
      </Routes>
      <Footer />
    </>
  );
}

export default App;

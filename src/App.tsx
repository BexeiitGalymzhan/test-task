import ContentCard from "./components/ContentCard";
import Footer from "./components/Footer";
import MainCard from "./components/MainCard";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="bg-purple-300 flex flex-col  gap-13">
      <div className="grow-1">
        <Navbar />
        <MainCard />
        <ContentCard />
      </div>

      <Footer />
    </div>
  );
}

export default App;

import Header from "./components/Header";
import Highlights from "./components/Highlights";
import LatestEvent from "./components/LatestEvent";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  const myName = "Bryce";
  const welcomeText = `Welcome ${myName} to Codecraft Intranet`;

  return (
    <>
      <Header welcomeText={welcomeText} />

      <hr />

      <main>
        <Highlights />
        <LatestEvent />
      </main>

      <hr />

      <footer>
        <Footer />
      </footer>
    </>
  );
}
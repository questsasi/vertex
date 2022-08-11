import './App.css';
import Footer from './components/common/Footer';
import Header from './components/common/Header';
import RoutesList from "./RoutesList";

function App() {
  return (
    <div>
      <Header />
      <div className="my-6 mb-2 py-2 route-wrapper" >
        <RoutesList />
      </div>
      <Footer />
    </div>
  );
}

export default App;

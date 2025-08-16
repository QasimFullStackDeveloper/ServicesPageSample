import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ServicesDetail from './services/ServicesDetail';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <ServicesDetail />
      <Footer />
    </div>
  );
}

export default App;

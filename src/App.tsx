import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ThemeSwitcher from './ThemeSwitcher';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import styles from './components/Layout.module.css';
import hipsterLogo from './assets/hipster_logo.jpg';

function App() {

  return (
    <Router>
      <div className={styles.appContainer}>
        <header className={styles.header}>
          <div className={styles.logoContainer}>
            <div className={styles.hipsterLogo}>
              <img src={hipsterLogo} alt="Hipster Logo" />
              <span className={styles.companyName}>HIPSTER</span>
            </div>
          </div>
          <Navigation />
          <ThemeSwitcher />
        </header>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

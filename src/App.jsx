import { useCallback, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import GlobalStyles from './styles/GlobalStyles';
import UniversalNavigation from './components/Layout/UniversalNavigation';
import SplashScreen from './components/Layout/SplashScreen';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import ErrorPage from './components/ErrorPage/ErrorPage';
import ScrollToTop from './components/common/ScrollToTop';
import CustomCursor from './components/common/CustomCursor';

const Main = styled.main`
  max-width: var(--section-max-width);
  margin: 0 auto;
  padding: 0 var(--section-padding-x);
`;

function App() {
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  return (
    <Router>
      <MotionConfig reducedMotion="user">
        <GlobalStyles />
        <CustomCursor />
        <AnimatePresence>
          {loading && <SplashScreen key="splash" finishLoading={finishLoading} />}
        </AnimatePresence>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <UniversalNavigation />
                <Main>
                  <Hero startTyping={!loading} />
                  <About />
                  <Experience />
                  <Projects />
                  <Contact />
                </Main>
                <ScrollToTop />
              </>
            }
          />
          <Route path="*" element={<ErrorPage errorCode={404} />} />
        </Routes>
      </MotionConfig>
    </Router>
  );
}

export default App;

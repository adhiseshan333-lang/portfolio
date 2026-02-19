import { BrowserRouter as Router } from 'react-router-dom'
import { ThemeProvider } from './hooks/useTheme'
import Layout from './components/layout/Layout'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import TechStack from './components/sections/TechStack'
import Resume from './components/sections/Resume'
import Contact from './components/sections/Contact'

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Hero />
          <About />
          <TechStack />
          <Resume />
          <Contact />
        </Layout>
      </Router>
    </ThemeProvider>
  )
}

export default App
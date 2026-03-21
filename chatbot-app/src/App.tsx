import './App.css'
import Header from './components/Header/Header'
import Router from './routes/Router'
// import { BrowserRouter } from 'react-router-dom'
import { HashRouter } from "react-router-dom";

function App() {

  return (
    <>
      <Header />
      <HashRouter>
        <Router />
      </HashRouter>
    </>
  )
}

export default App

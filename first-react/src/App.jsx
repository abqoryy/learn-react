
import Header from './components/Header'
import Main from './components/Main'
import CardInterest from './components/CardInterest'
import Footer from './components/Footer'

import interestData from './data/interestData'

import './App.css'

function App() {

  const interest = interestData.map((item) => {
    return (
      <CardInterest 
        key={item.id}
        img={item.img}
        title={item.title}
      />
    )
  })

  return (
    <>
      <Header />
      <Main>
        <div className="card-container">
          {interest}
        </div>
      </Main>
      <Footer />
    </>
  )
}

export default App

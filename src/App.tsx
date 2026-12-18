import { Container } from "@chakra-ui/react"
import NavBar from "./components/ui/nav-bar"
import About from "./components/ui/pages/about"
import Projects, { type Project } from "./components/ui/pages/projects"

const videoGames : Project[] = [
  {
      title: 'Stellar Slingshot',
      link: 'https://3beansoup.itch.io/space-arcade',
      img: "placeholder"
  },
  // {
  //     title: 'Cannery Row',
  //     link: '',
  //     img: "placeholder"
  // },
]

const ttrpgs : Project[] = [
  {
    title: 'The Gathering 5e Module',
    link: '',
    img: "placeholder"
  },
]

function App() {
  return (
    <>
      <NavBar/>

      <Container marginTop='120px' gap={8}>
        <div id="about" style={{ scrollMarginTop: 0, marginBottom: '32px' }}/>
        <section>
          <About/>
        </section>

        <div id="video-games" style={{ scrollMarginTop: 0, marginBottom: '32px' }}/>
        <section>
          <Projects title='Video Games' projects={videoGames}/>
        </section>

        <div id="ttrpgs" style={{ scrollMarginTop: 0, marginBottom: '32px' }}/>
        <section>
          <Projects title='TTRPGs' projects={ttrpgs}/>
        </section>
      </Container>
    </>
  )
}

export default App

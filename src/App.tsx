import { Container } from "@chakra-ui/react"
import NavBar from "./components/ui/nav-bar"
import About from "./components/ui/pages/about"
import Projects from "./components/ui/pages/projects"

function App() {
  return (
    <>
      <NavBar/>

      <Container marginTop='120px' gap={8}>
        <About/>
        <Projects />
      </Container>
    </>
  )
}

export default App

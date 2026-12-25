import AboutMe from "@/components/aboutMe";
import Container from "@/components/container";
import Header from "@/components/header";
import Projects from "@/components/projects";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <Container>
      <Header />
      <AboutMe />
      <Skills />
      <Projects />
    </Container>
  );
}

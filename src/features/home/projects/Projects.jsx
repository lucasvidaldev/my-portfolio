// Import dos Componentes Globais
import Title from '../../../components/title/Title.jsx';
import Subtitle from '../../../components/subtitle/Subtitle.jsx';
import Paragraph from '../../../components/paragraph/Paragraph.jsx';
import Tag from '../../../components/tag/Tag.jsx';
// Import do CSS Module de Projects
import style from './Projects.module.css';
// Import dos Components de Projects
import ProjectsCards from './components/ProjectsCard.jsx';
import ProjectNav from './components/ProjectsNav.jsx';
// Import do Data de Projects
import { projects } from './components/data/projectsData.js';

export default function Projects() {
  return (
    <section className={style.projectBg} id='projetos'>
      <div className="container">
        <div className={style.projectSection}>
          <div className={style.projectIntro}>
            <Tag text="melhores trabalhos" />
            <Title
              line="Eis o que eu realmente faço o dia todo"
              highlight="o que eu realmente"
            />
            <Paragraph text="Construo aplicações web de ponta a ponta — da interface em React à estrutura de dados e back-end com Python, SQL e Supabase. Meu foco é tirar ideias do papel rápido, usando automação e IA para acelerar o desenvolvimento e resolver problemas reais sem complicação." />
            <Paragraph text="Mais do que escrever código, gosto de pensar no produto como um todo: entender o que precisa funcionar, estruturar uma solução limpa e colocar no ar algo que gere resultado de verdade para quem usa." />
          </div>
          <div className={style.projectIntro}>
            <Subtitle line="Projetos em Evidência" highlight="em" />
            <Paragraph text="Aqui estão alguns dos projetos que tirei do papel na prática — unindo experiência de uso, regras de negócio e arquitetura funcional para resolver problemas reais." />
          </div>
          <ProjectNav projects={projects} />
          <ProjectsCards projects={projects} />
        </div>
      </div>
    </section>
  );
}
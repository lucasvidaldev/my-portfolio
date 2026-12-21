// Import dos Components Globais
import Title from '../../../components/title/Title';
import Paragraph from '../../../components/paragraph/Paragraph.jsx';
import Tag from '../../../components/tag/Tag.jsx';
// Import do CSS de Intro
import style from './Intro.module.css';

export default function Intro() {
  return (
    <section className={style.introBg}>
      <div className=' container'>
        <div className={style.introContainer}>
          <Tag text="bem vindo" />
          <Title
            line="Eu construo soluções que fazem sentido, mesmo quando o problema não está totalmente definido."
            highlight="soluções"
          />
          <div className={style.introText}>
            <Paragraph text="Desenvolvo interfaces web responsivas com React, JavaScript, HTML e CSS, atuando de forma prática da conceção ao deploy. Atualmente expando a minha base em Back-end e Dados (Python, SQL, C# e Java) na graduação em ADS e exploro integrações com APIs de LLMs e automações em projetos pessoais." />
            <Paragraph text="O meu foco é unir código bem estruturado, boa experiência de uso e inteligência aplicada para resolver problemas reais — criando ferramentas que funcionam na prática, sem complicação desnecessária." />
          </div>
        </div>
      </div>
    </section>
  );
}
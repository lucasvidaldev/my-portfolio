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
            <Paragraph text="No dia a dia, combino desenvolvimento full stack com React, Python, SQL e Supabase junto à integração de APIs de LLMs e automações para tirar ideias do papel e colocar aplicações inteligentes no ar rápido." />
            <Paragraph text="Meu foco é unir código bem estruturado, boa experiência de uso e inteligência aplicada para resolver gargalos reais — criando ferramentas que funcionam na prática, sem complicação desnecessária." />
          </div>
        </div>
      </div>
    </section>
  );
}
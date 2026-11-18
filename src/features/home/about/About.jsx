// Import do CSS do About
import styles from './About.module.css';
// Import do Data do About
import { aboutTags } from './data/aboutData.js';
// Import dos Componentes Globais
import Title from '../../../components/title/Title.jsx';
import Paragraph from '../../../components/paragraph/Paragraph.jsx';
import Tag from '../../../components/tag/Tag.jsx';
// Import da Imagem utilizada no Background
import SuaImagem from '../../../assets/images/background/foto-about.jpg';

function InfoItem({ label, text }) {
  return (
    <div className={styles.aboutInfoItem}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.text}>{text}</dd>
    </div>
  );
}

export default function About() {
  return (
    <section className={`${styles.aboutSectionBg} reveal delay-2`} id='sobre'>
      <div className="container">
        <div className={styles.aboutSection}>
          <Tag text="Um pouco sobre mim" />
          <Title line="Além do portfólio" highlight="portfólio" />
          {/* CONTENT */}
          <div className={styles.aboutContent}>
            {/* LEFT */}
            <div className={`${styles.aboutSectionDescription} reveal`}>
              <img
                src={SuaImagem}
                alt="Foto pessoal"
                className={styles.aboutSectionMedia}
              />

              <Paragraph text="Sempre fui do tipo que gosta de entender como as coisas funcionam e, principalmente, de tirar ideias do papel. Para mim, programar é sobre resolver problemas de um jeito prático e direto — sem complicar o que pode ser simples." />
              <Paragraph text="Quando desligo o computador, geralmente estou treinando artes marciais, planejando a próxima viagem, pescando ou jogando. Essas coisas acabam refletindo muito no meu jeito de trabalhar: tenho disciplina para manter a constância, paciência para analisar cenários com calma e gosto de testar caminhos diferentes até achar o que dá resultado." />
            </div>

            {/* RIGHT */}
            <div className={`${styles.aboutSectionInfo} reveal delay-1`}>
              {/* INFOS */}
              <dl className={styles.aboutInfoList}>
                <InfoItem label="morando em" text="São Roque, SP — Brasil" />
                <InfoItem
                  label="idiomas"
                  text="Português (nativo) e Inglês em evolução"
                />
                <InfoItem
                  label="estudos"
                  text="Análise e Desenvolvimento de Sistemas (Infnet) & Front-end (Origamid)"
                />
                <InfoItem
                  label="hobbies"
                  text="Artes Marciais, Pesca Esportiva, Viagens, Tecnologia e Games"
                />
              </dl>

              {/* TAGS */}
              <div className={styles.aboutTagsBlock}>
                <span className={styles.aboutTagsTitle}>
                  COMO MEUS COLEGAS ME DESCREVEM
                </span>

                <ul className={styles.aboutTags}>
                  {aboutTags.map((tag) => (
                    <li key={tag.id} className={styles.aboutTagsList}>
                      {tag.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

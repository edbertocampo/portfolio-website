import { useRef } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';

const INTRO = 'I’m Edbert, someone who loves turning ideas into meaningful digital experiences, because I know how powerful the right solution can be for people and businesses.';

const skills = [
  { key: 'web', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { key: 'programming', items: ['Python', 'PHP', 'SQL'] },
  { key: 'tools', items: ['Git', 'RStudio', 'Looker Studio'] },
  { key: 'data', items: ['Business Analytics', 'Data Science', 'Data Analysis', 'Data Mining'] },
  { key: 'soft', items: ['Communication', 'Time Management', 'Leadership', 'Adaptability'] },
];

const Section = styled.section`
  padding: clamp(80px, 12vw, 140px) 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 64px);
  align-items: start;

  @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); }
`;

const Text = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  .lead {
    font-family: var(--font-heading);
    font-weight: 500;
    font-size: clamp(24px, 3vw, 32px);
    line-height: 1.3;
    color: var(--text);
  }

  p:not(.lead) { font-size: 15px; line-height: 1.8; color: var(--text-2); }
`;

const Code = styled.div`
  background: var(--surface);
  border: 1px solid var(--line);
  font-size: 14px;
  line-height: 1.9;

  .tab {
    display: flex;
    justify-content: space-between;
    padding: 10px 20px;
    border-bottom: 1px solid var(--line);
    font-size: 12px;
    color: var(--muted);
  }

  pre {
    margin: 0;
    padding: 20px 24px;
    font-family: inherit;
    white-space: pre-wrap;
    color: var(--text-2);
  }

  .k { color: var(--muted); }
  .s { color: var(--yellow); }
  .a { color: var(--blue-text); }

  & + & { margin-top: 20px; }
`;

const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
};

Word.propTypes = {
  children: PropTypes.node,
  progress: PropTypes.object.isRequired,
  range: PropTypes.arrayOf(PropTypes.number).isRequired,
};

const ScrollLitText = ({ text }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.35'] });
  const words = text.split(' ');
  return (
    <p className="lead" ref={ref} aria-label={text}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}{i < words.length - 1 ? ' ' : ''}
        </Word>
      ))}
    </p>
  );
};

ScrollLitText.propTypes = { text: PropTypes.string.isRequired };

const About = () => (
  <Section id="about">
    <SectionHeader number="01" title="About Me" color="var(--red)" />
    <Grid>
      <Text>
        <ScrollLitText text={INTRO} />
        <Reveal as="p">
          As a technology professional and Lecturer, I blend technology and business to create innovative digital solutions across web development, Data Science, and freelance services.
        </Reveal>
        <Reveal as="p" delay={0.1}>
          I thrive on transforming complex challenges into elegant, user-focused solutions, all while continuously learning and inspiring others to do the same.
        </Reveal>
      </Text>

      <div>
        <Reveal>
          <Code>
            <div className="tab"><span>edbert.js</span><span>JS</span></div>
            <pre>
              <span className="k">const</span> edbert = {'{\n'}
              {'  '}role: <span className="s">&quot;Lecturer I, CICS · BatStateU&quot;</span>,{'\n'}
              {'  '}studying: <span className="s">&quot;MS Data Science&quot;</span>,{'\n'}
              {'  '}degree: <span className="s">&quot;BS IT, Business Analytics&quot;</span>,{'\n'}
              {'};'}
            </pre>
          </Code>
        </Reveal>
        <Reveal delay={0.12}>
          <Code>
            <div className="tab"><span>skills.json</span><span>JSON</span></div>
            <pre>
              {'{\n'}
              {skills.map((s, i) => (
                <span key={s.key}>
                  {'  '}<span className="s">&quot;{s.key}&quot;</span>: [
                  {s.items.map((it, j) => (
                    <span key={it}><span className="a">&quot;{it}&quot;</span>{j < s.items.length - 1 ? ', ' : ''}</span>
                  ))}
                  ]{i < skills.length - 1 ? ',' : ''}{'\n'}
                </span>
              ))}
              {'}'}
            </pre>
          </Code>
        </Reveal>
      </div>
    </Grid>
  </Section>
);

export default About;

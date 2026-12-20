import { useRef } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { motion, useScroll } from 'framer-motion';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';

const journey = [
  {
    type: 'Professional',
    company: 'College of Informatics and Computing Sciences - Batangas State University',
    title: 'Lecturer I',
    range: 'Aug. 2024 - Present',
    duties: [
      'Delivering comprehensive lectures in Information Technology and Computing',
      'Developing curriculum and educational materials',
      'Mentoring and guiding students in their academic and professional growth',
    ],
  },
  {
    type: 'Professional',
    company: 'Center for Technopreneurship and Innovation',
    title: 'Computer Programmer I',
    range: 'Apr. 2024 - June 2024',
    duties: [
      'Developing innovative technological solutions',
      'Collaborating with interdisciplinary teams',
      'Contributing to technological research and development projects',
    ],
  },
  {
    type: 'Professional',
    company: 'The Umonics Method',
    title: 'Assistant Project Manager Intern',
    range: 'Feb. 2023 - May 2023',
    duties: [
      'Assisted in project planning and coordination',
      'Supported team communication and project tracking',
      'Contributed to project documentation and reporting',
    ],
  },
  {
    type: 'Academic',
    company: 'Batangas State University',
    title: 'Master of Science in Data Science',
    range: 'Aug. 2024 - Present',
    duties: [
      'Pursuing advanced studies in Data Science',
      'Expanding expertise in advanced analytics and machine learning',
      'Conducting research in cutting-edge technological domains',
    ],
  },
  {
    type: 'Academic',
    company: 'Batangas State University',
    title: 'BS Information Technology (Business Analytics)',
    range: '2019 - 2023',
    duties: [
      'Graduated with a Bachelor of Science in Information Technology',
      'Specialized in Business Analytics',
      'Developed strong technical and analytical skills',
    ],
  },
];

const Section = styled.section`
  padding: clamp(80px, 12vw, 140px) 0;
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 5vw, 64px);

  @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); }
`;

const Column = styled.div`
  h3.label {
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 500;
    color: var(--muted);
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    gap: 10px;

    i { width: 10px; height: 10px; background: ${p => p.$color}; display: inline-block; }
  }
`;

const Track = styled.ol`
  list-style: none;
  position: relative;
  padding-left: 32px;

  .rail, .fill {
    position: absolute;
    left: 5px;
    top: 6px;
    bottom: 6px;
    width: 1px;
  }
  .rail { background: var(--line); }
  .fill { background: ${p => p.$color}; width: 2px; left: 4.5px; transform-origin: top; }
`;

const Item = styled.li`
  position: relative;
  padding-bottom: 32px;

  &:last-child { padding-bottom: 0; }

  &::before {
    content: '';
    position: absolute;
    left: -32px;
    top: 6px;
    width: 11px;
    height: 11px;
    background: var(--bg);
    border: 2px solid ${p => p.$color};
  }

  .card {
    border: 1px solid var(--line);
    background: var(--bg);
    padding: 24px;
    transition: border-color 0.25s ease, transform 0.25s ease;
  }
  .card:hover { border-color: ${p => p.$color}; transform: translateX(4px); }

  .range { font-size: 12px; color: var(--muted); }
  h4 { font-size: 22px; margin: 8px 0 4px; }
  .company { font-size: 13px; color: var(--text-2); margin-bottom: 16px; }

  ul { list-style: none; display: flex; flex-direction: column; gap: 8px; }
  li { font-size: 13px; line-height: 1.6; color: var(--text-2); padding-left: 18px; position: relative; }
  li::before { content: '›'; position: absolute; left: 0; color: ${p => p.$color}; }
`;

const Timeline = ({ label, color, items }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.6'] });
  return (
    <Column $color={color}>
      <h3 className="label"><i aria-hidden="true" />{label}</h3>
      <Track ref={ref} $color={color}>
        <span className="rail" aria-hidden="true" />
        <motion.span className="fill" aria-hidden="true" style={{ scaleY: scrollYProgress }} />
        {items.map((item, i) => (
          <Item key={item.title} $color={color}>
            <Reveal delay={i * 0.08} y={24}>
              <div className="card">
                <span className="range">{item.range}</span>
                <h4>{item.title}</h4>
                <p className="company">@ {item.company}</p>
                <ul>
                  {item.duties.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </Reveal>
          </Item>
        ))}
      </Track>
    </Column>
  );
};

Timeline.propTypes = {
  label: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.object).isRequired,
};

const Experience = () => (
  <Section id="experience">
    <SectionHeader number="02" title="My Journey" color="var(--blue)" />
    <Columns>
      <Timeline label="professional" color="var(--blue)" items={journey.filter(j => j.type === 'Professional')} />
      <Timeline label="academic" color="var(--yellow)" items={journey.filter(j => j.type === 'Academic')} />
    </Columns>
  </Section>
);

export default Experience;

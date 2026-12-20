import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import EmailModal from './EmailModal';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';
import { Button, RESUME_URL } from '../Hero/Hero';

const Section = styled.section`
  padding: var(--section-y) 0 var(--space-7);
`;

const Panel = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 380px);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--bg);

  @media (max-width: 1023px) { grid-template-columns: minmax(0, 1fr); }
`;

const Main = styled.div`
  padding: var(--pad-panel);
  display: flex;
  flex-direction: column;
  gap: var(--space-5);

  .over { font-size: var(--fs-xs); letter-spacing: 0.12em; text-transform: uppercase; color: var(--yellow); }
  h2 { font-size: var(--fs-3xl); font-weight: 800; letter-spacing: -0.03em; line-height: 0.95; }
  p { color: var(--text-2); font-size: var(--fs-base); max-width: var(--measure); }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
    margin-top: var(--space-2);

    @media (max-width: 479px) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      & > :first-child { grid-column: 1 / -1; }
    }
  }
`;

const Side = styled.div`
  border-left: 1px solid var(--line);
  background: var(--surface);
  padding: var(--pad-panel) clamp(var(--space-5), 3vw, var(--space-6));
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-6);

  @media (max-width: 1023px) { border-left: 0; border-top: 1px solid var(--line); }

  .label { font-size: var(--fs-sm); color: var(--muted); }
  .time {
    font-family: var(--font-heading);
    font-weight: 700;
    font-size: clamp(36px, 2.5vw + 22px, 52px);
    line-height: 1;
    color: var(--text);
    font-variant-numeric: tabular-nums;
    margin: var(--space-3) 0 var(--space-2);
    white-space: nowrap;
    small { font-size: 0.4em; color: var(--muted); margin-left: var(--space-2); }
  }
  .place { font-size: var(--fs-sm); color: var(--text-2); }

  dl {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: var(--space-3);
    align-items: center;
    font-size: var(--fs-sm);
  }
  dt { color: var(--muted); }
  dd a {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    min-height: var(--tap);
    color: var(--text);
    overflow-wrap: anywhere;
  }
`;

const Footer = styled.footer`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-7);
  font-size: var(--fs-xs);
  color: var(--muted);

  a { display: inline-flex; align-items: center; min-height: var(--tap); }
`;

const usePhTime = () => {
  const [time, setTime] = useState({ hm: '', ap: '' });
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
    const update = () => {
      const parts = fmt.formatToParts(new Date());
      const get = (t) => parts.find(p => p.type === t)?.value ?? '';
      setTime({ hm: `${get('hour')}:${get('minute')}:${get('second')}`, ap: get('dayPeriod') });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const Contact = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const time = usePhTime();

  return (
    <Section id="contact">
      <SectionHeader number="04" title="Contact" color="var(--red)" />
      <Reveal>
        <Panel>
          <Main>
            <p className="over">What&apos;s Next?</p>
            <h2>Get In Touch</h2>
            <p>Reach out, and let&apos;s make something extraordinary together.</p>
            <div className="actions">
              <Button as="button" type="button" $primary onClick={() => setIsModalOpen(true)}>Say Hello</Button>
              <Button href="https://github.com/edbertocampo" target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" /> github</Button>
              <Button href="https://www.linkedin.com/in/edbert-ocampo" target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> linkedin</Button>
              <Button href="mailto:02.ocampo.edbert@gmail.com"><FiMail aria-hidden="true" /> email</Button>
            </div>
          </Main>
          <Side>
            <div>
              <p className="label">{'// Local Time (PH)'}</p>
              <p className="time" aria-live="off">{time.hm}<small>{time.ap}</small></p>
              <p className="place">Batangas, PH · UTC+8</p>
            </div>
            <dl>
              <dt>github:</dt><dd><a href="https://github.com/edbertocampo" target="_blank" rel="noopener noreferrer">edbertocampo</a></dd>
              <dt>linkedin:</dt><dd><a href="https://www.linkedin.com/in/edbert-ocampo" target="_blank" rel="noopener noreferrer">edbert-ocampo</a></dd>
              <dt>resume:</dt><dd><a href={RESUME_URL} download>Download My Resume <FiDownload aria-hidden="true" /></a></dd>
            </dl>
          </Side>
        </Panel>
      </Reveal>

      <Footer>
        <span>© {new Date().getFullYear()} Edbert Ocampo</span>
        <a href="#home">↑ back to top</a>
      </Footer>

      <EmailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTo="02.ocampo.edbert@gmail.com"
      />
    </Section>
  );
};

export default Contact;

import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import EmailModal from './EmailModal';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';
import { Button, RESUME_URL } from '../Hero/Hero';

const Section = styled.section`
  padding: clamp(80px, 12vw, 140px) 0 48px;
`;

const Panel = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 400px);
  border: 1px solid var(--line);
  background: var(--bg);

  @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); }
`;

const Main = styled.div`
  padding: clamp(32px, 5vw, 56px);
  display: flex;
  flex-direction: column;
  gap: 20px;

  .over { font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--yellow); }
  h2 { font-size: clamp(48px, 7vw, 80px); font-weight: 800; letter-spacing: -0.03em; line-height: 0.95; }
  p { color: var(--text-2); font-size: 15px; }
  .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
  button { font: inherit; }
`;

const Side = styled.div`
  border-left: 1px solid var(--line);
  background: var(--surface);
  padding: clamp(32px, 5vw, 56px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;

  @media (max-width: 900px) { border-left: 0; border-top: 1px solid var(--line); }

  .label { font-size: 13px; color: var(--muted); }
  .time {
    font-family: var(--font-heading);
    font-weight: 700;
    font-size: clamp(44px, 6vw, 60px);
    line-height: 1;
    color: var(--text);
    font-variant-numeric: tabular-nums;
    margin: 12px 0 8px;
    small { font-size: 0.4em; color: var(--muted); margin-left: 6px; }
  }
  .place { font-size: 14px; color: var(--text-2); }
  dl { display: grid; grid-template-columns: auto 1fr; gap: 6px 12px; font-size: 14px; }
  dt { color: var(--muted); }
  dd a { color: var(--text); }
`;

const Footer = styled.footer`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 48px;
  font-size: 12px;
  color: var(--muted);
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
              <Button href="mailto:edbert.ocampo123@gmail.com"><FiMail aria-hidden="true" /> email</Button>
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

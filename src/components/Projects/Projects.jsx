import PropTypes from 'prop-types';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SectionHeader from '../common/SectionHeader';

const projectsList = [
  {
    title: 'Attendify',
    file: 'attendify/',
    description: 'A Digital Solution for Hassle-Free Attendance',
    technologies: ['TypeScript', 'ReactJS', 'JavaScript', 'MUI', 'Firebase', 'MongoDB'],
    githubLink: 'https://github.com/edbertocampo/attendify',
    externalLink: 'https://attendify-edu.vercel.app/',
  },
  {
    title: 'Task Mate Now',
    file: 'task-mate-now/',
    description: 'A modern to-do list application with an intuitive interface for task management.',
    technologies: ['HTML', 'TypeScript', 'JavaScript', 'Styled Components', 'Vercel'],
    githubLink: 'https://github.com/edbertocampo/to-do-list-2.0',
    externalLink: 'https://task-mate-now.vercel.app/',
  },
  {
    title: 'INGAT BATANGAS',
    file: 'ingat-batangas/',
    description: 'Emergency response application to alert nearby emergency stations about life-threatening situations.',
    technologies: ['Laravel', 'ReactJS', 'Linode', 'NGINX', 'API', 'SQL'],
    githubLink: 'https://github.com/edbertocampo/INGATBATANGAS',
    externalLink: null,
  },
  {
    title: 'XML Plants Catalog',
    file: 'plant-info/',
    description: 'A simple plant catalog using XML, HTML, and CSS, offering an easy-to-navigate display.',
    technologies: ['XML', 'HTML', 'CSS'],
    githubLink: 'https://github.com/edbertocampo/Plant-Info',
    externalLink: 'https://plant-catalog.vercel.app/',
  },
  {
    title: 'PHP Web Development',
    file: 'anime-records-php/',
    description: 'Anime Records app for organizing and managing favorite anime with auth and database.',
    technologies: ['PHP', 'HTML', 'CSS', 'SQL'],
    githubLink: 'https://github.com/edbertocampo/animerecordsphp',
    externalLink: null,
  },
  {
    title: 'Face Recognition System',
    file: 'face-recognition/',
    description: 'Attendance tracking system using Python Tkinter, adding/deleting employee data.',
    technologies: ['Python', 'Tkinter', 'Sqlite3'],
    githubLink: 'https://github.com/edbertocampo/Face-Recognition-Attendance_Python',
    externalLink: null,
  },
];

const Section = styled.section`
  padding: var(--section-y) 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-5);

  @media (max-width: 1023px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 639px) { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); }
`;

const Card = styled(motion.article)`
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--bg);
  display: flex;
  flex-direction: column;
  transition: border-color 0.25s ease;

  &:hover { border-color: var(--text); }

  .tab {
    display: flex;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-3) var(--pad-card);
    border-bottom: 1px solid var(--line);
    font-size: var(--fs-xs);
    color: var(--muted);
  }
  .live { color: var(--ok); white-space: nowrap; }

  .body {
    padding: var(--pad-card);
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    flex: 1;
  }

  h3 { font-size: var(--fs-lg); line-height: var(--lh-snug); }
  p { font-size: var(--fs-sm); line-height: var(--lh-body); color: var(--text-2); flex: 1; }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-1) var(--space-2);
    font-size: var(--fs-xs);
    color: var(--muted);
    margin-top: var(--space-1);
  }

  .links {
    display: flex;
    gap: var(--space-5);
    font-size: var(--fs-sm);
    margin-top: var(--space-1);
  }
  .links a {
    display: inline-flex;
    align-items: center;
    min-height: var(--tap);
  }
`;

const card = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const ProjectCard = ({ project, index }) => (
  <Card
    variants={card}
    custom={index}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    whileHover={{ y: -4 }}
  >
    <div className="tab">
      <span>{project.file}</span>
      {project.externalLink ? <span className="live">● live</span> : <span>repo</span>}
    </div>
    <div className="body">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tags">
        {project.technologies.map((t) => <span key={t}>[{t}]</span>)}
      </div>
      <div className="links">
        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code on GitHub`}>→ source</a>
        {project.externalLink && (
          <a href={project.externalLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live site`}>→ live</a>
        )}
      </div>
    </div>
  </Card>
);

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    file: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
    githubLink: PropTypes.string.isRequired,
    externalLink: PropTypes.string,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

const Projects = () => (
  <Section id="projects">
    <SectionHeader number="03" title="My Projects" subtitle="Showcasing My Technical Journey" color="var(--yellow)" />
    <Grid>
      {projectsList.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
    </Grid>
  </Section>
);

export default Projects;

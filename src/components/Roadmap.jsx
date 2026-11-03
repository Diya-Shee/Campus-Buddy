
import { CheckCircle2, Circle, Clock3 } from 'lucide-react';

const phases = [
  {
    number: '01',
    title: 'Foundation',
    description: 'Authentication, student dashboard and profile management.',
    status: 'In Progress',
    icon: CheckCircle2,
  },
  {
    number: '02',
    title: 'Academic Management',
    description: 'Assignment tracking and a digital library.',
    status: 'Upcoming',
    icon: Circle,
  },
  {
    number: '03',
    title: 'AI Learning',
    description: 'AI Study Buddy, PDF summaries and mock tests.',
    status: 'Upcoming',
    icon: Circle,
  },
  {
    number: '04',
    title: 'Career Development',
    description: 'Resume tools, aptitude practice and AI interviews.',
    status: 'Upcoming',
    icon: Circle,
  },
];

function Roadmap() {
  return (
    <section className="roadmap-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">OUR DEVELOPMENT PLAN</span>
          <h2>Building Campus-Buddy</h2>
          <p>Four phases. One complete student ecosystem.</p>
        </div>
        <span className="roadmap-count">
          <Clock3 size={15} /> 4 Phases
        </span>
      </div>

      <div className="roadmap-list">
        {phases.map((phase) => {
          const StatusIcon = phase.icon;

          return (
            <div className="roadmap-item" key={phase.number}>
              <div className={`phase-number ${phase.status === 'In Progress' ? 'current' : ''}`}>
                {phase.number}
              </div>

              <div className="phase-details">
                <h3>{phase.title}</h3>
                <p>{phase.description}</p>
              </div>

              <span className={`phase-status ${phase.status === 'In Progress' ? 'status-current' : ''}`}>
                <StatusIcon size={15} />
                {phase.status}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Roadmap;

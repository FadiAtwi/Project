import { PageHero, TextLink, usePageTitle } from '../components/Editorial';

const groups = [
  {
    title: 'Beirut competitors',
    references: [
      {
        name: 'Fitness Zone',
        observation: 'The Beirut membership page makes the free tryout prominent and lets visitors choose a branch.',
        adaptation: 'REP ROOM gives its free intro visit a clear place in the visitor journey.',
        page: ['/first-visit', 'See First Visit'],
        sources: [['Fitness Zone tryout', 'https://www.fitnesszone.me/lebanon-membership/']],
      },
      {
        name: '180 Gym & Spa',
        observation: 'The home page previews training areas with a gallery and offers a tour.',
        adaptation: 'REP ROOM uses photos and practical details to show what visitors can expect in each training zone.',
        page: ['/services', 'See Training'],
        sources: [['180 Gym & Spa home page', 'https://www.180fitnessandspa.com/']],
      },
    ],
  },
  {
    title: 'International benchmarks',
    references: [
      {
        name: 'PureGym',
        observation: 'PureGym compares plan benefits and publishes a timetable for each gym.',
        adaptation: 'REP ROOM places monthly prices and benefits together so visitors can compare all three plans.',
        page: ['/memberships', 'See Memberships'],
        sources: [
          ['PureGym plan comparison', 'https://www.puregym.com/plus-comparison/'],
          ['PureGym class timetable', 'https://www.puregym.com/gyms/london-farringdon//timetable/'],
        ],
      },
      {
        name: 'Barry’s',
        observation: 'Barry’s gives first-timers a dedicated guide and a clear booking link.',
        adaptation: 'REP ROOM explains what to bring, what happens during an intro visit, and how to book.',
        page: ['/first-visit', 'See First Visit'],
        sources: [['Barry’s First Timers', 'https://www.barrys.com/first-timers']],
      },
      {
        name: 'ClassPass',
        observation: 'ClassPass lets visitors narrow class search by activity and skill level.',
        adaptation: 'REP ROOM lets visitors filter its sample schedule by day, class, and level.',
        page: ['/schedule', 'See Schedule'],
        sources: [['ClassPass search guide', 'https://help.classpass.com/hc/en-us/articles/204312229-How-do-I-search-for-classes']],
      },
    ],
  },
];

export default function ProjectResearchPage() {
  usePageTitle('Project Research');

  return (
    <>
      <PageHero
        label="Project documentation"
        title="Project research."
        intro="Five fitness websites informed how REP ROOM presents the gym, compares plans, and helps visitors book."
      />
      <div className="paper">
        {groups.map(({ title, references }, index) => (
          <section className="section" key={title}>
            <div className="container info-split">
              <div>
                <h2>{title}</h2>
                {index === 0 && <p>Sources reviewed <time dateTime="2026-11-30">30 November 2026</time>.</p>}
              </div>
              <ul className="ruled-list research-list">
                {references.map(({ name, observation, adaptation, page, sources }) => (
                  <li key={name}>
                    <h3>{name}</h3>
                    <p>{observation}</p>
                    <p>{adaptation}</p>
                    <div className="research-links">
                      {sources.map(([label, url]) => <a className="text-link" key={url} href={url}>{label}</a>)}
                      <TextLink to={page[0]}>{page[1]}</TextLink>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

import { Action, PageHero, usePageTitle } from '../components/Editorial';

export default function NotFoundPage() {
  usePageTitle('Page not found');
  return (
    <PageHero label="404" title="Page not found." intro="Head back to the club homepage or browse the class timetable.">
      <Action to="/">Back to home</Action>
      <Action to="/schedule" kind="outline">View timetable</Action>
    </PageHero>
  );
}


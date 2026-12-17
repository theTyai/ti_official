// src/features/team/index.js – institute leadership, faculty coordinators and the
// student team (#/team). Edit people in team.js.
export { INSTITUTE_DIRECTOR, INSTITUTE_DEANS, FACULTY_COORDINATOR, STUDENT_TEAM } from './team';

// The page itself is its own chunk, loaded on first visit (see src/app/App.jsx).
export const loadTeamPage = () => import('./TeamPage');

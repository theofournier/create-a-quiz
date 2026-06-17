/* Mock data — Phase 1 only. The UI must NEVER import this directly:
   always go through src/lib/data/ so Phase 2 can swap mocks for Supabase
   without touching the UI. */
export { quiz } from './quiz';
export { questions, choices } from './questions';
export { players, CURRENT_PLAYER_ID } from './players';
export { session } from './session';
export { answers } from './answers';

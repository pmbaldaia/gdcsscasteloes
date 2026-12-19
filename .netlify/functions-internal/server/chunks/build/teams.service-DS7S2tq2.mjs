import { c as createCrudService, a as createRestRepository } from './rest.repository-BOMqDPe2.mjs';

const teamsRepository = () => createRestRepository("teams");
const teamsService = () => createCrudService(teamsRepository());

export { teamsService as t };
//# sourceMappingURL=teams.service-DS7S2tq2.mjs.map

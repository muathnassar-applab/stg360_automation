import environment from './environment.json' assert { type: 'json' };

export const BASE_URL = environment.environments.staging.baseURL;

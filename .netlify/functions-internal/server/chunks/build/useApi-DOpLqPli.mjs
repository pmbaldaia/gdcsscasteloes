import { f as useAuth } from './server.mjs';

const useApi = () => {
  const { authHeaders } = useAuth();
  return (path, options = {}) => $fetch(path, { ...options, headers: { ...authHeaders(), ...options.headers || {} } });
};

export { useApi as u };
//# sourceMappingURL=useApi-DOpLqPli.mjs.map

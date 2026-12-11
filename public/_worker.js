// Pages owns the public address. The API is reached through a private service
// binding, not the account's legacy workers.dev hostname.
export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname.startsWith('/api/')) return env.API.fetch(request);
    return env.ASSETS.fetch(request);
  },
};

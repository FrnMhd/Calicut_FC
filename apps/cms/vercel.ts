// Set the API origin only on the permanent admin deployment. Preview builds
// stay independent of the production session and invitation endpoints.
const backend = process.env.CALICUT_ADMIN_API_ORIGIN;
const adminDeployment = process.env.VERCEL_ENV === 'production' && Boolean(backend);
const rewrites = [];
if (adminDeployment && backend) {
  const url = new URL(backend);
  if (url.protocol !== 'https:' || url.origin !== backend) {
    throw new Error('CALICUT_ADMIN_API_ORIGIN must be an HTTPS origin.');
  }
  rewrites.push({source: '/api/:path*', destination: backend + '/api/:path*'});
}
rewrites.push({source: '/(.*)', destination: '/index.html'});

export const config = {
  ...(adminDeployment ? {buildCommand: 'npm run build -- --mode cms-admin'} : {}),
  rewrites,
  headers: [{
    source: '/(.*)',
    headers: [
      {key: 'X-Robots-Tag', value: 'noindex, nofollow'},
      {key: 'X-Content-Type-Options', value: 'nosniff'},
      {key: 'X-Frame-Options', value: 'DENY'},
      {key: 'Referrer-Policy', value: 'no-referrer'},
    ],
  }],
};

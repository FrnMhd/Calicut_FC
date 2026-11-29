export function environment(env: NodeJS.ProcessEnv = process.env) {
 const port = Number(env.PORT ?? '3001');
 const host = env.HOST ?? '127.0.0.1';
 const mode = env.NODE_ENV ?? 'development';
 if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
 if (!['development','test','production'].includes(mode)) throw new Error('Invalid NODE_ENV');
 if (!host.trim() || /\s/.test(host)) throw new Error('Invalid HOST');
 return {port,host,mode};
}

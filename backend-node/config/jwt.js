// The one place that reads the secret used to sign and check login tokens.
// There is no default on purpose: a default that is in the code lets anyone forge a login.
const { JWT_SECRET } = process.env;

if (!JWT_SECRET || !JWT_SECRET.trim()) {
    console.error('🔴 JWT_SECRET is not set, so the server will not start. ' +
        'Add it to backend-node/.env, or to the environment variables of your hosting service (Render: Environment tab).');
    process.exit(1);
}

module.exports = { JWT_SECRET };

module.exports = {
    url: process.env.DATABASE_URL,
    shadowDatabaseUrl: process.env.SHADOW_DATABASE_URL,
    datasources: {
        db: {
            url: process.env.DATABASE_URL,
        },
    },
};
module.exports = {
  client: {
    service: {
      name: "rubin optima graphql server",
      localSchemaFile: __dirname + "/.introspection.json",
    },
    includes: ["./src/**/*.graphql"],
    excludes: ["./src/**/*.ts", "./src/**/*.js"],
  },
};

const app = require("./app");
const { port } = require("./config/env");
const { log } = require("./config/logger");

app.listen(port, () => {
  log(`Server running on http://localhost:${port}`);
});

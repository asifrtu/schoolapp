import app
from "./app.js";

import config
from "./config/index.js";

// ======================================================
// START SERVER
// ======================================================

const server =
  app.listen(

    config.PORT,

    () => {

      console.log(`
🚀 Server Started

🌍 Environment:
${config.NODE_ENV}

🔗 URL:
http://${config.HOST}:${config.PORT}
`);
    }
  );

// ======================================================
// UNCAUGHT EXCEPTION
// ======================================================

process.on(

  "uncaughtException",

  (error) => {

    console.error(
      "UNCAUGHT EXCEPTION",
      error
    );

    process.exit(1);
  }
);

// ======================================================
// UNHANDLED REJECTION
// ======================================================

process.on(

  "unhandledRejection",

  (reason) => {

    console.error(
      "UNHANDLED REJECTION",
      reason
    );

    server.close(() => {
      process.exit(1);
    });
  }
);

// ======================================================
// GRACEFUL SHUTDOWN
// ======================================================

process.on(

  "SIGTERM",

  () => {

    console.log(
      "SIGTERM RECEIVED"
    );

    server.close(() => {

      console.log(
        "Server Closed"
      );

      process.exit(0);
    });
  }
);
import 'dotenv/config';
import log from 'loglevel';

import AppContext from './AppContext.js';
import createServer from './Server.js';

const PORT = 6080;

log.setLevel(log.levels.INFO);

function getPort(): number {
    if (process.env.PORT == null) {
        return PORT;
    }

    const port = process.env.PORT;

    return parseInt(port);
}

try {
    await createServer(getPort(), await AppContext.getInstance());
}
catch (e: any) {
    log.error("Fatal error: " + e.message);
    process.exit(1);
}

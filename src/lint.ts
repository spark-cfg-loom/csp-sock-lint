import { createConnection } from "node:net";
process.stdout.on("error", (e: NodeJS.ErrnoException) => {
  if (e.code === "EPIPE") process.exit(0);
});
const sock = createConnection(process.argv[2] ?? "/tmp/csp.sock");
let buf = "";
sock.on("data", (d) => (buf += d.toString()));
sock.on("end", () => {
  const unsafe = /unsafe-inline|unsafe-eval/.test(buf);
  process.stdout.write(JSON.stringify({ ok: !unsafe, unsafe }) + "\n");
});
import assert from "node:assert/strict";
import { createServer, type AddressInfo } from "node:net";
import { test } from "node:test";

test("envía por el SMTP local sin credenciales ni STARTTLS", async () => {
  const commands: string[] = [];
  let inData = false;
  const server = createServer((socket) => {
    socket.write("220 test\r\n");
    socket.on("data", (chunk) => {
      for (const line of chunk.toString().split("\r\n").filter(Boolean)) {
        if (inData) {
          if (line === ".") {
            inData = false;
            socket.write("250 ok\r\n");
          }
          continue;
        }
        commands.push(line);
        if (line.startsWith("EHLO")) socket.write("250-test\r\n250 STARTTLS\r\n");
        else if (line === "DATA") {
          inData = true;
          socket.write("354 go\r\n");
        } else if (line === "QUIT") socket.end("221 bye\r\n");
        else socket.write("250 ok\r\n");
      }
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));

  Object.assign(process.env, {
    DATABASE_URL: "postgres://unused",
    SMTP_HOST: "127.0.0.1",
    SMTP_PORT: String((server.address() as AddressInfo).port),
    SMTP_USER: "",
    SMTP_PASS: "",
    SMTP_FROM: "from@example.com",
  });

  try {
    const { sendEmail } = await import("../src/services/email.js");
    assert.equal(await sendEmail({ to: "to@example.com", subject: "s", text: "t" }), true);
    assert.ok(commands.includes("RCPT TO:<to@example.com>"));
    assert.ok(!commands.some((line) => /^(AUTH|STARTTLS)/.test(line)));
  } finally {
    server.close();
  }
});

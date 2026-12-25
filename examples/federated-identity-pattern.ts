import express from "express";
import { createRemoteJWKSet, decodeJwt, jwtVerify } from "jose";

const NORVIK = "https://login.norvik-pilots.example";
const SUND = "https://id.sund-customs.example";

// Cargo Log trusts two outside identity providers and has no password table.
const trusted = new Map(
  [NORVIK, SUND].map((iss) => [iss, createRemoteJWKSet(new URL(`${iss}/jwks.json`))]),
);

async function whoIs(authorization = "") {
  const token = authorization.replace(/^Bearer /, "");
  const issuer = decodeJwt(token).iss ?? "";
  const keys = trusted.get(issuer);
  if (!keys) throw new Error("Issuer is not trusted");
  // The provider checked the password; the app only checks the provider's signature.
  const { payload } = await jwtVerify(token, keys, { issuer, audience: "cargo-log" });
  return { issuer, id: payload.sub, role: payload.role };
}

const app = express();

app.put("/cargo/:id", async (req, res) => {
  const user = await whoIs(req.headers.authorization).catch(() => null);
  if (!user) return res.sendStatus(401);
  // Authorization stays here: Otto from customs may edit, Ines the pilot may not.
  const mayEdit = user.issuer === SUND && user.role === "customs-officer";
  if (!mayEdit) return res.sendStatus(403);
  return res.json({ cargo: req.params.id, editedBy: user.id });
});

app.listen(3000);

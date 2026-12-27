#!/usr/bin/env node
/**
 * Every address that /tools/ links to must answer 200. It asks the live sites,
 * so it is not part of the build.
 */
import { TOOLBOXES } from '../src/lib/libraries.ts';

const addresses = new Set(
  TOOLBOXES.flatMap(({ url, all, tools }) => [url, url + all, ...tools.map(([, path]) => url + path)]),
);
let failures = 0;

for (const address of addresses) {
  // A redirect is a failure too: the link should name the final address.
  const answer = await fetch(address, { redirect: 'manual', signal: AbortSignal.timeout(20_000) }).then(
    (response) => response.status,
    (error) => error.cause?.code ?? error.name,
  );

  if (answer !== 200) {
    failures += 1;
    console.error(`${answer} ${address}`);
  }
}

console.log(`${addresses.size} addresses, ${failures} failed`);
process.exitCode = failures > 0 ? 1 : 0;

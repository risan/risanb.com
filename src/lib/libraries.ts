/** The packages at the bottom of /vibes/. They are small, so they have no page of their own. */
interface Library {
  name: string;
  url: string;
  language: string;
  year: number;
  text: string;
  install?: string;
  /** Counted on 24 December 2026. */
  count?: string;
}

export const LIBRARIES: Library[] = [
  {
    name: 'oauth1',
    url: 'https://github.com/risan/oauth1',
    language: 'PHP',
    year: 2015,
    text: 'An OAuth 1.0a client, for the APIs that never moved on. Still maintained after 11 years.',
    install: 'composer require risan/oauth1',
    count: '177,909 installs',
  },
  {
    name: 'country-flag-emoji-json',
    url: 'https://country-flag-emoji.risanb.com/',
    language: 'JSON',
    year: 2018,
    text: 'All 262 flag emoji with their code, name and picture, in one file.',
    install: 'npm install country-flag-emoji-json',
    count: '45,729 downloads this year',
  },
  {
    name: 'sentiment-analysis',
    url: 'https://sentiment-analysis.risanb.com/',
    language: 'PHP',
    year: 2016,
    text: 'Says if a text is positive or negative, in English and Indonesian. No API and no model to download.',
    install: 'composer require risan/sentiment-analysis',
    count: '3,553 installs',
  },
  {
    name: 'mcp-starter',
    url: 'https://github.com/risan/mcp-starter',
    language: 'Rust',
    year: 2026,
    text: 'The boring parts of an MCP server for one person: the login, the tokens and the transport.',
    install: 'cargo add mcp-starter',
  },
  {
    name: 'gdrive-client',
    url: 'https://github.com/risan/gdrive-client',
    language: 'Rust',
    year: 2026,
    text: 'A small Google Drive client that uploads and downloads big files without filling the memory.',
    install: 'cargo add --git https://github.com/risan/gdrive-client',
  },
  {
    name: 'omron-connect',
    url: 'https://github.com/risan/omron-mcp',
    language: 'Rust',
    year: 2026,
    text: 'Reads your blood pressure from an Omron account. It comes with an MCP server, so you can ask Claude about it.',
    install: 'cargo add omron-connect',
  },
];

/** Five sites with one idea: the file never leaves the browser. */
export const TOOLBOXES = [
  { name: 'PDF tools', url: 'https://pdftools.risanb.com/', text: 'Merge, split, sign, compress. 49 tools.' },
  { name: 'Dev tools', url: 'https://devtools.risanb.com/', text: 'Encode, format, convert, compare. 287 tools.' },
  { name: 'Image tools', url: 'https://imgtools.risanb.com/', text: 'Resize, crop, convert, clean up.' },
  { name: 'Video tools', url: 'https://videotools.risanb.com/', text: 'Cut, convert, make a GIF.' },
  { name: 'Audio tools', url: 'https://audiotools.risanb.com/', text: 'Cut, convert, change the volume.' },
];

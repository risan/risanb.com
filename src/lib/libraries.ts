/** The packages at the bottom of /vibes/. They are small, so they have no page of their own. */
interface Library {
  name: string;
  url: string;
  language: string;
  year: number;
  text: string;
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
    count: '177,909 installs',
  },
  {
    name: 'country-flag-emoji-json',
    url: 'https://country-flag-emoji.risanb.com/',
    language: 'JSON',
    year: 2018,
    text: 'All 262 flag emoji with their code, name and picture, in one file.',
    count: '45,000 downloads in 2026',
  },
  {
    name: 'sentiment-analysis',
    url: 'https://sentiment-analysis.risanb.com/',
    language: 'PHP',
    year: 2016,
    text: 'Says if a text is positive or negative, in English and Indonesian. No API and no model to download.',
    count: '3,553 installs',
  },
  {
    name: 'mcp-starter',
    url: 'https://github.com/risan/mcp-starter',
    language: 'Rust',
    year: 2026,
    text: 'The boring parts of an MCP server for one person: the login, the tokens and the transport.',
  },
  {
    name: 'gdrive-client',
    url: 'https://github.com/risan/gdrive-client',
    language: 'Rust',
    year: 2026,
    text: 'A small Google Drive client that uploads and downloads big files without filling the memory.',
  },
  {
    name: 'omron-connect',
    url: 'https://github.com/risan/omron-mcp',
    language: 'Rust',
    year: 2026,
    text: 'Reads your blood pressure from an Omron account. It comes with an MCP server, so you can ask Claude about it.',
  },
];

export type ToolboxIconName = 'pdf' | 'dev' | 'image' | 'video' | 'audio';

interface Toolbox {
  name: string;
  icon: ToolboxIconName;
  url: string;
  text: string;
  /** The colour of the site itself, in light and in dark. */
  accent: { light: string; dark: string };
  /** The address of the list with every tool, after `url`. */
  all: string;
  /** Name and address (after `url`) of the tools shown on /tools/. `npm run check:tools` asks each one. */
  tools: [string, string][];
}

/** Five sites with one idea: the file never leaves the browser. Shown on /vibes/ and /tools/. */
export const TOOLBOXES: Toolbox[] = [
  {
    name: 'PDF tools',
    icon: 'pdf',
    url: 'https://pdftools.risanb.com/',
    text: 'Merge, split, sign, compress.',
    accent: { light: '#b3261a', dark: '#ee6a5c' },
    all: '',
    tools: [
      ['Merge PDF', 'merge-pdf/'],
      ['Split PDF', 'split-pdf/'],
      ['Compress PDF', 'compress-pdf/'],
      ['Edit PDF', 'edit-pdf/'],
      ['Add Signature', 'add-signature/'],
      ['PDF to Word', 'pdf-to-word/'],
    ],
  },
  {
    name: 'Dev tools',
    icon: 'dev',
    url: 'https://devtools.risanb.com/',
    text: 'Encode, format, convert, compare.',
    accent: { light: '#0b6e62', dark: '#35cab0' },
    all: '',
    tools: [
      ['JSON Formatter', 'json-formatter/'],
      ['Base64 Encoder & Decoder', 'base64-encoder-decoder/'],
      ['JWT Decoder', 'jwt-decoder/'],
      ['Regex Tester', 'regex-tester/'],
      ['Text Diff', 'text-diff/'],
      ['Cron Parser', 'cron-parser/'],
    ],
  },
  {
    name: 'Image tools',
    icon: 'image',
    url: 'https://imgtools.risanb.com/',
    text: 'Resize, crop, convert, clean up.',
    accent: { light: '#2f6b3a', dark: '#74b87c' },
    all: 'all-tools',
    tools: [
      ['Compress Image', 'compress'],
      ['Resize Image', 'resize'],
      ['Crop Image', 'transform/crop'],
      ['HEIC to JPG', 'convert/heic-to-jpg'],
      ['Remove Background', 'background/remove-background'],
      ['Remove Metadata', 'privacy/remove-metadata'],
    ],
  },
  {
    name: 'Video tools',
    icon: 'video',
    url: 'https://videotools.risanb.com/',
    text: 'Cut, convert, make a GIF.',
    accent: { light: '#2b5a94', dark: '#7aaee6' },
    all: '',
    tools: [
      ['Compress Video', 'compress-video/'],
      ['Trim Video', 'trim-video/'],
      ['Convert Video', 'convert-video/'],
      ['Video to GIF', 'video-to-gif/'],
      ['Compress Video for Discord', 'compress-video-for-discord/'],
      ['MOV to MP4', 'mov-to-mp4/'],
    ],
  },
  {
    name: 'Audio tools',
    icon: 'audio',
    url: 'https://audiotools.risanb.com/',
    text: 'Cut, convert, change the volume.',
    accent: { light: '#b4441c', dark: '#e5703f' },
    all: 'tools/',
    tools: [
      ['Audio Converter', 'audio-converter/'],
      ['Trim Audio', 'trim-audio/'],
      ['Merge Audio Files', 'merge-audio/'],
      ['Compress Audio', 'compress-audio/'],
      ['Speech to Text', 'speech-to-text/'],
      ['Noise Reduction', 'noise-reduction/'],
    ],
  },
];

// Every name and address the website shows lives here, and only here (release facts: feed/releases.json).
// Pages read it directly; Markdown (guides, news) uses %tokens% such as %os% or %updater%, which
// src/lib/names.mjs fills in from `names` below. Renaming the OS or an app is one change in this file.

// The name as written: "Asima OS"; "Asima OS Linux" where it must say what it is (titles, search).
const os = 'Asima OS';
const osLinux = `${os} Linux`;

export const site = {
  name: os,
  longName: osLinux,
  // The site's final address. Change it here when a name of our own (for example asimaos.eu.org)
  // is attached in Cloudflare; canonical links, the sitemap and the RSS feed follow.
  url: 'https://asimaos.pages.dev',
  language: 'en-GB',
  tagline: 'Install once. It keeps working.',
  description:
    `${os} is a free Linux operating system for everyday use, gaming and development. Every update ` +
    'is a complete, verified system, and a version that doesn’t start goes back to the one before ' +
    'it by itself.',
  // Cloudflare Web Analytics: no cookies, no personal data. When it is switched on for the site in
  // Cloudflare's dashboard, set this to true so the security headers allow its script.
  analytics: false,
};

// Names as people see them (tokens in Markdown are these keys, lower case only: %osmanager%).
export const names = {
  os,
  oslinux: osLinux,
  cosmiclts: `${os} Cosmic LTS`,
  osmanager: `${os} Manager`,
  setup: 'Setup Asima',
  appcenter: 'Asima App Center',
  updater: 'Asima Updater',
  gaming: 'Asima Gaming',
  rescue: 'Asima Rescue',
  hub: 'Asima Hub',
  installer: 'the installer',
  shield: 'Asima Shield',
  dialog: `the ${os} password dialog`,
  command: 'asimaos',
  // The apps before the re-cut of 9 December 2026 (D69), for the news of their time.
  maintenance: 'Asima Maintenance',
  manager: 'Asima Manager',
  dev: 'Asima Dev',
};

// The repositories on GitHub (organisation asimaos): the OS, Asima Hub and this website.
const code = 'https://github.com/asimaos/asimaos';
const hubCode = 'https://github.com/asimaos/asimaos-hub';

// Where things are. The repositories' links work once they are published.
export const links = {
  code,
  issues: `${code}/issues`,
  newIssue: `${code}/issues/new`,
  discussions: `${code}/discussions`,
  securityPolicy: `${code}/blob/main/SECURITY.md`,
  contributing: `${code}/blob/main/CONTRIBUTING.md`,
  codeOfConduct: `${code}/blob/main/CODE_OF_CONDUCT.md`,
  changelog: `${code}/blob/main/CHANGELOG.md`,
  status: `${code}/blob/main/docs/status.md`,
  architecture: `${code}/blob/main/docs/architecture.md`,
  decisions: `${code}/blob/main/docs/decisions.md`,
  building: `${code}/blob/main/docs/building.md`,
  roadmap: `${code}/blob/main/docs/roadmap.md`,
  license: `${code}/blob/main/LICENSE`,
  hub: '/download/#hub',
  hubCode,
  // The ISO and update files go to SourceForge (free for open-source projects), with a copy on the
  // Internet Archive (https://archive.org/details/@asima_os_official).
  downloads: 'https://sourceforge.net/projects/asima-os/files/',
};

// SourceForge: the OS's files are in fixed folders, EDITION/CHANNEL/latest (main/stable/latest,
// lts/beta/latest, ...), with a copy of each version on the Internet Archive. Every release fact the
// pages show (version, date, sizes, links, the base's versions, the release key) comes from
// feed/releases.json through src/lib/releases.mjs, so a release needs no change here.
const sourceforge = 'https://sourceforge.net/projects/asima-os/files';

// Asima Hub's downloads, a row each on the Download page: each format with its sources. A format
// without sources shows as "Later". The Hub's builds are on its GitHub Releases and on SourceForge
// (applications/Asima OS Hub/VERSION).
export const hubDownloads = [
  { format: 'Flatpak', for: 'Linux, Asima OS included', sources: [
    ['GitHub', `${hubCode}/releases/latest`],
    ['SourceForge', `${sourceforge}/applications/Asima%20OS%20Hub/`],
  ] },
  { format: 'AppImage', for: 'Any Linux from 2022 on', sources: [
    ['GitHub', `${hubCode}/releases/latest`],
    ['SourceForge', `${sourceforge}/applications/Asima%20OS%20Hub/`],
  ] },
  { format: 'Windows (.exe)', for: 'Windows 10 and 11', sources: [] },
  { format: 'Snap', for: 'Linux with the Snap Store', sources: [] },
];

// The second edition (D71): its description on the Download and Editions pages. Whether it is out,
// and which version, comes from feed/releases.json (productId asimaos-lts).
export const cosmicLts = {
  text: `The COSMIC desktop and Linux's long-term kernel, with fewer, slower changes: its base moves every six months, to one ${os} has already run. The same system underneath, with the same apps and protection.`,
};

// A notice that opens once over every page until the visitor closes it (null: none). Its id is
// remembered in the browser, so a new notice needs a new id.
export const notice = {
  id: 'beta-2026.11.25.1',
  title: 'Did you download the beta, 2026.11.25.1?',
  text: `Please download the latest version and update to it. This is the only time we ask: ${os} ` +
    'will never force an update on you.',
  link: ['Download the latest version', '/download/'],
};

export const requirements = [
  ['Computer', 'A 64-bit PC (x86_64) with UEFI firmware: laptop, desktop or handheld'],
  ['Memory', '4 GB or more; 8 GB or more is better, 16 GB for games and virtual machines'],
  ['Disk', `48 GB or more. ${os} uses the whole disk you choose; other systems stay on other disks`],
  ['USB stick', '8 GB or more, for the installer'],
  ['Graphics', 'AMD and Intel; NVIDIA GTX 16xx, RTX 20xx and newer with NVIDIA’s driver (older NVIDIA cards use the open drivers)'],
  ['Optional', 'Secure Boot, and a TPM 2.0 chip to open the encrypted disk for you'],
];

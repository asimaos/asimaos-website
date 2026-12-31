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
  tagline: 'Walk together to the Penguin Era..',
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
  cosmiclts: `${os} Cosmic`,
  osmanager: `${os} Manager`,
  setup: 'Asima Setup',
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

// The repositories on GitHub (organisation asimaos): the two OS products, Asima Hub and this website.
const code = 'https://github.com/asimaos/asimaos-kde';
const cosmicCode = 'https://github.com/asimaos/asimaos-cosmic';
const hubCode = 'https://github.com/asimaos/asimaos-hub';
const websiteCode = 'https://github.com/asimaos/asimaos-website';
const sourceforge = 'https://sourceforge.net/projects/asima-os/files/';
const archive = 'https://archive.org/details/asimaos';
const discord = 'https://discord.gg/CC78snXd7w';

// Where things are. The release pages and download links take their facts from feed/releases.json.
export const links = {
  code,
  cosmicCode,
  cosmicIssues: `${cosmicCode}/issues`,
  cosmicNewIssue: `${cosmicCode}/issues/new`,
  cosmicStatus: `${cosmicCode}/blob/main/docs/status.md`,
  cosmicArchitecture: `${cosmicCode}/blob/main/docs/architecture.md`,
  cosmicBuilding: `${cosmicCode}/blob/main/docs/building.md`,
  issues: `${code}/issues`,
  newIssue: `${code}/issues/new`,
  discussions: `${code}/discussions`,
  discord,
  securityPolicy: `${code}/blob/main/SECURITY.md`,
  contributing: `${code}/blob/main/CONTRIBUTING.md`,
  governance: `${code}/blob/main/GOVERNANCE.md`,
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
  websiteCode,
  // The release files are on SourceForge and in the Internet Archive item `asimaos` under the
  // shared flat layout (os/outdated, os/latest/{kde,cosmic}, os/testing/...).
  sourceforge,
  archive,
  downloads: archive,
};

// Asima Hub's downloads, a row each on the Download page: each format with its sources. A format
// without sources shows as "Later". The Hub's builds are attached to its GitHub Releases; the
// SourceForge mirror is added once SourceForge's File Release System is back.
const hubLatest = `${hubCode}/releases/latest/download`;
export const hubDownloads = [
  { format: 'AppImage', for: 'Any Linux from 2022 on', sources: [
    ['GitHub', `${hubLatest}/AsimaHub-x86_64.AppImage`],
  ] },
  { format: 'Windows (.exe)', for: 'Windows 10 and 11', sources: [
    ['GitHub', `${hubLatest}/AsimaHub-Setup-x86_64.exe`],
  ] },
  { format: 'Windows (.zip)', for: 'Windows 10 and 11, portable', sources: [
    ['GitHub', `${hubLatest}/AsimaHub-windows-x86_64.zip`],
  ] },
];

// The second edition (D77): its description on the Download and Editions pages. Whether it is out,
// and which version, comes from feed/releases.json (productId asimaos-cosmic; the earlier
// asimaos-lts entries remain readable as the same flavour).
export const cosmicLts = {
  text: `The COSMIC desktop on the same kernel and base as ${os}, built Rust-first as its own product tree. The same system underneath, with the same apps and protection.`,
};

// The current migration updates for existing installations. These are not regular ISO releases:
// they are the update files and public verification keys kept under os/outdated/ on both hosts,
// with direct file links so the website does not send visitors through third-party pages.
const updateVersion = '2027.01.02';
const outdatedSourceforge = 'https://downloads.sourceforge.net/project/asima-os/os/outdated';
const outdatedArchive = 'https://archive.org/download/asimaos/os/outdated';

export const importantUpdates = {
  version: updateVersion,
  notice:
    `Users on any previous build must update to ${updateVersion} before installing any future update. ` +
    `Updates from 2027.01.03 onward use the three-part YYYY.MM.N version format everywhere and are supported ` +
    `only by the updater included in ${updateVersion} or later. Older builds cannot install them directly.`,
  note:
    'Each update and its public verification keys are available from two official mirrors. Choose ' +
    'Source 1 or Source 2, then download the file or key; compare the fingerprint and check the ' +
    'signed update before installing.',
  editions: [
    {
      id: 'asimaos',
      name: os,
      desktop: 'KDE Plasma',
      icon: 'monitor',
      updateFile: `asimaos-${updateVersion}-x86_64.aosupd`,
      keyBase: 'asimaos-release-key',
      keyFingerprint: '1707 b8ed 6dda 14e9 c8f9 6478 e138 bf20 23dd 0b9a 3e9c 7128 9a4c 6de4 d7c0 25a7',
      mirrors: [
        { id: 'source-1', base: outdatedSourceforge },
        { id: 'source-2', base: outdatedArchive },
      ],
    },
    {
      id: 'asimaos-cosmic',
      name: names.cosmiclts,
      desktop: 'COSMIC',
      icon: 'layers',
      // The 2027.01.02 migration files were published under the earlier Cosmic id; keep their
      // exact names so the existing download links stay valid.
      updateFile: `asimaos-lts-${updateVersion}-x86_64.aosupd`,
      keyBase: 'asimaos-lts-release-key',
      keyFingerprint: 'd862 b15c c644 14d2 729a 6a10 2969 f698 192d 2122 c820 ba6e 2dc5 b2f8 b0da e994',
      mirrors: [
        { id: 'source-1', base: outdatedSourceforge },
        { id: 'source-2', base: outdatedArchive },
      ],
    },
  ],
};

// The mainstream products whose next regular release is still being prepared.
export const upcomingProducts = [
  {
    id: 'asimaos',
    name: os,
    label: 'KDE Plasma',
    icon: 'monitor',
    text: 'The main Asima OS edition: KDE Plasma on Arch Linux packages, with the newest kernel and drivers arriving here first, full desktop customisation, and the same safe updates and recovery tools as Cosmic.',
    href: '/editions/#asimaos',
  },
  {
    id: 'asimaos-cosmic',
    name: names.cosmiclts,
    label: 'COSMIC',
    icon: 'layers',
    text: 'The COSMIC edition on the same kernel and base as Asima OS, built Rust-first as its own product tree. Calm, consistent and designed as one whole, with the same apps and protection.',
    href: '/editions/#asimaos-cosmic',
  },
  {
    id: 'hub',
    name: names.hub,
    label: 'Optional companion app',
    icon: 'box',
    text: 'The optional companion for any computer: checks what an edition will do on this PC, downloads either edition, writes and verifies the USB stick, and downloads updates for this or another computer.',
    href: '/apps/#hub',
  },
];

// A notice that opens once over every page until the visitor closes it (null: none). Its id is
// remembered in the browser, so a new notice needs a new id.
export const notice = null;

// Temporary seasonal greeting: one dismissible banner above the header on every page and one
// celebratory popup on every visit to the home page (on refresh). Set enabled to false (or remove
// this block) after the season; both also hide themselves after `ends` in the visitor's browser.
export const holiday = {
  id: 'holiday-2026-2027',
  enabled: true,
  ends: '2027-01-02T00:00:00',
  banner: 'Merry Christmas and a bright New Year 2027 from the Asima OS team.',
  title: 'Merry Christmas & Happy New Year!',
  text: 'Warm wishes from the Asima OS team. May your computers stay fast, your updates stay safe, and the New Year bring you plenty of good things.',
};

export const requirements = [
  ['Computer', 'A 64-bit PC (x86_64) with UEFI firmware: laptop, desktop or handheld'],
  ['Memory', '4 GB or more; 8 GB or more is better, 16 GB for games and virtual machines'],
  ['Disk', `48 GB or more. ${os} uses the whole disk you choose; other systems stay on other disks`],
  ['USB stick', '8 GB or more, for the installer'],
  ['Graphics', 'AMD and Intel; NVIDIA GTX 16xx, RTX 20xx and newer with NVIDIA’s driver (older NVIDIA cards use the open drivers)'],
  ['Optional', 'Secure Boot, and a TPM 2.0 chip to open the encrypted disk for you'],
];

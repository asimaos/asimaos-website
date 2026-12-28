// Every release fact the pages show, taken from feed/releases.json at build time: the same list
// Asima Hub and Asima Updater read through the signed feed. The project's release tools write it,
// so a release never needs a page edited: the website only has to be built and deployed again,
// which publishing the new feed does anyway.
//
// Each entry: version, productId (asimaos or asimaos-cosmic; earlier asimaos-lts is accepted), channel (stable or beta), date, an
// optional name ("Stable 1.12"), notes, base (snapshot, kernel, systemd, plasma, gear, cosmic),
// keyFingerprint, and the update file and the ISO ({ url, size, sha256, mirrors }).
import allEntries from '../../feed/releases.json';

// The site shows regular releases from the flat senior-folder layout. Older entries whose files
// were kept in the previous per-edition/channel folders are no longer valid download addresses and
// are ignored until the release feed is updated for the next regular release.
const FLAT_RELEASE_PATH = /\/(?:os\/(?:latest|testing)\/(?:kde|cosmic))\/[^/]+$/;
const entries = allEntries.filter((entry) => {
  const urls = [
    entry.iso?.url, entry.update?.url,
    ...(entry.iso?.mirrors ?? []), ...(entry.update?.mirrors ?? []),
  ];
  return urls.some((url) => typeof url === 'string' && FLAT_RELEASE_PATH.test(url));
});

const SOURCEFORGE = 'https://sourceforge.net/projects/asima-os/files';
const SF_DIRECT = /^https:\/\/downloads\.sourceforge\.net\/project\/asima-os\/(.+)\/([^/]+)$/;
const ARCHIVE_DIRECT = /^https:\/\/archive\.org\/download\/([^/]+)\/([^/]+)$/;
const ARCHIVE_DETAILS = 'https://archive.org/details';

// 2026.12.10.1 → [2026, 12, 10, 1], so 2026.12.10.10 sorts after 2026.12.10.9.
const parts = (version) => version.split('.').map(Number);
const newer = (a, b) => {
  const [x, y] = [parts(a.version), parts(b.version)];
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] ?? 0) !== (y[i] ?? 0)) return (y[i] ?? 0) - (x[i] ?? 0);
  }
  return 0;
};

// Counted as SourceForge and file managers count them (1 GB = 1024³ bytes).
const gb = (bytes) => `${(bytes / 1024 ** 3).toFixed(1)} GB`;
export const longDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

// A SourceForge file's page (which picks a mirror and starts the download), and its folder.
function sourceforge(url) {
  const m = SF_DIRECT.exec(url ?? '');
  return m
    ? { download: `${SOURCEFORGE}/${m[1]}/${m[2]}/download`, folder: `${SOURCEFORGE}/${m[1]}/` }
    : { download: url, folder: `${SOURCEFORGE}/` };
}

// An Internet Archive file's direct URL, and its item's detail page (which lists the checksums,
// signature, keys, package list and update file beside the ISO).
function internetArchive(url) {
  const m = ARCHIVE_DIRECT.exec(url ?? '');
  return m ? { download: url, folder: `${ARCHIVE_DETAILS}/${m[1]}` } : null;
}

function shape(entry) {
  if (!entry) return null;
  const iso = entry.iso ?? {};
  const sf = sourceforge(iso.url);
  const archive = internetArchive([iso.url, ...(iso.mirrors ?? [])].find((url) => ARCHIVE_DIRECT.test(url ?? '')));
  const primary = archive ?? sf;
  const label = entry.channel === 'beta' ? 'Beta' : 'Stable';
  const name = entry.name && entry.name !== entry.version ? entry.name : '';
  return {
    version: entry.version,
    channel: entry.channel,
    name: name || label,
    title: name ? `${name} · ${entry.version}` : entry.version,
    date: entry.date ? longDate(entry.date) : '',
    iso: primary.download,
    isoMirror: archive ? '' : (iso.mirrors?.[0] ?? ''),
    isoSize: iso.size ? gb(iso.size) : '',
    fromArchive: Boolean(archive),
    folder: primary.folder,
    updateSize: entry.update?.size ? gb(entry.update.size) : '',
    keyFingerprint: entry.keyFingerprint ?? '',
    base: entry.base ?? {},
  };
}

function edition(productIds) {
  const ids = Array.isArray(productIds) ? productIds : [productIds];
  const mine = entries.filter((e) => ids.includes(e.productId ?? 'asimaos')).sort(newer);
  const stable = shape(mine.find((e) => e.channel === 'stable'));
  const beta = shape(mine.find((e) => e.channel === 'beta'));
  const current = stable ?? beta;
  return {
    stable,
    // A beta is offered next to the stable release only while it is the newer of the two.
    beta: beta && (!stable || newer({ version: beta.version }, { version: stable.version }) < 0) ? beta : null,
    current,
    public: Boolean(current),
    status: stable ? stable.title : beta ? beta.title : 'Upcoming',
    base: current?.base ?? {},
  };
}

export const main = edition('asimaos');
export const lts = edition(['asimaos-cosmic', 'asimaos-lts']);

// "KDE Plasma 6.8", or "KDE Plasma" when no release says which: a page never shows a stale number.
export const named = (what, version) => (version ? `${what} ${version}` : what);

// The Arch snapshot the base comes from, as "14 November 2026" ('' when unknown).
export const snapshotDate = (base) => (base?.snapshot ? longDate(base.snapshot) : '');

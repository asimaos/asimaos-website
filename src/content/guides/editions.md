---
title: "Choose a flavour"
description: "Deciding between %os% and %cosmiclts%."
order: 2
section: "Getting started"
source: "docs/guides/editions.md"
---

%os% comes in two flavours. Each is its own product and repository, with its own apps,
services, builder and test tree; they share the same base and kernel and differ in the desktop and
in what each is tuned for (D77, D90).

| | %os% (KDE) | %cosmiclts% |
| --- | --- | --- |
| Desktop | KDE Plasma: full-featured, and you can change nearly everything | COSMIC: calm and simple, designed as one whole |
| Linux kernel | Arch's `linux` with `nvidia-open` | The same kernel as %os% (KDE) (`linux`, `nvidia-open`) |
| Code | Its own Qt/QML apps and Rust services ([asimaos-kde](https://github.com/asimaos/asimaos-kde)) | All its OS apps are Rust (`apps-rust/`), its own tree and repository ([asimaos-cosmic](https://github.com/asimaos/asimaos-cosmic)) |
| Good for | People who want the newest features and hardware support, gamers with new hardware | People who want COSMIC and a Rust-first system |
| Where to get it | The website's Download page, with its current version, or %hub% | The same |

## What is the same

Both flavours are the same system underneath:

- the read-only system image, updates as whole versions, two versions in the start menu and the
  automatic fallback ([how %os% works](/guides/how-it-works/));
- Secure Boot, the encrypted disk, the TPM chip, the recovery key, the disk guard and Asima Shield;
- the %os% apps: %osmanager%, %setup%, %appcenter%, %updater%, %gaming%,
  %rescue%, Initial Setup and the installer;
- every kind of app: Flatpak, Snap, AppImage, Android, Windows programs and developer tools;
- gaming with game mode, controllers and handhelds; containers and virtual machines;
- the shared Secure Boot, TPM and feed keys; each flavour signs its updates with its own release key.

## What differs

| | %os% (KDE) | %cosmiclts% |
| --- | --- | --- |
| The look | Plasma's standard look; %setup%'s Design area offers three Asima UI looks | COSMIC's own design, set in COSMIC Settings |
| Unlocking the screen with your face or a finger | Face and Fingerprint buttons on the lock screen | Press Enter at the password question |
| Approving administrator tasks | The %os% password dialog, with Face and Fingerprint buttons | COSMIC's password dialog: the password only |
| Software store next to %appcenter% | KDE Discover | COSMIC Store |

## Can I switch later?

An update installs only on its own flavour, so switching means installing the other flavour.
Keep your files on another drive (or in a backup) first: installing erases the disk you choose.
Your apps' settings and data are in your home folder (Flatpak apps keep theirs in `~/.var/app`), so
with the home folder copied over, the apps you install again find their settings.

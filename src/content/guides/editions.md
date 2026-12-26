---
title: "Choose an edition"
description: "Deciding between %os% and %cosmiclts%."
order: 2
section: "Getting started"
source: "asimaos-main/docs/guides/editions.md"
---

%os% comes in two editions. They share everything that keeps a computer safe and working, and
differ in the desktop and in how fast they change.

| | %os% | %cosmiclts% |
| --- | --- | --- |
| Desktop | KDE Plasma: full-featured, and you can change nearly everything | COSMIC: calm and simple, designed as one whole |
| Linux kernel | Arch's `linux` with `nvidia-open` | The same kernel as Main (`linux`, `nvidia-open`) |
| Changes | New features and drivers arrive here first | Fewer changes: its base moves every six months, to one %os% has already run |
| Good for | People who want the newest features and hardware support, gamers with new hardware | People who want a computer that changes little: home, school, work |
| Where to get it | The website's Download page, with its current version, or %hub% | The same |

## What is the same

Both editions are the same system underneath:

- the read-only system image, updates as whole versions, two versions in the start menu and the
  automatic fallback ([how %os% works](/guides/how-it-works/));
- Secure Boot, the encrypted disk, the TPM chip, the recovery key, the disk guard and Asima Shield;
- the %os% apps: %osmanager%, %setup%, %appcenter%, %updater%, %gaming%,
  %rescue% and the installer;
- every kind of app: Flatpak, Snap, AppImage, Android, Windows programs and developer tools;
- gaming with game mode, controllers and handhelds; containers and virtual machines.

## What differs

| | %os% | %cosmiclts% |
| --- | --- | --- |
| The look | Plasma's standard look; %setup%'s Design area offers three Asima UI looks | COSMIC's own design, set in COSMIC Settings |
| Unlocking the screen with your face or a finger | Face and Fingerprint buttons on the lock screen | Press Enter at the password question |
| Approving administrator tasks | The %os% password dialog, with Face and Fingerprint buttons | COSMIC's password dialog: the password only |
| Software store next to %appcenter% | KDE Discover | COSMIC Store |

## Can I switch later?

An update installs only on its own edition, so switching means installing the other edition.
Keep your files on another drive (or in a backup) first: installing erases the disk you choose.
Your apps' settings and data are in your home folder (Flatpak apps keep theirs in `~/.var/app`), so
with the home folder copied over, the apps you install again find their settings.

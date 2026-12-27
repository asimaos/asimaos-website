---
title: "The first start and %setup%"
description: "Your account, then your apps and the look."
order: 8
section: "Getting started"
source: "asimaos-main/docs/guides/first-start.md"
---

## The set-up

The first start after installing (or after a factory reset) opens **Initial Setup**. It asks for:

1. **Your language**, for the whole system.
2. **The keyboard layout.**
3. **The time zone**, which also sets the Wi-Fi rules of your country.
4. **The computer's name**, as other devices on your network see it.
5. **Your account**: your name, a user name and a password. This account is the computer's
   administrator; more people can get accounts of their own later, in the system settings.

Then the login screen appears. The first sign-in after every start uses your password; after that,
your face or a finger can unlock the screen if you set them up ([how](/guides/face-and-fingerprint/)).

## %setup%

After you sign in, **%setup%** opens. Everything that comes into %os% from outside is here,
in areas you can visit in any order, now or later. It opens at each sign-in until you choose
**Don't show this again**; it is in the app menu after that.

| Area | What you find there |
| --- | --- |
| **Apps**: Gaming, Development, AI, Office, Kids | Well-known apps of each kind from Flathub, ready to install with one click |
| **Development set-ups** | Developer tools (Python, Node.js, Rust, Go, Conda, Homebrew), ready-made containers, virtual machines |
| **Other systems' apps** | Windows programs (Faugus Launcher) and Android apps (with F-Droid) |
| **Design** (%os% only) | Three looks for the desktop: Asima UI General, Pro and Gamer, with Undo |
| **Maintenance** | Apps that keep the computer in shape, some suggested for this computer and why |

The apps of the app areas come from Flathub, installed for everyone on the computer, and can be
removed in %appcenter% like any other. The developer tools go into your home folder.

### The looks (%os%)

Each look is a theme from the KDE Store with Asima UI's own panel and window settings:

| Look | Theme | The panel |
| --- | --- | --- |
| Asima UI General | Layan | A floating panel |
| Asima UI Pro | Nordic | A slim bar with window titles, four desktops and the date |
| Asima UI Gamer | Sweet | A centred dock |

**Undo** puts back the look you had before the first one, panels included. %cosmiclts% has
no Design area: COSMIC's look is designed as a whole, and COSMIC Settings changes it.

## A few things to do first

- **Look at %osmanager% → Status**: it shows that everything is in order.
- **Keep the recovery key** if you haven't yet ([why](/guides/recovery-key/)).
- **Let the TPM chip open the disk** (%osmanager% → Security), so you don't type the
  passphrase at every start ([how](/guides/encryption/)).
- **Set up your face or a finger** (%osmanager% → Sign-in & Biometrics), if the computer has
  a fingerprint reader or an infrared camera.
- **Get %hub%** (%osmanager% → Home → Get %hub%) if you want to hear about new
  versions of %os% as they come out ([updates](/guides/updates/)).

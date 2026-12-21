---
title: "%rescue%"
description: "Repairing %os% without starting it."
order: 21
section: "When something goes wrong"
source: "asimaos-main/docs/guides/rescue.md"
---

%rescue% is a small repair system in the start menu. It runs entirely in memory, so it can
repair %os% without starting it, and nothing it does depends on the system on the disk working.

## Starting it

**Hold Space while the computer starts**, then choose **%rescue%** in the start menu. It asks
for the disk's passphrase or recovery key first: the TPM chip never unlocks the disk for Rescue.

No start menu at all? %osmanager% → Versions can put %rescue% on a USB stick too, made in
advance; or use the installer's repair (below).

## The tools

Start with the first tool that fits; the ones further down change more.

| Tool | What it does |
| --- | --- |
| **Start %os% again** | Restarts into the current version |
| **Start the previous version** | The backup version, for the next start only |
| **Check and repair the disk** | The file system, both versions of the system, the start-up files and the free space |
| **Restore my files** | Your home folder back to a snapshot; today's files are kept in a snapshot first |
| **Bring back the settings and accounts** | The system's settings and the accounts from a snapshot; today's are kept aside first |
| **Reinstall %os%** | From an update file on a USB stick; your files, apps and settings stay. An older version is allowed after a warning |
| **Secure Boot and unlock** | Approve the %os% key again; turn automatic unlock off |
| **Factory reset** | %os% starts fresh, with a new account; everything else is deleted |
| **Erase the whole disk** | Everything on it, %os% included |

The factory reset and erasing the disk ask for proof that the computer is yours first: the disk's
passphrase or recovery key, or, on a disk without encryption, an administrator's password.

## When Rescue doesn't start either: the USB stick

Start the computer from the %os% USB stick, open **Install %os%** and choose **Repair an
installed %os%**. Choose the disk (and type its passphrase or recovery key), then what the
repair does:

- **Put back the start-up** (always): the boot partition is checked, and the boot loader, each
  version's start-up image, %rescue% and the start menu are written again.
- **Install the USB stick's version**: when updates stopped working, for example when the update
  file was damaged or the computer can't start the update. A version someone else built and signed
  with their own key is installed too, once you confirm that key.
- **Bring back the settings and accounts** from the newest snapshot; the ones there now are kept
  aside on the disk, not deleted.

Your files are never touched by the repair.

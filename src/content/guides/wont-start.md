---
title: "When %os% doesn't start"
description: "The automatic fallback, the start menu and the backup version."
order: 20
section: "When something goes wrong"
source: "asimaos-main/docs/guides/wont-start.md"
---

%os% keeps a way back from almost everything, and most of it works by itself. Go down this page
from the top: each step changes more than the one before.

## It goes back by itself

A new version counts as good only once it has started properly: the system's health checks pass
and the login screen stays up. Until then, it is on trial:

- **A new version that fails five starts in a row** is replaced by the backup, which starts by
  itself. %osmanager% → Versions then says what happened, and offers **Try it again** or
  **Keep this one**.
- **A start that hangs** restarts after 15 minutes, and counts as a failed try.
- **The desktop keeps failing after you sign in**: %osmanager% opens on its Versions page and
  offers to go back to the backup.

Switching the computer off while it asks for the disk's passphrase doesn't count as a failed start.

## Choose another version in the start menu

The start menu is hidden. **Hold Space while the computer starts** to see it:

| Entry | What it starts |
| --- | --- |
| %os% (current) | The version in use |
| %os% (backup) | The version before it: your files, apps and settings are the same |
| %rescue% | The repair system ([%rescue%](/guides/rescue/)) |

Starting the backup from here is for this one start. To keep it, choose %osmanager% →
Versions → **Make it the current version**.

## Messages you may see

| Message | What it means | What to do |
| --- | --- | --- |
| A blue screen, "Perform MOK management" | Secure Boot asks you to approve the %os% key | [The blue screen](/guides/approve-the-key/) |
| "Security violation" or "Verification failed" | Secure Boot doesn't trust the key yet | [The blue screen](/guides/approve-the-key/), "If Secure Boot refuses" |
| The passphrase is asked although the TPM chip used to open the disk | The chip refused: Secure Boot or the firmware's keys changed | Type the passphrase or the recovery key; set automatic unlock up again ([encryption](/guides/encryption/)) |
| The computer starts another system, or says "No bootable device" | The firmware lost the start-up entry (often after a firmware update) | The firmware's start menu (F12, F11, F8 or Esc) → the disk with %os%; or the USB stick's repair, below |

## %rescue%

When neither version starts, **%rescue%** (in the start menu) repairs %os% without starting
it: it checks the disk, restores files from a snapshot, brings back the settings, reinstalls the
system, all keeping your files. See [%rescue%](/guides/rescue/).

## The USB stick

When even the start menu doesn't appear, start the %os% USB stick, open **Install %os%** and
choose **Repair an installed %os%**. It puts back the start-up and keeps your files.

## Asking for help

If none of this works, see [Getting help and reporting a problem](/guides/report-a-problem/): the
problem report says what went wrong, and people can help.

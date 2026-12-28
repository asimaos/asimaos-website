---
title: "Updating without internet"
description: "A computer that can't go online, or several computers at once."
order: 11
section: "Everyday use"
source: "asimaos-main/docs/guides/offline-updates.md"
---

An update is one file, so a computer that can't go online updates just as well: the file comes to
it. %updater% checks the file's signature before installing, so it doesn't matter where the
file has been.

## On a USB stick

On any computer with internet, %os% or not:

1. Open **%hub%** → **Updates** and choose the flavour of the computer you want to update
   (%os% or Cosmic).
2. **Download**, then **Show the file**. (Or download the `.aosupd` file from the website.)
3. Copy the file to a USB stick (any file system; it needs about 3 GB free).

On the %os% computer:

4. Plug the stick in and open the file. %updater% checks it and installs it.
5. Restart.

## From another %os% computer on the same network

With several computers, one download is enough. On the computer that has the update file:

1. %osmanager% → **Versions** → **Updates on this network** → **Share an update file**,
   and choose it. It is offered for the next hour.

On each of the others:

2. %osmanager% → **Versions** → **Updates on this network** → **Look on this network**
   finds the shared file. Download it; %updater% checks it and installs it.

The file is signed, so the network needs no trust: a changed file is refused like any other.
Sharing works on networks in Asima Shield's Home or Developer zone, not on Public ones
([Shield](/guides/shield/)).

## Which file?

An update installs only on its own flavour: %os% (KDE)'s files are named `asimaos-…aosupd`,
%cosmiclts%'s `asimaos-cosmic-…aosupd`. Any version normally updates straight to the newest, so
take the newest; users on builds before `2027.01.02` must update to `2027.01.02` first; `2027.01.03` supports `2027.01.02` and later.

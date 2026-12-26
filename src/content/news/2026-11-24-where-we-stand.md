---
title: "%os%: where it stood in November"
description: "What %os% was, what was being tested in November 2026, and what led to the first public release."
date: 2026-11-24
---

%os% is a Linux operating system built to be installed once and keep working. The system is one
read-only image that checks itself while it runs; every update is a complete new version, and the
start menu keeps the one before it, so a version that doesn't start is replaced by the backup
automatically.

## What was being tested then

The test version of 24 November 2026 added, among other things:

- **Unlocking the disk with the TPM chip, automatically or with a PIN.** The chip opens the disk
  only when the PC starts %os%'s own signed start-up chain. If you prefer, it asks for a short PIN
  at every start as well; wrong PINs count towards the chip's own lockout.
- **Plain KDE Plasma.** The desktop keeps KDE's standard look, and "Reset settings" in
  %maintenance% brings it back exactly.
- **Your own Secure Boot keys**, written into the firmware from %maintenance%.
- **A full-screen game mode** with Steam, for handhelds.
- **Face sign-in redone**: a guided set-up with head turns and blinks, and a blink check when an
  ordinary webcam approves an admin task.
- **One program for installing, repairing and %rescue%**, so all three behave the same way.

It is tested in virtual machines first (installing, updating, going back, power cuts, the repair
tools), then on real PCs.

## Before the first public release

The plan then was to release only when the tests on real PCs said it was ready. The download
appeared on the [download page](/download/) on 2 December 2026, with its checksums and signature.

Follow along here, or with the [RSS feed](/news/rss.xml).

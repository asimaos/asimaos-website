---
title: "The recovery key"
description: "Keeping it, and using it when the passphrase doesn't work."
order: 17
section: "Security and privacy"
source: "asimaos-main/docs/guides/recovery-key.md"
---

When the disk is encrypted, the installer makes a **recovery key**: eight groups of eight letters.
It opens the disk when the passphrase doesn't:

- you forgot the passphrase;
- the keyboard types something else than you think (a different layout at the start);
- the TPM chip refuses (Secure Boot or the firmware's keys changed, the chip was cleared) and you
  don't know the passphrase by heart;
- with unlock by PIN: after too many wrong PINs, or a forgotten PIN.

## Keep it safe, and away from the computer

Write it on paper, or keep it in a password manager on your phone, or another place you will
remember. **Anyone with the recovery key and the computer can read the disk**, so don't keep it
with the computer, and don't keep it only on the computer.

## Using it

Type it wherever the passphrase is asked: at the start (the passphrase prompt accepts it too), in
%rescue%, in the installer's repair, or in %osmanager% → Security. At the start, type it
with its dashes; %rescue% and %osmanager% also take it without them, or in capitals.

## A new one

%osmanager% → Security → **Recovery key**. The new key is shown once, when you make it: write
it down. It takes over at the next start; the old one works until then, and stops after it.
Make a new one if someone else may have seen the old one.

## Without the passphrase and the recovery key

Nobody can read the disk, %os% included: there is no back door, by design. Keep copies of your
important files on another drive or online too (Pika Backup, in %setup% → Maintenance, does it
on a schedule), so even a forgotten passphrase and a lost key cost only the computer's setup, not
your files.

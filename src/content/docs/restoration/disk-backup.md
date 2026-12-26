---
title: Preserving the original hard disk
---

The original hard disk carries the UnitiServe's operating environment, and its contents are an important part of preserving the existing machine.

The 24 December inspection identified a Seagate ST2000VM003-1CT164 2 TB SATA disk (Naim 06-003-0099). Its mounting is documented in the [storage page](/NaimUnitiServePreservation/hardware/storage-and-optical/). The owner’s XPE and SYSTEM file-level exports were checked privately; the reassembled archive sets passed CRC checks after a multi-volume file issue was corrected on a working copy. They are not a complete sector-level image and cannot establish recoverability of the original boot sectors, partitioning or full filesystem metadata. Disk health and successful recovery remain unverified. A **non-destructive, verifiable sector backup** is an appropriate preservation objective before attempting invasive maintenance.

## Priorities

- Record the disk model and condition while keeping serial numbers private.
- Decide on suitable imaging methods without altering the original media.
- Keep both the original disk and verified backups in safe storage.
- Use checksums to confirm that independently retained copies agree.
- Avoid booting, repairing or experimenting with the original disk in ways that might change its contents.

No copyrighted operating-system images, proprietary applications, private music data or complete disk images are published here. The scope is preservation of the **original physical UnitiServe**.

---
title: BIOS identification and preservation
---

The original UnitiServe examined here has a **Naim-stickered BIOS chip** at the expected flash location on its VIA EPIA-EN motherboard.

The 26 December photographs show the label **NSb01-09**, with handwritten MP, in a socket that appears to be PLCC-32. The VIA operating guide describes a legacy LPC firmware arrangement, but this is not independent identification of the fitted chip. An SPI-only programmer should not be assumed suitable.

![Socketed firmware device](/NaimUnitiServePreservation/images/2026-12-26/bios-label.webp)

A Naim label does not establish whether the chip contains VIA factory firmware, a configuration variant or custom firmware. The precise manufacturer, part number, package and supply voltage need to be identified before choosing a reader.

## Read-only preservation principles

- Disconnect power and photograph the original chip orientation.
- Record the underlying part markings and verify the actual package and socket before selecting a supported read-only method.
- Only consider an external programmer confirmed to support the exact device and voltage.
- If a read-only backup is obtained, compare multiple reads and save checksums.
- Keep the original component unchanged.

**Do not erase or reprogram the original chip while identifying it.** No proprietary BIOS contents are distributed by this project.

The fitted flash device has **not yet been conclusively identified**.

---
title: Naim digital-audio PCI board
---
The original HDD-based UnitiServe has a dedicated Naim digital-audio PCI board, separate from the VIA motherboard's onboard audio. On 26 December 2026 it was removed, following release of the rear mounting bracket and cutting the retaining cable tie. Both sides were photographed.

![Naim HD PCI Card](/NaimUnitiServePreservation/images/2026-12-26/pci-controller.webp)

| Position / marking | Observation |
| --- | --- |
| PCB | Naim HD PCI Card, 01-001-0355_R1; secondary printed number partly obscured; 1320 marking observed |
| U300 | VIA IC Ensemble Envy24HT, VT1724-1229CD |
| U301 | Socketed eight-pin device with label 1Z1; possible configuration EEPROM, not verified |
| U302, U506, U507 | Three-terminal power devices, likely regulators; actual parts/rail voltages unverified |
| X501 and second crystal | Two crystal circuits; faint markings appear consistent with 22.5792 and 49.152 MHz, respectively; confirm electrically before relying on these values |
| J400 | 26-position FFC connector, pin 1 and 26 marked |
| PCI edge | Conventional keyed PCI interface |
| C100-DNF, R302-DNF | Intentional do-not-fit locations, not evidence of component loss |

![Naim PCB identification and ribbon connector](/NaimUnitiServePreservation/images/2026-12-26/pci-identification.webp)

![VT1724 controller marking](/NaimUnitiServePreservation/images/2026-12-26/pci-vt1724.webp)

The VT1724 controller family supports high-resolution digital audio including up to 24-bit/192 kHz in suitable designs; this is not a measurement or claim about the actual UnitiServe output configuration. The visible layout includes local clock circuitry and power conditioning. No standalone DAC or analogue output jack is visible on this card. The wide ribbon links it to the [digital output PCB](/NaimUnitiServePreservation/hardware/digital-output/). The precise signals and electrical pinout are not yet established.

![Clock circuitry](/NaimUnitiServePreservation/images/2026-12-26/pci-clocks.webp)

The same controller family appeared in commercial sound cards. No evidence yet establishes a commercial drop-in replacement or identical firmware/configuration.

References: [Linux ICE1724 driver source](https://github.com/torvalds/linux/blob/master/sound/pci/ice1712/ice1724.c); [Naim HDX engineering whitepaper](https://media.focal-naim.com/naim/file_manager_files/pages/legal/white-papers/hdx/naim-hdx-hard-disk-player.pdf) (related product; not a UnitiServe schematic).

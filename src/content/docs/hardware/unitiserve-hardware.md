---
title: UnitiServe hardware overview
sidebar:
  order: 1
---

Initial owner-supplied photographs were reviewed on 20 December 2026. Subsequent inspection and disassembly on 24–26 December expanded the inventory. These observations concern one HDD-based UnitiServe; other production revisions may differ.

| Component | Identification | Evidence / qualification |
| --- | --- | --- |
| [Motherboard](/NaimUnitiServePreservation/hardware/motherboard/) | VIA EPIA-EN15000G Mini-ITX | Board marking |
| [Chassis](/NaimUnitiServePreservation/hardware/chassis/) | Metalwork marked ISSUE 3 | Stamped revision exposed after removing front bay |
| Chassis contact arrangement | Large motherboard heatsink, side bracket, two raised padded blocks | Documented after motherboard removal; exact pad contact targets and thermal/insulation requirements unresolved |
| Processor | VIA C7 at nominal 1.5 GHz | Published motherboard specification |
| Memory | Transcend 1 GB 2Rx8 DDR2-667 | Module label |
| Operating system | Windows XP Embedded SP2; recorded release 1.7b | Private file-level evidence; no boot test |
| [Hard disk](/NaimUnitiServePreservation/hardware/storage-and-optical/) | Seagate ST2000VM003-1CT164, 2 TB SATA; Naim 06-003-0099 | Drive label and disassembly |
| CD/DVD drive | TEAC DV-W28SS-W93, A01 | Label |
| [Power and front panel](/NaimUnitiServePreservation/hardware/power-and-front-panel/) | External 12 V 4.17 A; PicoPSU-style DC/DC converter | Label / visual identification; actual module unknown |
| [Front-panel PCB](/NaimUnitiServePreservation/hardware/front-panel-pcb/) | J1 eight-position harness; AT42QT1010 touch sensor candidate | Visible markings and datasheet match; electrical map unresolved |
| [PCI audio](/NaimUnitiServePreservation/hardware/pci-audio-card/) | Naim HD PCI Card 01-001-0355_R1, VIA VT1724 | Visible markings, both sides photographed |
| [Digital output](/NaimUnitiServePreservation/hardware/digital-output/) | UnitiServe Digital Output Board 01-001-0378_R2, 06-001-0249_R2 | Both sides photographed; provisional component-value inventory |
| [System Services](/NaimUnitiServePreservation/hardware/system-services/) | Naim 01-001-0270_R6, ST ARM controller | Board and chip markings |
| BIOS | Naim-labelled socketed device | Exact underlying flash part and contents unknown |

## Physical architecture

The motherboard hosts the PCI audio card. Its wide FFC routes to the rear digital output board. A second, narrower FFC links the rear board to System Services. The rear board also carries the BNC and optical outputs and a front-panel J106 harness connection to front-panel PCB J1. The internal motherboard COM2 port is separately cabled to System Services through a grey IDC-style ribbon harness. These links are observed or owner-confirmed physical connections; the electrical signal map has not been verified.

The original motherboard has been removed and photographed on both sides; the original heatsink remains fitted. The two chassis contact pads and bracket require preservation and identification before reassembly.

The VIA motherboard, memory, storage and optical mechanism are recognisable PC-era parts. Naim-specific boards must not be assumed interchangeable with visually similar hardware.

[Browse the dated photograph catalogue](/NaimUnitiServePreservation/hardware/photo-archive/).

## References

- [VIA EPIA-EN15000G motherboard on The Retro Web](https://theretroweb.com/motherboards/s/via-epia-en)
- [VIA EPIA EN operating guide](https://resources.mini-box.com/online/MBD-V-EN15000G/MBD-V-EN15000G-manual.pdf)
- [Naim HDX engineering whitepaper](https://media.focal-naim.com/naim/file_manager_files/pages/legal/white-papers/hdx/naim-hdx-hard-disk-player.pdf), a related model; not a UnitiServe schematic.

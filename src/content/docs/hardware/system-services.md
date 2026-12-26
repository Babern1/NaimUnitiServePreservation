---
title: Naim System Services board
---
The separate Naim System Services PCB was documented in the 24–26 December sessions. The board is marked **01-001-0270_R6**. It is separate from the PC motherboard, PCI audio board and rear digital output PCB.

![System-services board installed](/NaimUnitiServePreservation/images/2026-12-24/service-board-installed.webp)

| Marking | Identification / qualification |
| --- | --- |
| STR912FAW44X6 | ST ARM9-family embedded flash microcontroller; exact application and firmware untested |
| U500 | MAX3250CAI, isolated serial-transceiver type; physical host-side transport and pinout still require verification |
| U400 / U401 | MM74HC14M Schmitt-trigger inverter devices |
| U605 | Marking consistent with a serial EEPROM in the 24LC64 family; not confirmed |
| U602 | LM1117-family adjustable regulator candidate; output voltage and exact device not measured |
| U603 | Unresolved device |
| U604 / U601 | Unpopulated positions marked DNF |
| J402 | 14-position FFC routed to digital output board J102 |
| J301 / J302 / J303 | Two-position connectors; exact functions unverified |

![Component detail](/NaimUnitiServePreservation/images/2026-12-25/service-component.webp)

![Underside of system-services board](/NaimUnitiServePreservation/images/2026-12-25/service-board.webp)

The board appears dedicated to appliance-specific services/control. Inspection of the original installation corroborates the existence of separate service software and firmware-related components, but it does not demonstrate a specific hardware interface or verified firmware restoration. No readout, programming, powered measurement or pinout test has occurred.

Reference: [ST STR912FAW44](https://www.st.com/en/microcontrollers-microprocessors/str912faw44.html).

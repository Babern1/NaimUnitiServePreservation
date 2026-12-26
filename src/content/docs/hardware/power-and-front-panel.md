---
title: Power distribution, front panel and wiring
---
## Power section — 25 December 2026

The inspected unit is labelled for a 12 V DC, 4.17 A external supply. Inside, a small yellow-connector plug-in ATX DC/DC assembly resembles a PicoPSU-style converter. The precise manufacturer, model, rating and regulated outputs remain unverified.

![Plug-in power assembly](/NaimUnitiServePreservation/images/2026-12-25/power-assembly.webp)

![Internal rear wiring](/NaimUnitiServePreservation/images/2026-12-25/power-harness.webp)

Rear input and switch wiring have been photographed. Red, yellow, black, white and green insulation colours alone do not identify supply rails, return paths or switching functions. The connectors and routes should remain intact until electrical documentation is established. The observed capacitor leakage on the original motherboard remains a concern; no powered measurements were recorded.

## Front panel — 26 December 2026

Further photographs show the narrow front-panel PCB, transparent optical/mechanical features, and wiring. The clear features are consistent with light guides, but their exact optical path and the purpose of the copper-coloured feature remain uncertain. An eight-position connector on the digital output board (J106) is associated with the front-panel harness, whose physical front-panel connector is now identified as J1. The IC marked 1010 is a high-confidence match for the AT42QT1010 capacitive touch sensor; the copper foil is a strong candidate for its electrode. See the [front-panel PCB and harness record](/NaimUnitiServePreservation/hardware/front-panel-pcb/) for the photos, component markings, datasheet and outstanding electrical checks.

![Front panel assembly](/NaimUnitiServePreservation/images/2026-12-26/front-panel.webp)

![Front panel detail](/NaimUnitiServePreservation/images/2026-12-26/front-panel-detail.webp)

The PC motherboard also has its own F_PANEL1 connection, distinct from the Naim daughterboard connectors. Prior tracing and the VIA manual support two motherboard switch-input pairs: red/white (F_PANEL1 pins 6/8, power button) and orange/white (pins 10/12, reset). These wire assignments are high-confidence candidates, pending continuity confirmation; see the [motherboard page](/NaimUnitiServePreservation/hardware/motherboard/). Signal voltages have not been measured.

## Physical wiring summary

| Observed interconnection | Notes |
| --- | --- |
| PCI card J400 ↔ rear digital output board wide FFC | 26 positions |
| System Services J402 ↔ rear digital output J102 | 14 positions |
| Digital output J106 ↔ front-panel J1 harness | Eight positions; physical link, not verified pin map |
| Motherboard F_PANEL1 ↔ System Services J302/J303 | Four wires; two candidate switch pairs, power and reset; exact daughterboard assignments unresolved |
| Motherboard COM2 ↔ System Services board (connector reference unresolved) | Owner-confirmed physical serial harness; 2×5 IDC-style plugs, no measured pin map |
| Motherboard SATA1 ↔ SATA data cable | Photographed detached |

This is a record of physical routing, not a circuit diagram or an instruction to connect unidentified pins.

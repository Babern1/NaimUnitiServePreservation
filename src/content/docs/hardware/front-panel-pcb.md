---
title: Front-panel PCB and eight-way harness
---
## Inspection — 26 December 2026

The front fascia was photographed from inside with the optical mechanism still attached. A narrow separate green PCB sits beneath the optical-drive bracket and is retained by two transparent supports and black fasteners. Behind the logo area is a shaped copper foil piece with a narrow tab soldered to the PCB, surrounding a central dark aperture and a metal-shielded component mounted at U1. Preserve the foil, soldered tab, supports and original fastener positions. The optical/mechanical roles of the supports and the precise identity of U1 are not yet established.

![Front PCB installed below the optical mechanism](/NaimUnitiServePreservation/images/2026-12-26/front-panel-installed.webp)

![Fascia assembly showing both PCB and drive](/NaimUnitiServePreservation/images/2026-12-26/front-panel-optical-and-pcb.webp)

## Capacitive touch circuit

The official Naim quick-start guide establishes the observable functions of the front logo: a touch can abort a rip and eject the disc, while holding it for five seconds initiates shutdown; the logo flashes during shutdown. The manufacturer's product flyer also specifies RC5 infrared control. These are documented product functions, not yet demonstrated electrical assignments on this PCB.

The six-pin IC next to J1 reads **1010** in the close-up. Microchip's AT42QT1010 datasheet, section 5.7.1, shows this exact marking on its SOT23-6 single-channel capacitive-touch sensor. Its package, location and known product function make the AT42QT1010 a high-confidence identification, subject to circuit tracing. The copper foil is consequently a strong candidate for the touch electrode rather than merely a mechanical feature; its actual connection to the sensor is not yet verified.

The metal-shielded module occupying the U1 footprint is a possible IR receiver, given the documented RC5 capability, but its package type and part number remain unconfirmed; do not assign U1 signals by appearance.

![J1, 1010 IC and U1 footprint](/NaimUnitiServePreservation/images/2026-12-26/front-panel-j1-pin1.webp)

![Copper foil and metal-shielded module](/NaimUnitiServePreservation/images/2026-12-26/front-panel-u1-copper.webp)

## Component observations

| Location / visible marking | Identification or qualification |
| --- | --- |
| J1 | Eight-position, single-row keyed/shrouded header; printed **1** at the left end in the horizontal component-side photo with upright J1 marking |
| Six-pin IC near J1, `1010` | Atmel/Microchip AT42QT1010 capacitive-touch sensor — high-confidence datasheet match |
| U1 | Metal-shielded module; possible IR receiver, unconfirmed |
| Q3, `3GW` | Three-terminal small device; exact part unknown |
| `A7W`, `1GW` | Other three-terminal devices; markings recorded, identities unverified |
| ON logo, `RWT` / `DC` (as read) | Three-lead tabbed package resembling SOT-223; exact component and any regulated voltage unknown |
| Aluminium can, `10 / 16S. / AN2` | Likely 10 µF, 16 V surface-mount electrolytic; verify against part series and measurement before replacement |
| Resistor markings `3R30`, `2202`, `4702`, `1202`, `473`, `2000`, `102` | Nominal code readings 3.3 Ω, 22 kΩ, 47 kΩ, 12 kΩ, 47 kΩ, 200 Ω, 1 kΩ respectively, subject to clearer markings and isolated component checks |

A partial silkscreen beginning CM-D is visible near the connector; the full PCB identification and revision are not yet legible. Some component reference designators are obscured. No circuit schematic, operating voltage or powered testing has been established from these photographs.

![Active device and capacitor markings](/NaimUnitiServePreservation/images/2026-12-26/front-panel-active-components.webp)

## Interconnection and orientation

The connector J1 is mated by a white eight-position plug terminating an eight-conductor bonded wire ribbon with a red edge stripe. This is separate from the 14- and 26-position film FFCs. Prior physical cable tracing associated this front-panel harness with the rear [digital output PCB J106](/NaimUnitiServePreservation/hardware/digital-output/). J1 now provides a confirmed physical destination. The red edge is a useful orientation reference, but its end-to-end pin-number relationship, connector manufacturer/series, pitch and electrical assignments have not been verified.

![Ribbon cable termination](/NaimUnitiServePreservation/images/2026-12-26/front-panel-harness-termination.webp)

![Cable mating face](/NaimUnitiServePreservation/images/2026-12-26/front-panel-harness-mating-face.webp)

| J1 position | Electrical assignment |
| --- | --- |
| 1–8 | All unresolved; record individual continuity before assigning signal names or voltage |

### Next evidence required

- Photograph the full PCB silkscreen and reverse side if accessible without disturbing the front-panel hardware.
- With external power disconnected, determine connector pitch and end-to-end J1/J106 wiring, preserving the photographed orientation.
- Trace the copper foil tab to the capacitive sensor and identify U1 markings. Distinguish touch output, optical indication, possible IR signal, supplies and return only when supported by evidence.
- Do not substitute a connector or inject test voltage based on appearance alone.

## Manufacturer references

- [Naim UnitiServe quick-start guide, sections 2 and 5](https://media.focal-naim.com/dam/unitiserve/unitiserve-qsg-multi-language-iss-3a.pdf)
- [Naim UnitiServe product specification](https://media.focal-naim.com/dam/unitiserve/naim-4972-1_unitiserve_flyer_eng_proof_v6.pdf)
- [Microchip AT42QT1010 datasheet, DS40001946A, section 5.7.1](https://www.microchip.com/content/dam/mchp/documents/OTH/ProductDocuments/DataSheets/40001946A.pdf)

See the [owner photograph archive](/NaimUnitiServePreservation/hardware/photo-archive/) for the additional angles. Public copies have metadata removed; the fascia overview has its identifying stamp cropped out. The original photographs, including the Windows XP Embedded label and redundant identifier-bearing views, are retained privately and are not published.

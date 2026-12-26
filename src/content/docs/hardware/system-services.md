---
title: Naim System Services board
---
The separate Naim System Services PCB was documented in the 24–26 December sessions. The board is marked **01-001-0270_R6**. It is separate from the PC motherboard, PCI audio board and rear digital output PCB.

![System-services board installed](/NaimUnitiServePreservation/images/2026-12-24/service-board-installed.webp)

| Marking | Identification / qualification |
| --- | --- |
| STR912FAW44X6 | ST ARM9-family embedded flash microcontroller; exact application and firmware untested |
| U500 | MAX3250CAI, isolated serial-transceiver type; candidate for internal motherboard COM2 path, routing to device not yet traced |
| U400 / U401 | MM74HC14M Schmitt-trigger inverter devices |
| U501 | Microchip 24LC64-I/SN, 64-kilobit (8 KiB) I²C EEPROM on reverse; contents unknown |
| U502 | TI ULN2004A, seven-channel Darlington driver array on reverse; loads unverified |
| U605 | NC7S32 single two-input OR gate; high-confidence marking and package match (corrects initial EEPROM hypothesis) |
| U602 | N03A marking matches National/TI LM1117MP-ADJ adjustable regulator; output voltage unmeasured |
| U603 | Faint N03A-like marking; LM1117MP-ADJ candidate, not yet confirmed |
| U600 | Unpopulated footprint in latest component-side photos; reverse-side U601/U604 and other explicitly DNF positions also empty |
| J402 | 14-position FFC routed to digital output board J102 |
| J301 | Two-position connector; function unresolved |
| J302 / J303 | Two-position connectors; earlier tracing associates these with motherboard F_PANEL1 power-button and reset pairs; which connector serves which pair remains unconfirmed |

![Component detail](/NaimUnitiServePreservation/images/2026-12-25/service-component.webp)

![Underside of system-services board](/NaimUnitiServePreservation/images/2026-12-25/service-board.webp)

The board appears dedicated to appliance-specific services/control. The red/white and orange/white pairs are likely the motherboard power-button and reset circuits, respectively; see the [F_PANEL1 candidate mapping](/NaimUnitiServePreservation/hardware/motherboard/#f_panel1-powerreset-harness). The exact J302/J303 mapping needs unpowered continuity confirmation. Inspection of the original installation corroborates the existence of separate service software and firmware-related components, but it does not demonstrate a specific hardware interface or verified firmware restoration. No readout, programming, powered measurement or pinout test has occurred.

## Internal host serial connection — 26 December 2026

The owner identified the original grey ribbon harness between the PC motherboard and this board. The motherboard socket is visibly labelled **COM2**, consistent with the VIA manual's documented second serial port. See the [COM2 motherboard pinout](/NaimUnitiServePreservation/hardware/motherboard/#com2-internal-serial-connection--26-december-2026) for the stock signals. The ribbon terminates in dual-row 2×5-position IDC-style plugs with a coloured orientation stripe.

![Complete original detached serial ribbon harness](/NaimUnitiServePreservation/images/2026-12-26/com2-ribbon-complete.webp)

This physical connection is consistent with the existing U500 isolated serial-transceiver identification and strengthens the hypothesis that the PC communicates with the embedded System Services controller via an internal serial interface. The specific System Services header designation, cable continuity, connection to U500, serial settings and messages remain to be established. The rear-panel COM1 is a separate motherboard interface and should not be conflated with this internal path. This does not establish that any particular software component uses COM2 or which protocol it carries.

Reference: [ST STR912FAW44](https://www.st.com/en/microcontrollers-microprocessors/str912faw44.html).

## Component inventory — 26 December 2026

Sixteen component-side close-ups and seven reverse-side close-ups enable identification of eleven 10 µF, 35 V Panasonic FK electrolytic capacitors (nine component-side, two reverse), numerous marked resistors, the 25 MHz crystal, and U605 and U602 as described above. The [provisional component inventory](/NaimUnitiServePreservation/hardware/system-services-components/) includes values, marking interpretations, source photographs, unresolved references and a downloadable CSV. Actual voltages, component tolerances, pad dimensions and the electrical circuit remain unverified.

![System Services component side following detailed inspection](/NaimUnitiServePreservation/images/2026-12-26/services-r6-overview.webp)

![Reverse-side EEPROM and unused circular B600-DNF footprint](/NaimUnitiServePreservation/images/2026-12-26/services-r6-reverse-eeprom-marking.webp)

U501's external nonvolatile memory is a preservation target distinct from the embedded STR912 flash and VIA motherboard BIOS. U502 establishes a separate multi-channel drive stage, but no loads, pin mappings or EEPROM contents have been verified. All future readout work should preserve the original contents privately and proceed only after electrical access has been established.

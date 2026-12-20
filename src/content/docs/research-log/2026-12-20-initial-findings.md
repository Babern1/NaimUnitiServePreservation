---
title: "20 December 2026 — A first look inside the Naim UnitiServe"
description: "Initial findings about the original HDD-based UnitiServe's motherboard, power supply, CD drive and Naim-specific hardware."
---

*Research log · 20 December 2026 · Original HDD-based UnitiServe · Initial non-disassembly photographs*

The UnitiServe is an interesting piece of Naim history. From the outside, it looks like a compact hi-fi component designed for storing and serving a music collection. Inside, it brings together a small personal computer, a CD drive, a hard disk and dedicated Naim audio electronics.

That combination makes the UnitiServe an interesting machine to preserve, particularly as it becomes harder for owners to have ageing units repaired.

The purpose of this project is to document the original UnitiServe's construction, its components and the faults that develop with age. This first investigation is based on photographs of an assembled machine, without dismantling or modifying it.

## A small computer inside a hi-fi component

The first recognisable part of the hardware is the motherboard. The inspected UnitiServe contains a **[VIA EPIA-EN15000G](https://theretroweb.com/motherboards/s/via-epia-en)** Mini-ITX board. This is a small x86 PC motherboard from the era when VIA specialised in compact, relatively low-power systems.

Its processor is a **VIA C7**, rated at a nominal **1.5 GHz** in this motherboard model. The machine also contains DDR2 memory, apparently a **1 GB module**. The exact memory markings will be recorded during further examination.

The original operating environment is from the **Windows XP Embedded** generation. That provides some historical context for the hardware, although the exact disk contents and installed build have not yet been examined directly.

The recognisable PC hardware is only part of the UnitiServe. Other circuitry was designed for Naim's requirements and is much less familiar.

## The hard disk and CD drive

The internal hard disk is connected over **SATA**. It is a conventional-looking storage device, although the precise manufacturer, capacity and model were not clearly visible in the first photographs. These details need to be recorded from the actual installed unit rather than assumed from another production example.

The optical drive has been identified as a **TEAC DV-W28SS-series** unit. Its label has OEM-style markings, and it is a slimline optical mechanism typical of small computers from the period.

While the drive looks familiar, physical appearance is not enough to guarantee that another optical drive would work in its place. Its mounting, connections, interface and integration with the original machine all need to be checked.

## The external supply and the internal power converter

The external supply is rated **12 V DC at 4.17 A**, equivalent to approximately **50 watts** at its stated output.

Inside the chassis there is a compact power converter plugged into the motherboard's ATX power connection. Its appearance strongly resembles a commercial **PicoPSU** module: a small DC/DC unit that produces the rails required by a PC motherboard from a suitable external DC supply.

At present, **the exact converter manufacturer and model have not been confirmed**. That is important because visually similar power modules can differ in their available rails, current ratings, connectors and electrical behaviour.

The power arrangement therefore has two parts to document: the external 12 V adapter, and the internal DC/DC converter with the wiring that serves the motherboard and other components.

## A clear maintenance concern

One of the most important observations in the first photographs concerns the motherboard's **electrolytic capacitors**.

At least two capacitors near the internal power converter appear to have visibly deteriorated. Older motherboards can suffer from capacitor ageing, and these signs warrant proper inspection before the unit is powered further.

Some component markings are already readable. However, there is not yet a reliable full replacement list. A correct inventory needs the **values and series of the capacitors actually fitted to this board**, plus their physical size, polarity and placement.

Photographs of stock VIA motherboards can help us recognise likely positions and component families, but they cannot prove that every UnitiServe revision was populated identically. Electrical details such as impedance and ripple-current capability also matter for any eventual replacement.

The aim at this stage is to document the condition accurately rather than make unverified repairs.

## The Naim-specific electronics

The motherboard and storage are recognisable PC components, but the UnitiServe contains Naim-specific boards as well.

One is a dedicated **PCI digital-audio card**. A controller on this board belongs to the **VIA VT1724 / Envy24HT family**. Similar controllers can be found on commercial sound cards, but there is no evidence that the Naim card is simply a rebadged commercial design. Its PCB, associated circuitry and connections still need closer documentation.

Another is a **Naim NS System Services board**, incorporating an **ST ARM-family microcontroller**. This board appears to handle specialised system functions, but a precise functional map has not yet been established from the initial photographs.

These custom assemblies help explain why a UnitiServe cannot be understood merely by consulting a standard motherboard manual.

## The BIOS chip has a Naim label

The BIOS chip is located where expected on the VIA motherboard, and the fitted part carries a **Naim sticker**.

Does that mean Naim used a customised BIOS? Possibly, but the sticker alone does not prove it. The underlying flash chip's manufacturer and model have not yet been confirmed, and there has been no read-only examination of its contents.

For preservation, the first priority is to identify and document the original part without changing it.

## Initial hardware summary

| Area | Current finding |
| --- | --- |
| Motherboard | VIA EPIA-EN15000G Mini-ITX |
| Processor | VIA C7, nominally 1.5 GHz |
| Memory | DDR2, apparently 1 GB |
| Storage | Internal SATA hard disk, model not yet confirmed |
| CD/DVD mechanism | TEAC DV-W28SS family |
| External power | 12 V DC, 4.17 A |
| Internal power | PicoPSU-style DC/DC converter, model unknown |
| Audio board | Dedicated Naim PCI card with VIA VT1724-family controller |
| Services board | Naim NS System Services PCB with an ST ARM controller |
| BIOS | Naim-stickered flash chip, exact contents unknown |
| Condition | At least two visibly suspect motherboard capacitors |

The table is an initial inventory, not a complete factory specification or a verified service manual.

## What comes next

The immediate goal is to **preserve the existing machine as the original hardware now reaches end of life and the units continue to fail with no current method of repair**. The next stages are to document capacitor markings and board revisions, back up the hard drive externally, identify the BIOS chip, and investigate the power supply and Naim-specific boards.

*Evidence note: These findings are based on owner-supplied photographs and general documentation for identified components. No third-party photographs, proprietary firmware, software or copyrighted manuals are reproduced in this article.*

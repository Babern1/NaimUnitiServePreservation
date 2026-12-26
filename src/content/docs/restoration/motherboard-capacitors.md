---
title: Motherboard electrolytic capacitors
---

## What the initial photographs show

At least two electrolytic capacitors close to the internal DC/DC power converter have visible signs consistent with age-related failure. This is a significant concern on an ageing motherboard, but the photographs cannot establish which electrical faults, if any, the capacitors are causing.

Some readable parts have been identified as **Nippon Chemi-Con KZG 1500 µF, 6.3 V** and a **Rubycon YXG 100 µF, 16 V**. Reference photographs of stock VIA EPIA EN motherboards suggest additional values, but these references **cannot verify the actual components in an individual UnitiServe**.

**A complete, verified recap bill of materials does not yet exist.** A stock EN-series comparison suggests 18 radial electrolytic positions, including a three-capacitor regulator bank for which a sister-board image indicates 1500 µF / 10 V. That is a strong candidate for the failed pair and adjacent capacitor, not a confirmed original rating. Other reference positions suggest nine 1500 µF / 6.3 V candidates, three 1500 µF / 10 V candidates, one 100 µF / 16 V position, and five unresolved positions. These counts are provisional and must not be used as an ordering list. Actual dimensions, pitch and markings are required. The newly exposed audio/PCI corner also confirms the need to inventory that area.

## Extraction-stage observations — 26 December 2026

The original motherboard is now removed, with its heatsink still attached. The new close-up of the ATX connector and regulator area shows multiple KZG devices with **1500 µF / 6.3 V** markings, and one small black radial capacitor with visible beige/orange crust around its top vent. That appearance is consistent with possible venting/leakage, but the exact residue and the affected capacitor's original printed rating have not been verified; do not assign a rating to it from nearby parts. A side photograph separately shows a black Rubycon device marked **100 µF / 16 V**; its series is not independently legible in this particular view. The photographs still do not establish a full position-by-position BOM or exact failed-part count.

![Exposed capacitor cluster beside motherboard heatsink and ATX power connector](/NaimUnitiServePreservation/images/2026-12-26/motherboard-removed-heatsink.webp)

![Side view with capacitor markings and heatsink profile](/NaimUnitiServePreservation/images/2026-12-26/motherboard-removed-side.webp)

The two chassis contact pads also require identification and preservation before eventual powered operation. Do not substitute pad materials based on colour or appearance alone.

## Recording the original board

1. Photograph each capacitor and mark its location on a full-board image.
2. Record printed capacitance, voltage, manufacturer/series, polarity and board reference.
3. Measure diameter, height and lead spacing.
4. Identify circuit requirements before considering replacements: voltage, capacitance, ESR/impedance, ripple-current rating and temperature.
5. Have board-level work assessed by a repairer with suitable electronics experience and tools.

Avoid operating a board with visibly vented or leaking capacitors until its condition has been professionally assessed. This page documents preliminary findings; it is not a validated repair instruction or permission to substitute similar-looking components.

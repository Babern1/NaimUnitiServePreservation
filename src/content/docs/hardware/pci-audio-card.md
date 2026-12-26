---
title: Naim digital-audio PCI board
---
The original HDD-based UnitiServe has a dedicated Naim digital-audio PCI board, separate from the VIA motherboard's onboard audio. On 26 December 2026 it was removed, following release of the rear mounting bracket and cutting the retaining cable tie. Both sides were photographed.

![Naim HD PCI Card](/NaimUnitiServePreservation/images/2026-12-26/pci-controller.webp)

| Position / marking | Observation |
| --- | --- |
| PCB | Naim HD PCI Card, 01-001-0355_R1; secondary printed number appears to be 06-001-0244 (partly obscured); 1320 marking observed |
| U300 | VIA IC Ensemble Envy24HT, VT1724-1229CD |
| U301 | Socketed eight-pin device with label 1Z1; possible configuration EEPROM, not verified |
| U302, U506, U507 | LM1117MP-ADJ adjustable LDOs (N03A marking); rail voltages unverified |
| X501 and second crystal | 22.5F2G and 49.1F2G markings; candidate 22.5792 and 49.152 MHz, respectively; confirm electrically |
| J400 | 26-position FFC connector, pin 1 and 26 marked |
| PCI edge | Conventional keyed PCI interface |
| C100-DNF, R302-DNF | Intentional do-not-fit locations, not evidence of component loss |

![Naim PCB identification and ribbon connector](/NaimUnitiServePreservation/images/2026-12-26/pci-identification.webp)

![VT1724 controller marking](/NaimUnitiServePreservation/images/2026-12-26/pci-vt1724.webp)

The VT1724 controller family supports high-resolution digital audio including up to 24-bit/192 kHz in suitable designs; this is not a measurement or claim about the actual UnitiServe output configuration. The visible layout includes local clock circuitry and power conditioning. No standalone DAC or analogue output jack is visible on this card. The wide ribbon links it to the [digital output PCB](/NaimUnitiServePreservation/hardware/digital-output/). The precise signals and electrical pinout are not yet established.

![Clock circuitry](/NaimUnitiServePreservation/images/2026-12-26/pci-clocks.webp)

The same controller family appeared in commercial sound cards. No evidence yet establishes a commercial drop-in replacement or identical firmware/configuration.

References: [Linux ICE1724 driver source](https://github.com/torvalds/linux/blob/master/sound/pci/ice1712/ice1724.c); [Naim HDX engineering whitepaper](https://media.focal-naim.com/naim/file_manager_files/pages/legal/white-papers/hdx/naim-hdx-hard-disk-player.pdf) (related product; not a UnitiServe schematic).

## Component value survey — 26 December 2026

Eighteen further front/reverse macro photographs document the R1 card. [Download the photograph-linked component inventory CSV](/NaimUnitiServePreservation/data/pci-audio-r1-component-inventory.csv). The 75 inventory entries distinguish visible decoded values, datasheet marking matches, provisional interpretations, unresolved entries and explicit DNF positions. Unresolved-reference placeholders are not real silkscreen identifiers; the inventory is not yet a tested replacement BOM.

### Polarised capacitors

| References | Body code | Nominal capacitance | Rated voltage | Quantity |
| --- | --- | ---: | ---: | ---: |
| C312, C313, C511, C512, C515, C516 | 106 V | 10 µF | 35 V | 6 |
| C240, C243 | 107 A | 100 µF | 10 V | 2 |

Molded tantalum markings agree with the KYOCERA AVX code convention. Exact manufacturer series, ESR, tolerance and case size have not been established. The coloured end stripe marks the positive terminal; preserve original orientation.

![U302 and C312/C313; adjacent resistor markings](/NaimUnitiServePreservation/images/2026-12-26/pci-r1-u302-caps.webp)

### Semiconductor identities

| Reference | Visible marking | Identification | Status |
| --- | --- | --- | --- |
| U300 | VT1724-1229CD | VIA ICE Ensemble Envy24HT PCI audio controller | Identified |
| U301 | Top marking covered by label | Socketed DIP-8 device; possible configuration EEPROM | Unresolved |
| U302, U506, U507 | 36R8 / N03A | LM1117MP-ADJ adjustable 800 mA LDO, SOT-223 | Manufacturer marking match |
| U500, U501 | Z04B | NC7WZ04 dual CMOS inverter, six-pin SC70/SC-88 | Manufacturer marking and package match |

![U507 regulator marking and C515/C516](/NaimUnitiServePreservation/images/2026-12-26/pci-r1-u507-marking.webp)

The three regulators have externally set output voltages. Measure/trace their feedback resistors before calculating or substituting the rail voltages; the component identification does not establish their actual operating voltages. The two dual inverters are located adjacent to the crystal networks. Their exact oscillator and buffer connections require continuity tracing.

![U500/U501 and the surrounding clock-circuit components](/NaimUnitiServePreservation/images/2026-12-26/pci-r1-clock-logic.webp)

### Marked resistors

| References | Body code | Resistance | Evidence |
| --- | --- | ---: | --- |
| R305, R306 | 22R0 | 22 Ω | Printed |
| R300, R301 | 4701 | 4.7 kΩ | Printed |
| R309 and one adjacent reference unresolved (possibly R310) | 472 | 4.7 kΩ | Printed |
| R514 and one above U501 with reference unresolved | 560 | 56 Ω | Printed |
| R307, R308, R312 | Appears red-red-black-gold | 22 Ω ±5% | Provisional colour reading; measure |

Eight printed resistor values have been recovered (six uniquely assigned and two reference-unresolved). Other MELF-style resistors, including R311, R303/R304 and the regulator feedback/supply-region components, are recorded without numerical guesses. In-circuit readings may be affected by parallel paths.

![Colour-band resistor close-up](/NaimUnitiServePreservation/images/2026-12-26/pci-r1-resistor-bands.webp)

### Crystals and inductor

| Reference | Marking | Candidate value | Status |
| --- | --- | --- | --- |
| X501 | 22.5F2G | 22.5792 MHz | Probable; 44.1 kHz family, 512 × 44.1 kHz |
| X500 (provisional reference) | 49.1F2G | 49.152 MHz | Probable; 48 kHz family, 1024 × 48 kHz |
| L500 | R33J | 0.33 µH, possibly ±5% | Probable; verify inductance, DCR and current rating |

![Both crystal can markings](/NaimUnitiServePreservation/images/2026-12-26/pci-r1-crystals.webp)

![L500 marking](/NaimUnitiServePreservation/images/2026-12-26/pci-r1-l500-marking.webp)

Unmarked chip capacitors are inventoried by location but cannot be assigned capacitance or dielectric from colour/size alone. C100-DNF and R302-DNF are explicitly unpopulated.

### Reverse side and preservation priorities

![Copper planes and PCI edge, reverse](/NaimUnitiServePreservation/images/2026-12-26/pci-r1-reverse-planes.webp)

Four new reverse-side views document copper areas, vias, PCI connector routing and U301 socket solder joints; no fitted reverse-side components are visible. The shape of copper areas does not alone identify the corresponding nets or prove PCB layer count.

The most useful next steps are to identify the device under the U301 label non-destructively, preserve a verified read-only dump if it is confirmed to be a memory device, trace the regulator divider networks and J400 pins, and verify crystal frequencies and outstanding component values electrically. No powered measurements, firmware readout or replacement testing have been performed.

Manufacturer references: [TI LM1117 datasheet and device marking](https://www.ti.com/lit/ds/symlink/lm1117.pdf); [onsemi NC7WZ04 datasheet, Z04 marking](https://www.onsemi.com/download/data-sheet/pdf/nc7wz04-d.pdf); [KYOCERA AVX TAJ voltage and capacitance code reference](https://datasheets.kyocera-avx.com/TAJ_AUTO.pdf); [example R33J 330 nH inductor code](https://www.coilmaster.com.tw/en/product/MS3225R33JLF.html) (illustrative convention, not identification of the original manufacturer). See the [photo archive](/NaimUnitiServePreservation/hardware/photo-archive/) for every new public crop.

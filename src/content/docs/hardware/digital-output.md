---
title: UnitiServe digital output board
---
The original rear digital output board was removed and photographed on 26 December 2026. Its silkscreen reads **UnitiServe Digital Output Board**, **01-001-0378_R2** and **06-001-0249_R2**. The printed legend Date 0610 and separate 1325 marking are retained as observed codes, not asserted manufacturing dates.

![Digital output board BNC area](/NaimUnitiServePreservation/images/2026-12-26/digital-bnc-overview.webp)

| Position | Observation / identification |
| --- | --- |
| U101 | National Semiconductor / TI DS26LS31CM quad differential line driver, nominal 5 V device supply; actual utilisation unverified |
| T400 | Murata DA101MC 1:1 digital-audio pulse transformer |
| U102 | Optical digital output module (TOSLINK form) |
| J104 | BNC coaxial output assembly, adjacent to J105 mounting bracket |
| J101 | 26-position physical link to Naim PCI card J400 |
| J102 | 14-position FFC socket, physical link to System Services J402 |
| J106 | Eight-position harness connector, associated with [front-panel PCB J1](/NaimUnitiServePreservation/hardware/front-panel-pcb/); signal map unverified |
| J103 | Six-position header; no harness observed here in inspected configuration |
| J107 | Two-position white connector; function unresolved |

![Optical module and J102](/NaimUnitiServePreservation/images/2026-12-26/digital-optical-overview.webp)

![Underside of board](/NaimUnitiServePreservation/images/2026-12-26/digital-board-underside.webp)

The transformer and driver are consistent with a purpose-built digital output stage rather than a conventional analogue sound-card output. Copper routes on the underside can help establish individual nets, but not a complete pinout from photographs alone. Do not assign signal directions, grounds, supply voltage or logic levels without continuity checks and circuit evidence.

Both FFCs are Axon' Cable AWM 2896 80°C VW-1; count, pitch, length, thickness and contact orientation must all match before any replacement is considered. The photographed cables have contacts on opposite faces at their ends. The film marking is a cable type/rating, not a complete orderable part number.

## Component-value survey — 26 December 2026

Thirteen additional front/back close-ups provide a working component inventory for this particular R2 board. The [provisional component inventory CSV](/NaimUnitiServePreservation/data/digital-output-r2-component-inventory.csv) uses the same columns as the System Services R6 inventory. Values are derived from visible markings, not electrical measurements. Unique inspection marks are permanently masked in the public copies; private originals retained.

![U101, C102, R105 and R106 markings](/NaimUnitiServePreservation/images/2026-12-26/digital-r2-u101-marking.webp)
![T400 and the adjacent resistor group, including R107](/NaimUnitiServePreservation/images/2026-12-26/digital-r2-t400-r107.webp)

### Fitted resistors and links

| PCB reference | Marking | Nominal value | Count |
| --- | --- | ---: | ---: |
| R101 (reference candidate) | 3R30 | 3.3 Ω | 1 |
| R102 | 3R30 | 3.3 Ω | 1 |
| R103 | 1000 | 100 Ω | 1 |
| R104 | 1000 | 100 Ω | 1 |
| R105, R106 | 2200 | 220 Ω | 2 |
| R107 | 91R0 | 91 Ω | 1 |
| R112 | 1003 | 100 kΩ | 1 |
| R113, R114 | 1000 | 100 Ω | 2 |
| R116, R121 | 1002 | 10 kΩ | 2 |
| R120 | 1002 | 10 kΩ | 1 |
| R122 | 4701 | 4.7 kΩ | 1 |
| C106 (link) | 0 | 0 Ω | 1 |

14 fitted resistors have readable numeric codes, and a further zero-ohm jumper is fitted at the **C106** capacitor-designated position. A capacitor must not be substituted there merely because of its silkscreen. The R101 reference is provisional because the last digit is partly obscured. The cylindrical banded components at R119 and the P108-like/R108-candidate silkscreen cannot be decoded reliably from the available photographs. Their exact types and resistance values remain unresolved.

![C105, C106 and banded component near C102](/NaimUnitiServePreservation/images/2026-12-26/digital-r2-j101-u101.webp)
![R103 and R120 between the connectors](/NaimUnitiServePreservation/images/2026-12-26/digital-r2-r120-optical.webp)
![J102 resistor bank and J107](/NaimUnitiServePreservation/images/2026-12-26/digital-r2-j102-resistor-bank.webp)

### Capacitors

| PCB reference | Marking | Nominal value | Qualification |
| --- | --- | --- | --- |
| C102 | 106 V | 10 µF / 35 V | Molded polarized tantalum; AVX marking convention match; exact series unknown |
| C104 | 106 V | 10 µF / 35 V | Same |
| C101, C112, C103, C113, C119, C120 | Unmarked | Unknown | Six observed chip capacitors; capacitance, voltage and dielectric unverified |

The positive terminals are indicated by the polarity stripes on C102 and C104. The KYOCERA AVX TAJ marking convention maps 106 to 10 µF and V to 35 V. This supports the decoded nominal values, not an exact orderable part. Case dimensions, technology/series, tolerance, ESR and surge suitability require confirmation.

![C104 and surrounding unmarked capacitors](/NaimUnitiServePreservation/images/2026-12-26/digital-r2-optical-resistors.webp)

### Unpopulated positions and underside

C105, C118, D101, D102 and R115 have no fitted components in the photographs. These are observed empty positions, **not explicitly labelled DNF**; do not infer what should be fitted without further design evidence. C106 is fitted with a link and is not an empty position. J105 is the fitted metal bracket beside BNC J104, not an absent connector.

The four new reverse-side images show connector solder points, vias and copper pours, but no additional fitted surface-mount parts. They document the physical routing for a later unpowered continuity survey; do not assign nets or impedance from appearance alone. The 26-position PCI-side FFC connector is now positively labelled **J101**.

![J101 label and J105 bracket](/NaimUnitiServePreservation/images/2026-12-26/digital-r2-j101-bracket.webp)
![Reverse near J101](/NaimUnitiServePreservation/images/2026-12-26/digital-r2-reverse-j101.webp)
![Reverse near J102](/NaimUnitiServePreservation/images/2026-12-26/digital-r2-reverse-j102.webp)
![Reverse near BNC](/NaimUnitiServePreservation/images/2026-12-26/digital-r2-reverse-bnc.webp)
![Reverse near optical module](/NaimUnitiServePreservation/images/2026-12-26/digital-r2-reverse-optical.webp)

### Remaining work

- Confirm exact U102 optical-module part number, banded component values and any ambiguous reference assignments.
- Verify capacitor case dimensions, exact series and unmarked values, and resistor tolerance and ratings.
- Trace J101/J102/J103/J106/J107 nets and U101 channels to the output stage without assuming signals or rails.
- Perform no replacement or powered test until electrical and mechanical requirements are established.

References: [KYOCERA AVX TAJ datasheet](https://datasheets.kyocera-avx.com/TAJ.pdf); [KYOCERA AVX voltage-code table](https://datasheets.kyocera-avx.com/TAJ_AUTO.pdf); [TI DS26LS31C data sheet](https://www.ti.com/lit/ds/symlink/ds26ls31c.pdf); [Murata DA100-series digital-audio transformers](https://www.murata.com/products/productdata/8816046112798/kmp-da100.pdf).

See the [photo archive](/NaimUnitiServePreservation/hardware/photo-archive/) for cable contact and intermediate board views.

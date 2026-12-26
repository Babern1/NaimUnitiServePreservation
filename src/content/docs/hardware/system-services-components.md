---
title: System Services R6 component inventory
---
Photo-based inventory from the owner's 26 December 2026 close-ups of the **01-001-0270_R6** System Services PCB. This is an incomplete working BOM of visible fitted components, not a schematic, verified repair manual or purchasing list. Values are nominal decoded markings, not measured in-circuit. Individual inspection stickers and marks are removed from public copies; the assembly part number and revision are not individual unit identifiers.

![System Services R6 board, component side; inspection stickers masked](/NaimUnitiServePreservation/images/2026-12-26/services-r6-overview.webp)

[Download the provisional component inventory CSV](/NaimUnitiServePreservation/data/system-services-r6-component-inventory.csv).

## Integrated circuits and crystal

| PCB reference | Marking / identification | Qualification |
| --- | --- | --- |
| Main MCU | ST STR912FAW44X6 | ARM966E-S, LQFP128, 512 KiB main flash + 32 KiB secondary flash, 96 KiB SRAM from ST specification; firmware and actual clock unknown |
| U400 / U401 | Fairchild MM74HC14M | SOIC-14 hex Schmitt-trigger inverters |
| U500 | Maxim MAX3250CAI | Two-driver, two-receiver isolated RS-232 interface; actual traces to COM2 not confirmed |
| U605 | NC7S32, 7S32 marking | High-confidence single two-input OR gate identification; supersedes prior EEPROM candidate |
| U602 | N03A, LM1117MP-ADJ family | National/TI documented SOT-223 marking for adjustable 800 mA LDO |
| U603 | N03A-like faint marking | Candidate for same adjustable LM1117; verify exact part |
| U402 | Three-terminal semiconductor | Unresolved |
| D400 / D403 / D301 | Three-terminal diode-designated packages | Exact parts and diode configuration unknown |
| X601 | 25.000 MHz | Crystal marking; load capacitance, tolerance and actual clock unmeasured |
| S600 | Switch | Physical function unresolved; do not actuate without determining its purpose |

![ST microcontroller, surrounding headers and capacitors](/NaimUnitiServePreservation/images/2026-12-26/services-r6-mcu.webp)
![U605 device code and J400 resistor row](/NaimUnitiServePreservation/images/2026-12-26/services-r6-u605.webp)
![U602 N03A device marking](/NaimUnitiServePreservation/images/2026-12-26/services-r6-u602-marking.webp)
![U603 and neighbouring connector, capacitors and resistors](/NaimUnitiServePreservation/images/2026-12-26/services-r6-u603-j406.webp)

The observed **220 Ω and 360 Ω** resistors beside U602 are consistent with an adjustable LM1117 set-point of approximately 3.3 V *if* the 220 Ω resistor is from OUT to ADJ and 360 Ω is from ADJ to ground. The **220 Ω and 100 Ω** adjacent to U603 are similarly consistent with a nominal 1.8 V output if wired in the analogous configuration. This is a plausible hypothesis consistent with the STR912's distinct core and I/O supply requirements; actual topology, adjustment current, rails and wiring are not established. Do not use these estimates as service measurements or inject voltages.

## Electrolytic capacitor inventory

Nine surface-mount aluminium electrolytic cans have the same capacitance, voltage-code and series marking. Panasonic's FK datasheet identifies **10 µF, 35 V, FK series**, with the dot indicating lead-free manufacture. Six silkscreen associations are readable; the remaining three are located physically below rather than given guessed references.

| PCB reference / physical position | Value | Series |
| --- | --- | --- |
| C409 — Beside U605 and J400 | 10 µF / 35 V | Panasonic FK |
| C600 — Beside S600 and J603-DNF | 10 µF / 35 V | Panasonic FK |
| C500 — Beside U500 and R503 | 10 µF / 35 V | Panasonic FK |
| C511 — Beside J409 and J602 | 10 µF / 35 V | Panasonic FK |
| C301 — Above right-hand two-pin connector J305 | 10 µF / 35 V | Panasonic FK |
| C302 — Above other lower two-pin connector | 10 µF / 35 V | Panasonic FK |
| Unresolved A — Beside U602 and J302 | 10 µF / 35 V | Panasonic FK |
| Unresolved B — Immediately below main MCU | 10 µF / 35 V | Panasonic FK |
| Unresolved C — Below B, next to U603 and C608 | 10 µF / 35 V | Panasonic FK |

Panasonic lists both 4 mm × 5.8 mm (EEEFK1V100UR) and 5 mm × 5.8 mm (EEEFK1V100R) nominal case sizes. Measure the fitted parts and verify footprint, impedance, ripple and thermal requirements before selecting replacements. Neither stock code is independently verified for this board.

![Capacitor and resistor groups near U603](/NaimUnitiServePreservation/images/2026-12-26/services-r6-capacitors-resistors.webp)
![C500, C501–C503 and adjacent capacitor region](/NaimUnitiServePreservation/images/2026-12-26/services-r6-u500-capacitors.webp)

C608 is a yellow polarized chip capacitor with a marking consistent with 105E; the numeric code suggests 1 µF, but technology, manufacturer, voltage rating and exact part are unresolved. Unmarked ceramic capacitors cannot be assigned values based on colour or package size alone.

## Resistor values

The four-digit resistor markings use three significant digits and a decimal multiplier; R indicates the decimal point. Reference crosswalk is intentionally conservative where the silkscreen does not uniquely identify a part. The CSV retains locations and source photographs.

| PCB reference / group | Marking | Nominal value | Count |
| --- | --- | ---: | ---: |
| R406 | 1001 | 1 kΩ | 1 |
| R411 | 1202 | 12 kΩ | 1 |
| R413 | 1000 | 100 Ω | 1 |
| R423 | 1001 | 1 kΩ | 1 |
| R609 | 1002 | 10 kΩ | 1 |
| R416 / adjacent | 1002 | 10 kΩ | 2 |
| J400 row, references unresolved | 1002 | 10 kΩ | 6 |
| J400 row, end | 3R30 | 3.3 Ω | 1 |
| Unresolved | 4702 | 47 kΩ | 1 |
| Unresolved | 1003 | 100 kΩ | 1 |
| R500 | 1000 | 100 Ω | 1 |
| R501 | 1000 | 100 Ω | 1 |
| R517 | 1002 | 10 kΩ | 1 |
| R502 | 10R0 | 10 Ω | 1 |
| R503 | 1R0 | 1 Ω | 1 |
| R600 | 3R30 | 3.3 Ω | 1 |
| R602 | 3600 | 360 Ω | 1 |
| Unresolved (near R602) | 2200 | 220 Ω | 1 |
| R603 | 2200 | 220 Ω | 1 |
| R604 | 1000 | 100 Ω | 1 |
| R607 | 6801 | 6.8 kΩ | 1 |
| R608 | 6801 | 6.8 kΩ | 1 |
| R519 and nearby unresolved references | 3300 | 330 Ω | 4 |
| R533 candidate | 3901 | 3.9 kΩ | 1 |

![U500 and R500/R501/R502/R503/R517 resistor markings](/NaimUnitiServePreservation/images/2026-12-26/services-r6-u500-resistors.webp)
![X601 and resistor row next to J400](/NaimUnitiServePreservation/images/2026-12-26/services-r6-x601-j400.webp)
![U401, D403 and adjacent resistor markings](/NaimUnitiServePreservation/images/2026-12-26/services-r6-u401-r406.webp)
![U603 resistors and capacitor detail](/NaimUnitiServePreservation/images/2026-12-26/services-r6-u603-resistor-detail.webp)

## Connectors and unpopulated positions

The component-side close-ups show J401 jack, J402 14-position ribbon connector, J400 dual-row header, J406 single-row header, J301/J302/J303 two-pin connectors, J305/J306 lower two-pin connectors, J602 two-pin connector and the lower 2×5 soldered connector footprint. Only the previously documented physical routes are established. In particular, the lower black 2×5 connector is a candidate for the System Services end of the COM2 harness, but must be owner-confirmed and traced. The separate unused J407 and J603 footprints, C619/C620 and other DNF markings are not missing parts. U600 is unpopulated in this example. Do not infer pinouts or populate unused sites.

![C600 region, J603-DNF and J407-DNF; inspection stickers masked](/NaimUnitiServePreservation/images/2026-12-26/services-r6-c600-dnf.webp)
![U400, U401, S600 and ribbon connector](/NaimUnitiServePreservation/images/2026-12-26/services-r6-u400-u401-switch.webp)

## Remaining work

- Identify U603 and three-terminal devices using clearer markings and/or unpowered tracing.
- Confirm all capacitor reference designators, dimensions and any polarized capacitor voltage ratings.
- Measure or identify unmarked components with appropriate methods; document resistor tolerance and power rating where possible.
- Confirm COM2 and power/reset connector routing with the disconnected board and original cables. No electrical measurements or firmware extraction have been made.

## Manufacturer references

- [Panasonic FK series catalogue, marking and 35 V table](https://industrial.panasonic.com/cdbs/www-data/pdf/RDE0000/ABA0000C1181.pdf)
- [TI LM1117 datasheet, package marking and adjustable configuration](https://www.ti.com/lit/ds/symlink/lm1117.pdf)
- [onsemi NC7S32 datasheet, device-marking diagram](https://www.onsemi.com/pdf/datasheet/nc7s32-d.pdf)
- [ST STR91xFA datasheet, family and variant table](https://www.st.com/resource/en/datasheet/str912faz47.pdf)
- [Analog Devices MAX3250 product documentation](https://www.analog.com/en/products/max3250.html)
- [Fairchild MM74HC14 datasheet](https://www.mouser.com/datasheet/2/149/MM74HC14-1011209.pdf)

Return to the [System Services board overview](/NaimUnitiServePreservation/hardware/system-services/).

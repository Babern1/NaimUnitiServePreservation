---
title: 24–26 December 2026 — Storage, electronics and disassembly
---
Following the [20 December initial inspection](/NaimUnitiServePreservation/research-log/2026-12-20-initial-findings/), the owner documented successive stages of disassembly. The purpose remains to preserve and maintain the original HDD-based UnitiServe.

## 24 December — Hard drive and original operating environment

- Documented the 2 TB Seagate Pipeline HD drive, Naim drive part number, PCB revision and vibration-isolating sled.
- Documented the daughterboard layout and original ribbon routing.
- Privately checked the integrity of the original XPE and SYSTEM file-level exports. Both reassembled archive sets passed CRC checks; a multi-volume database-file issue was corrected on the working copy.
- The preserved file-level exports establish the recorded original Windows XP Embedded environment and release 1.7b. They are not a full sector image or a boot/recovery test.

## 25 December — System services and power

- Photographed the Naim System Services board, the integrated controller and connector areas.
- Documented the small ATX DC/DC power assembly and internal wiring without asserting a converter model or electrical pinout.

## 26 December — Digital outputs and motherboard

- Documented the front panel and both sides of the flat flexible cables, including exposed contact orientation.
- Removed and photographed both sides of the rear digital output PCB, including its BNC and optical interfaces, transformer, driver IC and board revision.
- With the digital output board removed, revealed the native VIA audio codec and normally concealed motherboard audio connections.
- Recorded the Naim-labelled firmware device and the socket around the chip.
- Removed the Naim HD PCI audio card after cutting its retaining cable tie and undoing the rear mounting bracket. Both sides, the VT1724 controller, J400 connector, clock components and socketed device were photographed.
- Recorded the motherboard F_PANEL1 harness and SATA1 connection. Prior 24 December tracing plus the VIA manual identifies a high-confidence candidate red/white power-button pair (pins 6/8) and orange/white reset pair (pins 10/12), routed to the System Services J302/J303 connectors; exact assignments and continuity remain unverified.

### Motherboard removal preparation

The owner reported removing the motherboard screws. Six new photographs record exposed mounting positions MH1, MH2, MH3 (beside the ATX power connector) and the native audio corner, the rear panel fastener, and the aluminium heatsink angle bracket with two vacant face screw positions and two fitted base nuts. The motherboard was still shown in the chassis at this earlier stage; later extraction is documented below. Fastener specifications and thermal interface construction remain unverified.

### Drive connector adhesive

During drive disconnection, the original SATA data and power connectors were found to be strongly secured with very rubbery yellow/amber adhesive that resisted cutting. The owner photographed the removed material and the unplugged connector assemblies with residue. The adhesive appears to serve a mechanical retention role, but its chemical type and specification have not been established. See the [storage and optical drive page](/NaimUnitiServePreservation/hardware/storage-and-optical/).

### Front fascia PCB close-ups

The owner documented the installed front-panel PCB, copper foil, U1 metal-shielded module, component markings and disconnected eight-way ribbon-wire plug. J1 and its pin-1 marking are visible; this is the front-panel end of the previously observed J106 harness. The `1010` six-pin device matches the AT42QT1010 capacitive-touch sensor's official package marking; the shaped copper foil is a likely touch electrode, pending continuity verification. Naim documentation confirms logo-based eject and shutdown functions. Twelve selected public photographs are archived, with identifying stamps cropped out and the Windows XP Embedded label view kept private. See the [front-panel PCB record](/NaimUnitiServePreservation/hardware/front-panel-pcb/).

### Chassis Issue 3 and internal serial connection

After removing the front bay, the owner documented the exposed chassis flange, holes, standoffs and stamped **ISSUE 3** marking. This identifies the metalwork issue of the inspected example, not the complete unit's serial or date. The detached motherboard-to-System Services serial ribbon cable was photographed from both ends; the owner identified its original motherboard connection as COM2, visibly labelled on the mainboard. The stock VIA pinout was recorded separately from the still-unverified Naim-side electrical mapping. The existing U500 serial-transceiver identification is consistent with this physical interface but its specific traces and protocol remain unverified. Ten additional public photos were archived; the MAC label was cropped from the COM2 photograph. See [chassis](/NaimUnitiServePreservation/hardware/chassis/) and [motherboard](/NaimUnitiServePreservation/hardware/motherboard/) records.

### Motherboard extracted and empty chassis documented

The owner physically removed the VIA motherboard and supplied twenty photographs showing the empty Issue 3 chassis, two raised compressible contact pads bearing impressions, the angle bracket and bonding wire, the removed motherboard with its heatsink attached, and the motherboard reverse side. The underside label independently confirms EPIA-EN15000G. VIA VT6122, VT1625 and ISL6537 markings became visible, along with printed sense-point labels and further capacitor observations. The exact pad composition, dimensions and corresponding board components remain unresolved. No powered tests were carried out. Fifteen selected, de-identified copies are added to the public archive; the faint serial-marking photograph and individual label close-ups are private. See [chassis](/NaimUnitiServePreservation/hardware/chassis/), [motherboard](/NaimUnitiServePreservation/hardware/motherboard/) and [capacitor investigation](/NaimUnitiServePreservation/restoration/motherboard-capacitors/).

### System Services board component-value survey

The owner supplied sixteen additional macro photographs of the System Services PCB. The marked electrolytic cans match Panasonic FK 10 µF / 35 V; nine are visible. The clearer U605 code and package match the NC7S32 logic OR gate, correcting the original EEPROM hypothesis. The U602 N03A marking matches the adjustable LM1117 family, with U603 a candidate. The 25.000 MHz crystal, MAX3250CAI, MM74HC14M logic and numerous resistor codes are documented. A provisional, photograph-linked [component inventory](/NaimUnitiServePreservation/hardware/system-services-components/) and CSV record confirmed markings separately from unresolved positions and candidate identifications. No powered measurements or replacement validation were performed. All sixteen public copies omit potentially identifying inspection marks.

### System Services reverse-side component-value survey

Seven further macro photographs reveal U501, Microchip 24LC64-I/SN (64 kbit / 8 KiB I²C EEPROM), and U502, TI ULN2004A (seven-channel Darlington array). Two additional Panasonic FK 10 µF / 35 V cans at C510 and C606 bring the visible total to eleven. 37 further fitted resistor values, additional unmarked ceramic capacitor positions, semiconductor codes and seven explicitly DNF reverse-side positions were added to the existing [component inventory](/NaimUnitiServePreservation/hardware/system-services-components/). The actual EEPROM contents, board supply, driver loads and circuit routing are unknown; no readout or measurements were performed. Seven cropped/de-identified photographs were added to the public archive. The originals remain private.

### Digital Output Board R2 component-value survey

Thirteen further macro photographs cover the Digital Output Board component side and reverse. They establish two 10 µF / 35 V molded tantalum capacitors, fourteen marked resistor values (one reference provisional), a fitted zero-ohm link at C106 and the J101 designation of the 26-position PCI-side FFC connector. The new photos also document U101 DS26LS31CM and T400 DA101MC markings. Six unmarked chip capacitors, two banded components and five empty positions were recorded without guessing values; the reverse photos show no additional fitted surface-mount parts. A photograph-linked [component inventory and CSV](/NaimUnitiServePreservation/hardware/digital-output/#component-value-survey--26-december-2026) were added. No electrical measurement or replacement verification has been performed. Thirteen public copies have inspection marks masked where needed; private originals are retained.

### HD PCI Card R1 component-value survey

Eighteen further macro photographs establish six 10 µF / 35 V and two 100 µF / 10 V molded tantalum capacitors, eight printed resistor values (two reference-unresolved), three adjustable LM1117 regulators and two NC7WZ04 dual inverters from manufacturer marking matches. The quartz markings 22.5F2G and 49.1F2G, L500 R33J, MELF-style resistors, unmarked chip capacitors, DNF footprints and four reverse-side copper views are recorded in the [component inventory and CSV](/NaimUnitiServePreservation/hardware/pci-audio-card/#component-value-survey--26-december-2026). Crystal frequencies and inductor value remain provisional; U301 device identity remains unresolved. No measurements or firmware readout were performed. Eighteen cropped public views are included with selected identifying marks removed.

## Evidence and next steps

See the [hardware overview](/NaimUnitiServePreservation/hardware/unitiserve-hardware/) and [photo archive](/NaimUnitiServePreservation/hardware/photo-archive/) for the detailed component identifications and original-owner photographs. Individual identifiers are permanently masked in the public copies; private originals are kept separately.

The photographs establish physical construction and visible markings, not successful powered operation. Pinouts, supply voltages, actual clock frequencies, the firmware device identity, a complete capacitor BOM and a verified full-disk image remain open preservation tasks. No proprietary binaries, images, licence information or private user data are included in the public archive.

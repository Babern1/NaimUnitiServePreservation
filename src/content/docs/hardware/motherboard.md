---
title: VIA EPIA-EN15000G motherboard
---
The inspected HDD-based UnitiServe contains the VIA EPIA-EN15000G Mini-ITX motherboard. The board label establishes the model; the stock specification gives a 1.5 GHz VIA C7, CN700 northbridge and VT8237R-series southbridge. The processor and bridges have not been independently read from beneath their heatsink.

## Findings from 26 December 2026

After removal of the Naim digital output PCB and PCI card, the original motherboard I/O area became visible.

| Marking | Identification / observation |
| --- | --- |
| VIA VT1618 | Onboard AC'97 audio codec adjacent to the native audio sockets. These jacks are normally concealed by the UnitiServe packaging; enablement and driver operation are untested. |
| VIA VT6307S | IEEE 1394 controller |
| Winbond W83697HG | Legacy Super I/O controller |
| ICS clock-generator IC | Stock mainboard clock circuitry |
| Naim-labelled socketed firmware device | Label on the socketed firmware device; contents and underlying chip identity unknown |
| BAT1 | Coin-cell holder |
| F_PANEL1 | Native motherboard front-panel header, near SATA1 |
| SATA1 | Native SATA data connector, photographed with the cable detached |
| COM2 | Internal second serial port; owner-confirmed physical cable to Naim System Services board |

![Native motherboard audio section](/NaimUnitiServePreservation/images/2026-12-26/native-audio.webp)

![Motherboard I/O area; individual identifying labels permanently obscured](/NaimUnitiServePreservation/images/2026-12-26/motherboard-io.webp)

## F_PANEL1 power/reset harness

Earlier cable tracing on 24 December associated the orange/white and red/white wire pairs with J302/J303 on the Naim System Services board; the 26 December photograph shows their positions on the motherboard. The stock VIA EPIA-EN manual, section “Case Connector: F_PANEL”, confirms the motherboard header signals. Combining the photographs and prior tracing gives this high-confidence candidate mapping:

| Wire | F_PANEL1 pin | Motherboard signal |
| --- | ---: | --- |
| Red | 6 | PW_BN (power button input) |
| White, paired with red | 8 | GND |
| Orange | 10 | RST_SW (reset input) |
| White, paired with orange | 12 | GND |

These are the PC power-button and reset-button signal pairs, not the ATX PS_ON# power-supply control or the LED outputs. The likely purpose is Naim System Services control of motherboard power state and reset. The stock pin functions are documented by VIA; the actual fitted cable-to-pin mapping and assignment of each pair to J302 versus J303 remain inferred until checked by unpowered continuity testing. Do not jumper or energise unverified connections.

Reference: [VIA EPIA-EN User's Manual v1.10, F_PANEL header](https://www.tekwind.co.jp/_img/pdf/EPIA-EN_User%27s_Manual_v.1.10.pdf#page=25).

![Motherboard front-panel harness](/NaimUnitiServePreservation/images/2026-12-26/motherboard-header-connected.webp)

The native audio codec is distinct from the [Naim PCI audio card](/NaimUnitiServePreservation/hardware/pci-audio-card/). No tests have established whether native audio can operate in the original software environment.

## COM2 internal serial connection — 26 December 2026

The owner identified the removed grey ribbon cable as the original interconnection from the motherboard to the [Naim System Services board](/NaimUnitiServePreservation/hardware/system-services/). The motherboard-side photograph clearly identifies the connected header as **COM2**, between the rear VGA/COM1 area and the 20-pin ATX connector, next to JLPC. COM2 is a two-row, five-position footprint with nine pins and a missing/key position; it is distinct from the rear COM1 connector and the F_PANEL1 power/reset harness.

![Motherboard COM2 header; MAC label cropped](/NaimUnitiServePreservation/images/2026-12-26/motherboard-com2-header.webp)

The stock VIA EPIA-EN user manual, chapter 2, page 20, documents the header as follows (motherboard signal names, **not** a System Services pinout):

| Pin | Signal | Pin | Signal |
| ---: | --- | ---: | --- |
| 1 | DCD | 2 | SIN (RX) |
| 3 | SOUT (TX) | 4 | DTR |
| 5 | GND | 6 | DSR |
| 7 | RTS | 8 | CTS |
| 9 | RI | 10 | Key / no signal |

Reference: [VIA EPIA-EN User's Manual v1.10, Serial Port Connector: COM 2](https://www.tekwind.co.jp/_img/pdf/EPIA-EN_User%27s_Manual_v.1.10.pdf#page=28).

![Original detached serial ribbon harness](/NaimUnitiServePreservation/images/2026-12-26/com2-ribbon-complete.webp)

The harness uses black 2×5-position IDC-style female connectors at both ends with a grey bonded-wire ribbon, red/magenta edge stripe, and visible 28 AWG, 105°C, CSA and AWM markings. The exact cable type/approval number is not fully legible. Preserve connector orientation and the original cable. The physical routing is owner-confirmed, but cable continuity, the System Services connector reference, pin numbering at that end, which signal lines are used, voltage levels, baud rate, framing and Windows logical COM assignment remain unverified. Do not assume the cable is straight-through or connect a TTL UART adapter merely on the basis of its physical connector.

## Motherboard mounting and removal preparation (26 December)

The owner reported removing screws in preparation for removing the motherboard. The PCB remained in the chassis at that earlier photographed stage; the subsequent extraction is documented below.

- The **MH1** corner mounting hole is exposed beside DIMM1 and BUZZ1; the threaded support is visible through the plated mounting area.
- The **MH2** mounting hole is exposed near F_PANEL1 and the IDE connector.
- The **MH3** mounting hole is exposed beside the disconnected 20-pin ATX power connector, near the rear PS/2 connector and radial electrolytic capacitors.
- Another plated mounting hole is exposed at the native audio corner, next to F_AUDIO1 and the VT1618 audio codec. Its reference designation is not legible in this view.
- The large aluminium heatsink assembly ends at an angle bracket with two vacant face holes. Two base nuts and their washers remain fitted. A separate rear panel fastener is photographed still in position.
- The spring-like heatsink retaining hardware remains visible. The original relative arrangement of the heatsink, bracket, spacers and chassis should be recorded before disturbing further hardware.

![Heatsink angle bracket, two empty face screw positions and fitted base nuts](/NaimUnitiServePreservation/images/2026-12-26/heatsink-angle-bracket.webp)

![MH1 exposed mounting position](/NaimUnitiServePreservation/images/2026-12-26/mh1-mounting-hole.webp)

![MH2 exposed mounting position](/NaimUnitiServePreservation/images/2026-12-26/mh2-mounting-hole.webp)

![MH3 exposed mounting position adjacent to the ATX connector](/NaimUnitiServePreservation/images/2026-12-26/mh3-mounting-hole.webp)

These photographs establish the mechanical arrangement, not the exact fastener sizes, torque, number of fasteners removed, or thermal interface construction. See the [photo archive](/NaimUnitiServePreservation/hardware/photo-archive/) for all six removal-stage views.

## Motherboard extracted — 26 December 2026

The owner removed the original motherboard and photographed its rear I/O, heatsink, side profile, reverse side and identifying label. The underside label independently confirms **EPIA-EN15000G**; its individual barcodes, serials and identifying firmware sticker are excluded from the new public copies. The 1.5 GHz VIA C7 is the published specification for this model, not a direct reading of the concealed processor. The rear I/O plate remains attached in the photographs and identifies mouse/keyboard PS/2, serial, VGA, network, four USB ports, composite video and S-Video. The three native 3.5 mm audio sockets are visible beyond the labelled plate.

![Removed motherboard rear I/O plate; identifying labels masked](/NaimUnitiServePreservation/images/2026-12-26/motherboard-removed-rear-io.webp)

![Motherboard with machined aluminium heatsink still fitted](/NaimUnitiServePreservation/images/2026-12-26/motherboard-removed-heatsink.webp)

![Motherboard side profile and heatsink threaded holes; identifiers masked](/NaimUnitiServePreservation/images/2026-12-26/motherboard-removed-side.webp)

The heatsink remains installed. The separate bracket and two raised compressible contact pads remain in the chassis; their exact thermal role and contact targets are unverified. See the [chassis inspection](/NaimUnitiServePreservation/hardware/chassis/#motherboard-removed--26-december-2026). The underside was photographed without removing any of its components.

![Full motherboard reverse side, identifying label obscured](/NaimUnitiServePreservation/images/2026-12-26/motherboard-underside.webp)

| Visible marking / location | Identification / qualification |
| --- | --- |
| U22, VIA Cicada SimpliPHY VT6122 | Gigabit Ethernet controller; confirmed by published VIA EPIA-EN specifications |
| U18, VIA VT1625 | TV-out encoder; confirmed by published VIA EPIA-EN specifications |
| U27, ISL6537 CRZ | DDR/DDR2 power regulator/controller; datasheet establishes device function, not actual board voltages |
| VSS_SENSE1, VCORE_SENSE1 | Printed sense-point names; no powered measurements |
| ATX through-hole region | Silkscreen identifies individual rail and control names; no pin voltages or continuity measured |

![Reverse-side Ethernet and TV-out ICs and labelled power-connector region](/NaimUnitiServePreservation/images/2026-12-26/motherboard-underside-network-power.webp)

![Reverse-side regulator region, inductor and memory-slot solder joints](/NaimUnitiServePreservation/images/2026-12-26/motherboard-underside-regulator.webp)

![Reverse-side sense-point labels and component arrays](/NaimUnitiServePreservation/images/2026-12-26/motherboard-underside-sense-points.webp)

Pale marks and impressions are visible on the reverse of the board. Their origin and chemical identity are not established by the photos. The fitted capacitors include clearly marked KZG 1500 µF / 6.3 V devices and a black Rubycon 100 µF / 16 V device; one small black radial capacitor near the ATX/inductor cluster shows apparent crust at the vent. See the [capacitor investigation](/NaimUnitiServePreservation/restoration/motherboard-capacitors/) before attempting any powered tests.

Device references: [VIA EPIA-EN Operating Guide v1.21, specification table](https://cdn.viaembedded.com/eol_products/docs/epia-en/operating_guide/OG_EPIA-EN_121.pdf#page=5); [Renesas ISL6537 datasheet](https://www.renesas.com/en/document/dst/isl6537-datasheet).

## References

- [VIA EPIA EN operating guide](https://resources.mini-box.com/online/MBD-V-EN15000G/MBD-V-EN15000G-manual.pdf)
- [The Retro Web motherboard entry](https://theretroweb.com/motherboards/s/via-epia-en)
- [BIOS preservation](/NaimUnitiServePreservation/restoration/bios-preservation/)
- [Capacitor investigation](/NaimUnitiServePreservation/restoration/motherboard-capacitors/)

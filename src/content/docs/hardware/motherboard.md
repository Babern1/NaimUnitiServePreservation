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
| Naim NSb01-09, handwritten MP | Label on the socketed firmware device; contents and underlying chip identity unknown |
| BAT1 | Coin-cell holder |
| F_PANEL1 | Native motherboard front-panel header, near SATA1 |
| SATA1 | Native SATA data connector, photographed with the cable detached |

![Native motherboard audio section](/NaimUnitiServePreservation/images/2026-12-26/native-audio.webp)

![Naim-labelled socketed firmware device](/NaimUnitiServePreservation/images/2026-12-26/bios-label.webp)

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

## References

- [VIA EPIA EN operating guide](https://resources.mini-box.com/online/MBD-V-EN15000G/MBD-V-EN15000G-manual.pdf)
- [The Retro Web motherboard entry](https://theretroweb.com/motherboards/s/via-epia-en)
- [BIOS preservation](/NaimUnitiServePreservation/restoration/bios-preservation/)
- [Capacitor investigation](/NaimUnitiServePreservation/restoration/motherboard-capacitors/)

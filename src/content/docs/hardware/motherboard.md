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

The fitted front-panel connector was documented before and after disconnection. The photographed white, orange, white and red conductors occupy four adjacent positions on one row; motherboard silkscreen includes HDD, power LED, PWR and reset. These observations do not establish the conductor functions or Naim harness pinout. Do not jumper or connect an unknown signal on that basis.

![Motherboard front-panel harness](/NaimUnitiServePreservation/images/2026-12-26/motherboard-header-connected.webp)

The native audio codec is distinct from the [Naim PCI audio card](/NaimUnitiServePreservation/hardware/pci-audio-card/). No tests have established whether native audio can operate in the original software environment.

## References

- [VIA EPIA EN operating guide](https://resources.mini-box.com/online/MBD-V-EN15000G/MBD-V-EN15000G-manual.pdf)
- [The Retro Web motherboard entry](https://theretroweb.com/motherboards/s/via-epia-en)
- [BIOS preservation](/NaimUnitiServePreservation/restoration/bios-preservation/)
- [Capacitor investigation](/NaimUnitiServePreservation/restoration/motherboard-capacitors/)

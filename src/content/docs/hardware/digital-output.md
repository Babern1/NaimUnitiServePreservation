---
title: UnitiServe digital output board
---
The original rear digital output board was removed and photographed on 26 December 2026. Its silkscreen reads **UnitiServe Digital Output Board**, **01-001-0378_R2** and **06-001-0249_R2**. The printed legend Date 0610 and separate 1325 marking are retained as observed codes, not asserted manufacturing dates.

![Digital output board BNC area](/NaimUnitiServePreservation/images/2026-12-26/digital-bnc-overview.webp)

| Position | Observation / identification |
| --- | --- |
| U101 | DS26LS31CM quad differential line driver; exact utilisation unverified |
| T400 | Murata DA101MC digital-audio pulse transformer |
| U102 | Optical digital output module (TOSLINK form) |
| J104 | BNC coaxial output assembly, adjacent to J105 mounting bracket |
| Wider FFC socket | 26-position physical link to Naim PCI card J400 |
| J102 | 14-position FFC socket, physical link to System Services J402 |
| J106 | Eight-position harness connector, associated with [front-panel PCB J1](/NaimUnitiServePreservation/hardware/front-panel-pcb/); signal map unverified |
| J103 | Six-position header; no harness observed here in inspected configuration |
| J107 | Two-position white connector; function unresolved |

![Optical module and J102](/NaimUnitiServePreservation/images/2026-12-26/digital-optical-overview.webp)

![Underside of board](/NaimUnitiServePreservation/images/2026-12-26/digital-board-underside.webp)

The transformer and driver are consistent with a purpose-built digital output stage rather than a conventional analogue sound-card output. Copper routes on the underside can help establish individual nets, but not a complete pinout from photographs alone. Do not assign signal directions, grounds, supply voltage or logic levels without continuity checks and circuit evidence.

Both FFCs are Axon' Cable AWM 2896 80°C VW-1; count, pitch, length, thickness and contact orientation must all match before any replacement is considered. The photographed cables have contacts on opposite faces at their ends. The film marking is a cable type/rating, not a complete orderable part number.

References: [TI DS26LS31C data sheet](https://www.ti.com/lit/ds/symlink/ds26ls31c.pdf); [Murata DA100-series digital-audio transformers](https://www.murata.com/products/productdata/8816046112798/kmp-da100.pdf).

See the [photo archive](/NaimUnitiServePreservation/hardware/photo-archive/) for cable contact and intermediate board views.

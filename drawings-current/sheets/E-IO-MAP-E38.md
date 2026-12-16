# I/O map delta E3.8 STAGED (Electro, 23 Nov 2026). STAGED, not adopted.
Basis: loco/sand_delete/e14/io_freed.md (V), plan E3.7o-11 (IX012 map, V), Loco HYD_FALLBACK_R50af.md (V). Map of record: loco/l114/MC088_io_map.md (read-only, not edited).

## A. Freed by the sand delete → staged use
| Controller | Point | Pin | Was (sand) | E3.8 STAGED use | Status |
|---|---|---|---|---|---|
| MC088 | I6 | C2-P16 | sand manual | **PX-1 BOX OK** (KTS 011 01141.0-00 NO, 11 °C; HIGH = warm; LOW = cold/open/F-PXH blown → departure block via traction enable + HMI; never brakes) | V (Loco E14g/h) |
| MC088 | I33 | C1-P49 | WET/DRY | **KES-3 OUT sense** (PX-1 leg after KES-3 NO-1, 22 kΩ series, as IX012 P10). Diagnostic PL c: dead ≤ 0.2 s after a K1/K2 drop; live with K1/K2 off = latched fault | STAGED (Electro proposal) |
| MC088 | I36a–d | C1-P10/11/12, C2-P1 | SAND-LOW 1–4 | SPARE DIN ×4 | – |
| MC088 | O9–O12 | C2-P2…P5 | sanders | SPARE DOUT 3 A ×4 | – |
| IX024 (loco) | C2-P2 | C2-P2 | KI5085 5 kg | SPARE | – |
| IX024 (loco) | C2-P12 | C2-P12 | KI5085 5 kg | SPARE AIN | – |

Freed points are **reserved: never for any 25.1 kN cap-fallback signal** (independence, section C).

## B. Changed / confirmed points
| Point | Use | Change |
|---|---|---|
| IX024 C2-P10 / C2-P11 | loop A / B pressure, 4–20 mA via 250 Ω | **sensor 0–400 → 0–600 bar class; PLUS+1 scaling 0–600 (400 bar = 14.667 mA)**; peak log + OOS > 400 bar (Tender r3, Stress c463) |
| IX012 P8 | drawbar cord (Lifeline 4) aux NO | unchanged |
| IX012 P10 | EMV-node sense 22 kΩ | unchanged (node = EMV + K-CF only) |
| IX012 P12 | KBP aux | unchanged (KBP kept; feed F-KBP) |
| B0 O0/O1 | K1/K2 + KES-1/2 + **KES-3 coil** | +1 coil (~0.03 A); 2 A per output |
| B0 EDM | K1/K2/KES-1/KES-2 NC | **+ KES-3 NC in series** |
| B0 sand / SAND-OK elements | – | **deleted** from the PNOZmulti program (Loco) |

## C. 25.1 kN cap vs fallback independence check (Stress ask)
| Element | Cap path | Fallback path | Shared? |
|---|---|---|---|
| Controller | PLUS+1 MC088 | none (hard-wired relay K-FB) | No |
| Sensor | A/B transducers IX024 C2-P10/P11 (+ peak log) | PS-FB differential A−B 260 ± 5 bar, own tapping; G-FB gauge | No |
| Zone input | RFID zone C1 (CAN/RFID reader) | RS-FB reed, own trackside magnet | No |
| Actuator | EDC pump destroke | SV-FB 2/2 N.O. + RV-FB relief | No |
| I/O / CAN | MC088/IX024 points, CAN1/display | none (FB-LATCH lamp hard-wired, no aux to MC088) | No |
| Fuse | F-CAP | F-FB | No (separate) |
| Battery | loco 24 V | loco 24 V | **Yes, accepted common** (separate fuses) |
| Commissioning logger | Minimess points on A/B, portable, own battery | – | No |
**Result: independence CONFIRMED in this map.** Flags: SV-FB written 12 VDC → must be 24 VDC (P Source/Loco); RS-FB zone hold-over (bistable reed set/reset, P Loco); FB reset "standstill only" is procedural (P Loco).

## D. [E3.8b] Fallback harness / connector IDs (c574 B1/B3; PROPOSED; routes and lengths M, Loco)
| ID | From → to | Content | Rule |
|---|---|---|---|
| F-FB | 24 V bus → K-FB | own fuse; **[E3.8c] 0477002.MXP 2 A T** (load ≈ 1.0 A: SV-FB Sun 22 W coil 0.92 A) | separate from F-CAP |
| W-FB1 | K-FB NO-2 → SV-FB coil (manifold X4075) | own sheathed oil-resistant cable, 3G1.0 mm² (+, 0V-FB, PE) | no other circuits |
| X-FB1 | at SV-FB | **[E3.8c] Deutsch DT06-2S mating the Sun coil 924 DT04-2P** (PE via manifold bond), used only by SV-FB | no shared connector |
| W-FB2 | PS-FB + RS-FB → K-FB seal-in / reset key | own sheathed cable, 4 × 1.0 mm² | no other circuits |
| X-FB2 | at PS-FB | Deutsch DT 4-pin (DT04-4P / DT06-4S), FB only | no shared connector |
| W-FB3 | RS-FB aux contact → FB ARMED lamp (cab); K-FB NC → FB-LATCH lamp | 4 × 0.75 mm² sheathed | hard-wired, no MC088 aux |
| 0V-FB | SV-FB / K-FB / lamps → own 0 V stud on the bus bar | dedicated return conductor | not shared with MC088/EDC/IX024 0 V |
| K-FB | – | **Finder 7S.23.9.024.0210** force-guided, monostable, seal-in (brown-out → drops → fallback latched active) | c574 §B |
None of these use J-LT1…4 or any MC088/IX024/EDC connector. If any FB element ends up on the tender, a dedicated X-FB-LT connector is required (M).

**[E3.8d] RS-FB replaced:** entry reeds RS-E1/RS-E2 Littelfuse 59140-4-S-02-A (NC, series), exit reed RS-X 59140-1-S-02-A (NO), magnets 57140-000 (Rail), latch relay **K-RS Finder 7S.23.9.024.0210** (energised = disarmed). In W-FB2 / 0V-FB, with no shared connector. See results_E38d/rs_fb_E38d.md.

## E. [E3.8e] PROPOSED changes (owner's call via Grokky; details in results_E38e/)
- **E-stop groups (Fix 1):** GA cab+Lifeline (existing B0 pair); GB K-TLP+tender T1/T2 on J-LT4 7/8, 9/10 (new B0 pair); GC C1+C2 return J-CC 47/48 → J-LT4 11/12 (new B0 pair); GD C3+C4+EOT return J-CC 4/6 → J-LT1 2/4 (new B0 pair). New B0 inputs 6 = freed sand inputs (SAND-OK, SL1–SL4, KSE2 EDM; P Loco) or a 2nd PNOZ m EF 16DI 772140 (FLAG). J-LT4 pin 1 stays spare; J-CC 44 reserved.
- **PS-FB:** single Barksdale 9 C 2 1 T V (9.2.3.1-PL1-V) on line A; **PS-FB-B deleted**; W-FB2 → 3G1.0 (C, NC, PE). Seal-in path: PS-FB C–NC ∥ K-RS NO-2 (bypass when disarmed); K-RS NC-1 feeds the ARMED lamp only.
- **RS-FB:** reeds RS-E1/E2/RS-X and magnets 57140-000 replaced by Schmersal Z4V7H 336-11Z-M20-1058/2138 limit switches LS-E1, LS-E2 (NC, series), LS-X (NO); cables W-RS1/W-RS2/W-RS3 separate; DISARM key deleted. TVS SMBJ33CA on K-RS/K-FB/KES-3 coils.
- **KES-3:** Finder 7S.63.9.024.0211 (alt 7S.43) + 33 Ω 1 W series resistor (E). K1/K2 P/N M.
- **Tender B2:** HYDAC VD 5 D.X /-L24 (-SO135 gold) NC → tender MC024 DIN (pin M, Tender), alarm only, cold hold-off ≥ 30 °C in PLUS+1.

## F. [E3.8f] PROPOSED (results_E38f/)
- **PS-SAFE = PULS CD10.241** (24.1 V regulated, from the bus via F-SAFE24 **KLKD020 in LPSM001ZE**, per results_E38r2/rulings_E38r_E38r2.md l.34; ATOF wording corrected E3.8r-5) feeds B0 A1/A2, KES-3, KT04-A/B, K1/K2 (via B0), K-FB + SV-FB (F-FB moved to the PS-SAFE output), K-RS, ARMED/LATCH lamps. −V bonded to the loco 0 V bus (PELV). **The KES-3 33 Ω series resistor (E3.8e) is deleted.**
- Tender node = **MC024-110** (not -010; pin-compatible). B2 = VD 5 D.X /-L24 -SO135 gold, NC, hold-off ≥ 40 °C.

## G. [E3.8g] PROPOSED
- **TT-TANK** ifm TA3115 4–20 mA (alt TM5101 PT1000) → tender MC024-110 DIN/AIN/FreqIN + 250 Ω shunt (pin PENDING Tender), F-TT 0.5 A T. NE43 open/short detection. TANK-HOT ≥ 80 °C latched → CAN → MC088 spare O9–O12 (pin P Loco) → cab lamp XB4BVB4 + DM430E; reset = acknowledge at standstill with T ≤ 75 °C. Provides the ≥ 40 °C B2 hold-off signal (fault → B2 not suppressed).

## H. [E3.8h] PROPOSED
- **OV-MON ABB CM-ESS.MS 1SVR730830R0500** (A1-A2 from the raw bus via F-OVM 0.5 A T; B-C on PS-SAFE out; OV, closed-circuit, latching, 25.2 V) → coil of **K-OV Finder 7S.63.9.024.0211**, whose 2 NO in series open the whole PS-SAFE output upstream of F-B0-A1/A2, F-FB, F-RS.
- **B2-CLOG latch in MC024-110 is MANDATORY** (VD indicator does not latch); reset by maintenance acknowledge only.
- KBP flagged for Grokky/Loco (outside SF-VENT, not deleted).

## I. [E3.8i-2 / E3.8j] PROPOSED (supersedes rows above where different)
| Point | Was | Now |
|---|---|---|
| IX012 P12 | KBP aux + 1 kΩ | **SPARE** (KBP DELETED, PENDING Loco) |
| KES-1 NO-2, KES-2 NO-2 | KBP coil series | **spare contacts** |
| F-KBP (ex F-SND2) | KBP feed | **deleted** |
| MC024 C2-P8 | I28 hydraulic oil temp (250 Ω) | **I28 = TT-TANK** (same function), **200 Ω 0.1 %** shunt; 21 mA = 4.20 V |
| Tender IX024-010 DIN (next free after #10; pin TO CONFIRM) | – | **B2 clog VD 5 D NC** → CAN1 → PLUS+1 **latch MANDATORY**; CAN loss = "B2 STATUS LOST" alarm |
| OV-MON | 25.2 V; trim test | **25.8 ± 0.3 V**; test terminal in the measuring lead; crew reset key in A1; in the heated box with B0 |

## J. [E3.8k] PROPOSED
- All 4–20 mA shunts → **200 Ω 0.1 %**: MC088 C1-P29/30 (I15a/b), loco IX024 C2-P9 (s30 Out4), C2-P10/11 (PT-A/B), MC024 C2-P2/3/4 (I12a/b, I13), C2-P8 (I28), C2-P7 if 4–20 mA. Fault < 0.72 V / > 4.20 V.
- **Loco IX024 C2-P12 = 24 V BUS SENSE** (56 k / 8.2 k 0.1 % from the F-SAFE24 load side, F-BLV 0.5 A T): LV-WARN < 24.0 V (30 s), LV-STOP-departure < 23.6 V (10 s), reset > 24.8 V.

## K. [E3.8l] PROPOSED
- **MC024 C2-P8 = I28 TT-TANK ifm TA3633** (0…300 °F = −17.8…148.9 °C), 200 Ω 0.1 % ≥ 0.6 W to C1-P9; M12 pin 1 L+ (F-TT), pin 2 OUT (VERIFY against the ifm diagram). 40 °C = 1.909 V; 75 °C = 2.581 V; 80 °C = 2.677 V (TANK-HOT latched); **90 °C = 2.869 V (TANK-HOT-2 latched, NEW)**; COLD 0.76–0.80 V; LOW SIGNAL 0.72–0.76 V; FAULT < 0.72 / > 4.20 V. Tank temperature on the DM430E.
- **Tender IX024-010 DIN after the B2 clog pin = COOLER-FAN STATUS** (pin TO CONFIRM; sensing contact OPEN, Tender).
- Loco IX024 C2-P12 bus sense: pin > 4.5 V = BUS SENSE FAULT; reset needs charger ON; traction-only at standstill.

## L. [E3.8m] Tender IX024-010 (0x91) pin table PROPOSED (supersedes "#n / pin TO CONFIRM")
C1-P8…P11 RFID zone 0–3; C1-P12 strobe; C2-P1…P3 door diag 1–3; C2-P4 4TH-LINE-LOW; C2-P5 SDC Ch1 diag; **C2-P6 B2 clog NC (SO135)**; **C2-P7 COOLER-FAN STATUS (sensing OPEN)**; C2-P8 spare; C2-P9…12 spare AIN. F-TDI 0.5 A T feeds B2 COM + fan sensor. TA3633 pins UNCONFIRMED (HOLD-TT-PIN).
- [E3.8m c582 ADOPTED] I28 bands: < 3.6 mA OPEN fault; 3.6–4.0 mA 10 s LOW fault (no "cold"); 20–21 mA TANK-HOT-2; > 21 mA HIGH fault. MC024 I27 trip with TT < 70 °C = TANK-HOT-2. Tender IX024 C2-P7 = fan hub pickup (FreqIN), OPEN Tender.

## M. [E3.8n] Tender power/IO PROPOSED (supersedes L for C2-P7/P8)
- IX024 C2-P6 B2 clog DIN 1.68–1.73 mA (SO135 kept); **C2-P7 fan current AIN 200 Ω (CR5220S-20)**; **C2-P8 HCX.127 LOW OIL DIN NC**.
- MC024 C2-P11 DOUT → K-FAN (Finder 40.52) → SW80 K-CF2 coil (RAIL-T); fan on engine ≥ 600 rpm 5 s.
- MC024 C1-P10 | I27 | KOBOLD TBS-12 N25 090, NC, 90 °C | tank return A-3100 | RAIL-T 24.0 V | unchanged pin, re-routed.
- RAIL-T PULS CD5.241 24.0 V feeds TA3633, CR5220S, B2, HCX, I27, K-FAN/SW80 coils (≈ 0.61 A). BUS HIGH warning > 30.5 V 30 s (divider pin 3.77 V).

## N. [E3.8o] PROPOSED
- Fan supply: genset 120 V → MCB-CF 10 A C → PULS CP20.241 24.1 V → F-CFAN 30 A → SW80 K-CF2 (MC024 C2-P11 → K-FAN) → CR5220S-20 → fan. Fan off the 24 V bus.
- Charger: Victron Skylla-TG 24/50, 28.76/26.76 V, equalize 0 h; BUS HIGH > 30.5 V 30 s ACCEPTED; RAIL-T CD5.241 24.0 V ACCEPTED.
- IX024 C2-P8: HCX.127 terminals 1/2, 2-wire NC dry contact, Ø6–7 mm 2×1.0 cable; R-HCX 2.2 kΩ 1 W C2-P8 → 0 V (option, ≈ 12.6 mA).
- MC024 C1-P10: I27 tank return only; old cooler I27 DELETED.

## O. [E3.8r] PROPOSED
- MC024 C1-P10 I27 = KOBOLD TBS-12 **N25 080** (77–83 °C), RAIL-T.
- Tender IX024 C2-P7 fan current: FAIL-high 15.12 A (0.8 mA/A: 16.10 mA = 3.22 V at 200 Ω), FAIL-low 5.04 A (8.03 mA = 1.61 V); blank 5 s on the K-FAN rising edge only; G1b engine ≥ 600 rpm 30 s & K-FAN off = FAN FAIL.
- Loco IX024 C2-P12 bus sense: BUS HIGH > 31.0 V 30 s (pin 3.835 V).
- BT-1 +: Class T JLLN060 (LFT300601C-HX) ahead of D6.

## P. [E3.8r-2] PROPOSED
- IX012-010 P11 **SPARE** (K-ST aux deleted); P12 spare (E3.8i-2).
- MC024 C1-P10 I27 (080) logic: B1 trip-edge (TT max 10 s < 70 °C → I27/TT DISAGREE, TANK-HOT-2); B2 open & TT < 60 °C 60 s → I27 FAULT; B3 power-up open → active trip if TT ≥ 60 °C. Cab text "I27 OIL HOT – STOP AT NEXT SAFE POINT".
- Skylla-TG on the loco: remote on/off and alarm relay wiring stay as E3.8p, now loco-local (pins/route MISSING, Loco).

## Q. [E3.8r-3] PROPOSED
- **RAIL-PA** (loco, Mean Well DDR-480B-24, 24.0 V) ← D6 via KLKD030/LPSM001ZE; feeds TOA A-2240 only.
- **RAIL-L** (loco, DDR-480B-24, 24.0 V) ← D6 via KLKD030/LPSM001ZE; feeds Turck RFID, RSS 36 chains (if loco-fed), KCP-A/B, KT1/KT2, Y-BYP, BP-REG, Hall switches, KRPM, crew fan, intercom, EOT markers (final list Loco).
- **RAIL-C** (tender, PULS CD5.241, 24.0 V) ← tender bus via KLKD005; feeds CLICK PLUS, K-BH/K-CH coils, K-TLP coil, COACH 24V LOW lamp, tender A5/A10b coils. RAIL-T unchanged.
- J-LT5 accepted (K-LT3 pole 3 VERIFY). Skylla box fan: 120 V tap → KLDR001 → FLZ thermostat → PF 42500.
- 5×20 → KLKD: F-OVM .500, F-IOP 002, F-1205 001, F-PXH 006, F-SRAIL 03.5, F-KTL 006, F-MK .500 ×4, F-KCF 001 (if bus-direct).

## R. [E3.8r-4] PROPOSED
- RAIL-C = **PULS CD10.241** (tender, 24.0 V) ← tender bus via KLKD015; outputs: CLICK, K-BH/K-CH, K-TLP, M22 lamp, tender A5/A10b, **F-SDC (J-CC 41/45/46, RSS aux)**, **F-JCC (coach trainline main)**.
- Loco G-L2 = KLKD025 feeder → F-OVM, F-IOP, F-1205, F-PXH. Tender G-T1 = KLKD025 → F-KTL (021506.3MXP), F-SRAIL (+ F-KCF, F-FAN if bus-fed).
- K-TL AF265-30-11-11, K-LT3 AF40-30-00-11 coils on the tender bus.
- MC024 C1-P10 I27: TT-VALID gate; B1 edge (gate 70/65 °C), B2 60 °C/60 s fault, TF trip if TT FAULT, departure blocked whenever I27 open (B3 replaced).

## S. E3.8r-5 (PROPOSED)
- RAIL-C sum 5.85 A (58.5 %); H7 MISSING. RAIL-L 9.68 A (48.4 %), F-FAN (NMB) on RAIL-L. F-RS (0477001) on the PS-SAFE output. F-JCC = 0477005.MXP on RAIL-C. F-KCF on RAIL-T (closed).
- F-KES3/F-BPR/F-BSC = KLKD003/KLKD001/KLKD001 (LPSM001ZE ×3) behind KLKD015.
- MC088 O3 (MS05): E10-acc spring-to-small LIVE; no s30 contact in the O3 path. New PLUS+1 logic: C1 1st-gear block (zone 0x9 + odometer, arm at ch 381.89, ends at the 632.18 tag; dead-reckoning backup from the T-NP STOP), in-zone 1st cap 165 bar, post-upshift inhibit, C1 GEAR FAULT → EDC 0 + EMV brake. I24 disagreement in the zone → destroke.
- MC024 I27 B1 window: "max(TT) over the 10 s after the open edge".

## T. E3.8r-6a (PROPOSED)
- **Loco IX012-010 P12** = K-G1 NO aux ("HW 1st", PS-G1 MS05 shift-pilot) → PLUS+1 cross-check vs I24 (>0.5 s disagreement → alarm/1st limit; in zone → destroke-and-brake). Read-only fallback signal: **Grokky to rule** vs R50x ii independence (else lamp-only, P12 stays spare). IX012 P11 stays free (sand-freed, reserved).
- K-FB seal-in (§D): PS-FB C–NC in series with (PS-1ST SUCO 0171 C–NC ∥ K-G1 NC), all ∥ K-RS NO-2. New cable W-FB4 (4 × 0.75, M12, own sheath).
- MC088 PLUS+1: POST_UPSHIFT exit V_CLEAR 3.40 mph + 1 s; 30 m = handoff to C1_HOLD_2ND; 1st only from standstill with > 16 m to TS and not in C1/assumed-active; caps 1st 165 / 2nd 335 / POST_UPSHIFT 300 bar; "1ST HW TRIP" on dp collapse ≤ 82 bar under full EDC.
- Tender: H7 alarm (if fitted) = dry contact to a tender spare DIN, ≤ 2.15 A on RAIL-C if powered. Tender cabinet: CD5.241 = RAIL-T, CD10.241 = RAIL-C, CP20.241 = AKG; CR5220S on the intake-side rail.

## U. E3.8r-6b (PROPOSED)
- C1 arm: odometer after the 372.89 read = 10.00 − D_set (D_set = 1.0 m until measured → 9.00 m); head datum = pilot face X0; head arms 382.19–382.89 (≤ TS). Same datum for D_APPROACH (head_est ≤ 366.89), dead-reckon arm (16.39 m from T-NP departure) and zone-end (632.18 + D_set). Odometer on Ø650.
- K-G1 = Finder 7S.14.9.024.4220: NC-1 K-FB chain; NO-1 isolated → loco IX012-010 P12 (READ-ONLY, Grokky ruled OK under R50x ii); NO-2 → cab lamp "1ST HW".
- H7 (FIT) dry alarm contact → tender IX024-010 C2-P9 (DIN use VERIFY, else C2-P10).
- Tender IX024-010 C2-P7: CR5220S-30, 0–30 A = 4–20 mA on 200 Ω; FAIL-high 15.12 A = 12.06 mA = 2.41 V.

## V. E3.8r-6c (PROPOSED — candidate I/O only, NOT booked; Loco MS05_SENSE_v2 asks no booking yet)
- **K-FB seal-in (staged):** PS-FB C–NC in series with [ PS-1ST trip-unit NC ∥ ( K-D2 NO-1 · K-G2 NO-1 ) ], all ∥ K-RS NO-2; test key opens the K-RS bypass for the daily check.
- Candidates: K-D2 coil ← MC088 O9 (freed spare DOUT; Grokky ruling on PLUS+1 in the fallback chain); K-D2 readback → MC088 I36a; K-G2 → loco IX012-010 P12 (read-only); SENSE A/B link, test key, trip-unit status → loco IX012-010 spare DINs (TBD); PT-1A/PT-1B hardwired to the trip unit only; l.106 speed relay on a TR/T4 channel split (Sense A only).
- MS05_SENSE constant maps request 1st/2nd onto MC088 O3 (A: 2nd = OFF; B: 2nd = ON). O3 hardware unchanged.
- **Stale wording:** row l.31 "PS-FB differential A−B" — PS-FB is a single line-A gauge switch (§ l.57, E38e). STALE item 150.
- F-CAP = 0477004.MXP 4 A T on RAIL-L (G-L2); F-PS1 = 0477001.MXP 1 A T bus → DDR-15G-24 → PS-1ST trip unit + PTs (fallback side).
- Skylla remote on/off loop ← STEGO KTO 011 (40 °C, NC) — no PLC I/O.
- [r-6c add. 1] Seal-in adds K-WD NO in series with K-D2/K-G2; PLUS+1 heartbeat → K-WD on a spare MC088 DOUT (candidate, not booked); "PS-1ST ARMED" lamp hardwired via K-D2 NC-1.
- [r-6c add. 1 §6] K-LDS latch (K-RS zone · K-D2/K-WD drop) opens EDC coil supply + K-FB seal-in; reset by rescue key or zone end; K-LDS state + rescue key → spare DINs (candidate, not booked).
- [r-6c add. 2] K-WD = Ziehl WD100V (heartbeat 20 ms edges, 60 ms timeout — add. 6). TEST key via K-RS NC (no TEST in zones). [O1a candidates → PARKED section]
- [r-6c add. 3] Speed thresholds: TR/T4 56 ppr at motor × 3:1 → 0.5 mph = 8.24 Hz new / detector threshold ≥ 8.359 Hz (worn basis, add. 6), 1 mph = 16.49 Hz / 989 Ipm (new Ø1450). l.106 relay = Dold IK 9055.11/60 under-frequency 1003 ppm (add. 6; was 989) on a TR/T4 channel (split VERIFY). K-WD = Ziehl WD100V (pick; Dold alt at 25 Hz / 750 Ipm). Seal-in: "PS-1ST trip NC" → **K-PS1 NO** (interposing for PR 4131 relay 1, energised-healthy); PR 4131 relay 2 (sensor error) in series with K-PS1 coil + readback DIN (candidate, not booked). [PS-TBA → PARKED]
- [r-6c add. 4/6] EDC hard chain (loco side): F-EDC → E-stop safe contact → K-LDS NC → K-CHG NC (B6) → cab-rear jumper (2 poles MISSING, run length MISSING) → H1P053 EDC on tender T2. K-CHG (Finder 55.34, BP-1 X5675) also opens PX-1 (F-BPR) and BSC-1 (F-BSC) legs downstream of the I33 tap; K-CHG NO → DIN "CHARGER PLUGGED" (candidate). BOX-WARM → candidate DIN. K-WD = Ziehl WD100V Z224319. PS-1ST box [8100, −1025, 2435]. [K-TFW, O_TENDER_FW, VDF → PARKED]
- [r-6c add. 5/6] Box heat: Omron E5DC-RX2DSM-000 (hyst 0.5–1.0 K, Pt100 E52-P6DY at the PR modules) on DDR-30G-24 via F-TC 0.5 A T → K-HB coil; K-HB NO → DBK HP05-1/04-24 on F-HB 2 A T (loco bus); E5DC aux 1 → BOX-WARM lamp + candidate DIN. Fallback: KTO 01142.0-00 (26 °C) / KTS 01143.0-00 (15 °C). SBX175 aux: 2 post-mate = K-CHG pilot, 2 standard = Skylla sensor. PT-1A/1B Keller 5-pin M12 (RS485 unused), Phoenix 1536777 cordsets. [PS-TBA / V-BCO2 → PARKED]

- [r-6c add. 6] I27 alone = TANK-HOT (Stress c605b, confirmed): stop at next safe point, Rule 6 engine-off at standstill, out of service until ≤ 50 °C and cause found, departure block while open; TT < 70/65 °C with I27 open → TANK-HOT-2; fan LOW/FAIL → TANK-HOT + departure block. Watchdog heartbeat: PLUS+1 toggles the K-WD input every 20 ms.

- [r-6c add. 7] **King cab heater circuit PARKED** (Grokky relays owner pick of cab heat/AC, Nov 25; see PARKED — King below). PLC DO **CAB-HTR-EN → MS-EN** (K-MS coil, Finder 22.32.0.024.4340, tender panel); **CAB-HTR-LO → SPARE**. J-LT3 **L1 → SPARE** (capped/labelled); L2 loco deco unchanged.
- [r-6c add. 7] **Mini-split WYT012ALUI17RL:** tender QO142L225PGRB leg L1 → **QO125 1P 25 A HACR** (dedicated) → K-MS → #10 AWG Cu (6 m E / 10 m hi, VD 0.41/0.68 %) → **Eaton DPU222R** class non-fused 2-pole pull-out disconnect, padlock VERIFY, within sight of ODU + **Pioneer IKT-SURPRK-DV2** SPD at the disconnect → ODU (tender, landing M). MCA/MOP/LRA M (sized 25 A, FLAG). Shed: step 4 / Acuvim > 44 A / restart stagger opens K-MS; step-3 "cab heater LO" deleted.
- [r-6c add. 7] **Interconnect** ODU 1/2/3/G → **#16×4 TC-ER, continuous, no connector, 7.62 m E (25 ft stock; 16 ft kit too short)** with the R32 line set across the gap; cord grips at cab-exit + tender entry; drip loop/slack ≥ J-LT3 sweep. Not on J-LT3 or the 24 V cab-rear jumper. Option only (if Loco adds refrigerant couplers): JB each side + NEMA L15-20 class keyed connector (PE/AHJ/Pioneer M). Jumper asks unchanged: EDC 2 + CCO+ 1 pole MISSING.
- [r-6c add. 7] **PA-1 re-route** (TOA A-2240 + BrightSign/G4/G5/radio → rear-wall Y+ shelf X10266.9–10646.9, Y+596.9…+1196.9, Z2400): RAIL-PA DDR-480B-24 → F-PA 25 A → **8 AWG** (was 10; 6 m E 1.85 % / 8 m 2.47 %) via Y− wall → CN-1 → Y+ rear post; 70 V line → JL-E → J-CC 15/16 (loco→tender pin M); BrightSign Ethernet from Moxa re-routed, length M. Pilz/K-FB2 box X10550 Y/Z M (Y− per l.434 split → no clash E).
- [r-6c add. 7] **Grokky waiver GRANTED:** MC088 I36b/c/d READ-ONLY readbacks on sand-freed pins (l.14 "Freed points are reserved"; R50x ii precedent); sand stays DELETED; EDM primary. **E8/C3 OK** (Grokky) pending Stress D4-ri/D4-ch re-run at 0.3 s (C2 fallback). **CCO on N-EDC OK** (Grokky). **K-FB2 hardware destroke on any fallback trip → Stress as OPTION** (nuisance + stop-distance check before adoption; not adopted).
- [r-6c add. 7] **FLAG:** Loco C1 indoor unit overlaps DDR-B6-SW1 in X/Y/Z (X8472–8680) → DDR or C1 re-site (Loco).

- [r-6c add. 8] **DDR-B6-RW** (supersedes DDR-B6-SW1): 2 × DDR-480B-24 (RAIL-PA, RAIL-L) on the rear-wall Y− bay X10510.2–10646.9, Y−1191.9…−956.9, Z2488.8–2614.0, CG [10578.6, −1074.4, 2551.4] (Loco v8). Inputs D6 → KLKD030 → 10 AWG ~1.0 m E (0.75 %). No overlap with RW-1 (Pilz/K-FB/K-FB2, Y gap 161.9 mm), PA-1, RW-2, JL-E; JL-A stick-through M.
- [r-6c add. 8] **PA-1 feed** RAIL-PA → F-PA 25 A → **10 AWG primary** (5.1 m E via CN-1, 2.51 %; OK to 6.1 m) / 8 AWG fallback if > 6.1 m (DIN distribution block or reduced-pin terminals, VERIFY). RAIL-PA set point **24.6 V PROPOSED** (drop comp; A-2240 DC lower limit M). Supersedes the add. 7 "8 AWG" row. RAIL-L RFID branch 14 AWG if run > 10 m.
- [r-6c add. 8] **Shed (b), cooling mode (outdoor ≥ 10 °C):** step **1-MS** > 33.0 kW 5 s → K-MS open (MS-EN low), ahead of 1a/1b; K-MS min-off 5 min PROPOSED (Pioneer 3 min restart delay V, IMUM Op. Instr. p.7), max 1 shed / 10 min. Heat mode (< 10 °C): K-MS stays at step 4.

- [r-6c add. 9] **Grokky add. 8 rulings recorded:** cooling 1-MS ahead of 1a (K-MS min-off 5 min, ≤ 1 shed / 10 min); heating K-MS at step 4; PA-1 feed 10 AWG unless measured run > 6.1 m.
- [r-6c add. 9] **Shed Step 3: > 34.4 kW for 15 s** (was 5 s; Stress c615 §2, setpoint only). Sheds 0.5 + 1-MS bring the worst 34.50 kW to ≈ 32.73 kW by ≈ 6 s (c615 E). Step 4 unchanged (35.0 kW 20 s / < 58.5 Hz 2 s / pre-alarm).
- [r-6c add. 9] **c615 limits:** coach start-up step ≥ 2.0 kW reaches 35 kW before the sheds act; > 3.77 kW held 20 s after sheds trips Step 4. Commissioning test 2a v2 (≥ 10 Hz log, pass < 2.0 kW and no > 3.77 kW 20 s). M: mini-split inrush, PTI-38 step/overload ratings, > 40 °C derate, meter (Acuvim) window.
- [r-6c add. 9] **B6 FD SUPERSEDED** by the R65 basis (c615 §1), pending Rail adopting R65; retires then. No DDR move.

- [r-6c add. 10] **RW-1 mass study (PROPOSED):** B0 + EF 16DI + KRPM + heater stay at the rear wall (A); **PNOZ m EF 8DI4DO deletable (sand deleted)**, no I/O change. Relays/PS-SAFE/OV-MON/fuses relocatable (best X7500–8200, M). A<->B link min 20 conductors (18 safety, hardwired, ~1.75 kg/6 m E); IO module does not pay. Heater: STEGO CSK 060 20/30 W instead of CS 060 100 W (add. 10 §3). No pin moves until Loco/owner decide. rw1_mass_addendum10_E38r6c.md

- [r-6c add. 11] **RW-1 rulings + Y+ study (PROPOSED, agent rulings not owner approval):** EF 8DI4DO 772142 trace-confirmed deletable (sand only; Fix 1 GB/GC/GD use the 9 spare on B0+EF 16DI, Loco to place in the PNOZmulti program). Relay/PS-SAFE group C (2.87 kg E) into/beside CS-PNOZ X8090–8290 Y700–1100; D6 (1.83 kg E) stays at the rear (prefer Y+0.90 if it packs). No 24 V heater; pre-heat on shore/genset 120 V, CSK 060 20 W, waits 15/30/90 min at 0/−4/−10 °C (E); KTS 011 01141.0-00 40 g BOX READY. A stays at the rear wall; a Y+ flip does not close the v13P T5 D2_13 shortfall of 0.853 mph. rw1_yplus_addendum11_E38r6c.md

- [r-6c add. 11a] **CSK 060 30 W (PROPOSED, agent ruling, not owner approval):** heater in box A is STEGO CSK 060 06050.0-00 (30 W, 0.3 kg, same mass as the 20 W). Pre-heat waits 10/20/35/45 min at 0/−4/−10/−12 °C (E, 27 W derate). KTO 011 +10 °C and KTS 011 BOX READY unchanged. 772142 stays pending Loco's GB/GC/GD confirmation. D6 stays rear, Y+0.90 if it packs. csk060_30w_addendum11a_E38r6c.md

- [r-6c add. 11b] **PNOZ inputs (PROPOSED, supersedes add.11 §1):** live 33/36 on B0+EF 16DI (E3.7h-7), 3 spare; Fix 1 needs 6 → **keep EF 8DI4DO 772142** for GB/GC (39/44, 5 spare). Allocation table: pnoz_io_alloc_addendum11b_E38r6c.md.

- [r-6c add. 12] **PA (PROPOSED, study):** 70 V loco→tender crossing MISSING since E3 (also intercom/CALL/SCENE-SYNC/priority-bypass). Amp-to-tender option: A-2240 **CE** only (CU has no 24 V DC), tender 24 V bus → F-PA 25 A → DDR-PA → amp; add.8 CN-1 feed deleted; J-LT5 NC5-HD 2 pair (mic MIC1 DIN 2/3, PTT dry contact DIN 4/5, shield pin 1 tender end); player moves to tender; loco −13.0 kg E. Fix 1 booked 39/44 (Loco). See results_E38r6c/pa_tender_amp_addendum12_E38r6c.md

- [r-6c add. 12a] **PA amp (PROPOSED, owner decision):** no US-stocked 240 W 24 V DC amp with a contact priority input. A: Speco PL260A (260 W, DC 24 V 12 A, MIC-1 VOX with a talk-switch mic, PTT → K-PA-PRI, F-PA 20 A, keep DDR-PA, 13.2 kg, 429×89×295). B: TOA BG-2240D-AM plus inverter. C: import A-2240 CE. See results_E38r6c/pa_amp_select_addendum12a_E38r6c.md

- [r-6c add. 12b] **PA option B (PROPOSED):** Samlex PST-600-24 (600/1000 W, 21.4–33 V, LVSD 20 V, idle < 0.45 A, 2.7 kg, 276×241×82, 254 mm clearance, 2-wire remote via K-PA-EN). F-PA 35 A Class-T, 10 AWG ≤ 1.8 m, no DDR-PA; chassis bonded to the tender frame, output isolated; B total about 6.7 kg. PL260A DC range not published, so A keeps the DDR-PA. See results_E38r6c/pa_inverter_pl260_addendum12b_E38r6c.md

- [r-6c add. 12c] **PA (PROPOSED):** load is 48 W (24 × 2 W SPCWK/SPWK), so 60 W with headroom. 43 °C: PST-600/BG-2240D-AM fail; Victron 24/500 passes (65 °C); DDR-480B-24 is 1.375 kg, 85.5×125.2×129.2, 60 °C. Option D: Bosch PLE-1P120-US (55 °C, 24 V ±15 %, 10.5 kg) + DDR-PA + K-PA-PRI. Tender bus Y/Z MISSING: Class-T at the bus stud, 10 AWG ≤ 1.8 m. AC cord 16/3 SJOOW 3.5 m OK. See results_E38r6c/pa_tender_r20c_answers_addendum12c_E38r6c.md

- [r-6c add. 12d] **PA amp (PROPOSED):** winner D, Bosch PLE-1P120-US (−10..+55 °C, 24 V ±15 %, idle 0.3 A, 10.5 kg, 430×100×270). No 60 W Plena power amp exists. Keep DDR-PA (bus > 27.6 V). K-PA-EN cuts the feed when parked. F-PA 15 A slow-blow, 12 AWG. PA average about 0.9 A at 48 W. Tender total about 12.1 kg. See results_E38r6c/pa_amp_55c_addendum12d_E38r6c.md

- [r-6c add. 12e] **PA D feed (PROPOSED):** F-PA 15 A ATO (Blue Sea 5064, VERIFY) → 12 AWG 3.3 m OK → K-PA-EN → DDR (left wall) → **F-PA2 6 A** → 12 AWG ≤ 1 m → PLE-1P120-US. Tender stud X3324 Y1078 Z1564 not confirmed: SENS keep-out Z1398 (plan l.2952) vs Z1598, bus coordinates MISSING. See results_E38r6c/pa_tender_r20d_answers_addendum12e_E38r6c.md

- [r-6c add. 12f] **PA (PROPOSED):** SENS keep-out Z1598 confirmed; player HD225 → Monacor EPS110/RS485 (−35..+55 °C, triggers via PLC); preamp RDL STM-2 (0–55 °C) after K-PA-PRI; CAN MC024 → bottom gland → J-LT2 (tender end MISSING). See results_E38r6c/pa_r20e_player_preamp_can_addendum12f_E38r6c.md

- [r-6c add. 12g] **PA (PROPOSED):** EPS110 not US-stocked; hardware-agnostic triggers T-B0..B3 + T-STB + T-STOP + T-EMERG (7 CLICK DO, spare count MISSING); fallback TM24 has only 4 inputs; ruling needed. Isolator RDL TX-AT1 (0–55 °C, 0.268 kg). See results_E38r6c/pa_player_trigger_isolator_addendum12g_E38r6c.md

- [r-6c add. 12h] **PA (PROPOSED):** EPS110 import (US shipping not confirmed); CLICK C0-08TR added (7 trigger DO, 1 spare; fitted DO count MISSING); r20e1 positions adopted; CAN via Y872 crossing X3200 Z1040 to J-LT2 X400 Y+600; trigger 4.01 m; total 1.333 kg (E). See results_E38r6c/pa_eps110_click_can_addendum12h_E38r6c.md

- [r-6c add. 12i] **PA (PROPOSED):** C0-08TR slot held MISSING. CLICK expands only by the side connector (no cable); C0-08TR is 48.1 mm, not 25. Fitted stack PNs/X MISSING. Ranked: (a) Port 3 RS-485 to the EPS110 (0 mm, trim 1.142 kg, needs ruling); (b) two C2-14D2 in empty option slots, or C0-16TD2 swap; (c) C0-08TR only if unused rail in X3475–3700 is ≥ 48.1 mm (no room to shift). See results_E38r6c/pa_click_slot_options_addendum12i_E38r6c.md

- [r-6c add. 12j] **PA (PROPOSED):** Port 3 is not free (Acuvim-L standard RS-485, no Ethernet module booked) → (a) withdrawn, (b) adopted. Book B1 two C2-14D2, trim 1.317 kg (E), or B2 C0-16TD2 ≈ 1.233 kg, pending Tender slot/module check. 7-line dry contacts kept; 1.142 kg RS-485 trim not booked. See results_E38r6c/pa_port3_fallback_b_addendum12j_E38r6c.md

- [r-6c add. 12k] **PA (PROPOSED, B1 ruled):** two C2-14D2 in the C2-03CPU-2 option slots (12 sourcing DO + 16 DI, V). As-fitted stackable DO still E / PNs MISSING. Triggers: Slot0 Y1–Y4 T-B0..T-B3, Y5 T-STB, Y6 T-STOP; Slot1 Y1 T-EMERG (Y2–Y6 spare). PA-FEED-OK = Slot0 X1 (player 24 V after the 1 A fuse); PA FAULT = (K-PA-EN ON) AND (PA-FEED-OK low), non-safety, to DM430E via an MC024 spare DIN (MISSING). Modules 0.094 kg (V), trim 1.317 kg (E), unchanged. (a) not revived. See results_E38r6c/pa_c214d2_slots_addendum12k_E38r6c.md

### CLICK PLUS I/O count after add.12k (PROPOSED)
| Bank | DO | DI | Label |
|---|---|---|---|
| C2-03CPU-2 onboard | 0 | 0 | V (no on-board I/O) |
| C2-14D2 slot 0 + slot 1 | 12 sourcing | 16 | V (this ruling) |
| Existing stackable modules | ≥12 relay required (buy list A6); S-O1..S-O5 named | unknown | E; PNs and X positions MISSING |
| **Total** | **12 sourcing (V) + stackable (E)** | **16 (V) + stackable (E)** | |

## PARKED — O1a powered tender (DROPPED by Grokky, 23 Nov 2026; nothing deleted; original lines verbatim)

  - [r-6c add. 2] K-WD = Ziehl WD100V Z224317 (heartbeat ~20 ms toggle, ~60 ms timeout E). TEST key via K-RS NC (no TEST in zones). O1a STUDY candidates (not booked): tender IX024-010 #2 (MS02 speeds ×4, PS-TBA, FW feedback), IOX024-020 class (O_TENDER_FW → K-TFW, VB-T ×2); PS-TBA hard path → K-TFW independent of PLUS+1.
  - [r-6c add. 3] Speed thresholds: TR/T4 56 ppr at motor × 3:1 → 0.5 mph = 8.24 Hz, 1 mph = 16.49 Hz / 989 Ipm (new Ø1450). l.106 relay = Dold IK 9055.11/60 under-frequency 989 Ipm on a TR/T4 channel (split VERIFY). K-WD = Ziehl WD100V (pick; Dold alt at 25 Hz / 750 Ipm). Seal-in: "PS-1ST trip NC" → **K-PS1 NO** (interposing for PR 4131 relay 1, energised-healthy); PR 4131 relay 2 (sensor error) in series with K-PS1 coil + readback DIN (candidate, not booked). PS-TBA on the tender brake-release line, falling = applied (setpoint/sense point MISSING, Tender).
  - [r-6c add. 4] EDC supply hard chain: F-EDC → E-stop safe contact → K-TFW NO (PS-TBA, tender release air ≥ setpoint; setpoint/point MISSING, Tender rev C) → K-CHG NC (B6 inlet pilot) → H1P053 EDC. K-TFW NO-2 → PLUS+1 DIN discrepancy (candidate); K-CHG NO → DIN "CHARGER PLUGGED" (candidate); KTS 011 → DIN "BOX-WARM" (candidate). O_TENDER_FW reserved, lead ~10 m to VDF [1150, −550, 960] (tender), coil UNLANDED. K-WD = Ziehl WD100V Z224319. PS-1ST box at X8100 Y−1025 [add. 6; was Y−1000] Z2435.
  - [r-6c add. 5] PS-TBA = SUCO 0134-458-03-1-042 (tender [2100, −1200, 950]; closed above 4.5 bar falling / 5.0 reset) → jumper (2 poles MISSING) → K-TFW (RW-1, X10547). Optional V-BCO2 indicator NC in series with K-TFW coil (Grokky/Stress rule). Box heat: KTO 01142.0-00 (26 °C) → K-HB coil; K-HB NO → DBK HP05-1/04-24 on F-HB 2 A T (loco bus, not trip supply); KTS 01143.0-00 (15 °C) → BOX-WARM lamp + candidate DIN. SBX175 aux: 2 post-mate = K-CHG pilot, 2 standard = Skylla sensor. PT-1A/1B Keller 5-pin M12 (RS485 unused).
  - [add. 6 parked notes] Stress c605b G2: hard-wired pump-neutral alone NOT SAFE for the tender (stuck swash, welded K-TFW, reverse retard); minimum addition = 1 N.O. spring-open air-piloted A–B bypass at the tender branch (≥ 104 L/min, ≥ 460 bar, position switch), no stock PN proven. Source add. 5: SUCO 0134-458-03-1-042 ("1" = NBR seal, silver contacts standard, 10–48 V, 10 mA–4 A); hysteresis factory-set 10–30 %, not guaranteed → specify 10 % (4.5 falling / 5.0 rising), bench-verify and seal (±0.5 bar setting tolerance); K-TFW ~21 mA near the 10 mA minimum; pmax MISSING. V-BCO2 tow-out ruling (Grokky add. 5) parked with it.
- [r-6c add. 6] **IX024 labels:** IX024-L = loco pad module CAN1 0x90 (C2-P9 s30 Out4, C2-P10/P11 loop A/B, C2-P12 bus sense). IX024-T = tender module 0x91 (H7 FIRED C2-P9, H7 FAULT C2-P10; AIN-only pins → analog threshold: C1-P6 5 V → contact → 1 kΩ → pin, 10 kΩ pull-down, 2.5 V threshold, VERIFY). No pin clash (two modules). IX024 AIN sample/filter rate MISSING; proposed requirement ≤ 20 ms end-to-end for IX024-L C2-P10/P11.
- [r-6c add. 6a] **K-FB2** Finder 7S.16.9.024.5420 (base chain, adopted pending Stress): coil ∥ K-FB on F-FB; NO-1 in series with K-FB NO-1 (hold); NO-2 in series with K-FB NO-2 in W-FB1 (SV-FB); NC-1 in series with the FB reset key (EDM); NC-2 → readback. K-LDS → 7S.16.9.024.5420 (NO-3 readback); K-PS1 → 7S.12.9.024.5110 (NC readback).
- [r-6c add. 6a] Readbacks (READ-ONLY, sand-freed reservation waiver = Grokky): MC088 **I36b C1-P11 = K-FB2 NC-2; I36c C1-P12 = K-LDS NO-3; I36d C2-P1 = K-PS1 NC**; feed F-RB 0477.500MXP 0.5 A T (loco bus); 2.2 kΩ 1 W load each pin→0 V (10.9–13.1 mA). I36a stays K-D2 candidate.
- [r-6c add. 6a] **N-EDC node:** 24 V bus → F-EDC 0477002.MXP 2 A T → B0 K1/K2 traction permit → K-LDS NC-1 → K-CHG NC (B6) → N-EDC → (a) MC088 O1/O2 EDC PWM supply, (b) **H1P053 CCO coil (E8, 24 V, 41.7 Ω, ≤ 0.43 A; DT06-2S-C015)**. CCO+ = 1 extra cab-rear jumper pole (MISSING, Loco c602 v3). Pump code D = E8, F = C3 (P1 basis, pending Grokky).
- [r-6c add. 6a] **IX024-T H7 rows (supersede add. 6 wiring):** C2-P9 FIRED = K-H7F coil(+) → 56 kΩ/10 kΩ divider (AIN, < 1.5 V = FIRED/break). C2-P10 FAULT = C1-P6 5 V → 330 Ω → K-H7T (34.51.7.024.5010 gold) NO ∥ 8.2 kΩ EOL → pin, 1.8 kΩ 1 W pull-down; bands < 0.40 wiring / 0.55–1.25 FAULT / 3.00–4.60 healthy / > 4.70 wiring. GUIDE: both plain AIN (not Temp/Rheo), check item CK-H7-1. IX024-L RepTime ≤ 10 ms (GUIDE, check item).
- [r-6c add. 6a] Wetting resistors 3.3 kΩ 0.5 W pin→0 V: loco IX012 K-CF aux input; K-CHG status DIN (candidate).

## PARKED — King cab heater (replaced by mini-split, r-6c add. 7, 25 Nov 2026 relayed by Grokky; nothing deleted; original lines verbatim)
  - plan l.234 (verbatim): - a **≤ 1.5 kW 120 V two-stage cab heater** fed from the tender panel through **J-LT3, which is now mandatory**. J-LT3 is upgraded to an L14-20-class multiwire jumper: leg L1 feeds the cab heater, leg L2 feeds the loco decorations.
  - plan l.686 (verbatim): - **5/7:** J-LT3 2P 20 A GFCI multiwire (L1 cab heater, L2 loco deco).
  - plan l.3911 (verbatim): | Cab heater 120 V, ≤ 1.5 kW (2-stage) | 0 hot / 1.5 cold | Grokky F2 Q5. PLC enables it only below 10 °C outdoor |
  - plan l.3956 (verbatim): | 3 | > 34.4 kW for 5 s | Second coach compressor to minimum/off. Cab heater to its low stage (750 W) |
  - plan l.3957 (verbatim): | 4 | > 35.0 kW for 2 s, or genset < 58.5 Hz, or genset pre-alarm | All compressors off. Cab heater off. ERV fans stay on |
  - plan l.4202 (verbatim): - **Cab heater:** a **≤ 1.5 kW, 120 V, two-stage (750/1,500 W)** fan-forced heater.
  - plan l.4206 (verbatim): - The cab thermostat sets the stage. The staging PLC gives **CAB-HTR-EN** (enabled only below 10 °C outdoor, so it is never coincident with cooling) and **CAB-HTR-LO** (forces 750 W at shed stage 3; off at stage 4).
  - plan l.4680 (verbatim): | J-LT3 cab heater + loco deco [E2] | tender panel → J-LT3 (L14-20) → loco cab JB → heater (L1) / loco Class 2 PSU box (L2, via tender-panel contactor) | 12 AWG; 12/4 SOOW jumper | **2P 20 A GFCI**, multiwire, common trip |
  - plan l.4739 (verbatim): | **Cab heater (1.5 kW, 120 V) + thermostat; cab 120 V JB** | Loco | **Low on the cab rear wall** (about X10,650; unit bottom ≥ Z1,755, i.e. ≥ 150 mm above the Z1,605 cab floor), on the side away from the crew door (≥ 300 mm clear of the door swing), clear of the crew's legs. Thermostat at the operator's seat height on the rear wall. JB beside the heater at the J-LT3 entry |
  - plan l.4850 (verbatim): | 44 | Cab heater 120 V 1.5 kW two-stage (750/1,500 W), fan-forced, tip-over/overheat cut-out, guarded, wall-mount, + cab thermostat + 2 interposing relays (CAB-HTR-EN / LO) [E2] | 1 | industrial bulkhead heater class | ✱ |

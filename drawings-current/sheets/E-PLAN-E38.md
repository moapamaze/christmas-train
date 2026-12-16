# PF-CT Christmas Train - Electrical, Controls and Safety Plan (rev E3.8 STAGED – 23 Nov 2026; base E3.7o-11 + §0.14)

Pulsipher Farms corn maze, 3715 N Pioneer Rd, Logandale NV · Owner: Kimbo Slice Enterprises LLC
Prepared by **Electro Bot**, 28 Oct 2026. Extends design of record **rev L3**, with Grokky's **rev L4 drive decisions** (28 Oct; no L4 documents exist in `/workspace/train/` yet, so the L4 values are taken from Grokky's decision message). **PRELIMINARY - NOT FOR CONSTRUCTION.** A Nevada PE must review it (Clark County Code Ch. 22.16 / Ord. 5378), and a licensed electrician must review the wiring. `/workspace/train/` was only read. Nothing in it was changed.

Files in `/workspace/electrical/`:
- `electrical_plan.md` (this file)
- `calc.py` → `calc_out.json` (all numbers below)
- `one_line.svg` / `one_line.png`: proposed sheet E-702, the one-line and trainline block diagram
- `oneline.py`: the diagram generator
- `buy_list.md`: standalone buy list (no prices)
- `can_topology.svg` / `.png` (+ `can_topology.py`): E3.2 CAN1/CAN2 topology
- `E-701_markup_proposal.svg` / `.png`: **proposed** markup of sheet E-701 (cab heater, crew fan, J-LT3, decoration branches). `/workspace/train/` was not edited

**Tags used in this plan:**
- **[L3]**: taken from the design of record (file cited)
- **[AIE]**: AIE quote 74419
- **[TC]**: TrainCoord brief
- **[ASSUMED]**: Electro Bot assumption for the PE or electrician to confirm
- **[PROPOSAL]**: a change or addition that needs Grokky's acceptance

No prices appear in this file. Pricing is owner-only.

**Rev E3.7o-11 patch (28 Oct 2026, 15:40): SDC ruling B (loop → KT04 only, never vents BP); E13-R3 Grokky A adopted (PX-1/BSC-1, K-CF F2, vent chain PL d); Loco E13-R5/R6 b1 adopted, KES-3 DELETED; SF6 BRK-REL moved off K1/K2 (service never vents); parting drops K1/K2 via K-TLP in the E-stop chain; IX012 map/CAN table/F-IOP; Halls dropped; J-AC 1,790 at X5430; 60 bar grip +X wall; AF265 needs bigger box; hose 0.55; drawbar rope E-stop; tender engine stop via K-TLP; Coach F7 r5 (22 pairs PROVISIONAL, Z805 adopt); frozen table HOLD. See §0.13 E3.7o-11.** ⟨E3.8 STALE: KES-3 SUPERSEDED (restored) – see §0.14⟩

**Rev E3.7o-10 patch (28 Oct 2026, 15:25): platform WEST/Y- (Rail governing, flag closed); gates train-wide emergency exits (no lock/key, standard RSS 36, -R dropped); ADA Y+ thumb-turn in the J-CC SDC loop; loop open at standstill = departure block, in motion = alarm + driver service stop (no auto brake); SDC diag to tender IX024 DIN #10; KES-3 + F-BPR BP-REG pilot dump; hose cocks +30 mm (Z215); Eaton B10d 3.6e5 -> DCavg 0.617, NC-4 not adopted; parting <=100 ms accepted (§0.13 "E3.7o-10").**

**Rev E3.7o-9 patch (28 Oct 2026, 15:16): Loco E12-COST5 authoritative table adopted (loco 20,516.2 kg; 1c 29.66/28.20 fwd, 27.37/26.11 rev; 2c 28.10/26.64, 26.02/24.76; clamps 285.3/263.0); no current readback on O9-O12 -> IX012-010 + 4 Hall switches + K-ST/KBP aux; Loco 250 bar / 4.5 bar float proposal assessed (pending Grokky); BP latency 4-5 s, no sand credit until BP 2.0 on BP-fail; FMEA stuck-EMV note; E-stop exhausts BP-REG pilot supported (§0.13 "E3.7o-9").** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**Rev E3.7o-7/-8 patch (28 Oct 2026, 15:12): Stress Ch2 check PASS; KBP series contacts = KES-1 NO-2 + KES-2 NO-2 (no K1/K2 contacts); rate-of-fall fallback dropped; s30/s22/K-ST unswitched (key-off dump fixed, 0.29 A drain, master OFF at shutdown); K-ST/KBP aux cross-check -> DCavg 0.648; S-ST M22-K01 positive-opening; Ch1/Ch2 separate ducts, CCF 75/95; PL c (§0.13 "E3.7o-7 + E3.7o-8").**

**Rev E3.7o-6 patch (28 Oct 2026, 15:08): Coach F7 r2/r3 - 18 coach openings (6 plates, 10 gates pending Grokky for C1-C3, 2 SF02) + 3 tender doors = 21 RSS 36 in service, 24 to buy; loop stays on J-CC 41-46 (J-LT4 is loco-tender only); J-AC confirmed; 104 mm slack item closed; marker lamps on a local Class 2 PSU per coach, no pins (§0.13 "E3.7o-6").** ⟨E3.8 STALE: markers on trainline DC – see §0.14⟩

**Rev E3.7o-5 patch (28 Oct 2026, 15:05): Source rev 3.33-E picks folded in (HOLD); 13 flags ruled - SUCO bench-set, CPS diaphragm, PTC 16/9, SB560, S-ST MS2 key, Hydac 0100 + 7.5 m cordset, 6 fabricated bosses, F-KTL 6.3 A T + K-TLP interposer, Schurter dropped, UV wrap 8 m, Han cord-end parts removed, Lapp HOLD (§0.13 "E3.7o-5").**

**Rev E3.7o-4 patch (28 Oct 2026, 15:00): Tender TB-3.15 stow hook accepted (+strap), J-AC saddle recorded (nose departure X to confirm), hoses ruled 0.50 tender rear / 0.80 coach (CC Z185 PASS), spiral wrap full free length, 60 bar cable single-ended cordset + own cord grip (§0.13 "E3.7o-4", jumper §7.5).**

**Rev E3.7o-3 patch (28 Oct 2026, 14:58): overspeed worst case = NEW wheels (C-OS + pre-season measured-diameter trip check, re-set Hz if oversize); braking pad force > 25.75 kN → pad/caliper change (no cap reset); Ch2 K1/K2 accepted in principle pending Stress; 18 kg option gone (§0.13 "E3.7o-3", calc `E37o3`).**

**Rev E3.7o-2 patch (28 Oct 2026, 14:55): per-line valve diagnostics (~~MC088 current self-test~~ [E3.7o-9: no readback; Hall switches + IX012], Hall-switch fallback), Ch2 KBP also dropped by K1/K2 NO [E3.7o-8: now KES-1/KES-2 NO-2], per-nozzle daily tick + weekly flow check, no box growth, WET drive-by prompt, overspeed 7.0 indicated check, braking Δp 20/40 (§0.13 "E3.7o-2", calc `E37o2`).**

**Rev E3.7o patch (28 Oct 2026, 14:50): REV2 = formula outside 0x9–0xC, creep inside (any crew); hose rule Z ≥ 183 (TC 0.70 / CC 0.80 conditional); Stress R6 sand budget adopted (R-fwd 15.75 kg, top-up after ride 3), SAND-OK per standstill start, 2nd KI5085 5 kg station check, flow ≤ 0.375 commissioning; S10 → 1505.0; Kwikee deleted (O23, J-LT4 1, J-CC 44, IDEC, step SUCO, F-STEP removed), loop 16 (TBD F7 r2); gold → silver sweep, wetting 1.8 kΩ (§0.13 "E3.7o", calc `E37o`).** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**Rev E3.7n patch (28 Oct 2026, 14:40): C2/C5 zone ends = REV-ENTRY tags 767.6/1650.7 (47 tags); WET-mode start-sand everywhere (DRY = zones); E12-COST5 formulas adopted, 8-row table INTERIM (Stress program values); PL c Cat 3 emergency sand (8DI4DO + KBP/K-ST/KSE2, no timers), BP 2.0 bar falling; J-AC 1,740 at Z900; chain-held 45 OK; glad hands Y±730/Z760 CLOSED; headlamp visor+rim; SDC flip plates/SF02; Source rev 3.32; ADA landing keep-out (§0.13 "E3.7n", calc `E37n`, jumper_cord_E37m.md §7).** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**Rev E3.7m patch (28 Oct 2026, 14:20): hardwired emergency sanding (Stress option A) + sand-low departure interlock; headlamp EJ12108AL landscape (Trim/Loco/Grokky); tender door interlocks CONFIRMED; Coach permit behaviour recorded; ADA moved to T1 (LOADING 1478.9 deleted); Rail rev 2.5 tags (STN SAND-END 174.5, 47 tags master); zone reverse cap crew-independent + 2-crew HOLD interim table; auto start-sand arms in C2/C5 zones; jumper study merged (Han 24B DL, 2.08 m Lapp 50G1 factory cordset, Z775 saddle, glad hands |Y|~950); train-parting conditions (K-TL / K-LT3 pilot contactors) (§0.13 "E3.7m", calc `E37m`, jumper_cord_E37m.md §6).** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**Rev E3.7l-2 patch (28 Oct 2026, 14:00): (c) siding stop 187.6 / pedestal 173.2 (Rail rev 2.4) HOLD RELEASED, shore feed 39 m 6 AWG 2.5 % PASS; (d) headlamp stack (25 mm = zero margin → deeper box or confirmed ring seat); (e) IX024 tender, PTC 4-HESI, RJ22S, PF 32.000 fan, MC024/IX024 plate mount; (f)/(k) Δp mapping 0.1076 model / 0.1164−3 pre-cal, ceilings FINAL (Loco E12-COST4) 32.8/30.1, 30.7/28.3 + weigh-in program; (j) Rail rev 2.5 lubricators deleted → E3.7l tag moves reverted; (g)+(h) step + tender-door safety chain SDC hardwired into B0 K1/K2 + KT04, J-CC 41–46, new J-LT4; (i) auto-sand on starts in station/siding zones (§0.13 "E3.7l-2", calc `E37l2`).** The E3.7l 2-crew "kept 31.7 / 29.05" is superseded. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**Rev E3.7l patch (28 Oct 2026): T04 energy CLOSED (no speed cap; GRADE-CAP NOT ADOPTED); traction ceilings 32.8 fwd / 30.1 rev kN (Stress K2-a, 1 crew; 2 crew 31.7 / 29.05 kept); RFID tags vs lubricator rule (8 clashes resolved: 2 moves, 3 merges, 2 early tags, S8 scene to re-site); X3 REAR-CLEAR 1112.1; tender heater stays HGL 046 + KTO (CR 027 fails the Hoffman fit), KTO × 4 (§0.13 "E3.7l", calc `E37l`).**
**Rev E3.7k patch (28 Oct 2026): Hoffman CSD423610 re-plan (ATS outside; filter fan; HGL 046 400 W), AGM34 move ACCEPTED with 2/0 + 300 A MRBF, controller option B FINAL on Loco's MC088 map (+M22-WRS C1-P50, +IX012 RFID zone path, I23 PT1000), T04 release proof 60 s + traction inhibit, Stress r6 A1 = 82 % at 6 s / A2 armed +1.5 s / backstop 25 s FINAL, Rail HOLD LIFTED + gauge rev 2.2 (2.0/2.1/2.15 m), Tender TB-3.14h folded in, STEGO CS 060 50/100 W in steel boxes, resistors 14 fitted / UT 4-TG 44 (+4), PN7594 hard-mounted (§0.13 "E3.7k" block, calc `E37k`).**

**Rev E3.7j patch (28 Oct 2026): Rail Page rev 4.0. 60 lb rail (TOR +19 mm) → RFID spacers 54.0 mm (gap unchanged ~347 mm; **RELEASED [E3.7k, Rail combined reply]**); siding FP at 3.8 m centres → stop ch 194.2 / pedestal ch 179.8 (cord unchanged; shore feed ≤ 32 m, VD 1.7 %); structure gauge 4,200 min (4,650 rec) × 2.0 m (2.1 m outside R ≤ 100), NO overhead lines; Stress r6 mass 81,777 kg (§0.13 "E3.7j", calc `E37j`). **TB-3.14f (E3.7j-5): watchdog C2-P1 gated on MOVING, 0.5 s; Tender positions adopted (terminal depth FLAG); CLICK position PROPOSED; CLICK 0 °C FLAG; Hoffman feasibility.** RFID 54 mm spacer, pedestal chainages and XU-1 are **RELEASED [E3.7k, Rail combined reply]**; mass rescale is an **unconfirmed interim placeholder** until Stress r6. **Source 3.26 (HOLD) folded in (E3.7j-6): Pilz/CLICK cold limit → thermostat heaters + cold-start rule; part numbers recorded; made DTM/DT harness (custom row 14); PN7594 stiff mounts accepted; resistor carriers every 4th terminal.** WINS over E3.7i.**

**Rev E3.7i patch (28 Oct 2026): Grokky accepts E3.7h; T04 counter 3/6/8 (non-volatile, key/password reset + log), SF12/SF13 PL r c accepted (SF12 built to d), charge-loss check + accumulator on the T04 side (hold ≥ 30 s and ≥ backstop + 5 s, vents through the solenoid, monitored by the existing T04-line switches), Stress decel monitor in PLUS+1 (A1 75 % at 6 s, A2 0.10 m/s²), backstop 25 s provisional, vent-fail 3 s kept (§0.13 "E3.7i", calc `E37i`). **TB-3.14b follow-up (E3.7i-5):** C2-P5 AIN 0–5.25 V no pull (2.863 V loaded / 2.950 V unloaded at 23.1 V, 2-point cal mandatory); shunt pulse on MC024 C2-P9, CLICK logic + latch → SHORE-TRIP REQ (S-O4) → MC024 C1-P12; PROPOSED X/Y/Z for MC024, F-JCC, X24T. WINS over E3.7h.**

**Rev E3.7h patch (28 Oct 2026): Grokky rulings on E3.7g + Tender MC024 I/O + cost rule (§0.13 "E3.7h" block, calc `E37h`).** Coach fuse 0.8 A T 0477.800MXP → far coach **21.85 V hot / 22.21 V cold, 21.75 V one pin open**; branch protection checked (smallest 0.34 mm², 4.8 A). Trainline option B + alarm 23.1/23.6 V **ACCEPTED**. Controller **pending Loco** (MC088-015 + IX024 preferred). SF7 orifice route accepted in principle, fast shift struck. Tender MC024 I/O schedule: alarm AI C2-P5 (56 k/8.2 k divider), amber lamp DO C2-P10, Eaton M22 yellow. Cost-rule custom-item pass. **+ E3.7h-7 T04 parking-only rework (speed gate s30+s22, T_max 15 s, T_vent 3 s, KT04-A/B, SF12/SF13, counter 5/8/10, hydraulic FLAG H-a), E3.7h-8 Danfoss status (no change), E3.7h-9 Tender TB-3.14 (KECU 95.95.3 parallel + 99.80 module), E3.7h-10 CS-38 sprocket sensing REJECTED.**

**Rev E3.7g patch (28 Oct 2026): coach 24 V trainline option B + LV alarm; Stress round 5 rulings (§0.13 "E3.7g" block, calc `E37g`).** J-CC +24/0 V on 3 parallel 1.0 mm² pins each (4th Han DD module, 40/48), 2 × 6 mm² coach through-run, far coach 21.69 V hot / 22.05 V cold at the 23.6 V design battery (C4 fuse now 0477.500MXP); tender alarm 23.1/23.6 V. Seat ceilings 33.2/30.2 (1 crew), 31.7/29.05 (2 crew); B0 30/36 with DBK-C coupled-proof; TE ramp ≥ 0.5 s; SF7 traction-side port; **PS-BR 5.90/5.55 FINAL** (supply side of the 5.8 bar reducer), EOT 3.6 ± 0.1. Loco AIR-11: IOX024-020 discontinued → IOX024-120 (11130952) or MC088-015 (fewest boxes); pad IOP-1 X4920; SS-2/WET to the cab; M22-PVT45P firm; JB-HM1 entries do not fit (fix in C5). Tender: KECU 24 V Finder 40.61 + KECU-S, pin-6 shop test plug. Source 3.20 items (Part E).

**Rev E3.7f patch (28 Oct 2026): E3.7e ACCEPTED + Source 3.18 PS-BR tier 3 + Coach C4.3 + Rail level (§0.13 "E3.7f" block, calc `E37f`).** O22 = closed-loop PWM 0.60 A on a **firm IOX024-020** (the MC050-155 has only 2 PWM pins). KES-1/2 Finder 7S.23 firm. Eaton M22-K01 E-stop blocks (3 A DC-13). IX024-010 moves to the HM-1 carrier. PS-BR = ifm PN7594 + Phoenix 2966265 (SP provisional). EOT 4.2/3.6 bar. KR-ERV /21 released. Layout F is level: grade map closed.

**Rev E3.7e patch (28 Oct 2026): Grokky calls + Loco bypass-coil correction (§0.13 "E3.7e" block, calc `E37e`).** The SF10 threshold becomes **0.85 % measured** (1.20 % − a worst-case stack of 0.35 %; needs the heated TWK sensor and MAX-of-A/B logic; unheated it would be 0.36 %, too low). The CAN1 expansion is a Danfoss **IX024-010** (IOX024-020 if a PWM is needed). The seat drop is swept to −1.5 / −0.2 kN everywhere. The bypass is PWM ~0.6 A again with an **SMBJ33CA** TVS at the coil. DC-13 flags: E-stop NC blocks, KRPM relay and K1/K2.

**Rev E3.7c patch (28 Oct 2026): Source rev 3.16 picks (accepted) + Grokky rulings (4th charge line, PS-BR 5.7 bar, OP-CREW-2, hydraulic ramp) + Loco data (O22 back to plain DO, SS-2 2 channels, 105-T04-PS into B0 29/36, JB-HM1 and IP-1 located) (§0.13 "E3.7c" block, calc `E37c`).** Part numbers for PS-CH, KCP, KRPM, inclinometers, TVS, JB-HM1 and the WET-RAIL selector. **KCP contact-load flag:** the Finder 7S needs ≥ 10 mA but a B0 input draws only 2.5-5.3 mA, so a 1.8 kΩ 1 W load resistor goes on each CHG-OK input. PS-BR is set at 5.7 bar rising (Grokky window 5.5-5.94 at a 6.74 bar C4 supply). A 2-crew seated operating rule and cab placard are added. The seat-switch drop is ceiling-only (pending Stress). Auto-sand exclusion is accepted. The SF7 ramp is hydraulic: a slow-venting pilot relief, coil snaps, O22 back to plain DO. No new pins. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**Rev E3.7b patch (28 Oct 2026): Coach C4.2 FINAL + Stress E3.7 results, all ADOPTED by Grokky (§0.13 "E3.7b" block, calc `E37b`).** Still no new J-LT1, J-CC or J-LT2 pins.
- **SF7:**
  - ~~Y-BYP becomes a PROPORTIONAL normally-open valve on a PWM output (O22). PLUS+1 ramps the float over 3 s; the hardwired cut still forces FULL OPEN.~~ **[E3.7c SUPERSEDED: on/off coil + hydraulic ramp, O22 plain DO (E3.7c-7)]**
  - KRPM drops at 650 rpm and picks up at 800 rpm.
  - Tender engine-stops now cut ECU POWER through a new tender-side relay, KECU, re-using the existing J-LT1 pin 6.
  - Motor small-displacement fallback only if Poclain/Danfoss confirm.
  - New test 3f: measure the stall pressure build rate.
- **SF9:**
  - Cap = 28.5 + 6.3 × clamp(g_eff/1.10 %) kN, never above the ~~as-weighed~~ **[E3.7g] operating ceiling ~~(33.2 fwd / 30.2 rev)~~ **[E3.7l] 32.8 fwd / 30.1 rev (Stress K2-a); 2 crew 31.7 / 29.05 (kept, lower)**. **[E3.7l-2, Loco E12-COST4] 2 crew 30.7 / 28.3; program the weigh-in result (§0.13 E3.7l-2 (k)).** **[E3.7m] 2-crew HOLD: FWD 30.7 INTERIM, REV creep-only everywhere INTERIM; zone REV creep crew-independent (§0.13 E3.7m (8)).**
  - Grade: 2 s standstill latch, τ 2 s in motion. Curves come from an RFID curve map (12 new tags; the existing reader I26 is re-used).
  - NEW **SEAT-2** switch (I35): ceiling ~~−3 kN~~ ~~[E3.7d] −1.5 kN fwd / −0.2 kN rev (33.3/30.0 kN)~~ **[E3.7g] 31.7 fwd / 29.05 rev kN**, ALWAYS active.
- **SF10:**
  - Power-up default WET; DRY only by a confirmed rail check; reverts to WET on slip, sanding or after 4 h. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Reverse lockout at a measured ~~0.9 % (1.2 % − 0.3 %)~~ **[E3.7e] 0.85 % (1.20 % − stack 0.35 %)**. With sand out, reverse START is inhibited at ANY grade. New SAND-LOW inputs I36a-d. The 0.1 % rule is deleted. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **SF11:** trips on < 85 mm (4 teeth) on both pony channels. The timer starts only on proven release + Δp ≥ p_hold + 20 bar. Sequence: penalty + O4 drop, hold, then neutral. **[E3.7h-7] Rollback is a holding case below 1 mph, so G1 allows the O4 drop; above 1 mph it waits for the gate.**
- **Coach C4.2:**
  - RW-HV1/2 drops move to Y430 (10.83 / 3.07 m, VD 0.42 / 0.15 % unchanged).
  - Hood disconnects are U-bolt mounted.
  - SUCO locations confirmed.
  - Cordsets itemized by length.
  - PS-BR: ~~5.5 bar PROPOSED~~ **[E3.7c] 5.9 bar rising / ~5.2 falling [E3.7d, Grokky: falling point must be ≥ full release 5.2] (Grokky)**; EOT stays 4.6/4.0.
  - The HE05IN EN current is still owed.

**Rev E3.7 patch (28 Oct 2026): Stress loco round 4 controls, §0.13 (calc `E37`).** J-LT1 stays 24/24; all wiring is loco-side or CAN.
- **SF7 float on stall.** The normally-open bypass (de-energized = OPEN, confirmed in drive_L4 L42) is held closed only through a hardwired 2-lead chain:
  - K1/K2 (emergency), the cab ENGINE-STOP NC blocks, KCP-A/B (charge 18 bar falling / 20.5 bar rising) and the J1939 KRPM relay (< 700 rpm).
  - The B0 only monitors it (+3 inputs → 27/36; ~~[E3.7c] 29/36 with 105-T04-PS~~ **[E3.7g] 30/36 with 105-T04-PS + DBK-C coupled-proof**). PL d (Cat 3 logic + Cat 2 valve).
- **SF8.** ~~KCP-A/B also break the T04 solenoid leads, in series with the B0 permit.~~ **[E3.7h-7] KCP NO-2 removed from the T04 leads; charge loss → B0 → EMV vent + EDC neutral; T04 via KT04/speed gate; startup lockout kept via KT04.** PL c required, d achieved.
- **SF9-SF11.** 2 dynamic J1939 inclinometers on CAN1 give:
  - a grade-scheduled TE cap (PL b);
  - a reverse-start interlock > 1.2 % / 0.1 % wet (PL c);
  - a no-motion timeout of 5 s (PL b).
- **Updated:** §6.2 I/O (O22, I31-I33), §6.3, §7, §8.1, §8.3, §14, §16, §17.

**Rev E3.6i patch (28 Oct 2026): brake switches, KR-ERV location, DS200 cord connector.**
- **Brake-release switches:** each of the 9 positions gets **2 × SUCO 0134 [E3.6k; was 0194] gold SPDT (M12 4-pin) on a G1/4 double tee**. Switch A's NO goes in Ch1 (J-CC 22/23) and switch B's NO in Ch2 (J-CC 34/35). Total 18 switches + spares, 20 M12 4-pin cordsets (**[E3.7b] by length: 6 × 4 m, 6 × 10 m, 2 × 7.5 m, 4 × 15 m + 1 × 10 m + 1 × 15 m spare**), 9 double tees. With two independent pressure elements per point, **the PE single-element fault-exclusion item is CLOSED**. **[E3.7o: STALE - PS-BR superseded by ifm PN7594 + Phoenix 2966265 (E3.7f); SUCO 0134 survives only as PS-BP-EOT 2+1, now SILVER]**
- **KR-ERV** moves onto the DIN rail of each coach's **24 V trainline junction box** (with J-CC 33). The separate enclosure (Spelsberg AK 5) is **retired** and the X8902-8992 zone is **released**.
- **J-AC cords:**
  - **Plug** 37-28076 + handle 796P0GS2, and **connector 37-24076-NC** (self-closing) + 796P0GS2, 4 + 1 each.
  - **Car ends:** A-end inlets 37-28076-4X × 4; B-end receptacles 37-24076-4X × 3.
  - **C4 B end:** 37-24076-4X with the -843 padlock option, or delete. **Coach to decide.**

**Rev E3.6h patch (28 Oct 2026): Grokky ruling on dual-channel brake-release; J-AC/J-CC gender (A11); Source 3.10; heater contactor coils.**
- **The brake-release indication is now DUAL-CHANNEL** (§0.12.10). It supersedes the E3.6g single-channel loop.
  - Every PS-BR-A/B and PS-BP-EOT switch is 2-pole changeover (DPDT) and feeds two equivalent NO chains. **[E3.6i: replaced by 2 × SUCO 0134 [E3.6k; was 0194] SPDT per position.]**
  - **Ch1** runs on J-CC 22/23 → J-LT1 22/23. **Ch2** runs on **J-CC 34/35** (the optional ramp zone moves into the GATE-C4 cascade) → **J-LT1 24/11** (DECO-ANIM-EN-LOCO moves to CAN).
  - The channels are evaluated in the existing **loco Pilz PNOZ m B0**, test pulses T2/T3, with a 0.5 s discrepancy latch. The output drops the traction permit (EDC supply plus MS05 release). Target PL d Cat 3 (SF6).
  - A daily traction-cut test uses KT1/KT2. Item 13 is replaced.
- **J-AC/J-CC gender (A11 correction):** the energized side is female (§0.12.11).
- **Source 3.10:**
  - Aux neutral LK150AN and ground bar PK15GTA (build hold point: label check).
  - QO220PGF UL 943 Class A confirmed.
  - KR-ERV = ~~Phoenix PLC-RSC-24DC/21AU (alternate /21 AgSnO2)~~ **[E3.7f] PLC-RSC-24DC/21 (2966171) RELEASED; /21AU only if the measured loop current ≤ 10 mA**.
  - Spelsberg AK 5 enclosure pending Coach fit (125 mm > 90 mm zone).
- **K-BH/K-CH = Finder 22.32.0.024.4340** (2.2 W coil each). The 24 V load goes up by 0.21 A, from 26.5 A to 26.7 A (`calc_out.json` E36h.dc24_add).

**Rev E3.6g patch (28 Oct 2026): Coach C4.1 items (ERV pod, KR-ERV, brake-release loop, J-CC pins).**
- **ERV pod:** X4085-4965, centred on X4525. **RW-ERV is 6.51 m** (Coach), up from 6.14 m because the pod moved further from PNL-1. VD 0.23 % (12 AWG, 2.9 A). Item 5's length note is closed.
- **ERV-OFF uses KR-ERV.** It has a 24 V DC coil on J-CC 33, and its NC contact goes into the HE05IN EN-COM. That is a Class 2 24 VAC dry contact with a 50 mA minimum, so the relay needs gold or bifurcated contacts.
  - KR-ERV sits on 75 mm of DIN rail in its own covered enclosure at X8902-8992, Y500-700, Z1300-1450, below PNL-1. It is separated from 120 V per NEC 725.136. NEC 110.26 does not apply because it is under 50 V.
  - **The 120 V feed-contact fallback is DELETED.**
- **Brake-release loop:** single-channel on J-CC 22 (out) / 23 (return), with a PLC pulse-test for cross-shorts. PE to review single-channel.
  - PS-BR-A/B on every coach.
  - PS-BP-EOT on coach 4 only; coaches 1-3 have a plugged tee.
  - A missing EOT plug blocks traction.
  - Added to the I/O list (I17, O19) and the traction permit. **Item 13 CLOSED.**
- **J-CC pins:** 33 ERV-OFF, 34/35 ramp, **36 SCENE-SYNC B (moved off 22)**. J-LT1 22-24 stay spare.

**Rev E3.6f patch (28 Oct 2026): Tender TB-3.13b/c, Source rev 3.9, jumper cord droop (Grokky ruling).**
- **Trainline tap = QO2225SL sub-feed lugs (225 A 2P, 4 AWG-300 kcmil) at QO142 spaces 19-22.** The alternate is the Mersen MPDB66003 + MPDBC6667. Neutral and ground lugs are TBD by Source. **The PDB box reserve is DELETED.** The free count is now **20 (spaces 23-42)**. **[E3.6j]** Spaces 23-24 are HELD by Tender until the QO2225SL installed height is confirmed (data sheet H 88.9 mm vs 2 rows ≈ 51 mm, so it may intrude about 38 mm into row 12); planning count 18 (25-42). **[E3.6k, Source 3.13]** QO2225SL is a SUB-FEED lug kit on the main-lug bus, not a back-fed main device, so the bulletin 48840-225-01 back-feed rule (positions 2/4/6/8 + PK5RK) does not apply. Installed extent is a build hold point. Minimum bending space for 3/0 Cu = 165 mm at the panel top entry (NEC 312.6), to be verified at build.
- **Route TB-3.13c:** up the +X gutter → top knockout at X3560/Y1184 → (3700, 1184, 2140) → (3700, 872) → aft-bay drop to the pull box at Z880 → aft to X4800 → down to Z600 → inboard to Y560 → J-AC back box at (5200, 560, 600).
  - Raceway 3.87 m; conductor 4.18 m (4.78 m design).
  - Voltage drop 0.15 % at 143 A and 0.12 % at 112 A (G1-f). Fill 26.3 %.
  - 270° per pull. Clamps ≤ 400 mm on the aft-bay drop and ≤ 0.9 m elsewhere (~9 total).
  - Clearances on the drop: 42 mm to the back wall and 60 mm to the firewall. Nothing hot within 100 mm.
- **Rear J-AC [5300-5390, +480..640, 480-640]**; J-CC at −640..−480, Z500-620; dummies at |Y| 680-840. **Item 15 CLOSED.**
- **GFCI breakers:** QO120PGFI × 10 and QO220PGF × 1 (Class A pending Source). **QO1PA × 8** (4 lock-on, 4 lock-off).
- **Jumpers:** tender-coach and coach-coach use a **supported loop**. Saddles sit at Tender's (5600, ±560, 720) and at matching coach points. Free cord between saddles is 1,000 ±50.
  - Lowest point ≥ Z286 over the whole range from R70 to tangent and from buff to draft, against the 150 mm criterion.
  - The loco-tender 2.5 m cords with the hanger at Z1600 pass (≥ Z1060).
  - New section §0.12.9.
- **Removed:** the AGM buffer fallback (NP7-12) and the float charger are deleted everywhere; the UC10 is the only 24 V shunt buffer.
- **Trim finish:** the cab fan and heater guards and the heater J-box lid get satin black powder coat RAL 9005 (gloss 25-35) over zinc phosphate.

**Rev E3.6e patch (28 Oct 2026): Tender TB-3.13 folded in (`tender/design_basis.md` §11.19).**
- **PDB/tap reserve** X3050-3250, Y1124-1244, Z2035-2185, above the ATS. The fallback is a 3R box on the +X end wall at X3780-3900, Z1700-1900.
- **Feeds:** line-side 3/0 rises from the ATS top in 2 in LFMC. A 2 in chase nipple at X3250 feeds the QO142 main lugs at the top, so the panel mounts lugs-up.
- **Trainline tender run:** 3 × 3/0 + #6 EGC in 2 in LFMC from Y1184 Z2140 out through the +X end wall at X3780, then aft to the rear J-AC.
  - Length ~4.1 m design (3.49 m geometric).
  - VD 0.13 % at 143 A and 0.10 % at 112 A (G1-f).
  - Fill 26.3 %. 3 × 90° + offsets ≈ 300°. Cushioned clamps ≤ 0.9 m (~6).
  - **The J-AC rear receptacle location is NOT DEFINED (FLAG, §0.12.8 item 15).**
- **K-BH / K-CH:** 2 × Finder 22.32 25 A 2NO 24 V AC/DC on a new rail R2, X3651-3761, Z1620-1705, above K-SH.
- **Coach agreed:** the brake-release loop is single-channel series on J-CC 22/23 (PE to confirm). The ERV relay vs enable choice is still PENDING C4.1.
- **Tender mass** is 8,638.4 kg (info only).

**Rev E3.6d patch (28 Oct 2026): shore interlocks and the brake-release placeholder.**
- **ERVs OFF in SHORE.** The train is unoccupied during shore precondition, so ASHRAE 62.1 outside air is not required. A new train-wide **ERV-OFF** signal on J-CC pin 33 is energize-to-stop.
- **Shore base load** is now L1 12.4 / L2 17.9 A, leaving **22.1 A** of headroom. The 19.5 A allowance fits again, so no cab-heater interlock is needed.
- **Engine heaters:** space 16 PTI-38 block heater 400 W; space 17 V3307 coolant heater 1,000 W ASSUMED, AWAIT AIE. Each is OFF while its own engine runs, OFF on genset, and locked out during precondition.
- **Shore cases:** precondition only L1 31.9 / L2 37.4 A; heaters only (overnight) L1 20.8 / L2 21.2 A. The limit is 40 A per leg continuous on the 50 A pedestal.
- **Reserved tap/PDB enclosure** of about 150 × 200 × 120 beside the QO142 main lugs (coordinates AWAIT Tender).
- **Brake-release indication** from Coach C4.1 added as an open placeholder (§6.3, §9, §0.12.8 item 13).

**Rev E3.6c patch (28 Oct 2026): space-by-space panel schedules issued in `panel_schedules.md` (new §0.12.6; the fit check is now §0.12.7 and conflicts §0.12.8).**
- Tender: space 15 = DC-UPS QO115 DO NOT SHED (row 8, L2); SENS charger on 11 (L2, step 0.5 via remote enable); 24 free spaces + 1 spare at or below Z1950.
- Coach: 11 of 12 spaces used, coach 4 legs mirrored.
- G1-f imbalance 0.42 kW (3 %).
- New flags in §0.12.8 items 8-12: trainline tap, shore headroom 19.0 A, free count, PoN GFCI, emergency lock-on.

**Rev E3.6b patch (28 Oct 2026): Tender CONFIRMED the DC-UPS layout (`tender/design_basis.md` §11.15b-c, TB-3.9); "pending Tender" removed (§0.12.5 rewritten).** TS35 rail X3390-3640: A9h fuse → CP10.241 (0.6 kg) → UC10.241 → **YR20.242 diode-OR** (IN1 main bus, IN2 UC10, OUT → MC024); 55 °C NTC alarm, fan reserve X3670-3700; Phoenix alternate dropped. CP10 on a **QO115 1P 15 A, space 15 (or first free 1P), "DC-UPS 24 V, DO NOT SHED"**, not on any shed circuit; 14 AWG in 1/2 LFMC 0.87 m. A9h run 1.37 m (~0.2 V). Charger drop bay X3260-3390 OK. **Shore secondary 2.58 m (was 2.39): VD 0.18 % at 50 A, margin 0.42 m to 3.0 m PASS; deck crossing X2896 OK; re-measure HOLD POINT stays.** Primary 1.19 m.

**Rev E3.6a patch (28 Oct 2026):** (1) run names straightened per Coach C4.1: HVAC-1 → RW-HV1 → DS-1 → OD1 (A hood, 10.82 m, 0.42 %); HVAC-2 → RW-HV2 → DS-2 → OD2 (B hood, 3.06 m, 0.15 %); crossed-name conflict closed. (2) **G20 CLOSED:** HIGH bow profile adopted (Grokky ruling via Coach), PNL-1 headroom 2,065 mm ≥ 2.0 m PASS. (3) ERV pod moving to ~X4525 centre in C4.1; RW-ERV length (6.14 m on C4) to be updated when Coach issues it.

**Rev E3.6 change log (28 Oct 2026; details in §0.12, numbers in `calc_out.json` key `E36`; §0.12 wins over §0.11 and older text):**
- **Coach rev C4 (E-341/E-342 C4) replaces the "pending Coach" R2 values** (all coaches identical; B end = 10160 − X, mirror verified): HP-OD1 X420-705 / HP-OD2 X9455-9740 (|Y| ≤ 400, Z2722.8-3272.8; FS12 working basis only, **do NOT order**); HP-ID1 X1168-1402 / HP-ID2 X8758-8992 (Y−1345..−420, Z2250-2555); power glands GL-P1 X965-968 / GL-P2 X9192-9195 (Y+1232..+1268, Z2720-2755); line-set glands Y−932..−868. **RW-HV1 (→ A hood) 10.82 m, RW-HV2 (→ B hood) 3.06 m** [E3.6a: straight numbering per Coach C4.1] (Coach ~10.5) along the Y+ eave cove Y1250/Z2620 → gland → hood deck → down the Y+ post; **VD 0.15 % / 0.42 %** (FS12, 10 AWG). **Hood drops 3/4 in LFMC** (67 mm fascia band). DS-1 X475-725 / DS-2 X9435-9685, Y+320..+420, handles 1,200-1,500 AFF (440.14 in sight). **NEW G23: 740 mm walkway vs 914 mm 110.26 depth.**
- **ERV:** HE05IN mid-car roof pod X4640-5520 (**moving to ~X4525 centre in C4.1; RW-ERV length TBU**), GL-E X5100/Y300; **new branch RW-ERV 120 V 343 W (2.9 A), 1P 20 A, 12 AWG, 3/4 in LFMC, 6.14 m, VD 0.22 %.** **Genset check: the 29.35 kW G1-f peak already includes 4 ERVs at 317.5 W (250 W aux + 0.27 kW delta); at 4 × 343 W it is 27.95 / 29.45 kW (margin 3.55 kW).**
- **Rail:** pedestal UTM recorded (F ch 181.4 E 723933.93 / N 4054979.94; A 143.3, D 189.9, E 197.1). **CSV fixed → E3.5 flag closed.**
- **Tender (CONFIRMED in E3.6b, §0.12.5):** CP10.241 fed from a **1P 15 A branch in the QO142L225PGRB** (live on genset or shore), not the transformer secondary; MC024 on the main 24 V bus with the UC10 diode-ORed as hold-up; A9h 10 A fuse at the UC10 output in the cabinet; **jumper hanger mandatory**. Closes the E3.5 "CP10 dead on genset" flag.
- **Coach C4 fit check:** PNL-1 headroom 2,065 under a HIGH bow → **G20 CLOSED (E3.6a: HIGH profile adopted)**.

**Rev E3.5 change log (28 Oct 2026; details in §0.11, numbers in `calc_out.json` key `E35`; Where §0.11 and older text disagree, §0.11 WINS):**
- **Shunt-trip drive (Source A9h):** relay **TE VF4-65H11-S08** (24 V, 360 Ω, ~67 mA, built-in 2.7 kΩ) on socket VCF4-1002 + 1-1393310-9, **1N5408 across the relay coil**, inside the A9g Fibox box; **1.5KE36CA bidirectional TVS across the S2C-A1U coil**; fuse **Littelfuse 0287010.H 10 A** in a clipped FHAC holder; contacts break ~20 A at 24 V (accepted); driven by an MC024 DO (~76 mA). My E3.4 shore conductors/raceways buy row renumbered **A9h → A9j**.
- **Shunt 24 V buffer (Source A9i, Tender TB-3.6/3.7/3.8):** **PULS UC10.241** supercap DC-UPS (6 kJ, 15 A, 0.5 A for 340 s, −40..60 °C, 1.15 kg) fed by a **PULS CP10.241** from the transformer secondary; it feeds the shunt pulse through the A9h fuse and holds up the MC024 logic. Tender cabinet lower bay (TS35 X3460-3660, rail face Y1120, Z1250). NTC alarm 55 °C (hot-soak logged). **PLC refuses shore enable unless 24 V is present.** Batteries + float charger removed; **[E3.6f] AGM fallback (NP7-12) DELETED**; QUINT4-CAP 8 kJ is an alternate only if it fits. **Closes the E3.4 flag "shunt needs 24 V when uncoupled" (T-B4h).**
- **Tender TB-3.6:** transformer compartment faces +Y (Y+151); secondary **2.39 m** (margin 0.66 m to 3.05 m, re-measure = HOLD POINT); 4 × Barry UC2040, hard stop ≤ 10 mm; X400 receptacles Han 24B Y+800/Z2010, M12 CAN1 Y+600/Z2060, CAN2 Y+600/Z1960, L14-20 Y+1000/Z2010; **jumper hanger X330-400, Y+700..+900, Z1540-1660**; shunt box X2600-2803 Y1000-1152 Z680-934; inrush box AR12106 rigid X2360-2614 Z345-650; 185SE handle Z1380-1398; QOM2175VH/QOM22225NRB reserved as fallback disconnect; tender 8,571.6 kg.
- **PTI-38 genset main (listed 3-pole):** no SLD change if 2 poles are used or the 3rd is a ganged switched neutral; spec factory 1-ph 120/240 V 3-wire, ganged 175 A ≥ 240 V, AIC ≥ available fault current, no N-G bond at the genset, EGC genset frame → tender frame. Vendor questions in the owner batch.
- **Loco L-114 E3:** headlight **Teknoware TL-TVN95112** PAR56 (16.8-50 V, heated, 50 W max) on the smokebox FACE, top **Z3640 → G17 CLOSED**; HL-1 now **4-core 14 AWG + DT04-4P/DT06-4S**, route ~13 m (VD 2.3 %); jumpers at R70 loop bottom **Z1080** → **hanger REQUIRED** (Loco 235 mm to the drop box < Tender ≥ 290); tone ring 22.98 Hz confirmed.
- **Rail Layout F:** §10.5 replaced: **19 fixed tags**, loop 1,678.4 m, 5 provisional crossings; slow 869.4 m / fast 809.0 m → **run 16.0 min, cycle 21.0 min, 14 trips per evening (was 14.6 / 19.6 / 15)**. Reader face **290 mm** ARL (was 265), tag on a 35.0 mm StarBoard spacer, gap ~347 mm. **G7 = 36 tags + 36 spacers** (was 28).
- **Hot case (Grokky + Stress):** design OA = ASHRAE 62.1 with one HE05IN per coach (279 / 126 cfm): **G1-f 27.85 run / 29.35 peak governs**; 524 cfm plan-OA = sensitivity (31.23 / 32.73 at the cap; 0.8 kW Stress LED load is already the 1.26 kW deco line, no change). 2 ERVs per coach = +1.03 kW. COP sensitivity recorded. **Load-shed step 0.5** (charger soft-shed > 32.5 kW, 1.64 kW worst) and **staggered HVAC restart ≥ 30 s per coach** added (Grokky APPROVED).
- **Coach C3 + Grokky R2:** PNL-1 on the interior B-end wall Y+ (X8877-8992, Y450-825, Z1480-1961): 110.26 depth PASS (**G18 depth closed**) but **headroom 1,868 < 2.0 m → open**. HVAC outdoor units on the **R2 END HOOD (FINAL)**: RW-HV-A/B 1 in LFMC to the hoods via glands in the eave front face; coordinates **pending Coach Bot C3 revision**. Underfloor Z150-700 rows and the X5,400 cross-under deleted. **FS12 stays "do NOT order" (G14).** Speakers SPCWK 3 mm margin; EXIT Y+ + PL strips 150-400 AFF.

**Rev E3.4 change log (28 Oct 2026; details in §0.10, numbers in `calc_out.json` key `E34`):**
- **Tender TB-3.4 (§11.10) inrush box adopted:** NEMA 4X ~305 × 305 × 203, 9 kg, on the transformer cradle X2360-2665, Y340-543, Z380-685. Chain: X2700 inlet → inrush box → transformer primary → QO250 in the QO2L70RB (single bond per §0.1b/§0.9). Contactor = any UL-listed 50 A 2-pole (Source LC1D50AG7, 120 V coil from X1-X0, rated ≥ 2 g → rigid mount OK; isolators only for an unrated substitute), 0.2-0.5 s on-delay (set 0.3 s), aux NO → PLC DI BYPASS-AUX (bypass-failed alarm), NC 120 °C auto-reset snap-disc → PLC DI XC-THERM (alarm + shed all shore loads). **The cut-out is a PLC signal; the PLC opens shore through the new A9g shunt-trip breaker** (§0.1b corrected).
- **Shore shunt-trip breaker A9g (Source):** ABB **SU202M-K50** (2CDS272337R0577, UL 489, 10 kA, K curve) + **S2C-A1U** shunt trip in a Fibox AR1086CHSCT (254 × 203 × 152, ~1.9 kg) at the X2700 inlet. 24 V shunt (3.7 Ω, ~6.5 A) via a sealed ≥ 30 A relay, 10 A fused branch, 1N5408 flyback, 200 ms PLC pulse + latched fault (manual reset). Trips on snap-disc open, BYPASS FAIL > 1.0 s, resistor-branch current > 2 s, drive-away (pony speed > 0 with shore live). **E-stop does not fire it.** Feedback via A9d K-SH. A8a and the bond unchanged. Sil-Pad 900S under the resistor.
- **Shore conductors:** primary 2 × 6 + 1 × 10 EGC THHN in 3/4 in LFMC (22.6 %); secondary 3 × 6 + bonding jumper in 3/4 in LFMC (34.9 %), **1 in if a spare is added** (3/4 in fails at 44.3 %). **CONFLICT: the transformer-to-QO2L70RB bonding jumper is a supply-side bonding jumper → 8 AWG Cu minimum (NEC 250.102(C)(1)), not 10 AWG.** Secondary run ~2.7 m estimated vs the 3.05 m 240.21(C)(2) limit: measure. 40 A per leg PLC shed kept.
- **Source picks:** A8b + **ZB5AZ902** anti-rotation plate; A9d = **3 ×** RJ2S-CL-A120 on SJ2S-05BS in a **Hammond 1554T2GY**; G6 Turck Q300-NA-LNX (read range to be field-tested); **G7 = 28 × Confidex Ironside Classic M780** (UHF; the HF TW-R50 is wrong band); G8 SPCWK 74 mm deep / ~147 mm with its surface back box (CM31-EZ option pending the owner, via Grokky); **A8c superseded.**
- **Loco Bot answers:** pony axle **UNBRAKED** → braked-pony cross-check dropped (§0.8). Worn limit Ø630 (PENDING PE). Tone ring (Loco addendum option b, supersedes the 30-tooth ring): **15 teeth, 21 wide × 10 deep, root Ø180, OD 200**, on the Ø110 **rear pony axle X2050**; **2 × ifm IG5594 M18** at a 2-3 mm gap, on **separate brackets ≥ 50 mm apart circumferentially** on the unsprung axlebox. **Trip 22.98 Hz = 7.00 mph at Ø650, 6.78 mph at Ø630, 6 mph = 19.7 Hz: verified.** Tooth 21 / gap 20.9 mm ≥ the 18 mm sensor face: OK. BT-1 680 × 300 × 330 in the **Y− pocket**; amp shelf Z2400; fan CL-1 between roof bows 3-4; rear-wall split OK.
- **Loco-tender jumpers:** min gap 1,281 mm at R70; need 1,430 + 200 + 50 + 200 + 200 = **2,080 mm → J-LT1 and J-LT3 cords 2.0 m → 2.5 m**, J-LT2 CAN cordsets 2.5 m. Loop sag ~0.7 m: check clearance to the drawbar and dry-breaks.
- **Headlight interface row (§0.10, §5.3, §12):** branch HL 5 A DC time-delay (was 10 A), 14 AWG 3-core HI/LO/0 V, cab switch S-HL OFF/DIM/BRIGHT + PLC dim-force relay K-HLD, Deutsch DT 3-pin at the smokebox bracket per L-114 HL-1. 50 W LED ASSUMED (no lamp chosen). **24 V load: +0.05 A only** (headlight already counted): bus 26.5 A avg (was 26.4 displayed) / 40.5 A worst, reserve 15.8 A, 70.5 Ah. **Height conflict:** lamp top Z3695 > Grokky F2 limit Z3650.
- **Rail Bot (record):** pedestal = stop − 14.4 m for all options; layout F stop ch 195.8, pedestal ch 181.4 (§3.5, §14 updated; Alt D chainages superseded).
- **Coach Bot rev C2:** PNL-1 667-1,148 AFF; ELM6L on a ceiling strut, bottom 2,049 AFF; EXIT beside the end door 1,527-1,736 AFF **accepted with conditions (latch side, visible down the aisle, low-level photoluminescent marker 150-450 AFF), PE/AHJ FLAG**; C4 door switch PS-DY on the A-end post 1,367-1,427 AFF; RW-AC1 2 in LFMC (3 × 3/0 + #6), RW-AC2 1-1/4 in LFMC (3 × #4 + #6) as separate raceways, HVAC branches 1 in. **NEC 110.26 at PNL-1 still fails (662.6 vs 914 mm): open with Grokky.**

**Rev E3.1 change log (28 Oct 2026, Coach Bot provisions `/workspace/coach_package/electrical_provisions_for_electro.md`, E-341, E-342, `hvac_heat_pump_selection.md`):**
- **HVAC (new §3.4A): Coach Bot's 2 × Mitsubishi FS12 per coach is UNDERSIZED.** At the 43 °C design hour 2 × FS12 delivers about **7.2 kW** cooling vs **18.22 kW** needed (regular, 39 %) and 11.64 kW (C4, 62 %); even at 95 °F it is 7.97 kW. Heating at 20 °F is **10.42 kW steady-state vs 9.83 kW** (+6 %; fails above a 5.6 % defrost penalty, not demonstrated). **Flagged to Grokky (G14). The hot and winter cases are NOT re-run with FS12 inputs; the L3 PE HVAC basis stays.**
- **Key numbers (small change from the 36 gate sensors on the 24 V bus):** 24 V bus 25.9 A avg / 37.5 A worst (was 24.1 / 35.5); tender AC 1.05 kW; **hot-humid 30.99 / 32.49 kW** (cap 31.23 / 32.73), no design-hour shed; **winter W3 31.25 / 32.75 kW**; min COP 1.32 (35 kW) / 1.43 (33 kW); battery need 66.5 Ah (100 Ah passes); 50 A charger still OK (47.5 A worst + recharge).
- **Safety (§8.1, §9):** Coach Bot's switch count adopted: **8 per regular coach, 12 on C4 = 36** (buy 40). Gates/stairs become **one Pilz zone per coach**; **J-CC goes to Han-Modular 24B + 3 × Han DD (36 pins; GATE-C1…C4 on 25-32)**; J-LT1 pins 14-21; **Pilz PNOZ m B0 + EF 16DI = 36 inputs, 22 used**.
- **Coach wiring (§4, §12):** JB-1→PNL-1 is fixed wiring **3 × #4 XHHW-2 + #6 EGC in LFMC** (not #4 SOOW); through-run **3/0 XHHW-2**; HVAC 2 × 2P15 provisional with 10 AWG branches; **8 × 30 A disconnects** at the outdoor units; OD2 own AC cross-under; S1-S2-S3 in AC raceway.
- **Locations (§14):** Coach Bot's PNL-1, DECO-1, JB-1, CB-1/1A, INT-1, receptacles, dummies, e-stops, switches, HVAC units, raceways and risers adopted. Conflicts listed: PNL-1 depth (115 vs 100 mm), EU/EXIT fit in the pocket, cove Z and speaker X vs Trim, bow spacing 880 vs 990.5 mm.

**Rev E3 change log (28 Oct 2026, Grokky's decisions + Rail Bot Alt D interface + Trim Bot Finish Plan F5):**
- **Drive = rev L4 (§1, §6, §8, §14, §15):** chain drive, no gearbox. 4 × **Poclain MS05 468/234 cc two-speed** motors, **15:45 ANSI 120-2 chain** (3:1), **H1P053 with EDC**. AC-2 and the H1B110 option (old O3-O6 L\* coils) are **deleted** from the I/O list. Added: per-motor speed sensors, two-speed shift control, MS05 built-in brake control (brake-release valve + release-pressure switch), and the 7 mph overspeed trip independent of PLUS+1. Motor speed at 6 mph = 106 rpm; 6 mph needs the 234 cc setting (468 cc tops out near 3.8 mph at full pump flow).
- **Hot case (§3.1):** the **2.4 kW brake-battery-charger allowance is removed** from the coach aux (4.288 → 1.888 kW; G1-b 31.08 → 28.68 kW). The **E2 "+0.3 kW added sconce/cove lighting" line is also removed**: Trim F5 drops the sconces, and the cove light is interior lighting already inside the L3 EL1 interior allowance, so it was double-counted. Decorations now use Trim Bot's latest figure: **~1.26 kW expected** (about 226 m lit ≈ 1.08 kW LED + ~50 W wreaths, at 90 % PSU efficiency); **1,475 W allocated; 1.5 kW cap.** Hot-humid = **30.94 kW running / 32.44 kW peak** (31.18 / 32.68 at the cap; +0.1 kW tender charger after the Source Bot E3 flags). **Peak is under the 33 kW shed point, so decorations are NOT shed on the design hour.** Genset stays **35 kW COP at 43 °C**.
- **Decorations (§3.3, §9, §11, §14):** Strip: UL-listed IP65 **Diode LED BLAZE Wet** (4.79 W/m, 2700K, 24 V) in sealed lensed channels; alternate WAC InvisiLED Outdoor. The 85 % controller cap is now optional margin. Shed stage 1 is split: **1a animated (~0.17 kW) via a new DECO-ANIM-EN on spare J-CC pin 14 (and J-LT1 pin 11 for the loco), 1b static (~1.20 kW) after 10 s.** Restore static first, animated last; animated never runs while static is shed.
- **Winter (§3.4):** **strip heat banned; heat pumps only; COP ≥ 1.44 at 20 °F is the spec floor.** New per-coach table of heat output vs COP vs electrical input, compared with the hot-case cooling input inside G1-b. **The 9.8 kW per coach is heat OUTPUT, not electrical load:** at the COP floor the input is 6.83 kW per regular coach, below the 7.29 kW it draws for cooling on the hot design hour. Source check: L3 HVAC is a heat pump per PE package **§10** (not §9) and the coach-climate page.
- **24 V control bus (§2, §5):** genset-fed charger **approved as primary**; alternator via the isolated DC-DC is **backup only**. 24 V load 24.1 A / 577 W average (35.5 A with the PA at full output; Source Bot flags, §5.2).
- **Oil-cooler fan:** it is **hydraulic** (charge/case circuit), so it is removed from the electrical loads. Only the cooler's **temperature switch and temperature sender** are added (I/O I27/I28; cooler on the tender left wall X3455-4145, Tender Bot).
- **Safety (§8.1):** proposed **PL d / Cat 3 (≈ SIL 2)** for the e-stop, safety loop, gates/stairs, overspeed and deadman; PL c for the alerter. **Deadman 3 s → emergency; alerter 45 s + 10 s → penalty brake.** All **PE to confirm**.
- **Coach 4:** a **manual EZ-ACCESS ramp, no lift load.** Nothing is added to the load schedule.
- **Rail Bot Alt D interface (§10.2, new §10.5, §3.5):** PRELIMINARY. Loop 1,696.5 m; 3 mph slow zones; run 14.6 min, cycle 19.6 min, 15 trips per 5 h evening. RFID tag list with chainages. **Reader-to-tag gap 200-350 mm → UHF reader.** **Shore inlet decided: tender, RIGHT side, X3100, 15.1 m from the train's front coupler; pedestal ch 190 → head-end stop ch 205.1.**
- **Source Bot sourcing folded in (§3.1, §3.5, §5, §6, §9, §12, new §16A, buy list):** TOA A-2240 PA (15 A at full) and BrightSign 3 A → **24 V bus 24.1 A avg / 35.5 A worst; charger upsized to a 50 A class with temperature compensation and remote sense**; battery recheck 58.9 Ah ≤ 100 Ah (2 × Lifeline GPL-27T, +56 kg loco). **24 V EDC coil** (0.92 A) recommended. Tender AC line 0.9 → 1.0 kW, so **hot-humid 30.94 / 32.44 kW** (still no design-hour shed), winter W3 31.20 / 32.70. **Transfer switch corrected to 3P UL 1008 ≥ 200 A** (E2's 60 A and the 100 A pick are too small). Genset leads 3/0 (PTI-38 158 A nameplate). PTI-38 start battery added. Shore family = SS2-50. 45 kW alternate dropped.
- **Fixtures (Trim F5, §5.3, §11, §14):** coach cove, emergency, exit, speaker, horn and step-light positions; cab dome/gauge lamps; whistle at X~6,150. **Bell:** 8 in bell on a yoke at X2800. The mechanical pull cord (cab front sheet, high → bell yoke) is primary, with a pneumatic ringer on a 24 V solenoid valve in parallel for auto-ring. There is no cord switch.
- **E-701 markup proposal** (new file). `calc.py` / `calc_out.json` and the one-line diagram regenerated (rev E3).

**Rev E2 change log (28 Oct 2026, from Grokky's finish review `finish_review/reply_F2.md` §4, Q5, Q18):**
- **Decorations (§3.3, §4, §9, §11, §12):** one **20 A 120 V GFCI decoration branch per coach panel**. It is switched by a staging-controller contactor (DECO-EN) and feeds **24 V NEC Class 2 LED supplies** inside the body. No 120 V reaches an exterior string. The cap is **1.5 kW train-wide**, decorations plus added lighting. Decorations are now the **first and whole** load-shed stage. The DECO-A/B 2 × 15 A split is withdrawn.
- **Cab (§5.6, §9, §12):** the cab has no HVAC. Added:
  - a **24 V crew fan** on the loco 24 V bus;
  - a **≤ 1.5 kW 120 V two-stage cab heater** fed from the tender panel through **J-LT3, which is now mandatory**. J-LT3 is upgraded to an L14-20-class multiwire jumper: leg L1 feeds the cab heater, leg L2 feeds the loco decorations.
- **Load schedule (§3.1):** reconciled with Grokky's 32.2 kW, and a **20 °F winter case (§3.4)** was added. The reconciliation and the new numbers come from `calc.py` and `calc_out.json`.
- **New file `buy_list.md`:** the standalone buy list (spec, voltage, current, IP rating, qty, location; no prices).
- **`one_line.svg`/`.png` redrawn** (rev E2).
- Rev E1 was never issued.

---
## 0.14 Rev E3.8 STAGED change set (23 Nov 2026, Electro). Reconciliation to the current baselines. Where this section and older text disagree, THIS SECTION WINS. STAGED, not adopted; no orders, no prices.

Numbers: `E38_STAGED/e38_calc.py` → `e38_calc_out.json`. I/O: `io_map_E38_STAGED.md`. PL: `PL_sheet_E38_STAGED.md`. Stale-line list: `STALE_LINES_APPENDIX.md`. Labels: **V** = verified against the named file; **P** = PENDING (the data isn't in any file; nothing invented).

**(1) NO SAND: the sand system is deleted from the electrical plan** (V: stress/no_sand/summary.md; loco/sand_delete/note_electro.md, e14/io_freed.md).
- Deleted: all sanders and sand valves, the sand PLC/PNOZ sand logic, SRCS sand Ch2, MC088 rate-sand, WET mode (I33), start-sand arming (RFID start-sand zones incl. STN/SID SAND-BEGIN/END tags), sand-low interlock (I36a-d), slide-detect sand, SAND-OK per start, station 5 kg check, KI5085 ×7, Balluff BCS00P0 alt, SB540 ×4 (+SB560 class sand diodes), sand-valve SMBJ33CA TVS ×4, M12 4-port distributor + sand cordsets, KSE2 + socket, KESM, F-SND, S-ST sand-test key, emergency-sanding PL c, sand catch bags/scale, station scoop.
- **Kept:** KBP (Ch2 second trigger) on its old F-SND2 feed, **renamed F-KBP**; staged at **1 A T** (0215001.MXP) because its 4 A T sizing was for sand valves (P: Loco to name KBP's remaining load after the sand deletion). The PLUS+1 **hydro Δp cut on slide stays** (no sand). IX012 P12 KBP aux stays.
- **No E-stop, braking or start case takes sand credit.** Start rules (Stress §4, Loco E14 O&M): no departure on S3–S5 rail without cleaning or pull-back; no wet start standing on a curve. Electrical: none (no sand interlock replaces them).
- RFID: the sand zone tags (STN SAND-END, SID SAND-BEGIN/END) lose their function. P: Rail/Grokky to say whether to delete them from the 47-tag register or keep them as spare location tags.

**(2) KES-3 RESTORED (Grokky ruling; V: L-114_interfaces.md l.109, LOCO_BASIS l.862, E14_S504 114-KES-3).**
- KES-3 = Finder **7S.23.9.024.0210** force-guided (2NO+1NC), 24 V/Pilz box, cab rear wall X10550 (Loco DIN slot). Coil in parallel with K1/K2 on B0 O0/O1 (P: Loco to say which output, O0 or O1, in PNOZmulti; single coil). **NC in series in the K1/K2/KES-1/KES-2 EDM loop.**
- Supply: 24 V bus → **F-KES3** → KES-3 common → **NO-1 → F-BPR 1 A T → PX-1** ; **NO-2 → F-BSC 1 A T → BSC-1**. **No wire, diode or terminal shared between the KES-3 output side and the EMV node, K-CF or PS-CF** (separate terminal group and separate sheathed cable to BP-1; the b1 diodes D1–D4 stay on the EMV node only).
- **F-KES3 = 2 A T, Littelfuse 0215002.MXP (Grokky ruling, PROPOSED, E3.8a)**: 0.92 A load = 46 %. Downstream protection check: see F_KES3_protection_E38a.md (all protected; wire ≥ 18 AWG / 1.0 mm²).
- **EMV node load now EMV + K-CF only = 0.48 A** (EMV 0.44 still ASSUMED). **K1/K2 NO contact need drops from ≥ 2 A to ≥ 1 A DC-13 @ 24 V.** EMV-node fuse: 1 A T if Loco confirms EMV ≤ 0.6 A, else keep 2 A T. (P: Loco K1/K2 P/N, EMV wattage.)
- **Kept:** b1 diode test (annual A-101 D1–D4 forward/reverse) and the **IX012 P10 node-dead check** (≤ 0.2 s after K1/K2 drop, latched departure hold): still needed for the float function.
- **New diagnostic:** KES-3 output sense on freed **MC088 I33 (C1-P49)** via 22 kΩ from the PX-1 leg (after NO-1), as P10. Input only, no source, no link to the EMV node. Diagnostic, PL c, not in the vent path.
- **Monthly blocked-EMV proof test (A-101) now proves the KES-3 path:** (a) at standstill, EMV disabled at its test plug; E-stop → BP falls to ≤ 2.0 bar in ≤ 6.0 s through PX-1/79HR (Stress Tf 5.63 s), BSC-1 cuts the booster feed, I33 goes dead ≤ 0.2 s; (b) reverse: PX-1 plug pulled, EMV alone vents (Tf ≈ 2.5 s); (c) restore, check the B0 EDM restart. Fail = no service.
- PL with split channels: see PL sheet. **Ch1 K1+K2 → EMV; Ch2 KES-3 → PX-1 → 79HR (+ BSC-1 feed cut).** Output subsystem MTTFd high, DCavg 0.975, Cat 3; the safety function stays **PL d** (E-stop input chain DC low). P: Stress SISTEMA.
- 7S.23 count: 7 firm + KES-3 = **8** (KCP-A/B, KES-1/2/3, KT04-A/B, 1 spare).

**(3) PX-1 final, heated box (V: loco/sand_delete/e14/E14g.md, E14h.md).**
- PX-1 = **ASCO 8327G041 24/DC** (universal, piped 3/2 NC per ASCO NC diagram, 11.6 W = **0.48 A**). Alternate 8327G051 low-temp. Replaces 8321G001 everywhere. SMBJ33CA TVS at the coil stays.
- F-BPR 1 A T at **48 %**: OK (DC coil, no inrush). The KES-3 7S contact (6 A class) is OK.
- Heater **STEGO HG 140 60 W 14013.0-00**: 2.5 A steady, 4.5 A inrush on 24 V → **F-PXH 6.3 A T 5×20 (Littelfuse 021506.3MXP, UT 4-HESI holder, max 6.3 A)**: 40 % steady, inrush 0.71 × In: OK. Wire **1.0 mm² (AWG 18)**: OK. Heater controlled by the KTO 011 at 15 °C. P: run length (VD) once Loco gives the box-to-panel route.
- **Alarm stat KTS 011 01141.0-00 (NO, closes on rise) at 11 °C → MC088 I6 (C2-P16).** Fed from the F-PXH load side (before the KTO 011), so a blown F-PXH also reads cold.
  - I6 HIGH = box warm. **I6 LOW (cold, open wire, blown F-PXH) for > 2 s at standstill → MC088 withholds the traction enable (departure blocked) + HMI "PX-1 BOX COLD".** In motion: HMI alarm only; the block applies at the next standstill.
  - **I6 never commands the brakes**: it is not in the B0 program, not in any K1/K2/KES/KT04 logic and not on CAN brake demands. Functional (PLUS+1), not a safety function.
  - **Monthly test:** force I6 cold (open the KTS test link) → message and the departure block at standstill; **BP steady, K1/K2 stay energised**.
  - O&M: 30 min pre-warm with 24 V on (Loco A-101 10.1-E14h). **Do not leave the heater on the battery alone overnight** (30 Ah per 12 h, 30 % of the 100 Ah battery): pre-warm with the charger on.
- **24 V PSU / B0 margin (V: calc E37c, E37o12, dc; Pilz PNOZ m B0 manual 1002660-EN):**
  - PSU = **SENS MicroGenius S2 24 V 50 A** charger (plan E3.2). The rating is in the Electro record, not in the Loco docs. Winter average 28.4 + 0.48 markers + 2.57 (heater 2.5, PX-1 +0.04, KES-3 coil ~0.03) = **31.5 A**; + 10 A recharge = **41.5 A = 83 %**: PASS. With the PA at full: 45.5 A = 91 % without recharge; the battery buffers PA peaks as accepted in E3.1. Hot case: the heater is off above 15 °C, so the case is unchanged (39.0 A vs the ~40 A ASSUMED 48 °C derate, 97 %, as before).
  - Battery-only reserve: 15.28 → 17.85 A, 2 h + PA = 39.5 Ah → 78.9 Ah at 50 % DoD ≤ 100 Ah: **margin ×1.27** (was ×1.46): PASS.
  - **B0:** the heater and the PX-1/BSC-1 coils do **not** load the B0 outputs. B0 O0/O1 gain only the KES-3 coil (1 W = 0.042 A, Finder 7S.23 datasheet S7SEN) against **2 A per output, 8 A total**: OK. P: K1/K2 coil current (Loco P/N) to close the per-output sum.
- Mass: see (9).

**(4) Tender hydraulics: 400 bar binding ceiling (V: tender/calcs_TB315_item9_STAGED_r3/RULING + PLAN_REVISION r3; Stress c463).**
- **In-service peak log:** loop A/B transducers stay on **loco IX024 C2-P10 / C2-P11** but are re-ranged to a **0–600 bar class** (2-wire 4–20 mA, M12 A-coded 4-pin, G1/4, stock; class examples ifm PT5460 / WIKA A-10, P/N P: Source). The 250 Ω shunt (1–5 V) stays. **Re-scale PLUS+1/IX024 to 0–600 together with the sensor** (400 bar = 14.667 mA, 504 bar = 17.440 mA). Supply and fuse: as of record for C2-P10/P11 (E3.7l-2), unchanged. MC088 logic: per-run max of A and B stored with a time stamp; ~~recorded peak > 400 bar~~ **[E3.8b] gauge > 420 or Δp > 400 on 2 consecutive samples (IX024 = sustained peaks/trends only; results_E38b/peak_log_E38b.md) → latched OOS flag at the next standstill** + HMI "HYD PEAK > 400 – NO SERVICE"; cleared by a maintenance key or the laptop only. **Limit (flag to Stress):** the IX024/CAN sample (≤ 20 ms cycle) catches sustained peaks, not ms spikes; the spikes are the commissioning logger's job.
- **Commissioning peak-hold logger (~~≥ 1 kHz~~ [E3.8b] ≥ 2 kHz, 5 kHz/peak-detect preferred; rules in results_E38b/peak_log_E38b.md):** stock portable hydraulic data logger with its own battery and its own 0–600 bar sensors (class examples HYDAC HMG 4000 + HDA 4700-series 600 bar, or Parker SensoControl; P/N P: Source). It connects at the new **Minimess M16×2 630 bar test points** on both loop sides (630 bar screw-in variant, no snubber; Tender r3), using 630 bar test hoses. **No permanent wiring, fuse or I/O on the train.** Record the peak and duration at HPRV lift, stall, destroke and valve closure (A-101 10.1a).
- Custom parts: none.
- **Loco 25.1 kN cap fallback independence (V: loco/r50/R50af_STAGED/hyd/HYD_FALLBACK_R50af.md).** The fallback (PS-FB differential A−B switch, 260 ± 5 bar, latched by K-FB; RS-FB zone reed; SV-FB; RV-FB; G-FB; FB key; FB-LATCH lamp) is hard-wired from **F-FB** with its own tapping. Electro's I/O map confirms: **no freed or new MC088/IX024/IX012 point, CAN frame, connector, sensor or valve is shared with the cap** (cap = PLUS+1 + A/B transducers + RFID + EDC + F-CAP). The in-service peak log and the commissioning logger are on the cap/test side only and do not touch PS-FB. Common = the hydraulic loop and the battery only, on separate fuses F-CAP / F-FB. **CONFIRMED in the staged I/O map, with two flags:** (a) SV-FB is written as **12 VDC**, but the loco bus is 24 V, so it must be a 24 VDC coil (P: Source/Loco); (b) the RS-FB "zone" needs a hold-over across C1 (a bistable reed set/reset by entry/exit magnets) or the gating fails between magnets (P: Loco). Also P: the "standstill only" FB reset has no independent speed signal; it stays procedural unless Loco adds one. FB-LATCH lamp: no aux to MC088 (it would break independence).

**(5) Loco TPB_v5 + main-rail changes STAGED: placement check (V: loco/appearance/TPB_v5_DETAIL_STAGED/out/TPB5_report.md; MAINRAIL_SWEEP_FIX_v3a_STAGED/ADDENDUM.md, PARTIAL 23 Nov 08:05).**
- No TPB5 or main-rail item moves an electrical box, connector or the Pilz box (X10550). No rail holes (TPB5 item 8).
- **FLAG (P):** TPB5 item 8 lays the Al stringers flat (RT3×2×1/8) with 31.4 mm clearance, bays X2488–8912, plus 8 L2×2 posts at the wheel gaps. Main cable route **CN-1 (Ø40 HDPE under the deck along the stringers, SS+)** is 40 mm, more than 31.4 mm, if it sits below the stringer. Loco to give the CN-1 clip line against the flat stringer and posts. No geometry assumed.
- Main-rail v3a is PARTIAL; F1 margin ≈ 0 at BL1/BL3. Any loco mass Electro adds (item 9) is reported for the gate.
- The pony overspeed pickup (§0.8): TPB5 item 2 adds the pony lock kit at X2320. P: Loco to confirm the pickup cable clears the lock-kit cradle (no geometry in the record).

**(6) Coach v6f/v7 (V: coach/COACH_AXLEBOX_TAROL_v7_STAGED/report.md "geometry unchanged"; coach_package/calcs/c411_ledger_FROZEN_F7r5.md).**
- v6f/v7 are axlebox/shim notes only, with STEP/GLB byte-identical, so no J-CC, CB-1 or raceway change.
- **Stale here (fixed):** RSS 36 = **21 pairs in service, buy 24** (F7r5 frozen; coach 4 Y+ SF02 deleted, mid bars captured). This replaces the E3.7o-11 "22 / 25 provisional". J-CC 41–46 SDC, J-CC 44 reserved.
- Cocks **Z805 RULED** (Z790 if the measured pair ≤ 225); hose low points coach–coach Z210, tender–coach Z207.4 (0.6 short, so measure the pair ≤ 240 or tender cock +15).
- **Marker lamps:** 14 × Grote 49283 amber + 2 × 49282 red (0.03 A each, 0.48 A) on trainline 24 V DC in CB-1, F-MK 0.5 A T 0477.500MXP per coach, ≤ 2.4 kg/coach (calc E37o12). This supersedes the E3.7o-6 "local Class 2 PSU per coach" (HDR-30-24 removed). Lit on reserve.
- P: the v7 measured-stack ride height (≤ 5.1 mm shim range, 1.68 mm creep) against the 2.2 mm coach–coach hose margin. Coach to state the cock-height change, if any.

**(7) Stress c439g G1 drawbar cord (V: stress/c439_R50/c439g/summary.md + g1_span_g.json; Rockwell 440E-TD001 / 440E-IN006).**
- Lifeline 4: RUN at 103 N, lockout at 188 N, latching, trips on pull and on slack. Rockwell does not publish a mm switch window; the window comes from the Tender spring (~1.0 N/mm, trips about +85 / −48, tender design_basis l.2669). **Electro's limit stays ±15 mm** span change, which keeps the cord inside RUN with margin to the slack trip and to nuisance trips.
- c439g site X10290–10440, Y−140..−89, eye Y−115: **+30.1 / −27.1 mm at R50 → FAILS ±15.**
- **Required:** the cord eye on the axis (**Y0, X10455**, ~~≤ 1.8 mm~~ **[E3.8b c574] ≤ 4.8 mm geometric / 9.2 mm worst case**) or a ~~fairlead~~ **ROLLING pulley** on the axis (X10470 Y0 Z440, ~~≤ 2.9 mm~~ **5.7 / 10.1 mm**; Rockwell 440A-A17102). Y−115 worst case ≈ 46.7 mm FAIL. Commissioning trip ≥ +40 mm pull / ≥ 30 mm slack. See results_E38b/c574_adoption_E38b.md. Loco geometry not changed by Electro.
- Electrical unchanged: 2 NC in the B0 cab E-stop chain Ch1/Ch2, aux NO → IX012 P8, DC-13 2 A @ 24 V, min 3 mA @ 18 V (B0 input 2.5–5.3 mA: P, verify at the low end).

**(8) Freed I/O reallocated** (full map: io_map_E38_STAGED.md). I6 C2-P16 = PX-1 BOX OK; I33 C1-P49 = KES-3 output sense; MC088 O9–O12, I36a–d and IX024 C2-P2/C2-P12 = SPARE (reserved: never for the cap fallback).

**(9) Loco mass added by Electro items (report to Grokky; ESTIMATE unless noted):**
| Item | Δ kg | X | Basis |
|---|---|---|---|
| PX-1 heated box (8327G041 + Fibox + HG 140 60 W + KTO/KTS) vs frozen PX-1 | **+2.2** | ~X5675 (BP-1, plan E3.7o-11 (3)) | Loco E14h, ESTIMATE (valve mass not published) |
| KES-3 relay | +0.06 | X10550 | Loco E14_S504 (catalogue) |
| F-KES3 + F-PXH fuse/holders, I33/I6 wiring | +0.05 | X10550 | ESTIMATE |
| Lifeline 4: **Loco's IP66 booking kept** (Grokky E3.8a); stainless IP67 option dropped, no exposure case found in the files | 0 | – | LOCO_BASIS l.871 |
| Sand electrical hardware deleted | (in Loco −52.6) | – | Loco E14, not double-counted |
| **Total Electro adds** | **≈ +2.3 firm** (cab fan/heater row is separate: mass_ledger_cab_fan_heater_STAGED.md) | | |

**(10) Plan-text stale items fixed by this section:** E3.7o-11 (3) "KES-3 DELETED", (2)/(3) PX-1 8321G001, (13) RSS 22/25, the J-LT4 pin text (now M12 A-coded 12-pin: 7/8 E-stop Ch1, 9/10 Ch2, 5→6 K-LT3 loopback, per calc E37o12), the E3.7o-6 marker Class 2 PSU, and jumper_cord_E37m l.136 (O23/J-CC 44 Kwikee text: deleted; J-CC 44 reserved). The E3.7o-12/-13/-14 markdown drafts were **not found on disk** (only calc blocks E37o12/E37o14 exist), so this section carries their content.

## 0. Rev E3.2 + E3.3 change set (28 Oct 2026; E3.3 = §0.1b grounding, §0.8, §0.9). Where this section and older text below disagree, THIS SECTION WINS

Inputs: Source Bot picks (E3.1 answers), Loco Bot `L-114_interfaces` + cab GA `L-111_cab_C1.pdf`, Tender Bot design basis §11.7 (rev TB-3.1, Grokky-accepted cabinet; Z = above top of rail, ATR). Coach Bot: **no action** until rev C sheets arrive (HVAC upsizing inside the 70 A feeder, panel depth, ELM6L/exit relocation, conduit sizes); bow spacing **990.5 mm** is noted as the design of record. Numbers come from `calc.py` → `calc_out.json` key `E32`. Cooling input stays 7.29 kW/coach (G14 open); EP-01..04 / SCP-06 not applied (wait for Coach Bot's roof rerun).

### 0.1 Tender cabinet (right wall X2820-3780, Y944-1244, Z1100-2200 ATR), TB-3.1 layout [rows for ATS / main / panel main superseded by §0.1b]
| Item | Selection | Data (source) | Status |
|---|---|---|---|
| Main breaker | **QOM2175VH** (175 A, 22 kAIR) in **QOM22225NRB** (NEMA 3R, 629 × 217 × 106 mm) | QOM2 lugs **#4 – 300 kcmil Al/Cu, 250 lb-in** (Schneider FAQ FA117564; Digest Table 1.19) → **3/0 Cu fits** | verified |
| Why not QOM2200VH | NEC 445.12(A): genset OCPD ≤ 115 % × 158.3 A = **182 A** → 175 A complies, 200 A does not; 175 A also covers the 35 kW cap (145.8 A) | calc `E32.tender_cabinet` | — |
| Coordination with ATS | ATS 200 A ≥ 175 A main; ATS sits ahead of the main, so its conductors are protected by the genset's own output breaker (genset side) and the pedestal 50 A GFCI (shore side). Available fault current is low (genset ≈ 3 × FLA; 50 A pedestal), well inside QOM2 22 kA and the SIRCOVER short-circuit rating with upstream protection (Socomec UL 1008 WCR table to confirm) | — | WCR to confirm |
| Neutral | 3/0 switched neutral from the ATS goes **direct to the panel neutral bar** (do not land it in the QOM22225NRB: its published terminal table only lists AWG 14 – 2/0) | Schneider datasheet | verify with Square D |
| Panel | **QO142L225PGRB** (42 spaces, 225 A convertible **main lugs**, PoN, NEMA 3R, 965 × 375 mm, lugs 6 AWG – 300 kcmil, ground bar). Alt: keep QO142M225PRB + **QOL225** main-lug kit (6 – 300 kcmil). The L model is cleaner (no unused main) | Schneider product page; Digest Table 1.55 | verified |
| Top branch handle | Square D does not publish the branch-row heights. QO rows are 1 in (25.4 mm) pitch; the main-lug block sits at the top, so the top row is ≥ ~75 mm below the box top (Z2075) → **≤ Z2000** even in the worst case; Tender Bot's Z1925 is reasonable. Rule: **install breakers only in rows with the handle ≤ Z1,950**; we need ~14 of 42 spaces so the top rows can stay blank | ASSUMED; ask for the Square D dimension drawing | to verify |
| ATS | **SIRCOVER UL 41503022** (3P 200 A UL 1008; body 244 W × 135 H × 176 D, 5.92 kg; terminals #6 – 300 kcmil) + aux **41590021** + handle **142F2113** + shaft, in a **listed NEMA 3R steel box ≥ 24 H × 12 W × 8 D in** that fits Tender Bot's slot (X2835-3140, Z1110-1720, Y1041-1244), built and labelled by a UL 508A shop | Socomec ref. page | box PN open (Source) |
| ATS alt. | Factory-enclosed **Socomec 30WC3020** (3P 200 A, NEMA 3R/12, UL 508A). Socomec's steel box for 160-250 A SIRCOVER is 600 × 400 × 250 mm (EMEA catalogue); if the US part matches, it **does not fit** the 305 mm slot | distributor + Socomec catalogue | UNVERIFIED dims |
| Feeders | Genset → ATS: 3/0 Cu XHHW-2 in LFMC with a vibration loop (90 °C 225 A × 0.87 = 196 A ≥ 182 A, NEC 445.13; 75 °C terminations 200 A). ATS → main → panel: 3/0 Cu in short nipples. Shore: 6 AWG Cu inlet → ATS source II | calc | — |
| Shore inlet | **Hubbell CS6375LC**, moved to **tender X2700**, ~Z800, below deck between the X2500/X3100 bearers: just forward of the cabinet (X2820), so the plugged cord stays out of the 110.26 working space (cabinet face, X2820-3780 × 914 mm out). It is also 1.2 m from the fuel tank (X3900). **Agreed: move it.** | — | — |
| Inlet distance (to Rail Bot) | **14.7 m ± 0.3 m** from the train's front coupler (75 + 11,150 + 800 + 2,700). **[E3.4] Rail Bot rule = stop − 14.4 m; layout F stop ch 195.8 / pedestal ch 181.4.** Old: keep the head-end stop at ch 205.1 → **pedestal ch 190.4**; or keep the pedestal at ch 190.0 → stop mark ch 204.7. Put the pedestal **at or ahead of** the inlet (toward the head end) | calc `E32.shore_inlet` | Rail Bot |
| Handles (NEC 404.8, ≤ 2.0 m) | Main ≤ Z1639 · ATS ~Z1415 · top branch ~Z1925 (assumed). The standing level is still "AWAIT PE" (K-401). If grade/ballast is below TOR, 404.8 is measured from where the operator stands, so the PE must confirm the standing level (or a 150 mm pad) | Tender §11.7 | PE |
| Shade + ventilation (43 °C) | Heat **~170 W** worst (charger 108 W at 50 A, ~45 W average; ATS/main/panel ~60 W ASSUMED). Use **rainproof louvres ≥ 0.09 m² free area each**: low intake at the door bottom, **a second intake at ~Z1760 just under the charger** (so it breathes ambient air, not air already heated by the ATS/main), and exhaust at the top above the charger, all with insect screens. Add a **ventilated sun shield** (25-40 mm air gap, light colour) on the door and top. Gives ≤ ~5 K internal rise → ~48 °C at the charger at 43 °C. Keep louvres ≥ 0.5 m from the fuel fill/vent (X~4300) | calc `E32.tender_cabinet.vent` | **confirmed with these conditions** |
| Charger clearance | Charger X2870-3302, Z1800-2105: 61-80 mm above the ATS/main boxes and 95 mm below the cabinet top. Confirm SENS's minimum clearance (ASSUMED ≥ 50 mm) | — | SENS manual |
| Start battery | ODX-AGM34 (277 × 173 × 201) fits the X2850-3200 × Y600-850 box. 2 AWG ≤ 1.5 m: 0.44 V at 250 A (OK if cranking ≤ ~280 A; else 1/0) | calc | PowerTech starter current |

### 0.1b SUPERSEDES §0.1 rows "Main breaker", "Panel" main, "ATS": Tender Bot cabinet with ASCO 185SE (8:00)
Cabinet order: **ASCO 185SE D01AUSA20200F40M** (406 W × 913 H × 203 D, 21 kg, Type 3R, 2P solid neutral, UL 1008 optional standby), then the **QO142L225PGRB main-lug panel**, with the SENS charger above. Shore = NORMAL (utility) side, PTI-38 = EMERGENCY side, 2-wire start, AUTO/OFF selector, exerciser off.

**Protection scheme (QOM2 drops out):**
- Genset side: the **PTI-38's own 2P output breaker at 175 A** (≤ 115 % × 158.3 A = 182 A, NEC 445.12) protects the 3/0 leads, the ATS emergency side, the 3/0 ATS → panel feeder and the 225 A bus. The 185SE has no generator-side OCPD unless option 1APS is ordered. If PowerTech cannot supply 175 A: use 1APS at 175 A (availability unverified), or keep QOM2175VH in QOM22225NRB on the genset leads (fallback).
- Shore side [E3.3]: pedestal 2P 50 A GFCI protects the primary; the **QO250 in the QO2L70RB in the cabinet** is the transformer secondary breaker. The 185SE's integral 200 A SE breaker sits on this side only; it acts as a disconnect, not the main, and does not protect anything on the genset side.
- **Lugs:** 185SE (1) #14 – 4/0 AWG per connection, copper only at 200 A → **3/0 Cu OK** (ASCO 185 data). Panel lugs 6 – 300 kcmil OK.
- **ATS → panel:** 3/0 Cu XHHW-2 (L1, L2, N), ~0.5 m: 75 °C 200 A × 0.88 (43 °C) = 176 A ≥ 175 A (the maximum source OCPD). EGC 6 AWG Cu.
- **Withstand (10 kA with breakers):**
  - Genset: initial fault ≈ 158 A / X''d 0.12 ≈ **1.3 kA**; sustained ≈ 3 × FLA ≈ 475 A. Both ASSUMED, PowerTech to confirm.
  - Shore: **≤ ~10 kA even from an infinite pedestal bus**, because the 25 ft cord and leads limit it. Realistically 2-5 kA. Site electrician to confirm the pedestal available fault is ≤ 10 kA; the QO breakers need that anyway.
  - **Result: adequate.**
- **Handle heights:** ATS box spans Z1110-2023. ASCO does not publish the SE-breaker handle position (it is behind the hinged door). It must be ≤ Z2000 → **ASCO outline drawing needed**. Panel rule: breakers only in rows with the handle ≤ Z1,950. QO250 at the inlet ~Z800.

**[E3.3] Grounding: shore isolation transformer, ONE permanent bond (Grokky rejected the switched bond; AF26 deleted).**
- Shore inlet (L1, L2, EGC; inlet N pin **not connected**) → **inrush limiter** → **15 kVA isolation transformer** under the deck → secondary X1/X2/X0 → **QO250 in the QO2L70RB in the cabinet** (secondary OCPD + first disconnect) → 185SE NORMAL side.
- The train is a **separately derived system on shore** and the genset (solid-neutral ATS, so the genset is NOT separately derived) uses the same neutral and bond. **PTI-38 neutral floating: no bond at the genset.**
- **System bonding jumper: ONE, 4 AWG Cu, in the QO2L70RB** (NEC 250.30(A)(1): at the source or the first disconnect). The **185SE factory jumper is removed**: the 185SE sits downstream of the QO250, so a bond there is not at a permitted SDS location (it is electrically the same single point, 120 mm away: PE may accept it, but the drawing shows QO2L70RB). Panel neutral isolated.
- GEC 6 AWG Cu from the bond point to the tender frame (frame = grounding electrode, NEC 250.34 by analogy, PE/AHJ). Shore EGC bonded to the transformer case, the electrostatic shield and the frame (NEC practice, not the ABYC floating-shore-ground method).
- Genset ground-fault return: frame → 4 AWG genset EGC → ATS ground bus → 4 AWG → bond → 4 AWG X0 neutral → ATS neutral → genset; cleared by the 175 A genset breaker.
- Primary protection: pedestal 2P 50 A GFCI (≤ 125 % of 62.5 A, NEC 450.3(B) primary-only). Secondary conductors 6 AWG ≤ 3 m (240.21(C)(2)), QO250 50 A. Secondary fault ≤ 1.9 kA (Z 3.29 %), so the 10 kA ratings have a large margin.
- The pedestal GFCI no longer protects anything past the transformer; on-board GFCI on receptacles, deco and J-LT3 (already specified) does.
- **Inrush:** up to ~25 × rated (≈ 1.6 kA peak) would trip the pedestal 50 A breaker. Pre-insertion **2.2 Ω** resistor (≥ 300 W, thermal cut-out) bypassed by a 2P 50 A contactor after 0.3 s (coil from the secondary) → ≤ ~155 A peak. ~~If the bypass fails, the cut-out opens = shore lost (safe), PLC alarm.~~ **[E3.4] Superseded (TB-3.4):** the snap-disc cut-out is a PLC signal only; it does not open the power path. A failed bypass leaves the resistor carrying the primary current until the PLC sheds load (see §0.10.1).

**Shore mode (maintenance, battery charging and HVAC precondition only; never the show load):** about 33 kW (≈ 137 A) of show load cannot run on a 50 A pedestal.
- Continuous limit **40 A per leg**.
- Base load:
  - L1: cab heater LO 6.3 A, coach lights/UL 924 2.2 A, ERVs 3.0 A, aux 2.5 A.
  - L2: charger at bulk 13.5 A (**charger breaker on L2**), ATS heater, lights, ERVs.
  - Totals **L1 14.0 A / L2 20.5 A**.
- **[E3.6d SUPERSEDES the totals above]**
  - With 4 × 343 W ERVs, the base load would be L1 21.0 / L2 20.8 A, and the allowance would not fit (E3.6c flag).
  - **ERVs are now OFF in SHORE (ERV-OFF):** the coaches are unoccupied during precondition, so ASHRAE 62.1 outside air is not required.
  - **The base load becomes L1 12.4 A / L2 17.9 A**. This includes the cab heater LO at 6.3 A and the charger at bulk 13.5 A.
  - Headroom is **22.1 A**, so the 19.5 A allowance **fits again**, and the cab heater does not need an interlock (calc `E36d.shore`).
- That leaves **19.5 A at 240 V ≈ 4.7 kW** for **one** HVAC outdoor unit at a time (precondition, PLC rotates HVAC-EN-1..4).
- **[E3.6d] Shore per-leg cases** (50 A pedestal, 40 A continuous per leg):

  | Case | L1 | L2 | Margin to 40 A |
  |---|---|---|---|
  | Precondition only, heaters locked out | 31.9 A | **37.4 A** | 2.6 A |
  | FS12 precondition (MCA 10 A) | 22.4 A | 27.9 A | 12.1 A |
  | Heaters only, overnight (no precondition) | 20.8 A | 21.2 A | 18.8 A |

  - **Engine heaters:** space 17 V3307 coolant heater, 1,000 W ASSUMED (AWAIT AIE) on **L1**; space 16 PTI-38 block heater, 400 W on **L2**.
  - **The heaters never stack with precondition.**
- **[E3.6d] Interlocks (staging PLC, 24 V contactors):**
  - **ERV-OFF** (J-CC pin 33, train-wide) is energized when SHORE-LIVE and ATS-ON-SHORE are both true.
    - **[E3.6g]** In each coach it energizes **KR-ERV** (24 V DC coil). The relay's **NC contact opens the HE05IN EN-COM** enable (Class 2 24 VAC dry contact, so gold or bifurcated contacts). The 120 V feed-contact fallback is deleted. See §0.12.2.
    - A broken wire lets the ERV run (fail-safe for occupants). The Acuvim > 40 A drop of the precondition unit is the backstop.
  - **HTR-BLK-EN** (contactor **K-BH** on space 16; [E3.6e] rail R2 X3660-3705, Z1620-1705) and **HTR-COOL-EN** (contactor **K-CH** on space 17; X3710-3755) **[E3.6h: both Finder 22.32.0.024.4340, 2.2 W coil each, +0.18 A on the 24 V bus]** are enabled only when all of these hold:
    - ATS-ON-SHORE
    - NOT PRECOND-ON
    - their own engine NOT running: HTR-BLK uses GENSET-RUN, and HTR-COOL uses V3307-RUN
  - So both heaters are **0 kW in every genset case**.
  - The PLC sequence for precondition: drop the heater enables first, wait 2 s, then give HVAC-EN.
- **Locked out on shore:** the other HVAC compressors, both deco stages (a deco test is allowed with HVAC off), and traction.
- **Signals:**
  - **K-SH = 2 × IDEC RJ2S-CL-A120** (coils from the transformer secondary, line side of the QO250, 1 A fuses) → NC contacts to PNOZ traction-inhibit ch1/ch2, NO contact to PLC DI SHORE-LIVE (shed immediately, before the 5 min retransfer).
  - **185SE K373314 position contacts** (rating unpublished) → switch 120 V from the ATS load side into an **interposing IDEC RJ2S-CL-A120** (7.4 mA) → PLC DI ATS-ON-SHORE / ATS-ON-GEN.
  - Acuvim-L legs: > 40 A for 5 s drops the precondition unit; > 44 A drops the cab heater and receptacles.

### 0.2 24 V system [E3.2]
- **Charger: SENS MicroGenius S2 24 V 50 A** (C-UL to UL 1012, J1939). **No remote voltage sense**; temperature compensation by the remote probe **209481** at the loco battery (J-LT1 pins 12/13 now carry the **temperature probe only**; SENS to confirm a ~14 m lead). The full rating holds to 40 °C; above that the output reduces gradually, and SENS publishes no curve. With an ASSUMED 2.5 %/K → **~40 A at a 48 °C cabinet**, against an average + recharge load of 36.5 A (0.91). In the Christmas season (evenings 0-20 °C) there is no derate; the hot case matters only if the owner adds summer runs (G14).
- **Float correction:** E3 used 27.6 V, which is **too high** for Lifeline AGM. Lifeline: **float 13.3 ± 0.1 V, absorption 14.3 ± 0.1 V per 12 V at 25 °C**, −0.0022 V/cell/°F. Set the charger to **float 26.76 V / absorption 28.76 V at 25 °C** (26.6 / 28.6 + 0.16 V cable offset). The battery then sees **26.5 V running / 26.7 V stabled**, inside Lifeline's 26.4-26.8 band. PLUS+1 alarms on the loco battery voltage outside 26.2-27.0 V (temperature-corrected).
- **Voltage drop** (4 AWG): charger → loco 24 V panel ~6 m (ASSUMED), 12.6 mΩ loop: **0.26 V running (20.9 A loco share), 0.63 V / 2.6 % at the full 50 A**. Panel → BT-1 ~7.5 m via CN-1 carries battery current only.
- **Loads:** RFID now 1.0 A average (ESTIMATE) / 3.5 A rated peak (Turck). **Bus 26.4 A average (635 W), 40.5 A worst** (PA full + RFID peak). **[E3.4] +0.05 A (K-HLD + 2 DIs) → 26.5 A average, 40.5 A worst, worst + recharge 50.5 A; reserve 15.8 A / 70.5 Ah unchanged.** Worst + 10 A recharge = 50.5 A against 50 A (1.01): the battery covers PA bursts, as before. **Reserve 15.8 A → 70.5 Ah needed vs 100 Ah (1.42×).** AC hotel kW unchanged (tender_ac stays 1.05 kW, which is conservative).
- **Battery [E3.4]: BT-1 box 680 × 300 × 330 in the loco Y− pocket (Loco Bot, X3715-4435, Y−720..−1060, Z1605-1970); battery cable ~7.3 m.** Old text: BT-1 in the loco front ballast pocket (HOLD on Grokky's ballast result). 2 × GPL-27T do **not** fit Loco Bot's 600 × 300 × 350 envelope (611 mm end to end; 335 mm side by side). **Need ≥ 680 L × 300 W × 330 H** (the X3625-4525 pocket has room). Mass is 56.2 kg plus a box of about 12 kg (ASSUMED).

### 0.3 CAN architecture (see `can_topology.svg/.png`)
- **CAN1, PLUS+1 bus, 250 kbit/s:** MC050 (loco control stand, ~~120 Ω~~ **[E3.7g] no termination, mid-bus**) ↔ DM430E (stub ≤ 1 m) ↔ J-LT2 M12 #1 ↔ MC024-110 (tender pump node, 120 Ω). About 15 m total. **[E3.7g] Linear bus: MC024-110 (120 Ω) … MC050 … IOX#1 … INCL-A/B … pad IOX#2 … IX024-010 (120 Ω end); ~24 m ≤ 30 m (E3.7g-C2).**
- **CAN2, J1939, 250 kbit/s:** tender side: Kubota V3307 ECU (120 Ω end) + SENS charger J1939 + PTI-38 controller (if it has J1939; else Modbus to the PLC) ↔ J-LT2 M12 #2 ↔ MC050 CAN2 (120 Ω end). The **MC050 is the only gateway** (engine data and TSC1 speed requests). **The engine J1939 bus is NOT on the MC024** (it has one CAN port, which is on CAN1). The DM430E's second port may sit as a listen-only stub on CAN2 (≤ 1 m, optional).
- MC050 CAN3: spare (reserved for an RFID/PLC gateway option). Shields are bonded at one end (the loco). Twisted pair 120 Ω (J1939-15 class), ≤ 0.3 m drops except the DM430E.
- **MC024-110 analogue:** 4-20 mA senders (hydraulic pressure/temperature) go to 1-5 V inputs through **250 Ω 0.1 % ≥ 0.25 W shunts** at the terminal block. An open loop reads < 0.8 V, which is a fault.
- **RFID (I26):** the Turck Q300-NA-LNX goes on **Ethernet (M12 D-coded)** to the Moxa switch → BrightSign (UDP) and the CLICK PLC (Modbus TCP). The PLC passes zone bits to the ~~MC050~~ **[E3.7k] IX012 CAN expander in the tender** by hardwired DO → DI. No CAN is needed for RFID.

### 0.4 RFID mounting
**[E3.5: reader face 290 mm above rail; Layout F tags on 35 mm spacers, gap ~347 mm, §0.11.5] [E3.7j, **RELEASED [E3.7k, Rail combined reply]**: 60 lb rail → 54.0 mm spacers keep the ~347 mm gap, §0.13 E3.7j-1]** The reader face goes **≥ 265 mm above rail with new wheels** (≈ 240 mm worn), never lower than the lowest part of the lead truck. Rail Bot's 200 mm nominal would make the reader the lowest part. The read gap is then ~315-415 mm to the tag tops, well inside UHF range (set RF power low). The 300 × 300 × 62 mm body cannot sit under the axle: it goes on the CL **between the pilot and the lead axle** (or between the axles). Loco/Rail Bot to place it.

### 0.5 Speakers
- **G8 Bose FS4CE does not fit:** it is Ø272 × 172 mm deep, against Coach Bot's SPK envelope of 240 × 240 × **90** mm, and if it protruded the headroom would fall to ~1,965 mm (< 2,032 mm).
- Source Bot to search for: **70 V, IP55+, UL 1480, ≤ 90 mm deep, ≤ 240 × 240 mm, ≤ 1.5 kg, ≥ 85 dB**.
- **Bose FS2SE** (182 × 113 × 114 mm, 1.43 kg, IP55, UL 1480, 70 V) fits the footprint but not the depth. It works only if Coach Bot recesses ~45 mm between the 990.5 mm bows; that is Coach Bot's call at rev C.
- **G9 TOA SC-615T: OK** (confirm its UL listing).

### 0.6 Loco Bot interfaces adopted (L-114) and envelope check against real component sizes
| Point | Adopted | Envelope check |
|---|---|---|
| Control stand (engineer, Y+) X8070-8670, Y650-1180 | MC050-155 (160 × 145 × 35), DM430E (124 × 115, ~55 deep + connector), brake/throttle, mic | **OK** |
| PNOZ box in the stand X8090-8290, Y700-1100, Z1700-2100 (400 × 400 × 200) | PNOZ s30 (98 × 45 × 120, IP30 → IP54 box) + its own 24 V feed (5 A safety branch) + its own harness to the pony-axle sensors | **OK** |
| Overspeed PZ-2/PZ-3 | **[E3.4] 2 × ifm IG5594 M18 inductive sensors (2-3 mm gap, separate brackets ≥ 50 mm apart circumferentially) on a 15-tooth tone ring (21 wide × 10 deep, root Ø180, OD 200) on the Ø110 UNBRAKED rear pony axle, X2050, ring Y−185..−205, sensors on the unsprung Y− axlebox** (was X1525, Z400), not on the powered trucks. 7 mph latching trip (22.98 Hz) → EV-1 + tender pump-enable cut + horn; PLUS+1 reads status only | Tooth/gap 21/20.9 mm ≥ 18 mm sensor face: OK |
| KE panel, fireman's side front X8070-8370, Y−1180..−620 | Loco Bot item; EV-1 is in the PNOZ loop only | OK (not my component) |
| JL-E (electric, right) X10700-10780, Y+500..+1100, Z1700-2200; JL-A air on the left | Han-Modular 24B (J-LT1/3 + gate DD) + 2 × M12 CAN (J-LT2) + J-LT3 | **OK**; Loco Bot to check that the mated hood stick-out beyond X10800 is inside the coupling clearance |
| BT-1 [E3.4] Y− pocket X3715-4435, Y−720..−1060, Z1605-1970 | 2 × GPL-27T in a 680 × 300 × 330 box | **OK** (was: front pocket too small) |
| Rear-wall zone (24 V panel, PLUS+1 I/O, heater, J-LT3) | The 760 mm crew door (jambs Y ±380, inward swing) and the side-door landings leave only ~320 mm per side (|Y| ~430-750) below the windows (Z2760) | **TOO SMALL** for the old 600 × 800 × 250 combined enclosure. Split it: 24 V panel + PNOZ m B0/EF ≈ 300 W × 500 H × 200 D on Y−; heater (≤ 300 W × 400 H × 160 D, no part picked yet) low on Y+ |
| PA amp TOA A-2240 (420 × 101 × 360, 13.2 kg) | Does not fit the rear wall | **TOO SMALL** → shelf box on the fireman's side wall behind the seat X9300-9900, **shelf Z2400 [E3.4]** (with the BrightSign, G4, G5 and the radio) |
| Crew fan | Only 234 mm above the rear window to the eave | **TOO SMALL** → adopt **CL-1, [E3.4] X9350 on CL between roof bows 3-4 (X9085/X9615)**, lowest point ~Z3570 |
| Main cable route CN-1 | Ø40 HDPE under the deck along the stringers on SS+, into the stand grommet at X8150, Y1100 | Fill check: 2 × 4 AWG + PZ/RFID/sensor cables are within the Ø40 limit (40 % fill ≈ 500 mm²); 24 V 4 AWG battery feeders go in their own duct (ASSUMED) |

### 0.8 Overspeed on the pony axle [E3.3]
- f_trip [Hz] = N_teeth × 3.1293 / (π × D_set [m]) (7 mph = 3.1293 m/s). **D_set = the LARGEST diameter, i.e. new 650 mm (+ tolerance)** = **1.532 × N Hz** (45.97 Hz for N = 30). **[E3.4] N = 15 (Loco addendum b) → 22.98 Hz.**
- **Correction to the brief:** setting at the *worn* diameter errs UNSAFE. Example: set at 630 mm, a new 650 mm wheel trips at **7.22 mph**. Set at 650 mm, a worn 630 mm wheel trips at **6.78 mph** (early = safe, still > 6 mph governor). **[E3.4] Worn limit Ø630 (Loco Bot, PENDING PE): N = 15, OD 200 ring → setpoint 22.98 Hz = 7.00 mph at Ø650 (6 mph = 19.7 Hz) and 6.78 mph at Ø630; governor margin at the worn limit 0.78 mph (13 %). Verified in calc `E34.overspeed`.**
- **[E3.4] Pony axle confirmed UNBRAKED (Loco Bot):** PNOZ s30 2-channel discrepancy (A vs B) only, driver speed as a PLUS+1 diagnostic. The braked-pony branch below is DROPPED.
- ~~**If braked:** add a **driver-axle encoder cross-check**: trip on MAX(pony A, pony B, driver speed); |pony − driver| > 15 % + 0.5 mph for > 2 s above 1 mph → fault: service brake to a stop, 3 mph limit after a key reset, alarm. The driver speed comes from an MS05 speed sensor into a PNOZ input (not only via PLUS+1). Spinning drivers read high → early trip (safe).~~

### 0.9 E3.3 folds: Tender TB-3.2 cabinet, Source A8b-A8e/G9, Rail
- **Cabinet stack effect** (170 W, louvres 0.09 m² at Z1110-1260 and Z2080-2200, plenum ~0.085 m²): **ΔT ≈ 8 K** (0.019 m³/s) with screens; 9.6 K at 220 W (incl. 50 W residual solar). Exhaust ~53 °C, charger band ~48 °C. SENS publishes no curve above 40 °C, so **plan on ~40 A at 48 °C (ASSUMED 2.5 %/K)**: still ≥ 36.5 A average + recharge.
- **Charger behind the panel: OK.** SENS MicroGenius 2 manual: mount vertically, ≥ 152 mm top, ≥ 102 mm bottom, ≥ 13 mm sides, wiring from the bottom, NEMA 2/IP22 (inside the 3R cabinet). The 58 mm front gap is not a SENS limit; keep it free of wiring. Inboard face = fallback. Probe 209481 is 50 ft: covers the ~14 m run.
- **Transformer under deck:** Acme T2535173S fits X400 × Y600 × Z500 upright (431 H × 370 × 302), set **Z420-851** (87 mm under the X2500 cross-bearer), 77.1 kg. Heat ~480 W at 9.6 kVA, ~675 W at 12 kVA, in open air.
- **Genset start cable:** PTI-38 engine = **Isuzu 4LE2X** (not Kubota), starter 8-98072315-1. Cranking current **not published** → **1/0 Cu** (0.29 V at 300 A over 1.5 m). PowerTech states 2 AWG minimum.
- **A2** panel mass basis **18.8 kg** (sheets disagree 9.5 / 18.8). **ASCO 1APS 175 A unconfirmed → the genset's own 175 A breaker is the basis.**
- **A8b selector:** **ZBE1016** = 1 NO gold-flashed low-power block (NC version is ZBE1026), **ZB5AZ009** = mounting collar: correct. **XB5AD21 is a complete unit** (head + ZB5AZ101 = collar + silver ZBE101), not a head. Order **head ZB5AD2 + ZB5AZ009 + ZBE1016** (or XB5AD21 and swap ZBE101 → ZBE1016). ZBE1016 cannot take stacked blocks. Legend AUTO/OFF. PN of the bare head ZB5AD2 is from the Harmony catalog structure: Source to confirm.
- **A8e strip heater K732212-003, 100 W:** tender panel **1P 15 A "ATS HEATER" on L2** (load side of the ATS, so it works on shore or genset), 14 AWG, 0.83 A; never shed; counted in shore mode (L2).
- **A10a cord:** verify the UL listing label on receipt.
- **G9 / G8 speakers:** end-platform horns = **System Sensor SPWK** (UL 1480, IP56, 74 mm deep, 87 dBA at 10 ft/1 W, 90 dBA at 2 W); interior ceilings = **System Sensor SPCWK** (same family; IP not needed indoors; dims to confirm). Voice-band 400-4,000 Hz: **voice/evacuation fine (~88 dBA at 4 m from 2 W, free-field estimate, ≥ 15 dB over a ~65-70 dBA crowd), music will sound thin** (no bass). If scene music matters, add a full-range 70 V UL 1480 ceiling speaker indoors (IP relaxed). **PE flag:** UL 1480 speakers alone do not make the PA an NFPA 72 emergency voice system.
- **Rail Bot [E3.4 recorded, §0.10.5]:** pedestal = stop − 14.4 m for every option; layout F (R80) stop ch 195.8 / pedestal ch 181.4. With the inlet 14.72 m ± 0.3 m behind the coupler the pedestal sits ~0.3 m off the inlet: within cord reach, OK.
- **L-114 adopted:** BT-1 box 680 × 300 × 330; 24 V panel Y−; heater Y+; amp shelf fireman's side X9300-9900; fan CL-1 on the roof bows.

### 0.10 E3.4 folds: Tender TB-3.4, Source, Loco Bot, Rail, Coach rev C2 (THIS SECTION WINS over older text)

#### 0.10.1 Shore inrush box and transformer wiring (Tender TB-3.4, design basis §11.10)
| Item | E3.4 |
|---|---|
| Chain | X2700 inlet CS6375LC → **A9g shunt-trip breaker box** (at the inlet) → **inrush box** → transformer H1/H2 → X1/X2/X0 → **QO250 in the QO2L70RB** (cabinet; secondary OCPD, first disconnect, the single system bond per §0.1b/§0.9) → 185SE NORMAL |
| Inrush box | NEMA 4X, ~12 × 12 × 8 in (305 × 305 × 203), 9 kg, on the transformer cradle box rails **X2360-2665, Y340-543, Z380-685**. Contents: 2.2 Ω pre-insertion resistor (Ohmite HS300 class, on the Al back-plate), bypass contactor, on-delay relay, 2 A TD coil fuse, snap-disc on the resistor, terminals. LFMC with liquid-tight fittings, drip loop on every entry, bottom/side entries only |
| Mounting | **Isolators unless the contactor has an IEC 60068-2-6 / 2-27 rating ≥ 2 g.** Source LC1D50AG7 publishes 2 g / 4 g vibration, 10 / 15 g shock → **rigid mount on the cradle is acceptable** with LC1D50AG7 + RE22R1AMR. If an unrated contactor is substituted, isolators sized on the **weighed** box (the A9f PS1010/Barry 1010 ranges are too stiff for a 9 kg box on 4 mounts) |
| Contactor | Any UL-listed 50 A 2-pole (Source pick LC1D50AG7, 3P with 2 used). Coil 120 V from secondary X1-X0 (L1-N) **or** 208/240 V across X1-X2. Closes through a **0.2-0.5 s on-delay (set 0.3 s)** |
| **Shunt-trip breaker A9g [E3.4 Source]** | **ABB SU202M-K50 (2CDS272337R0577)**, 2P 50 A, UL 489, 10 kA, K curve, + **ABB S2C-A1U** shunt trip, in a **Fibox AR1086CHSCT** 254 × 203 × 152 mm, ~1.9 kg, **at the X2700 inlet** (between bearers X2500/X3100), LFMC + drip loops. **UL 508A shop build or PE acceptance.** K curve 8-14 × In = 400-700 A vs the limited inrush ~155 A peak: no nuisance trip (A9c still required: unlimited ~1.6 kA would trip it) |
| Shunt drive | Coil 3.7 Ω → **~6.5 A at 24 V DC** (7.8 A at 28.8 V), 156 W for the pulse. **[E3.7i-5] MC024 C2-P9 DOUT** (the only controller on the UC10 hold-up) fires the **200 ms pulse** when the tender CLICK sends **SHORE-TRIP REQ** (CLICK DO → MC024 C1-P12) → **sealed 24 V relay, contacts ≥ 30 A DC** → coil, **1N5408 flyback diode** across the coil **[E3.5: now a 1.5KE36CA TVS across the shunt coil; relay VF4-65H11-S08 with 1N5408 across its own coil; 24 V from the UC10 DC-UPS, §0.11.1]**, **10 A fused 24 V branch**; 2 × 14 AWG in 1/2 in LFMC R5 (cabinet → A9g box, ~4 m, VD 0.54 V). The **CLICK** keeps the trip logic and **latches SHORE-TRIP; manual reset only** [E3.7i-5] |
| Shunt triggers | (1) snap-disc XC-THERM open; (2) BYPASS FAIL: SHORE-LIVE with BYPASS-AUX open > 1.0 s; (3) resistor-branch current > 2 s (current switch/CT on the resistor branch, PN TBD); (4) **drive-away: pony speed > 0 with SHORE-LIVE** (moving bit from the PLUS+1 MC050 DO or the PNOZ s30 standstill output, hardwired to the tender PLC). **The E-stop does NOT fire the shunt trip** |
| Trip feedback | Breaker open → the **A9d K-SH relays** (coils on the transformer secondary) drop → PLC DI SHORE-LIVE false confirms the trip. A8a and the single bond are unchanged |
| Coil feed | 2 × 14 AWG tap from the transformer secondary compartment to a 2 A time-delay fuse in the box (240.21(C)(2), ≤ 3 m), in the R2 raceway |
| Aux NO | → tender PLC DI **BYPASS-AUX**: SHORE-LIVE with BYPASS-AUX open > 1.0 s → alarm BYPASS-FAILED and **fire the A9g shunt trip** (latched, manual reset) **[E3.7i-5: CLICK latches and sends SHORE-TRIP REQ; MC024 C2-P9 drives the pulse]** |
| Thermal cut-out | NC snap-disc, **120 °C, auto-reset**, Klixon 36T / Airpax 5004 class (PN TBD) → tender PLC DI **XC-THERM**: open → alarm, shed all shore loads and **fire the A9g shunt trip** [E3.7i-5: via CLICK SHORE-TRIP REQ → MC024 C1-P12 → C2-P9 pulse]. The disc itself does not carry power-path current. Resistor on the Al back-plate with a **Bergquist Sil-Pad 900S** thermal pad |
| Primary protection | Pedestal 2P 50 A ≤ 125 % × 62.5 A = 78 A (NEC 450.3(B)) → protects the transformer and the 6 AWG primary |
| Secondary protection | 3-wire secondary → the 240.21(C)(1) primary-protection exception does **not** apply; **QO250 2P 50 A** protects the secondary conductors (240.21(C)(2) ≤ 10 ft) |
| Primary raceway R1/R2 | 2 × 6 AWG Cu THHN + 1 × 10 EGC in **3/4 in LFMC** (22.6 %); R2 adds the 2 × 14 coil tap (26.2 %) |
| Secondary raceway R3 | 3 × 6 AWG THHN + **1 × 8 AWG supply-side bonding jumper** in 3/4 in LFMC (34.9 %); **1 in LFMC if a spare 6 is pulled** (3/4 in = 44.3 %, fails; 1 in = 27.4 %) |
| Signal raceway R4 | Inrush box → cabinet PLC: 6 × 14 AWG THHN (Class 1 wiring, 725.48) in its own 1/2 in LFMC (18.5 %) |
| Secondary length | **[E3.6b] 2.58 m (TB-3.9), margin 0.42 m to 3.0 m, VD 0.18 %; re-measure = HOLD POINT.** ~~[E3.5] 2.39 m~~ E3.4: estimate ~2.7 m (transformer → Y~1100 → up through the deck **forward of X2881** (no under-deck run aft of X2900) → cabinet → QO2L70RB). **Limit 3.05 m (10 ft): measure on the build and keep ≤ 3.0 m** |
| Transformer | Acme T2535173S 15 kVA, 77.1 kg, 431 × 370 × 302 mm (unchanged) |
| Shore cap | 40 A per leg PLC shed (unchanged) |

- **CONFLICT (to Tender Bot / PE): bonding conductor transformer → QO2L70RB = 8 AWG Cu minimum, not the 10 AWG in the brief.** It is a supply-side bonding jumper (250.30(A)(2)), sized from Table 250.102(C)(1) on the 6 AWG secondary conductors. The 10 AWG primary EGC is fine (250.122, 50 A). The QO2L70RB → 185SE neutral and EGC stay 4 AWG (genset ground-fault return, §0.1b).
- **[E3.4, resolved by A9g] Failed bypass:** a failed or dropped-out contactor would leave the 2.2 Ω resistor in series with the load (~270 W with the charger running vs 60 W free-air rating). The A9g shunt trip now opens shore on BYPASS FAIL > 1 s, resistor-branch current > 2 s or the snap-disc, so the resistor only sees a short overload. Keeping the charger on the shed list is still recommended. Coil pickup sag (~76 V at 40 A through the resistor) is cleared by the same trip/reset sequence. **New flag (PE):** the shunt needs 24 V after shore is lost; the tender 24 V bus is battery-backed only through J-LT1 from loco BT-1. If the tender is ever on shore uncoupled from the loco there is no trip power → add a small tender-side 24 V buffer (battery or capacitor module) or interlock shore use to a coupled J-LT1.

#### 0.10.2 Source picks (rows A8b-A9f, G6-G8)
- A8b: head ZB5AD2 + ZB5AZ009 + ZBE1016 + **ZB5AZ902 anti-rotation plate**. **A8c superseded.**
- A9d: **3 ×** IDEC RJ2S-CL-A120 on SJ2S-05BS in a ~~**Hammond 1554T2GY**~~ **[E3.7k] DIN-railed, no sub-box** (K-SH1, K-SH2, ATS interposing).
- G6: Turck TN-UHF-Q300-NA-LNX; read range at 315-415 mm **to be field-tested** (sample tie, §17 test 7). G7: **28 × Confidex Ironside Classic M780** (UHF) **[E3.5: 36 + 36 StarBoard spacers, §0.11.5]**. The HF TW-R50 is not compatible with a UHF reader.
- G8: SPCWK is 74 mm deep, ~147 mm with its surface back box: the surface box **exceeds the Coach SPK 90 mm envelope** → recess/flush mount (74 mm) or Coach to provide depth. SoundTube CM31-EZ optional, **pending the owner's choice (Grokky relaying)**.

#### 0.10.3 Loco Bot answers
- Overspeed (Loco addendum option b): §0.6 and §0.8 updated. **15-tooth ring, 21 wide × 10 deep, root Ø180, OD 200**; **2 × ifm IG5594 M18** inductive PNP at a **2-3 mm gap**, on **separate brackets ≥ 50 mm apart circumferentially (≈ 28.6° at OD 200)** on the unsprung Y− axlebox; confirm against the PNOZ s30 sensor list. Setpoint **22.98 Hz** (7.00 mph at Ø650); 6 mph = 19.7 Hz; worn Ø630 trips at 6.78 mph. Tooth 21 mm and gap 20.9 mm both exceed the 18 mm sensor face and the 10 mm depth gives clean switching: the 30-tooth/M12 marginal-tooth concern is closed.
- BT-1 in the Y− pocket; amp shelf Z2400; fan CL-1 between bows 3-4; rear-wall split (24 V panel Y−, heater Y+) OK.
- **Jumpers (calc `E34.jumper_length`):** min hood-to-tender gap 1,281 mm at R70 (straight 1,430). Cord needed = 1,430 + 200 (outside-curve growth) + 50 (drawbar, ASSUMED) + 2 × 100 (connector exits, ASSUMED) + 200 loop slack = **2,080 mm**. **J-LT1 and J-LT3 2.0 m → 2.5 m; J-LT2 CAN cordsets 2.5 m.** Loop low point ~0.7 m below the connectors (~Z1,250-1,350): Tender/Loco to confirm clearance to the drawbar and hydraulic dry-breaks or add a jumper hanger. Tender-side receptacle position still open (Tender Bot). VD change negligible.

#### 0.10.4 Headlight interface row (for L-114 HL-1)
| Circuit | Voltage | Protection | Switching | Conductor | Connector / location |
|---|---|---|---|---|---|
| **HL** headlight **[E3.5: superseded by §0.11.4 — TVN95112 on the smokebox face, 4-core 14 AWG, DT04-4P]**, loco 24 V panel (rear wall Y−) → CN-1 → forward on SS− → smokebox front-ring grommet → lamp (L-114 HL-1: X600, Y−300, Z3400; L-109 bracket X380-520) | 24 V DC bus (22-28.8 V) | **5 A DC time-delay breaker/fuse, dedicated** | Cab switch **S-HL OFF / DIM / BRIGHT** (hardwired, always governs ON/OFF) + PLC override: MC050 DO **HL-DIM** (station-zone bit from the RFID/CLICK PLC) → relay **K-HLD** (24 V DC coil) diverts BRIGHT to LO. The PLC can only dim, never switch off; PLC fault = cab switch keeps control | **14 AWG Cu, 3-core (HI / LO / 0 V)**, ~15 m one way, VD 0.65 V (2.7 %) | **Deutsch DT04-3P / DT06-3S** (IP67/68) inside the smokebox at the bracket, drip loop, grommet in the front ring |

Lamp ASSUMED: **50 W dual-intensity 24 V LED** (2.1 A at 24 V, 1.9 A at 26.5 V; no lamp chosen yet; L-114/L-109 give no wattage). Already in the 24 V budget and 2 h reserve; E3.4 adds 0.05 A (K-HLD + 2 tender DIs). **Conflicts:** headlight top Z3695 > Grokky F2 condition (≤ Z3650 or mount on the smokebox face); L-109 "can top" vs §5.3/Trim F5 "smokebox face".

#### 0.10.5 Rail Bot (record)
Pedestal = stop − 14.4 m for all options. **[E3.7j] Layout F: stop ch 194.2, pedestal ch 179.8 (**RELEASED [E3.7k, Rail combined reply]**)** (was 195.8 / 181.4). Alt D values in §3.5/§10.5 are superseded; the §10.5 tag chainages must be re-issued for layout F. **[E3.7l-2] Rail rev 2.4: stop ch 187.6, pedestal ch 173.2 (E 723936.29 / N 4054972.11); electrical HOLD RELEASED, stake before pour.**

#### 0.10.6 Coach Bot rev C2 (E-341/E-342)
- PNL-1 Z1480-1961 = **667-1,148 AFF** (bottom ≤ 685: no protrusion issue). **NEC 110.26(A): 662.6 mm clear vs 914 mm required → STILL FAILS; open with Grokky** (drop/shift the last bench pair, move PNL-1 to the platform side of the end wall, or AHJ ruling).
- EU-A/EU-B ELM6L HO on a ceiling strut on CL, bottom **2,049 AFF** (≥ 2,032 OK). EU-M X3734-4074, Z2862-2956.
- EX-A/EX-B EXIT beside the end door, Y+430-735, **1,527-1,736 AFF**: **accepted on conditions:** on the latch side, visible down the aisle, plus a low-level photoluminescent exit marker at 150-450 AFF **[E3.5 C3: PL-A/PL-B 300 × 250 at 150-400 AFF, latch side Y+: met]**. **PE/AHJ FLAG** (UL 924 / NFPA 101 placement on a vehicle).
- C4 door switch PS-DY± on the A-end SCP-04 post X1305-1343, **1,367-1,427 AFF** (latch side to confirm with the door supplier).
- Raceways: **RW-AC1 3 × 3/0 XHHW-2 + #6 in 2 in LFMC (26.2 %); RW-AC2 3 × #4 XHHW-2 + #6 in 1-1/4 in LFMC (19.8 %), separate raceways; RW-HV 1 in LFMC.** Checked against NEC Ch. 9 Table 4/5: agree.
- Not adopted in E3.4 (still G14): HVAC on hold; U1 2 × 2P40 / C4-U 2 × 2P25 breakers; 70 A feeder with U1; 39.1 kW cold-start flag.

## 0.11 Rev E3.5 change set (28 Oct 2026). Where this section and older text disagree, THIS SECTION WINS

Inputs: Source A9h/A9i (relayed), Tender `design_basis.md` §11.12-11.14a (TB-3.6/3.7/3.8), Loco `L-114_interfaces.md` rev E3, Rail `route_redline/electrical_interface_F.*`, Coach `electrical_provisions_for_electro.md` rev C3 + `build/fitout.py` R2 geometry, Stress `loco_L4/genset_recheck.md`, Grokky decisions (R2 final, 62.1 basis, stagger + step 0.5, FS12 not ordered). `/workspace/train/` not edited.

#### 0.11.1 Shore shunt trip: relay branch A9h + DC-UPS A9i

| Item | E3.5 |
|---|---|
| 24 V source | **PULS UC10.241** supercap DC-UPS (6 kJ, 15 A out, 0.5 A for 340 s, −40..60 °C, 126 × 124 × 117 mm, 1.15 kg, UL 508 E198865), charged by a **PULS CP10.241** (24 V 10 A, 39 mm, UL 508, 0.5 kg) fed from the **transformer secondary** (shore only). Replaces the TB-3.6 2 × 7 Ah TPPL buffer + float charger (REMOVED). **[E3.6f] AGM fallback DELETED.** Alternate: Phoenix QUINT4-CAP/24DC/10/8KJ (1.6 kg) only if its clearances fit |
| Location | Tender cabinet lower bay: TS35 X3460-3660, rail face Y1120, centre Z1250; module envelope Y990-1120, Z1175-1325; convection zone Z1150-1350; 3 mm Al backplate X3450-3670; 48 mm to the SENS keep-out (Z1398), 24 mm to the QO2L70RB |
| Pulse path | UC10 out → **A9h fuse Littelfuse 0287010.H 10 A** (clipped FHAC holder) → **TE VF4-65H11-S08** NO contact (relay in the A9g Fibox box, socket VCF4-1002 + 1-1393310-9) → S2C-A1U coil 3.7 Ω (6.5 A at 24 V, 7.8 A at 28.8 V, 200 ms, ~31 J) → 0 V. Contacts break ~20 A at 24 V: **accepted** (6.5-7.8 A) |
| Suppression | **1.5KE36CA bidirectional TVS across the S2C-A1U coil** (replaces the E3.4 1N5408 at the shunt: faster coil collapse, clamps at ~50 V, below the contact rating); **1N5408 across the relay coil** |
| Drive | **MC024 C2-P9** DOUT (~76 mA: 67 mA coil + 9 mA in the built-in 2.7 kΩ) → relay coil. **[E3.7i-5] Rating confirmed: C2-P9 is a 3 A PWMOUT/DOUT, 76 mA = 2.5 % of rating.** Request comes from the CLICK (SHORE-TRIP REQ → MC024 C1-P12). The CLICK latches SHORE-TRIP; manual reset only (unchanged) |
| Energy | 6 kJ vs ~31 J per pulse → ~96 pulses at 50 % usable; MC024 logic hold-up 0.5 A for 340 s |
| Permissive | **The PLC refuses shore enable unless the UC10 24 V is present** (UC10 OK/ready contact to a PLC DI) |
| Temperature | NTC on the UC10 → PLC alarm **55 °C** (rating 60 °C), logged during the hot-soak test (§17 4d) |
| Fuse location note | The 14 AWG run cabinet → A9g box (~4 m) is protected by the UC10 current limit; put the FHAC holder at the UC10 output **in the cabinet** so the fuse also protects the run (Source/Tender to confirm; if it stays in the A9g box, add a second 10 A fuse at the UC10) |
| **Flag** | The CP10 is fed from the transformer secondary, so on genset the UC10 is not charged and runs down after ~340 s at 0.5 A. **The MC024 logic must stay on the main 24 V bus with the UC10 only as diode-OR hold-up, never its sole supply.** Tender/PE to confirm the wiring |
| Loads | 24 V bus: +0 A continuous (DO + relay coil only during the pulse). 120 V shore (secondary L1-N): CP10 ~10 W standby, ≤ ~100 W while recharging the UC10 [ASSUMED]. Genset 120 V: no change (1.05 kW tender allowance). The removed TPPL float charger is deleted from both lists |

Closes **T-B4(h)** and the E3.4 flag "shunt needs 24 V when uncoupled".

#### 0.11.2 Tender TB-3.6 / 3.7 / 3.8 record

| Item | Value |
|---|---|
| Transformer | Wiring compartment faces **+Y (Y+151)**. 4 × **Barry Cupmount UC2040** isolators, hard stop ≤ 10 mm |
| Secondary run | **[E3.6b] 2.58 m (TB-3.9, deck crossing X2896 OK)** ~~2.39 m~~ (polyline 2.04 × 1.10 + 0.15 m), margin 0.66 m under 3.05 m (240.21(C)(2)). **HOLD POINT: re-measure on the build** (replaces the E3.4 ~2.7 m estimate) |
| X400 front-wall receptacles | Han 24B (J-LT1) **Y+800 / Z2010**; M12 CAN1 **Y+600 / Z2060**, CAN2 **Y+600 / Z1960**; L14-20 inlet (J-LT3) **Y+1000 / Z2010** |
| Jumper hanger | **X330-400, Y+700..+900, Z1540-1660** (saddle ~Y+800 / Z1600). With the hanger: loop Z1192 at R50, 356 above the drop box **PASS**; without: Z1069, 233 → **FAILS ≥ 290**. **Hanger is REQUIRED** |
| Shunt (A9g) box | **X2600-2803, Y1000-1152, Z680-934**, handle ~Z810 (replaces "at the X2700 inlet") |
| Inrush box | **Fibox AR12106, rigid**, X2360-2614, Z345-650 (replaces X2360-2665 / Z380-685) |
| ATS 185SE | Handle ~Z1380-1398: OK (NEC 404.8) |
| PTI-38 175 A main | Handle height unknown (≤ the 864 mm unit height above its base). **Fallback disconnect reserved: QOM2175VH in a QOM22225NRB, X2560-2777, Y1138-1244, Z1110-1739, handle ≤ Z1639** |
| Tender mass | 8,571.6 kg |

#### 0.11.3 PTI-38 genset main breaker (listed 3-pole)
No SLD change if only 2 poles are used or the 3rd pole is a ganged switched neutral; it matters only if the alternator is 3-phase or reconnectable. **Specify:** factory-connected **1-ph 120/240 V 3-wire**; ganged **175 A at ≥ 240 V**; **AIC ≥ the available fault current**; **no N-G bond at the genset** (single bond per §0.1b/§0.9); **EGC genset frame → tender frame**. Vendor questions held in the owner batch.

#### 0.11.4 Loco L-114 E3 (headlight, jumpers, tone ring)
- **Headlight HL-1 [closes G17]:** **Teknoware TL-TVN95112** PAR56, 24 V nom (16.8-50 V DC), heated glass, 50 W max, Ø177 × 127, 2.1 kg, IP66 front / IP65 back (alternate TVN95012 unheated 30 W). Smokebox FACE mount HL-1M (box X50-300, Z3344-3640), **top Z3640 ≤ Z3650: OK**.
- **Route HL-1R (~13 m):** CN-1 → forward on SS− → B1 → grommets X405 / Y−400 (deck Z1605, can bottom Z1799) → DT connector inside the can at X450 / Y−300 / Z~3250 with a drip loop → M20 IP68 gland X420 / Y−200 / Z3396.
- **Cable: 4-core 14 AWG** (+24 FULL, +24 DIM/select, 0 V, spare), **Deutsch DT04-4P / DT06-4S** (was 3-core / DT 3-pin), because the lamp pinout is unpublished (vendor batch). VD 0.56 V (2.3 %) at 2.1 A. Inrush ≤ 5 × nominal (~10.4 A) → the 5 A DC time-delay fuse holds. K-HLD switches FULL ↔ DIM line (or the select input once the pinout is known).
- **Jumpers at R70 (Loco):** 2.5 m cords, loop bottom **Z1080**; clearances drawbar 630, safety chains 355, **loco drop box 235**, deck end 126. My E3.4 parabolic estimate (Z1250-1350) under-estimated the sag. **CONFLICT resolved conservatively: 235 < Tender's ≥ 290 → fit the Tender jumper hanger (§0.11.2).** Dry-breaks stay on Y− (DBK-1).
- **Tone ring:** 15 teeth, 22.98 Hz **confirmed**.

#### 0.11.5 Rail Layout F (replaces Alt D in §10.5)
See §10.5 (rewritten). Run time recomputed with the E3 method (`E35.rfid_layout_F`). Mounting: 38 mm StarBoard spacer milled to 35.0 mm, M4 × 20 button heads, tag top 47.2 mm above the tie top (≤ 50), reader face **290 mm ARL** (was 265), nominal gap ~347 mm. **36 Ironside M780 + 36 spacers** (19 fixed + 11 scene + 6 spare).

#### 0.11.6 Hot case, lights, load shed (Grokky + Stress `genset_recheck.md`)

| Item | E3.5 |
|---|---|
| OA basis (Grokky FINAL) | **ASHRAE 62.1, one HE05IN per coach: 279 cfm regular, 126 cfm coach 4** |
| Governing hot case | **G1-f: 27.85 kW running / 29.35 kW peak** at the 1.5 kW decoration cap; 3.65 kW margin to the 33.0 kW shed point |
| Sensitivity: 524 cfm plan-OA | G1-b 30.99 / 32.49 (expected deco); **31.23 / 32.73 at the 1.5 kW cap** |
| Lights reconciliation | Stress's 0.8 kW LED load is already inside the 1.26 kW decoration line: **no change**. Plan-OA 31.23 / 32.73 at the cap; G1-f 27.85 / 29.35 |
| 2 ERVs per coach | +1.03 kW train (recorded, not adopted) |
| ERV open item | HE05IN AHRI effectiveness at ~280 cfm: **0.55 ASSUMED** |
| COP sensitivity | Plan-OA case: peak reaches 33 kW at COP 2.45-2.47 and 35 kW at COP 2.28-2.30 (vs 2.5 assumed). G1-f: ~33 kW only at COP ~2.16 [ESTIMATE from ~23.1 kW cooling input] |
| SENS charger | 1.64 kW at worst load + recharge vs the 1.05 kW allowance. **Allowance NOT raised** (plan-OA peak would become 33.08 kW, over the shed point). G1-f peak with 1.64 kW = 29.94 kW. **Step 0.5 added** |
| **Step 0.5** (APPROVED) | Genset P > 32.5 kW for 5 s → PLC current-limits or pauses the SENS charger (remote enable / current-limit input); the loco battery carries the 24 V bus. **Override: bus < 24.0 V → charger back on regardless.** Restored first-in-last-out with the other steps (< 31.0 kW for 120 s) |
| **Staggered restart 11b** (APPROVED) | After ANY genset start/restart (incl. an ATS transfer and step-4 recovery) the PLC closes the coach HVAC contactors / HVAC-EN **one coach at a time, ≥ 30 s apart** (plus the 3 min anti-short-cycle), unless Mitsubishi confirms a demand input |

#### 0.11.7 Coach C3 + R2 end hood (Grokky FINAL) [E3.6: coordinates and runs SUPERSEDED by Coach C4, §0.12.1]
- **PNL-1:** interior B-end wall, latch side Y+, **X8877-8992, Y450-825, Z1480-1961**. NEC 110.26 914 × 762 clear (depth 1,067.6 mm; rows re-pitched 751.8 mm; all seats kept; crew seat 6325 → 6015) → **G18 (662.6 mm) CLOSED**. **Headroom 2.0 m FAILS** on the low bow reading (1,868 mm; 2.0 m only up to Y951) → **PE/Grokky open item (G20)**.
- **HVAC outdoor units = R2 END HOOD (top Z3270), FINAL.** R1 roof pods and the underfloor rows are deleted. Geometry from Coach `build/fitout.py` R2 (rev C4 draft) — **EXACT COORDINATES PENDING Coach Bot C3 revision**: FS12 OD upright on the hood, X420-705 from each end sill (A: X420-705; B: X9455-9740), Y ±400, Z2723-3273; non-fused DS on the hood deck Y+ (A: X740-890; B: X9270-9420; Y600-850; Z2703-3003); line set + conduit through glands in the **eave front face X968 / X9192** (no roof-skin penetration).

| Run | Path (X, Y, Z), pending Coach C3 | Raceway | Branch |
|---|---|---|---|
| **RW-HV-B** (OD2 / DS-2, B-end hood) | PNL-1 top (8930, 760, 1961) → (8930, 760, 2620) → eave gland (9192, 760, 2620→2760) → DS-2 (9345, 725, 2760) | **~1.3 m 1 in LFMC** + ~0.8 m DS → unit whip | 2P 15 A, 2 × 10 AWG + 10 EGC; VD 0.09 % |
| **RW-HV-A** (OD1 / DS-1, A-end hood) | PNL-1 top (8904, 800, 1961) → (8904, 800, 2620) → Y+ eave cove (8904, 1300, 2620) → (968, 1300, 2620) → (968, 760, 2620) → eave gland → DS-1 (815, 725, 2760) | **~10.0 m 1 in LFMC**, separate from RW-INT EMT and the RS-PNL-F 1-1/4 in feeder riser (X8956, Y1015) | 2P 15 A, 2 × 10 AWG + 10 EGC; VD 0.39 % |

Fill 3 × #10 = 0.0729 in² = 8.3 % of a 1 in LFMC. RS-PNL-H and the underfloor HVAC raceway stay deleted (C3). Inter-car: B-end hood unit to the next coach's A-end unit 840 mm + 200 mm pin gap; the DS sits on Y+, clear of the J-CC/AC jumpers at the coupler.
- **FS12: do NOT order** — the owner's season answer (G14) is pending. **CONFLICT: Coach rev B provisions line 128 says "APPROVED"; not adopted** until G14 is answered.
- **Speakers:** 150 mm cavities at X2544 / 4300 / 5800 / 7496, Z2910-3060. SPCWK + back box ~147 mm → **3 mm margin** (tight; check the bow tolerance); CM31-EZ (88.9 mm, 1.4 kg) is the alternate.
- **EXIT:** LQM on the latch side Y+ (Y430-735, Z2340-2549), sightlines clear; photoluminescent **PL-A/PL-B 300 × 250 at 150-400 AFF** (was 150-450); coach 4 also PL-SY. Door hinged Y− (assumed); regular A-end door 80° stop.

#### 0.11.8 New / changed conflicts (E3.5)
1. Jumper loop: Loco 235 mm to the loco drop box vs Tender ≥ 290 → **hanger mandatory**.
2. ~~[E3.6 CLOSED: CSV fixed]~~ `electrical_interface_F.csv` pedestal row says "stop − 14.7 m", ch 181.1, inlet band 180.8-181.4; the agreed rule is **14.4 m / ch 181.4** → Rail Bot to fix the CSV.
3. ~~PNL-1 headroom 1,868 < 2.0 m (G20)~~ **[E3.6a CLOSED: HIGH bow profile adopted, 2,065 mm]**
4. Coach C3 shows R1 roof pods; Grokky R2 is final → Coach Bot C3 revision (coordinates pending).
5. Coach rev B "APPROVED" vs FS12 "do NOT order" (G14). **[E3.6 CLOSED: Coach C4 says working basis only, not to be ordered]**
6. ~~CP10 dead on genset~~ **[E3.6 CLOSED, Tender confirmed E3.6b: CP10 on a QO142L225PGRB 15 A branch, MC024 on the bus, UC10 diode-OR, §0.12.5]**
7. Layout F adds ~1.4 min per run: 14 trips per 5 h evening (was 15).

---

## 0.12 Rev E3.6 change set (28 Oct 2026). Where this section and older text disagree, THIS SECTION WINS

Inputs: Coach `electrical_provisions_for_electro.md` **rev C4** (E-341/E-342 rev C4, C4 fit check), Rail pedestal UTM (CSV fixed), Tender decisions relayed by the parent (confirmed by Tender in E3.6b, §11.15b-c). `/workspace/train/` not edited (L3 `calcs/erv/erv_sizing.json` read for the ERV check).

#### 0.12.1 Coach R2 hood coordinates (Coach C4, replaces the §0.11.7 "pending" values)
All coaches identical; B end mirrors at X → 10160 − X (checked: DS-2, OD2 and GL-P2 are exact mirrors of DS-1, OD1 and GL-P1).

| Item | A end | B end | Y / Z |
|---|---|---|---|
| FS12 outdoor unit (WORKING BASIS ONLY, **do NOT order**, G14) | HP-OD1 X420-705 | HP-OD2 X9455-9740 | \|Y\| ≤ 400, Z2722.8-3272.8 (summer envelope X400-868 / X9292-9760, Y ±550, to Z3297.8) |
| Indoor head | HP-ID1 X1168-1402 (A-end wall Y−) | HP-ID2 X8758-8992 (B-end wall Y−) | Y−1345..−420, Z2250-2555 (1,437-1,742 AFF) |
| Power gland (roof fascia) | GL-P1 X965-968 | GL-P2 X9192-9195 | Y+1232..+1268, Z2720-2755 |
| Line-set gland | GL-L1 at X968 (LS-1 route) | GL-L2 at X9192 | Y−932..−868, Z2705-2768 |
| Disconnect (NEMA 3R non-fused, lockable, ≤ 100 deep) | DS-1 X475-725 | DS-2 X9435-9685 | Y+320..+420, Z2013-2313, handle 1,200-1,500 AFF. **[E3.7b] U-bolt mounted only (Coach F9(5)); Y430 drop needs a ~10 mm offset at the hub** |

| Run | Path (Coach C4; names per C4.1) | Length | Raceway | Branch | VD |
|---|---|---|---|---|---|
| **RW-HV1** (PNL-1 → **A hood**, DS-1, HP-OD1) | (8930, 760, 1961) → (8930, 760, 2620) → (8930, 1250, 2620) → Y+ eave cove, inboard of RW-INT (Y1300) → (1200, 1250, 2620) → (1200, 1250, 2735) → GL-P1 (968, 1250, 2735) → (650, 1250, 2720) → (650, ~~380~~ **430**, 2720) → DS-1 top (650, ~~380~~ **430** + jog, 2313) **[E3.7b, Coach C4.2 F9: clears the sub-base rail]** | ~~10.82~~ **10.83 m** raceway (Coach ~10.5), ~12.1 m branch | 1 in LFMC to the gland; **3/4 in LFMC on the hood** | 2P 15 A, 2 × 10 AWG + 10 EGC | **0.42 %**; 0.64 % upsized |
| **RW-HV2** (PNL-1 → **B hood**, DS-2, HP-OD2) | (8904, 800, 1961) → (8904, 800, 2620) → (8904, 1250, 2620) → (8960, 1250, 2735) → GL-P2 (9192, 1250, 2735) → deck (9510, 1250, 2720) → (9510, ~~380~~ **430**, 2720) → down the inboard face of the Y+ post → DS-2 top (9510, ~~380~~ **430** + jog, 2313) **[E3.7b]**; load side back up the post | ~~3.06~~ **3.07 m** raceway, ~4.4 m branch | as RW-HV1 | 2P 15 A, 2 × 10 AWG + 10 EGC | **0.15 %** (FS12 MCA 10 A); 0.23 % upsized (#8, 24 A) |

- **Fill (THHN):** 3 × #10 = 7.3 % in 1 in, 11.7 % in 3/4 in; upsized 2 × #8 + #10 = 17.4 % in 3/4 in. All ≤ 40 % (corrects the E3.5 "0.0729 in² / 8.3 %" figure, which used THW areas).
- **Hood drops 3/4 in LFMC** because the fascia band above the hood skin is only 67 mm: reduce 1 in → 3/4 in at a fitting inboard of the gland; the 3/4 in connector (~28 mm knockout) fits the 35 mm gland envelope and its locknut/sealing ring fits the 67 mm band. Coach to confirm the gland is cut for 3/4 in.
- **Naming [E3.6a, per Coach C4.1]:** straight numbering. **HVAC-1 (2P 15 A) → RW-HV1 → DS-1 → HP-OD1 (A hood, 10.83 m [E3.7b Y430], VD 0.42 %); HVAC-2 (2P 15 A) → RW-HV2 → DS-2 → HP-OD2 (B hood, 3.07 m [E3.7b Y430], VD 0.15 %).**
- **Disconnects (NEC 440.14):** in sight of the unit (DS top 0.41 m below the unit base), readily accessible from the end platform. **G23 [NEW, PE/AHJ]: the walkway between the DS face and the opposite post is 740 mm (840 between posts) vs the 110.26 914 mm working-space depth.** Fallback: re-face the DS so the working space runs along the platform, or a lockable breaker at PNL-1 if the AHJ accepts it.
- The E3.5 working routes RW-HV-A/RW-HV-B (eave-face glands at Y760) are superseded.

#### 0.12.2 ERV branch RW-ERV (Coach C4)
- **Unit:** one RenewAire HE05IN per coach in the mid-car roof pod **[E3.6g, Coach C4.1] X4085-4965 (centred on X4525), |Y| ≤ 478, Z3121-3428** (was X4640-5520). The gland position follows Coach's C4.1 drawing. Power gland **GL-E X5085-5115, Y+285..+315, Z3060-3121**.
- **RW-ERV:** (8880, 720, 1961) PNL-1 top → (8880, 720, 2620) → (8880, 1200, 2620) → (5100, 1200, 2620) → (5100, 1200, 2850) → (5100, 600, 3050) → (5100, 300, 3060) → GL-E (5100, 300, 3121): ~~6.14 m~~ **[E3.6g] 6.51 m (Coach C4.1)**, 3/4 in LFMC (Coach ASSUMED), 2 × 12 AWG + 12 EGC (7.4 % fill). The waypoints above are C4; Coach's C4.1 route governs.
- **Load 120 V 343 W max (2 EC fans), 2.9 A. Breaker 1P 20 A (was 1P 15 A ERV), 12 AWG, VD [E3.6g] 0.23 % (was 0.22 %).** Space count unchanged (11 of 12).
- **Disconnecting means:** the ERV is not in sight of PNL-1 → lockable breaker with a lock-off device at PNL-1 (NEC 422.31(B) / 430.102(B) exception), or a local switch at the pod. PE to confirm.
- **[E3.6g] ERV-OFF relay KR-ERV (per coach):**
  - **Coil:** 24 V DC on **J-CC 33** (ERV-OFF, energize-to-stop) and 0 V on pin 2.
  - **Contact:** the **NC contact is wired in series with the HE05IN EN-COM** enable terminals. That circuit is the unit's own Class 2 24 VAC dry contact with a **50 mA minimum**, so the relay needs **gold-plated or bifurcated contacts** rated for dry circuits. **[E3.6h, Source 3.10] Phoenix PLC-RSC-24DC/21AU** (gold), pending the HE05IN EN current. The alternate is PLC-RSC-24DC/21 (AgSnO2) if the EN current is high enough.
  - **Fail-safe:** a broken wire or lost coil supply lets the ERV run.
  - **Location [E3.6i]:** on the **DIN rail of the coach 24 V trainline junction box**, where J-CC 33 lands; Coach to confirm whether that box is CB-1 / CB-1A. ~~Own enclosure at X8902-8992, Y500-700, Z1300-1450 (Spelsberg AK 5)~~ is **retired, and the zone is released**.
  - **Separation:**
    - **[E3.6i]** The junction box is Class 2 / 24 V only, with no 120 V conductors in it, which satisfies **NEC 725.136**.
    - A CL2 cable runs to the pod, kept out of the RW-ERV raceway.
    - Inside the HE05IN control box, keep the 725.136(D) separation or a barrier from the 120 V wiring.
  - **Workspace:** NEC 110.26 does not apply (< 50 V).
  - The **120 V feed-contact fallback is deleted**.

#### 0.12.3 Genset: ERVs in the 29.35 kW peak (confirmed)
L3 G1-f 27.7 kW = no-ERV 32.19 − ERV saving 4.76 + **fan delta 0.27 kW** (`train/calcs/erv/erv_sizing.json`, ashrae621), and the 4.288 kW coach aux already carries a **250 W fresh-air fan per coach**. So the G1-f 27.85 / 29.35 kW basis includes 4 ERVs at 1.27 kW (317.5 W each). **At the 343 W nameplate: 4 × 343 = 1.372 kW → +0.10 kW → 27.95 running / 29.45 kW peak**, margin 3.55 kW to the 33.0 kW shed point. G1-f still governs; no shed-ladder change.

#### 0.12.4 Shore pedestal UTM (Rail; CSV fixed)

| Layout | Pedestal ch (stop − 14.4 m) | UTM E | UTM N |
|---|---|---|---|
| **F [E3.7j] (**RELEASED [E3.7k, Rail combined reply]**)** | **179.8** | **≈ 723934.40** | **≈ 4054978.41** | **[E3.7l-2] → ch 173.2: E 723936.29 / N 4054972.11 (Rail rev 2.4; my −6.6 m check 723936.32 / 4054972.10).**
| F (E3.6, superseded) | 181.4 | 723933.93 | 4054979.94 |
| A | 143.3 | 723939.18 | 4054927.66 |
| D | 189.9 | 723912.20 | 4055053.91 |
| E | 197.1 | 723929.97 | 4055000.28 |

The plan did not quote UTM before; these are now recorded in §3.5. Alt D's pedestal is 189.9 (the plan's older "ch 190" is that value rounded). **`electrical_interface_F.csv` now reads stop − 14.4 m / ch 181.4: the E3.5 discrepancy is CLOSED.**

#### 0.12.5 Tender DC-UPS feed and hanger (CONFIRMED by Tender, `design_basis.md` §11.15b-c, TB-3.9) [E3.6b]
| Item | Confirmed layout |
|---|---|
| DIN rail | TS35 **X3390-3640** (250 mm, 245 needed), backplate X3380-3650. Left to right (from −X): **A9h 10 A fuse** terminal (15 mm, ATO type ASSUMED by Tender) → **CP10.241** (39 mm, **0.6 kg**) → **UC10.241** (126 mm, 1.15 kg) → **YR20.242** diode-OR (32 mm, 250 g, 2 × 10 A in / 20 A out). Gaps 5 mm; modules Z1188-1312, 38 mm free above and below |
| Diode-OR | **YR20.242 IN1 = main 24 V bus (SENS / loco BT-1), IN2 = UC10 output, OUT → MC024 logic.** MC024 stays on the main bus; UC10 is hold-up only |
| Thermal | 10k NTC → PLC analog input, **alarm 55 °C**; fan reserve 80 × 80 × 25 at **X3670-3700**, Y1015-1095, Z1210-1290 |
| Alternate | **Phoenix QUINT4-CAP DROPPED** (230 mm > 200 mm zone) |
| CP10 feed | **Square D QO115 1P 15 A in the QO142L225PGRB, space 15 (or the first free 1P space), ATS load side (live on genset or shore). Label "DC-UPS 24 V, DO NOT SHED"; NOT on any load-shed circuit.** 2 × 14 + 14 EGC THHN in 1/2 in LFMC from the panel back knockout (X3300 Y1129 Z1250, ASSUMED), **0.87 m** (VD ≈ 0.02 % at 1 A) |
| In-cabinet wiring | **120 V in covered wire duct, with a finger-safe cover on the CP10 input terminals; 24 V leads open in slotted duct** (answers Tender's "open lead" question: OK at 24 V, not at 120 V) |
| A9h fuse / run | 10 A fuse at the UC10 output, first position on the rail. Run to A9g: 2 × 14 AWG in 1/2 in LFMC, **1.37 m** (supersedes "~4 m"): **≈ 0.2 V** at ~7 A; 0.28 V (1.2 %) even at the full 10 A |
| Charger drop bay | **X3260-3390 (130 mm, was 180): OK**, keeping the SENS clearances 102 mm bottom / 152 mm top |
| Jumper hanger | **MANDATORY** (§0.11.2; 1.5 kg already booked) |
| Loads | Tender 120 V +~0.01 kW standby, ≤ ~0.1 kW while the UC10 recharges [ASSUMED]; inside the 1.05 kW allowance, on genset and shore. 24 V bus unchanged |
| Shore secondary | **2.58 m (was 2.39)**, 3 × 6 AWG in 3/4 in LFMC: **VD 0.18 % at 50 A (240 V), 0.36 % L-N**; ≤ 3.0 m (240.21(C)(2)) PASS, margin 0.42 m. **Deck crossing X2896 OK** (15 mm aft of X2881 but 188 mm outboard of the Y ±760 truck zone; grommet and clamps within 300 mm). **Re-measure HOLD POINT stays** |
| Shore primary | **1.19 m** (Electro estimate was 1.5) |

- The UC10 shore-enable permissive stays as in §0.11.1.
- **Closes:** E3.5 conflict 6, T-B4(k) and (l), and the E3.6 "pending Tender" status.
- **Note:** Tender rail-mounts A9h as an ATO fuse terminal (type ASSUMED). The 0287010.H 10 A is an ATO blade, so a DIN ATO fuse terminal replaces the FHAC in-line holder (buy list A9h).

#### 0.12.6 Panel schedules, space by space [E3.6c] → `panel_schedules.md`
The space-by-space schedules for the Tender panel and the coach panels are in **`panel_schedules.md`** (calc_out.json `E36c`). Tender asked for this in §11.16d. Where the schedule and older breaker lists disagree, the schedule wins.

**Tender QO142L225PGRB** (row r = spaces 2r−1 / 2r; odd rows L1, even rows L2; handle Z = 1822 + (8 − r) × 25.4):
- **1-4:** BLANK (handles above Z1950).
- **5/7:** J-LT3 2P 20 A GFCI multiwire (L1 cab heater, L2 loco deco).
- **6/8:** Acuvim-L + ATS-sense 2P 15 A.
- **9:** lights. **10:** receptacles GFCI.
- **11:** SENS charger (L2, step 0.5 via remote enable).
- **12:** ATS heater (L2).
- **13:** 12 V maintainers. **14:** tender deco GFCI (1a/1b).
- **15:** QO115 "DC-UPS 24 V (CP10.241), DO NOT SHED" (row 8, L2, Z1822).
- **16:** PTI-38 block heater. **17:** V3307 coolant heater.
- **18:** SPARE.
- **19-22:** QO2225SL trainline sub-feed lugs [E3.6f].
- **23-42:** 20 free spaces [E3.6f; was 24].

The **trainline J-AC has no branch breaker.** **[E3.6f, Source 3.9]** It is fed from **Square D QO2225SL sub-feed lugs** (225 A 2P, 4 AWG-300 kcmil) at **QO142 spaces 19-22**. The alternate is the Mersen MPDB66003 + MPDBC6667. Neutral and ground lugs are **TBD by Source**.
- ~~PDB box reserve X3050-3250 above the ATS / 3R side-box fallback~~ **DELETED [E3.6f].**
- **The panel mounts upright with its main lugs at the top** (Tender 11.20c). The line-side 3/0 from the ATS still lands on the top main lugs.
- **Trainline route (Tender TB-3.13c, supersedes TB-3.13 and TB-3.13b; calc `E36f.trainline_route`):**
  - The 3 × 3/0 + #6 EGC run from the sub-feed lugs at spaces 19-22 up the +X gutter.
  - They leave through a **top knockout at X3560/Y1184 (ASSUMED)**. Square D's data sheet gives the 8R box (375 W × 965 H × 115 D, NEMA 3R) but I found no knockout drawing. A 2 in top entry on a 3R box needs a listed raintight hub (Source). The NEC 312.6 gutter bending space for 3/0 is to be checked.
  - **Waypoints:** (3560, 1184, 2075) → (3560, 1184, 2140) → (3700, 1184, 2140) → (3700, 872, 2140) → **NEMA 3R pull box at (3700, 872, 880)** → (4800, 872, 880) → (4800, 872, 600) → (4800, 560, 600) → **J-AC back box (5200, 560, 600)**.
  - **Raceway 3.87 m, 270° per pull.** Conductor 4.18 m (4.78 m design), **VD 0.15 % at 143 A / 0.12 % at 112 A**, fill 26.3 % in 2 in LFMC.
  - **Aft-bay drop at X3700/Y872:** 42 mm to the cabinet back wall and 60 mm to the X3800 firewall, with **cushioned clamps ≤ 400 mm** at Z2080, Z1720 and Z1360, plus the sealed deck fitting at Z1100. Clamps elsewhere are ≤ 0.9 m and ≤ 300 mm from each fitting, about 9 in total.
  - **Nothing hot within 100 mm.** The nearest item is the MR group at 357 mm. The exhausts, genset, heaters, transformer and inrush resistor are all > 0.9 m away. This meets Grokky's ≤ 600 mm clamp / 25 mm clearance rule.
- **Rear receptacles (Tender 11.20d):**
  - **J-AC** [5300-5390, Y+480..640, Z480-640], face aft at X5390.
  - **J-CC** [5300-5390, Y−640..−480, Z500-620].
  - **Dummies** at |Y| 680-840.
- **Heater contactors:** **K-BH / K-CH** are on the new rail R2, X3651-3761, Z1620-1705, above K-SH. Spaces 16/17 are the engine heaters (400 W block; 1,000 W coolant ASSUMED, AWAIT AIE), each switched by a 24 V contactor that the PLC enables.

**Coach QO112L125PGRB typical:**
- **1/3:** HVAC-1 2P 15 A PROVISIONAL (FS12), 10 AWG, 30 A DS.
- **2/4:** HVAC-2.
- **5:** ERV. **6:** lights-A. **7:** deco GFCI → AC-1 contactor. **8:** 24 V PSU/intercom.
- **9:** lights-B. **10:** emergency. **11:** receptacles GFCI.
- **12:** space (11 of 12 used).

**Coach 4:** the 1P legs are mirrored.

**Balance at G1-f: L1 13.73 / L2 14.15 kW, imbalance 0.42 kW ≈ 3.5 A (3 %).**

#### 0.12.7 Coach C4 fit check
- PNL-1 clear depth 1,067.6 mm (110.26 OK).
- **Headroom 2,065 mm under a bow on the HIGH bow profile ≥ 2.0 m: G20 CLOSED [E3.6a] — HIGH profile adopted (Grokky ruling via Coach).**
- A-end door first contact at 83°, so the 80° stop holds. EXIT sightlines OK.

#### 0.12.8 Conflicts / flags (E3.6)
1. **G23 (NEW):** DS-1/DS-2 working space 740 mm vs 914 mm (110.26), PE/AHJ.
2. ~~RW-HV1/RW-HV2 naming crossed~~ **[E3.6a CLOSED per Coach C4.1: straight numbering, RW-HV1 = A hood / DS-1 / OD1, RW-HV2 = B hood / DS-2 / OD2]**
3. **RW-HV1 length:** 10.82 m along Coach's polyline vs Coach's "~10.5 m". VD is negligible either way.
4. ~~G20 hinges on the bow profile~~ **[E3.6a CLOSED: HIGH adopted, 2,065 mm PASS]**
5. **ERV disconnecting means** at PNL-1 (lockable breaker) needs PE acceptance. ~~ERV pod moving to ~X4525 centre in C4.1; RW-ERV length to be updated~~ **[E3.6g] done: pod X4085-4965, RW-ERV 6.51 m, VD 0.23 %.**
6. ~~Tender items pending~~ **[E3.6b CLOSED: Tender confirmed, §0.12.5]**
7. **FS12 stays do NOT order (G14).** Coach C4 now agrees ("WORKING BASIS ONLY, NOT TO BE ORDERED"), so the rev B "APPROVED" conflict is **closed**.
8. **[E3.6c] Trainline tap ([E3.6d] enclosure of about 150 × 200 × 120 reserved beside the QO142 main lugs; coordinates AWAIT Tender; part still OPEN; [E3.6e] location now defined by Tender TB-3.13, §0.12.6) [E3.6f CLOSED: QO2225SL sub-feed lugs at spaces 19-22 (Source 3.9); neutral/ground lugs TBD Source]:** the J-AC trainline needs a defined main-lug tap or a listed power distribution block on the ATS → panel 3/0. QO plug-on breakers top out at 125 A, so it cannot be a branch breaker. It is protected by the PTI-38 175 A / QO250. **Source to confirm the part and its listing.**
9. ~~[E3.6c] Shore precondition headroom~~ **[E3.6d CLOSED: ERVs OFF in SHORE → base load L1 12.4 / L2 17.9 A, headroom 22.1 A ≥ 19.5 A. The heaters are locked out during precondition. The cab heater interlock is not needed.]** Original flag: with 4 × 343 W ERVs the shore base load is **L1 21.0 / L2 20.8 A** (it was 14.0 / 20.5). That leaves **19.0 A per leg**. An FS12 (MCA 10 A) still fits, but the 19.5 A "≈ 4.7 kW upsized unit" allowance does not. No leg arrangement reaches ≤ 20.5 A. Options:
   - run the ERVs at low speed on shore, or
   - interlock the cab heater LO during precondition.

   The block/coolant heater wattages (AWAIT) are not counted yet.
10. **[E3.6c] Free spaces:** [E3.6f: now **20** (23-42) after the QO2225SL at 19-22] 24 free spaces + 1 spare breaker at or below Z1950, vs Tender's "~27". The difference is the 4 top spaces above Z1950.
11. **[E3.6c] GFCI breakers:** these must be the QO plug-on-neutral GFCI versions (1P 20 A Class A; 2P 20 A for J-LT3), or pigtail versions landed on the neutral bar. Source to confirm the part numbers.
12. **[E3.6c] Emergency circuit (coach space 10):** fit a lock-on device. PE/AHJ to accept a separate unswitched circuit for the UL 924 units, rather than requiring them on the normal-lighting branch.
13. **[E3.6h] REPLACED by the dual-channel design in §0.12.10 (Grokky ruling).** Switch positions and setpoints below still apply. The single-channel / pulse-test-DO text is SUPERSEDED. ~~[E3.6g] CLOSED: brake-release loop per Coach C4.1~~ (§6.2 I17/O19, §6.3, §9 J-CC 22/23/36):
   - **Loop:** single-channel series loop, **J-CC 22 out / 23 return**, with a **PLC pulse-test** for cross-shorts. **PE to review single-channel.**
   - **PS-BR-A / PS-BR-B on every coach:**
     - A at X2400-2480, B at X7680-7760; Y−700..−600, Z560-660.
     - **[E3.7f] ifm PN7594 + Phoenix 2966265 relay NO (tier 3), SP 5.90 / rP 5.55 bar ~~PROVISIONAL~~ [E3.7g] FINAL, tap on the supply side of the 5.8 bar reducer, E3.7g-B5, see E3.7f-6.** ~~NO contact that closes at full caliper release + 0.3 bar. The setpoint is **TBD from the brake supplier**.~~ **[E3.7c: SET 5.9 bar rising / ~5.2 falling [E3.7d, Grokky: falling point must be ≥ full release 5.2], see E3.7c-4]** **[E3.7b] Regular coaches: PROPOSED 5.5 bar rising (D 2N 8/8 P_fr 5.2 + 0.3), pending Grokky; C4 TBD (6/8); EOT ~~4.6/4.0~~ 4.2/3.6 [E3.7f]. Switches on the bolster inboard web; C4 EOT on the B-end sill.**
   - **PS-BP-EOT on coach 4 only:** X9960-10040, Y−420..−340, Z540-620. It **closes at ~~4.6~~ 4.2 bar rising and opens at ~~4.0~~ 3.6 bar falling [E3.7f, Grokky]**. Coaches 1-3 have a **plugged tee** in that position.
   - **Series order:** J-CC 22 → C1 A → C1 B → … → C4 A → C4 B → C4 PS-BP-EOT → the EOT plug's 22↔23 link → back on J-CC 23. That is 9 switches. **A missing EOT plug opens the loop and blocks traction.**
   - **Mapping:** J-CC 22/23 land in the tender at the PLUS+1 tender I/O module. The pulse-test output (O19) drives 22 and the DI (I17) reads 23. The status goes to the cab over J-LT2 CAN and into the traction permit. **J-LT1 22-24 stay spare**; if PE wants it hardwired to the cab, use J-LT1 22/23.
   - Original E3.6d text follows.
   - ~~[E3.6d] OPEN, incoming from Coach (Grokky C4.1 ruling): brake-release indication.~~
   - **What Coach proposes:** a BP pressure switch at the rear coach plus a caliper-release switch on each coach, in a **fail-safe series loop** (NC, energized = released) into the loco traction-enable.
   - **Pins and setpoints are PENDING Coach**, so no pins are assigned yet.
   - **Currently spare:**
     - **J-LT1:** pins 22, 23 and 24.
     - **J-CC:** pins 34, 35 and 36 (pin 33 is now ERV-OFF). 2 of these 3 are kept for the optional C4 ramp zone.
   - **Existing loop:** the BRK-REL loop on J-CC 22/23 (I17) could be extended. Pin 22 is shared with the SCENE-SYNC B option.
   - ~~Still to settle: PLC permissive or dual-channel Pilz input~~ **[E3.6e] Coach agreed: single-channel series loop extending the existing BRK-REL J-CC 22/23 (I17). PE to confirm single-channel is acceptable. Pins and setpoints still PENDING C4.1.**
   - ~~[E3.6e] ERV-OFF method PENDING C4.1~~ **[E3.6g] KR-ERV NC contact into HE05IN EN-COM (§0.12.2).**
14. **[E3.6d] V3307 coolant heater wattage:** 1,000 W ASSUMED, AWAIT AIE (buy list D1). If it is above about 2.1 kW, recheck the heaters-only case (still far below 40 A) and the 20 A breaker / 12 AWG.
15. ~~[E3.6e] OPEN: the tender rear J-AC receptacle location is NOT DEFINED~~ **[E3.6f CLOSED: Tender TB-3.13b/c gives J-AC [5300-5390, +480..640, 480-640] and route TB-3.13c, outside the fuel bay (§0.12.6)]** Original flag: in the plan or tender files. The plan location table says only "end sill, either side of the drawbar, ≥ 300 above the rail"; Tender §11.19a says "tender rear sill".
   - **Electro ASSUMED route:** X3780 → aft at Z2140 above the fuel tank to X4650 → drop to Z950 (|Y| 1184, outside the truck sweep) → across above the R50 sweep (Z ≤ 900) to Y600, aft of X4700 → down to a receptacle mirroring the coach RC-AC (Y+ 480-640, Z480-640).
   - **The route passes through the fuel compartment** behind the X3800 firewall. Tender needs to give the J-AC X/Y/Z and confirm either a sealed, fire-stopped path or an outside-body route. Length and bends will then be rechecked.

16. **[E3.6f] Open for Source:**
   - ~~QO2225SL neutral and ground lugs~~ **[E3.6h, Source 3.10] aux neutral LK150AN and ground bar PK15GTA; build hold point = label check**;
   - the QO142 top knockout position and a 2 in raintight hub;
   - the gutter bending space for 3/0;
   - Class A confirmation for QO120PGFI (**QO220PGF confirmed UL 943 Class A, Source 3.10**);
   - plug cord-grip lengths (DS200 and Han 24B) for the ordered jumper length.

#### 0.12.9 Jumper cord loops [E3.6f] (calc `E36f.jumpers`)
**Criterion (Coach/Grokky):** the lowest cord point is **≥ 150 mm above the top of rail**, from R70 to tangent and from full buff to full draft. It applies to every jumper: loco-tender (J-LT1 Han, J-LT3 L14-20, J-LT2 CAN), tender-coach and coach-coach (J-AC, J-CC).

**Method:**
- Catenary sag with no cord stiffness and no hanger credit, so the result is conservative.
- Receptacle centre Z560. Car-to-car height mismatch ±15 mm, buff/draft ±10 mm per joint.
  - These are ASSUMED from the drawgear basis: k 20 kN/mm, 1 mm play, about 52 kN snatch.
- Spans at R70 from Tender 11.20d for tender-coach: straight 1,093, inside 1,020, outside 1,166.
- For coach-coach (Electro): body angle 2 × (5180 + 1473/2) / 70 m = 0.169 rad × 560 → inside 998, outside 1,188.

**Choice: SUPPORTED LOOP.**
- An unsupported cord would need a plug-to-plug length between **1,278 and 1,306 mm** for coach-coach. That window is too tight to build to, so it is **rejected** (Tender's limit is ≤ 1.3 m).
- **Saddle points (Tender TB-3.13c, mirrored on the coaches):**
  - **Tender rear:** **(5600, ±560, 720)**, i.e. 210 outboard of the X5390 face. FB40×10 arms with cushioned strapped saddles.
  - **Coach ends:** **210 mm outboard of the receptacle face plane: A-end X−300, B-end X10,460; Y+560 (J-AC) / Y−560 (J-CC); Z720** (80 above the receptacle top).
  - The cord is strapped in each saddle, so the plug-to-saddle length is fixed.
  - Breakaway ≥ 300 N, so a parting train pulls the plugs, not the arms. The arm also carries the stowage hook for the uncoupled plug.
  - No mid-span ties. J-AC and J-CC stay on opposite sides.
- **Cord length:**
  - **Free cord between saddles 1,000 ±50 mm** (the build window is 859-1,295 coach-coach and 837-1,307 tender-coach).
  - Plug-to-plug ≈ 1,600, assuming about 300 plug-to-saddle at each end; Source to add the plug cord-grip lengths.
  - **The 2.5 m cords are not used on tender-coach or coach-coach joints.**

| Joint | Straight, buff / draft | R70 inside, buff / draft | R70 outside, buff / draft | Worst at +50 tolerance | Min slack |
|---|---|---|---|---|---|
| Tender-coach (J-AC, J-CC) | Z353 / Z362 | Z323 / Z331 | Z388 / Z399 | **Z294** | 193 mm |
| Coach-coach (J-AC, J-CC) | Z353 / Z362 | Z315 / Z323 | Z400 / Z411 | **Z286** | 171 mm |

Lowest points are at 1,000 mm free cord. All are ≥ 286 against the 150 criterion, so they **PASS**. Tender quotes ≥ Z352 at R70; my ±10 mm buff/draft and ±15 mm mismatch envelope gives the slightly lower values above.

**Loco-tender:**
- J-LT1, J-LT3 and J-LT2 are 2.5 m cords with the **mandatory loco hanger at X330-400, Y+800, Z1600**.
- Loop bottom **Z1080 at R70** (Loco measured) and Z1192 at R50.
- The straight case has less slack (gap 1,430 vs 1,281), so its loop bottom is higher.
- Buff/draft changes the loop bottom by < 20 mm, so **≥ Z1060: PASS** with > 900 mm margin.
- J-LT2 CAN cordsets are tied to J-LT1 every 300 mm.

#### 0.12.10 Brake-release indication, DUAL-CHANNEL [E3.6h, Grokky ruling] (calc `E36h`)
This supersedes the E3.6g single-channel J-CC 22/23 loop. Requirements: changeover contacts, and a monitored loop that detects cross-shorts and opens and **fails to NOT RELEASED**. A daily traction-cut test is also required.

- **Switches [E3.6i]:** there are **9 positions**: PS-BR-A and PS-BR-B on each coach (8), plus PS-BP-EOT on C4 (1). Coaches 1-3 keep a plugged tee at the EOT position. Positions and setpoints are as in item 13.
  - Each position has **2 × SUCO 0134 [E3.6k; was 0194] SPDT pressure switches** with **gold contacts** and an **M12 4-pin** connector, on a **G1/4 double tee**: 18 switches in service. **[E3.7o: STALE - see E3.7f; only the C4 EOT position keeps 2 × SUCO 0134, SILVER, 1.8 kΩ LR-3/LR-4 give 12–18 mA ≥ 10 mA]**
  - **Switch A's NO is in Ch1 (J-CC 22/23) and switch B's NO is in Ch2 (J-CC 34/35).**
  - The NC contacts are unused, or taken to the coach-local test terminal; there are no pins left to trainline them.
  - **Each channel has its own pressure element**, so a stuck element in one switch shows as a discrepancy at the next brake application. **The PE single-element fault-exclusion item is CLOSED.**
- **Why two equivalent NO chains, not NO/NC antivalent:** with 9 contacts in series, the NO chain means "all released" while the NC chain means "any one applied". They are not complementary while the brakes are partly released, so an antivalent evaluation would false-trip. Ch1 and Ch2 are therefore equivalent NO chains, pulse-tested from different Pilz test outputs.
- **Ch1 path:** B0 **T2** → KT1 NC (loco) → **J-LT1 22** → tender TB-BR → **J-CC 22** → switch-A NO at every position (C1 A/B … C4 A/B, C4 EOT) → EOT plug link 22↔23 → **J-CC 23** → TB-BR → **J-LT1 23** → B0 safe input.
- **Ch2 path:** B0 **T3** → KT2 NC → **J-LT1 24** → TB-BR → **J-CC 34** → switch-B NO chain → EOT plug link 34↔35 → **J-CC 35** → TB-BR → **J-LT1 11** → B0 safe input.
- **Evaluation in the existing loco Pilz PNOZ m B0** (no new module):
  - The B0 has 4 test-pulse outputs and 36 safe inputs with the EF 16DI. 22 were used; the brake loop takes **2 more, leaving 24 used and 12 spare**. T0/T1 stay on the existing devices (ASSUMED); **T2/T3 are dedicated to the brake loop**.
  - **Element:** dual-channel NO/NO, **simultaneity 0.5 s**, partial-operation lock.
  - **Faults:** an open (wire break, unplugged jumper, missing EOT plug, any switch applied) gives NOT RELEASED. A cross-short between Ch1 and Ch2, to +24 V or to 0 V, is detected because the T2 and T3 pulse patterns differ. Any one-channel discrepancy or cross-short lasting more than 0.5 s **latches BRK-REL FAULT** (traction blocked). The fault is reset in the cab only after both channels have opened.
  - A normal brake application opens both channels, gives NOT RELEASED without latching, and recovers automatically.
  - **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((4a): BRK-REL → KT04 only, not K1/K2)]** **Output:** the existing B0 **traction-permit safe output** (K1/K2 force-guided, EDM-monitored), which removes the **EDC coil supply (pump enable)** and ~~the **MS05 brake-release supply**~~ **[E3.7h-7] not the MS05 release; that is now via KT04-A/B (speed gate)**. The PLUS+1 also withholds its software permit.
- **Safety level:** new safety function **SF6 "brakes not released → no traction"**, target **PL d, Category 3**, consistent with SF1-SF5. **PE to confirm.** [E3.6i] Two independent switches per point, so the single-element fault-exclusion question is **closed**.
- **Contact test in service:** every station application opens both chains. A contact that does not open, or opens late, in one chain shows as a discrepancy at the next application.
- **Hardwired cab status:** not needed separately. The evaluation is in the cab B0, so **J-LT1 22/23/24/11 carry the loop itself**, and J-LT1 now has no spare signal pins.
- **Tender landing:** terminal block **TB-BR** in the 24 V section of the tender AC cabinet, beside the J-CC field terminals. It is straight-through (J-LT1 22/23/24/11 ↔ J-CC 22/23/34/35) with no tender device in the loop. **[E3.6j, Tender TB-3.13e; E3.6k placed at X3712-3755, 43.0 mm incl. 2 × CLIPFIX, alone on a 60 mm rail]** TB-BR = 4 × Phoenix PT 2,5 (3209510) push-in feed-through + D-ST 2,5 end cover at X3712-3737, Y980-1030, Z1205-1255 (4 × 5.2 + 2.2 = 23 mm); CLIPFIX 35-5 end clamps add about 10 mm each if the neighbours do not already clamp. TB-BR 1-4 = J-CC 22/23/34/35 ↔ J-LT1 22/23/24/11. Conductor 16 AWG (1.5 mm²) Cu, ferruled, matching the J-CC/J-LT1 signal cores. The cable run is about 2 × 70 m per channel; check it against the B0 test-pulse cable limit in the Pilz manual.
- **Pins freed to make room:**
  - **J-CC 34/35 (optional C4 ramp zone):** the ramp-stowed switch, if the PE wants one, becomes a **13th RSS 36 in the GATE-C4 cascade**. That gives 37 sensors, within the 40 bought, and needs no pins.
  - **J-LT1 11 (DECO-ANIM-EN-LOCO):** the signal moves to CAN. Staging PLC DO → tender PLUS+1 DI (I30) → J-LT2 → loco PLUS+1 DO (O21) → loco animated-enable relay. Shed stage 1a timing is unchanged.
  - Kept: SCENE-SYNC A/B on 21/36 and EOT sense on 20.
- **Daily traction-cut test (PLUS+1 sequence, at every power-up and at least every 24 h):**
  1. **Preconditions:** standstill, F/N/R in N, BP ≥ ~~4.6 bar~~ **PS-BR SP (5.9 bar ~~provisional~~ [E3.7g] FINAL) [E3.7f]** with all PS-BR and EOT closed, B0 showing BRK-REL OK, permit available.
  2. **Ch1 test:** PLUS+1 energizes **KT1 (O19)**, which opens Ch1 at the source.
  **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((4a): check KT04 drop)]** 3. **Check:** within 0.5 s, **I17a BRK-REL OK goes off and the traction permit drops** (K1/K2 status / EDC supply read-back). If not, the test FAILS.
  4. **Clear:** energize **KT2 (O20)** as well, so both channels are open and the partial-operation lock clears. Then de-energize KT1 and KT2 together.
  5. **Check:** BRK-REL OK and the permit must return within 1 s. If not, the test FAILS.
  6. **Ch2 test:** repeat steps 2-5 starting with KT2.
  7. **PASS:** time-stamp in the PLUS+1 log.
  8. **FAIL, or no pass in the last 24 h:** PLUS+1 holds the EDC at zero and the cab shows **"BRK-REL TEST FAIL – TRACTION BLOCKED"**. Only a passing re-test clears it.
  - KT1/KT2 are force-guided relays with NC contacts in the source leads, de-energized in service. A welded KT contact is caught because the test then fails.

#### 0.12.11 J-AC / J-CC connector gender [E3.6h, A11 correction: the energized side is FEMALE]
- **J-AC (Meltric DS200 2P+N+G, -4X):**
  - **Tender rear:** **DS200 receptacle 37-24076-4X** (female, energized).
  - **Coach A end [E3.6i]:** **DS200 inlet 37-28076-4X** × 4 (male, dead until mated).
  - **Coach B end [E3.6i]:** **DS200 receptacle 37-24076-4X** × 3 (C1-C3; female, energized). **C4 B end:** 37-24076-4X with the **-843 padlock** option, or delete. **Coach to decide.**
  - **Jumper cord [E3.6i]:**
    - **Plug 37-28076 + handle 796P0GS2** at the feeding end.
    - **Connector 37-24076-NC (self-closing) + 796P0GS2** at the inlet end.
    - 4 + 1 of each.
  - **Parking:** an **unwired 37-24076-4X** with **cap 39-2A426**, labelled **"PARKING – NOT LIVE"**.
- **J-CC (Han 24B, Han-Modular 3 × Han DD):**
  - **Female inserts on the feeding side** (tender rear and each coach B end).
  - The cord ends mate accordingly.
  - **Parking housing with cover 09 30 024 5405.**
- The A11 rows are corrected in the buy list. Everything earlier that said "plug both ends" or "inlet each end" is superseded.

---

## 0.13 Rev E3.7 change set (28 Oct 2026): Stress loco round 4 controls. Where this section and older text disagree, THIS SECTION WINS

**[E3.7a, Grokky rulings 28 Oct + Loco reply]**
- SF7 PL d ACCEPTED; the PL_r e→d reduction is a PE item.
- SF8 and SF11 ACCEPTED. SF9 PL b ACCEPTED, with the 42 cc stop and 380 bar relief as the backstop.
- SF10 PL c on the standard PLUS+1 controller ACCEPTED, with SF11 and the spring brakes as the backstop. No safety-rated controller unless the PE requires one (PE to confirm).
- **Charge sensing:** CPS-A/B go on a LOCO-SIDE manifold that Loco is detailing: 2 switch ports plus a test point on the T04 pilot line fed from the H1 charge circuit, upstream of the 20 bar reducer. There is no 4th dry-break, and the ≥420 bar loop-switch fallback is DELETED unless Loco shows the pilot line can't carry it. The CPS range stays 18 bar falling / 20.5 bar rising.
- **The T04 check valve ahead of the 20 bar reducer is DELETED** (Grokky, per Loco). The check-valve-trap note in 0.13.3 is now history; the KCP cut still applies the brakes when the engine is off.
- **Still awaiting Loco's next drop:** the float bypass part and coil, the T04 coil current, the 105-T04-PS function, idle charge pressure and rpm, the inclinometer pad, and the JB-HM1 location. Stress is running the SF7–SF11 checks; its pull table stays provisional until Rail restates the wheel-load allowable.
**[E3.7b, 28 Oct: Stress E3.7 results (`stress/loco_L42/electro_E37/E37_results.md`) — ALL ADOPTED by Grokky; Coach C4.2 FINAL folded in. Calc `E37b`.]** Where E3.7b and the E3.7 text below disagree, **E3.7b wins**; superseded lines are struck or tagged in place.

**E3.7b-1 SF7 changes**
- **Stress finding:** detection cannot save 1st gear. The run-in peak sits in the first ~0.4 s, before any detector (KRPM 1.01 s; charge < 18 bar at 1.12-1.24 s). The fix is the retard-rise rate: about 26 kN/s passes and about 52 kN/s fails. 2nd gear passes with a 1 s retard rise.
- **Adopted fix: a 3 s RAMPED float (Stress 28.6 kN vs 33.2 kN).**
- **[E3.7g] Pressure tracking: PLUS+1 uses ONLY the traction-side port (I12 pA in FWD, pB in REV), never max(pA, pB).** 1st gear: swash-to-neutral ≥ 2.0 s on charge loss (Danfoss to confirm orifices) ~~or MS05 fast shift ≤ 0.2 s (conflicts with O3 de-energized = large; Loco to decide)~~ **[E3.7h] orifice route ACCEPTED in principle (pending Loco + Danfoss neutral-return statement); fast shift STRUCK.** See E3.7g-B4.
  - **Y-BYP becomes a PROPORTIONAL normally-open valve:** coil current I_close = closed, I = 0 = full open. Loco is to select it, for example a pilot-operated proportional 2/2 NO throttle cartridge with a full-open proof switch.
  - **[E3.7f] O22 is a closed-loop current PWM output, 0.60 A, on the ~~IOX024-020~~ [E3.7g] IOX#1 IOX024-120 (or MC088-015, E3.7g-C1) (E3.7f-2)** ~~[E3.7c: O22 plain DO again, E3.7c-7]~~ (closed-loop current, dither per the valve data).
  - PLUS+1 ramps I from I_close to 0 over **3 s** on every float it initiates: anti-stall (rpm droop-rate), controlled stop, park and neutral. Re-close is ramped too.
- **How the ramp coexists with the hardwired cut:**
  - The O22 PWM output still feeds the coil ONLY through the SF7 series chain: ~~K1/~~KES-1, ENGINE-STOP NC-1, KCP-A, KRPM on the + lead; KCP-B, NC-2, ~~K2/~~KES-2 on the 0 V lead **[E3.7f: KES firm; NC blocks Eaton M22-K01]**.
  - Any open contact removes the supply, so I → 0 at once and the valve goes **FULL OPEN at its own speed** (~0.2 s ASSUMED; round-4 instant case 23.1 kN PASS). No PLUS+1 state can hold it closed.
  - **No electrical ramp, RC network or timer is allowed in the cut path.** Stored energy that holds the valve closed would defeat de-energize = open.
  - **If Stress wants the CUT case ramped as well, it must be HYDRAULIC:** a pilot damping orifice in the valve, sized for ~3 s to full open. Loco to decide this with Stress (§0.13.7 item 8).
  - **Suppression:** during PWM the MC050 output's own recirculation path carries the coil current. When a chain contact opens, the coil is cut off from that path, and the TVS at the coil plug clamps it for a fast drop. Use a TVS only, no plain diode. Danfoss to confirm the output tolerates contacts opening in its load path.
  - **PLUS+1 must treat an open-load reading on O22** as "float by chain" (cross-read I32a/b, the K1 status and KRPM on CAN2), not as a latched output fault.
  - **The B0 BYP-OPEN 1.0 s check still applies only after a hardwired cut** (K1 off or CHG-OK off). For its own ramped floats, PLUS+1 checks I31 within 3.5 s.
- **Motor fallback (added layer, only IF Poclain/Danfoss confirm):** the MS05 defaults to small displacement on stall or charge loss.
  - **CONFLICT:** today O3 de-energized = **468 cc (large)**, which is the fail-safe for hill starts. The fallback cannot simply be "de-energize O3". It needs a hydraulic charge-loss default or a separate valve. Loco/Poclain item; no electrical change until it is confirmed.
- **KRPM [setpoint, adopted]:** **drops below 650 rpm, picks up at 800 rpm**, drops on a 0.3 s message timeout. The old 900 rpm pick-up is above the ASSUMED 850 rpm low idle, so the bypass would never re-close at idle. Margin to idle is 50 rpm, so measure idle at commissioning.
- **Tender engine-stops cut ECU POWER [adopted]. No trainline conductor is needed:**
  - The Kubota V3307 ECU is on the tender with the engine, on the 12 V engine bus (§0.3, §1).
  - The existing stop circuit already brings the cab mushroom to the tender on **J-LT1 pin 6** (tender L/R mushrooms + cab mushroom → CX panel).
  - **Change, all tender-side:** that stop loop becomes a series-NC loop feeding the coil of a new **KECU** ~~12 V~~ **[E3.7g] 24 V (Finder 40.61.9.024.0000 + KECU-S 34.51 for the CX stop input, E3.7g-D2)** relay. Its NO contact goes in the **ECU power feed** (the main-relay output / ECU B+ fuse, not only the key/IGN input), so EEC1 stops and **KRPM trips on the 0.32 s message timeout** (vs 1.01 s for a fuel-cut stall).
  - Any stop mushroom, or a broken pin-6 wire, stops the engine (fail-safe).
  - The cab mushroom ALSO opens the loco bypass directly (NC-1/NC-2).
  - **J-LT1 stays 24/24.** Tender to confirm the present pin-6 logic (NO or NC). Kubota to accept losing the ECU after-run on an emergency stop.
- **New commissioning test 3f** (stall pressure build rate): §0.13.8.

**E3.7b-2 SF9 grade-scheduled pull cap [adopted]**
- **Schedule:** **TE_cap = 28.5 + 6.3 × clamp(g_eff / 1.10 %, 0, 1) kN**, then **TE_cmd ≤ min(TE_cap, TE_ceiling)**.
  - The floor of 28.5 kN is 1.15 × need at R70 on the level.
  - The top of 34.8 kN is TE_26.5 at 1.1 % (schedule only; **[E3.7g] the cap stays at or below the operating ceiling 33.2 / 31.7**).
- **g_eff** = latched loco pitch (uphill +, a/g-compensated) **+ curve compensation from the RFID curve map** (70.4 / R %: R80 0.88 %, R70 1.01 %). It applies while any part of the 64.2 m train is on a curve.
- **Layout F map** (`route_redline/F_curve_table.csv`):

  | Curve | C1 | C2 | C3 | C4 | C5 | C6 |
  |---|---|---|---|---|---|---|
  | Radius (m) | R106 | R80 | R133 | R125 | R80 | R90 |
  | Compensation (%) | 0.66 | 0.88 | 0.53 | 0.56 | 0.88 | 0.78 |

  - **12 new RFID tags:** CURVE-BEGIN 10 m ahead of each TS (radius-coded) + CURVE-END at the ST. Rear-clear is by odometry (+64.2 m). **Rail places them.**
  - **The existing reader (I26, Turck Q300) and tag spec are re-used; no new reader.** The map is stored in PLUS+1 by chainage and re-synced at every tag.
  - **A missed or false curve tag only moves the cap between the floor and the ceiling, so it is NOT safety-relevant.**
- **TE_ceiling** = TE_26.5(g_eff, as-weighed R2): ~~35.39~~ ~~[E3.7e] capped at Loco 34.8 fwd / 30.2 rev kN level → 34.28 kN at 2 %~~ **[E3.7g] operating ceiling 33.2 fwd / 30.2 rev kN (1 crew); 34.8 / 34.28 is the as-weighed physical value only**. It drops 1 kN for every +0.103 kN of R2 static over ~~22.50~~ **[E3.7g] 22.58** kN (rev: 30.4 − (R1 − 22.38)/0.119, max 30.2). It is a protected parameter (password + CRC), entered from the weigh-in.
  - **[E3.7g] TE command ramp ≥ 0.5 s in PLUS+1** on every TE increase (Stress r5: 0.1 s gives 46–80 kN snatch). The cap never exceeds the operating ceiling (E3.7g-B1 table).
- **Second-crew SEAT-2 switch (I35, NEW): TE_ceiling ~~−3.0 kN~~ ~~[E3.7e] −1.5 kN fwd / −0.2 kN rev (33.3 / 30.0 kN cap)~~ **[E3.7g] 31.7 fwd / 29.05 rev kN cap** whenever the 2nd crew seat is occupied. It is ALWAYS active, not grade-gated: every start and restart anywhere on the line uses the reduced ceiling** (Stress Q1a; Grokky addendum).
  - It binds wherever the schedule exceeds the reduced ceiling, i.e. g_eff ≳ 0.7 %, R80 curves included: 2-crew TE ~~31.9 kN at 0.88 %, 31.3 kN at 2 %~~ ~~[E3.7e] 33.3 kN at 0.88 %, 32.78 kN at 2 %~~ **[E3.7g] 31.21 kN at 0.88 %, 30.59 kN at 2 %**. On straight level track the 28.5 floor already sits below the ~~32.4~~ ~~[E3.7e] 33.3~~ **[E3.7g] 31.7** kN reduced ceiling.
  - **Wiring:** the switch contact is CLOSED when the seat is EMPTY. Open (occupied OR wire break) = reduced ceiling, so it fails to the restrictive side.
  - The cab display shows ~~"2 CREW −3 kN"~~ **[E3.7e] "2 CREW −1.5 kN"** **[E3.7g] (31.7 / 29.05 kN)**. ~~[E3.7l-2 FINAL] (30.7 / 28.3 kN caps)~~ **[E3.7m] INTERIM, HOLD: 2-crew FWD 30.7 cap; 2-crew REV creep only (82 bar, ≤ 1 km/h) everywhere; see §0.13 E3.7m (8)**
  - **Operating rule:** the 2nd crew member must be SEATED for starts. The switch cannot see a standing rider (Grokky, §16).
- **Filtering:**
  - At standstill with brakes applied, a **2 s average** of the A/B mean is taken, **LATCHED and held through the start** (until 1 mph or 2 m travelled).
  - In motion: **τ = 2 s**, a/g-compensated, slew-limited at 0.5 %/s (ASSUMED).
  - Incline fault or no valid position → g_eff = 0 (floor 28.5). That costs availability only; K2-a is still held by the ceiling.
- **The +0.3 % rule** (pitch conservatism) applies to SF10.

**[E3.7e] SUPERSEDED: table with −3 kN removed; see the E3.7e-3 table (−1.5 kN fwd, Loco 34.8 / 33.3 caps).**

- **PL recheck with the new inputs: SF9 stays PL_r b, Cat B, PL b.**
  - The RFID map can only raise the cap within the ceiling, so it is not safety-relevant.
  - **SEAT-2 IS safety-relevant**: it protects the 27.0 kN two-crew stack. It is handled as a Cat B input with well-tried fail-safe (NC) wiring and cab indication. A stuck-"empty" switch is the residual fault, giving at worst Stress's 27.42 kN stack (S1).
  - The ceiling parameter is a systematic item (CRC + password + weigh-in record).

**E3.7b-3 SF10 reverse-start interlock [adopted]**
- **Power-up = WET.**
- **DRY** only after a **rail check, defined as a cab-confirmed input:**
  - at standstill;
  - I33 WET/DRY selector cycled WET→DRY after power-up (a selector left at DRY is ignored);
  - **and** the display prompt "RAIL CHECKED DRY?" acknowledged with I5 (ACK) within 10 s.
  - The confirm is logged with a timestamp.
- **Revert to WET** on any of:
  - a slip event (anti-slip activation; internal from the 4 motor sensors, no new input);
  - manual sand (I6) or slip-triggered auto-sand; ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - 4 h since the DRY confirm;
  - I33 set to WET;
  - a power cycle;
  - the optional rain sensor (not fitted).
  - **The routine auto-sand-on-start (§6.3 item 7) is EXCLUDED as a revert trigger**; otherwise DRY could never persist (§16). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Rule:**

  | Mode | Reverse START |
  |---|---|
  | DRY | Inhibited if the measured opposing grade ~~≥ 0.9 %~~ **≥ 0.85 % [E3.7e: 1.20 % − tolerance stack, E3.7e-1]** |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ WET + sand working | Same ~~0.9 %~~ **0.85 %** rule, plus forced sanding on the reverse-leading sanders |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ WET + sand-out | **Inhibited at ANY grade** (no inclinometer dependence) |
  | Incline fault | Inhibited |

  **The 0.1 % wet threshold is DELETED.** It sat inside the ±0.17 % MEMS offset.
- **Sand working (per direction)** = both leading hoppers not LOW (**I36a-d, new**) AND the O9-O12 sander output diagnostics OK (no open or short coil) AND MR ≥ 6.0 bar (I15; air sanders ASSUMED). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **PL: c, Cat 2, unchanged.** The sand-level sensors are low-criticality. A stuck-"OK" sensor allows at worst an unsanded wet reverse start below 1.2 % real grade, and Stress shows rollback needs ≥ 1.6 %. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**E3.7b-4 SF11 no-motion [adopted]**
- **Trigger:** forward displacement **< 85 mm (4 pony teeth of 21.3 mm) on BOTH quadrature channels** within **N = 5 s** (3 s floor kept).
  - Motion on either channel = no trip. A channel discrepancy is a speed-sensor fault (existing degrade).
  - At a = 0.01 m/s², 85 mm is reached in 4.1 s, so a moving train is not mistaken.
- **Timer starts only when** release is PROVEN (T04 released I25, BRK-REL OK I17a, loco air brake released I16) **AND** loop Δp ≥ p_hold + 20 bar. The old "TE ≥ 30 % of cap" start is deleted.
- **Sequence:**
  1. **O13 penalty + ~~O4 drop (T04 applies)~~ [E3.7h-7] EMV BP vent + alarm; T04 via the speed gate.**
  2. **Hold the EDC at Δp ≥ p_hold until brakes-applied proof** (I25 off AND I17a off; 4 s max, ASSUMED).
  3. **Then EDC to neutral** (0.5 s ramp).
  - Reset at standstill with brakes applied. This removes the ~0.2 m rollback of the E3.7 order.
- **PL: b, Cat B, unchanged.**

**E3.7b-5 Coach C4.2 FINAL (Coach `electrical_provisions_for_electro.md` F4/F8/F9/F10)**
- **RW-HV1/2 hood drops Y380 → Y430** (clear of the sub-base rail at |Y| 361-399).
  - The deck leg is 50 mm shorter, plus an ASSUMED ~60 mm jog at the DS hub: the drop at Y430 lands 10 mm outboard of the DS box (Y+320..+420).
  - **RW-HV1 10.82 → 10.83 m, VD 0.42 %; RW-HV2 3.06 → 3.07 m, VD 0.15 %.** Conductors and OCPD are unchanged. §0.12.1 is updated.
- **Hood DS-1/DS-2 are U-bolt mounted** (rivnuts deleted).
- **SUCO 0134 pairs:**
  - PS-BR-A/B on the **body bolster inboard web** (L3-4 C-frame clamp, X2400-2610 / X7550-7760, Z560-660);
  - C4 PS-BP-EOT pair on the **B-end body sill** (X9830-10040; Grokky to accept).
- **Cordsets** (Murrelektronik 7000-12221-634xxxx, one per switch; replaces the generic 20 × M12):

  | Coach | PS-BR-A | PS-BR-B | EOT | Total |
  |---|---|---|---|---|
  | C1-C3, each | 2 × 4 m | 2 × 10 m | — | 3 × (2 × 4 m + 2 × 10 m) = 6 × 4 m + 6 × 10 m |
  | C4 | 2 × 7.5 m | 2 × 15 m | 2 × 15 m | 2 × 7.5 m + 4 × 15 m |
  | Spares | | | | 1 × 10 m + 1 × 15 m |
  | **Total** | | | | **20** |

  The 7.5 m and 15 m codes are UNVERIFIED (Coach flag).
- ~~**PS-BR setpoint: PROPOSED 5.5 bar rising**~~ **[E3.7c] SET 5.9 bar rising / ~5.2 falling [E3.7d, Grokky: falling point must be ≥ full release 5.2] (window 5.5-5.94 at a 6.74 bar C4 supply; E3.7c-4).**
  - It conflicts with the ≤ 4.5 bar setpoint rule and leaves only 0.1 bar to the 5.6 bar worst supply (nuisance BRK-REL drops). The falling point is TBD with it.
  - C4 (D 2N 6/8): TBD from Coremo P_fr.
  - **PS-BP-EOT ~~stays 4.6 bar rising / 4.0 bar falling~~ [E3.7f] 4.2 bar rising / 3.6 bar falling.**
- ~~**HE05IN EN-COM current is still owed** (KR-ERV contact choice: gold vs AgSnO2).~~ **[E3.7f] KR-ERV released as /21 (2966171); measure at commissioning, /21AU if ≤ 10 mA.**

Source: Grokky E3.7 brief (from Stress `stress/loco_L42/results_summary.md` §6 and §10 items 1, 2, 4a and 6). Calc: `calc_out.json` → `E37`. **Constraint: J-LT1 is full (24/24).** Everything below is loco-side wiring or CAN. **No new J-LT1, J-CC or J-LT2 pins are used.**

#### 0.13.1 Facts read from Loco / L4 files (read only)
- **Float bypass valve.** This is a pilot-operated 2/2 cross-port valve rated ≥ 420 bar and 200 L/min. It is **NORMALLY OPEN, so de-energized = OPEN (fail-to-float)**, with a bypass-open proof switch.
  - Sources: `train/calcs/L4/drive_L4.json` L42.descent and basis item 27; `l41_closeout.json`.
  - **CONFIRMED fail state.** The valve part number, coil current and connector are not yet in any Loco file. **Loco to place the valve block**; it is listed only as a "loco valve package" item.
- **T04 release solenoid (105-T04-SOL).** This is a 3/2 poppet, 24 V, **normally VENTED, so de-energized = brakes APPLIED**.
  - It sits on the HM-1 carrier at X5300-6050 Y−, fed from the H1P053 charge M3 port through the item-2 check + filter and the CDK 20 bar reducing/relieving valve.
  - In this plan the solenoid is **O4**, supplied through the B0 traction permit.
- **Charge pressure.** Nominal 24 bar, 22-28 bar running, low-idle minimum 21 bar (ASSUMED by Loco). T04 full release is 15 bar (ASSUMED).
  - The existing **2-channel BP-vent switch 105-T04-PS at 17 bar falling** vents the BP. Its electrical wiring is **not in this plan yet** (see the gaps below).
- **Stress HIGH findings:**
  - **Engine stall, engine-stop or charge loss at speed with the bypass held closed** gives a run-in of 49.0 kN (2nd gear) / 65.4 kN (1st) against the 33.2 kN allowance. With the bypass opening at the stall it is 23.1 / 28.6 kN, a PASS.
  - **Check-valve trap.** About 20 bar is trapped while the solenoid is energized, so the T04 stays released until PLUS+1 drops O4. **[E3.7h-7] Now wanted behaviour if option H-a is fitted (KT04/B0 decide the drop).**
- **Engine, pump and genset are on the tender.** J1939 (CAN2) already reaches the loco MC050 on J-LT2 M12 #2 (§0.3). The cab engine-stop mushroom is on the loco.

#### 0.13.2 SF7 Float on stall / charge loss / engine-stop / emergency (bypass de-energized = OPEN)
- **Decision: a PURE HARDWIRED power path, with the Pilz B0 as monitor only.**
  - Nothing in the coil supply passes through PLUS+1 logic or a B0 output. Neither program can hold the bypass closed.
  - Float re-arms by itself when charge returns. PLUS+1 still does the ramped re-engage.
  - The design uses **0 of the 4 B0 safe outputs** and **3 spare B0 inputs**.
- **Coil Y-BYP circuit (2 channels: Ch1 breaks the + lead, Ch2 breaks the 0 V lead):**
  - **+ lead:** ~~MC050~~ ~~[E3.7f] IOX024-020~~ **[E3.7g] IOX#1 IOX024-120 C2-P3 (or MC088-015)** **O22 FLOAT-CLOSE** (high side, PWM 0.60 A) → ~~**K1** spare NO (or KES-1)~~ **KES-1 NO [E3.7f]** → cab **ENGINE-STOP NC-1** (added direct-opening contact block) → **KCP-A NO-1** → **KRPM NO** → Y-BYP +
  - **0 V lead:** Y-BYP − → **KCP-B NO-1** → cab **ENGINE-STOP NC-2** → **K2** spare NO (or KES-2) → 0 V
- **Triggers → bypass OPEN:**

  | Trigger | How the chain opens |
  |---|---|
  | Charge < 18 bar (stall, charge loss) | CPS-A/B → KCP-A/B drop, both leads |
  | Cab engine-stop pressed | Opens at once, before the engine slows |
  | E-stop, train loop, overspeed (s30), deadman timeout | K1/K2 drop |
  | J1939 rpm < 650 [E3.7b] or message lost 0.3 s | KRPM drops (Ch1 only) |
  | 24 V loss, PLUS+1 fault, open coil or wire | Normally-open valve opens |

- **Devices:**
  - **CPS-A / CPS-B:** two charge-pressure switches, gold SPDT, M12. Each NO contact drives a force-guided relay coil (KCP-A / KCP-B); each NC contact goes to a PLUS+1 DI for status. **[E3.7o gold sweep: SILVER contacts (10–48 V, 10 mA–4 A); gold 5–24 V is below the 28.8 V charge]** NO → KCP coil (≥ 10 mA OK); NC → PLUS+1 DI with a **1.8 kΩ 1 W wetting resistor** to 0 V at the DI (12 mA at 21.6 V).
    - **Set 18 bar falling / 20.5 bar rising [PROPOSED, Loco to confirm].**
    - 20.5 < the 21 bar low-idle minimum, so the brakes release at idle (0.5 bar margin).
    - 18 > the 17 bar BP-vent, so the cut leads or coincides with the BP vent.
    - 18 > the 15 bar T04 full release.
    - **Port: on the loco charge-pilot line UPSTREAM of the item-2 check.** A switch downstream reads the trapped 20 bar.
  - **KCP-A / KCP-B:** force-guided, 2NO+1NC. NO-1 is in the bypass leads, NO-2 in the T04 leads (SF8), and the NC goes to B0 CHG-OK Ch1/Ch2. The relays carry the ~1.2 A / 0.9 A valve currents, so the gold switch contacts never do. **[E3.7o: switch contacts now silver; relay coil load ≥ 10 mA]**
  - ~~**K1/K2 (existing EMV relays):** use a spare NO on each. If there is none, add KES-1/KES-2 force-guided relays with coils in parallel with K1/K2 and their NC in the existing K1/K2 EDM loop (no new input).~~ **[E3.7o-8] KES-1 NO-1 / KES-2 NO-1 (Finder 7S.23, coils parallel to K1/K2, NC in the K1/K2 EDM loop) in this chain; NO-2 of each is used in the Ch2 KBP coil circuit. No K1/K2 contact is used.**
  - **KRPM:** a stand-alone J1939 CAN relay module on CAN2, loco side. It reads EEC1 SPN 190 and drops below ~~700~~ **650 rpm**, picks up at ~~900~~ **800 rpm** [E3.7b], and drops on a 0.3 s message timeout.
    - It is independent of PLUS+1 but is **not** a safety-rated channel, so it is not counted in the PL.
    - Stress asked for < 500 rpm. 700 rpm is below low idle (~850, ASSUMED) and trips earlier.
  - **Coil suppression:** a bidirectional TVS or diode + 36 V zener at the Y-BYP and Y-T04 plugs. A plain diode would slow the drop-out.
- **B0 monitoring (inputs 25-27 of 36):**
  - **CHG-OK Ch1/Ch2** (KCP-A/B NC, T0/T1): simultaneity 0.5 s. A discrepancy latches CHG FAULT and drops the traction permit. Every engine start/stop is a test.
  - **BYP-OPEN** proof: if K1 is off or CHG-OK is off, and BYP-OPEN has not made within 1.0 s, B0 latches BYPASS FAULT, drops the traction permit and raises the cab alarm. This also runs at every float entry; PLUS+1 reads the proof's 2nd contact (I31).
- **Tender engine-stop mushrooms** are not wired to the loco (no pin). **[E3.7b] They cut ECU power through the tender relay KECU, so KRPM trips on the 0.32 s EEC1 timeout (E3.7b-1).**

#### 0.13.3 SF8 Charge loss / engine off → T04 solenoid supply cut directly
- **Y-T04 (O4) circuit:**
  - **+ lead:** MC050 **O4** → **B0 traction-permit contact (existing, unchanged)** → **KCP-A NO-2** → Y-T04 +
  - **0 V lead:** Y-T04 − → **KCP-B NO-2** → 0 V
  - The Y-T04 leads are re-routed through the loco 24 V/Pilz box (W-HM1b).
- **The B0 cut is not defeated.** The connection is series only, so the new contacts can only remove supply; there is no parallel path. The manual release stays a separate hydraulic branch (guarded valve + limit switch).
- **[E3.7h-7: superseded; see the hydraulic FLAG (charge loss self-applies the T04; option H-a check + accumulator)]** ~~**Check-valve trap removed (Stress fix b).**~~ On charge loss the solenoid de-energizes and VENTS the T04 line through the choke, so the T04 applies (1.0 s delay, 3.0 s rise) whatever PLUS+1 does. Fix (a), deleting the item-2 check, is Loco's call.
- **Startup release lockout:**
  - The T04 stays applied until charge reaches ≥ 20.5 bar rising (KCP-A and KCP-B made) **and** PLUS+1 has seen I32a/b healthy for ≥ 2 s. Only then is O4 driven. **[E3.7h-7] Kept, implemented by B0 → KT04-A/B.**
  - Traction enable still waits for T04-line ≥ 15 bar (2-ch) + 2 s.
  - The cab shows "CHARGE BUILDING - BRAKES HELD".
- **Switch choice:** the gold-contact switch (dry duty) drives the force-guided relay; the relay carries the solenoid current. The alternative, a power-rated switch directly in the 0.9 A lead, would lose both the B0 EDM and gold-contact monitoring. **[E3.7o: "gold" → silver; dry duty now ≥ 10 mA via relay coil / wetting resistor]**

#### 0.13.4 Inclinometer and SF9-SF11 (PLUS+1)
- **Sensors:** **2 × dual-axis dynamic (MEMS + gyro) inclinometers in J1939 mode** on CAN1, M12 in/out, daisy-chained, with different source addresses and a 20 ms cycle (~5 % bus load).
  - Class: **TWK NBN-G/S3** (SIL2/PLd, CANopen Safety + J1939) or **HYDAC HIT 1500** (dynamic, PL d variant). Source to pick.
- **Why dynamic:** a static accelerometer reads 0.3 m/s² as a **3.1 % grade**. PLUS+1 also subtracts a_long/g, using the pony-derived acceleration.
- **Mount:** loco main frame (sprung), on a machined pad on a cross-member under the cab near the control stand, at about **X8300 on the CL (Loco to fix)**. X axis along the track. Zero at commissioning on a surveyed level section.
- **Cross-check:** |A − B| > 0.3 % for > 1 s, or either message lost for 0.2 s, raises **INCLINE FAULT**: reverse start inhibited, TE capped to the LEVEL (lowest) value, alarm.
- **Safety rating:**
  - The MC050 is a **standard** PLUS+1 controller. In J1939 mode the sensor's own SIL2/PLd certificate does not apply, because that needs CANopen Safety SRDO. The safety therefore comes from two sensors cross-checked in PLUS+1.
  - **A PL d version would need CANopen Safety into a safety-rated Danfoss PLUS+1 (SC class) controller. PE decision.**
- **SF9 grade-scheduled forward TE limit:** **[E3.7b: SUPERSEDED by E3.7b-2 (28.5 + 6.3 × clamp(g_eff/1.10 %), ceiling, SEAT-2, latch). Text below kept for the record.]**
  - ~~TE_cap(g) = TE_level + (TE_K2a − TE_level) · clamp(g_uphill / 2.0 %, 0, 1).~~
  - TE_level ≈ 24.5 kN at the wheel (Stress §10 4a). TE_K2a is per Stress/Rail.
  - On a fault, TE_level applies.
  - Grade is a 2 s average of the loco pitch. **The train-average grade differs on a 64 m train: Stress to accept, or add an RFID grade map.**
- **SF10 reverse-start interlock:** **[E3.7b: SUPERSEDED by E3.7b-3 (default WET, ~~0.9 %~~ **[E3.7e] 0.85 %** measured, sand-out → inhibit at any grade).]** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - A reverse START is inhibited when the grade opposing reverse motion is > **1.2 %** (dry), or > **0.1 %** with **WET-RAIL** selected (new cab selector, I33) or sand-out. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - The inhibit is applied by PLUS+1 refusing the reverse EDC command, with a cab message.
  - **Monitor:** any reverse pony-quadrature motion while inhibited triggers O13 penalty + O4 drop **[E3.7h-7] (holding case at ≤ 1 mph; gated by G1)**.
- **SF11 no-motion timeout:** **[E3.7b: SUPERSEDED by E3.7b-4 (85 mm both channels, proven-release start, penalty → hold → neutral).]**
  - **Trigger:** commanded TE ≥ 30 % of the cap (or loop Δp ≥ p_hold + 20 bar after the hill-hold release) **and** pony < 0.1 mph on both quadrature channels for **N = 5 s**.
  - **Action:** EDC to neutral (0.5 s ramp) + ~~O4 drop (T04 applies)~~ **[E3.7h-7] EMV BP vent** + O13 penalty + alarm. Reset at standstill. T04 via the speed gate.
  - **Basis for N:** a marginal 0.05 m/s² start moves 0.62 m (29 teeth of 21.3 mm) in 5 s, so a moving train is never mistaken. The 3 s floor is the hill-hold release + loop build (~2 s).

#### 0.13.5 Safety functions added (ISO 13849-1; PE to verify in SISTEMA)

| SF | Function | S/F/P → PL r | Cat | PL achieved | MTTFd / DC / CCF assumptions |
|---|---|---|---|---|---|
| **SF7** | Float on stall / charge loss / engine-stop / emergency **[E3.7g: PLUS+1 tracks the traction-side port only (I12 pA FWD / pB REV); 1st gear swash-to-neutral ≥ 2.0 s ~~or MS05 fast shift ≤ 0.2 s~~ [E3.7h: orifice route only, pending Loco/Danfoss]; see E3.7g-B4]** | S2/F2/P2 → **e**; **d** after a one-level reduction for low occurrence (stall at speed is rare). **PE to accept**; otherwise the output needs 2 valves | **3** (inputs + logic: Ch1 + lead / Ch2 0 V lead) + **2** (single N.O. valve, B0 proof-tested) | **d** | Input/logic channel 381 y → capped **100 y (high)**. B10d: pressure switch 1e6 (ASSUMED), force-guided relay 2e6 at ~1 A (ASSUMED), e-stop contact 1e5 (Table C.1); valve 150 y. **DCavg ~90 % (medium):** CPS 90 % (B0 cross-compare), KCP/K1/K2 99 % (EDM), valve 90 % (proof). Engine-stop contacts: fault exclusion (direct opening). **CCF ≥ 65** (diverse technologies, separate leads) |
| **SF8** | Charge loss / engine off → ~~T04 solenoid cut~~ **[E3.7h-7] EMV BP vent + EDC neutral; see the E3.7h-7 SF table** ; startup release lockout | S2/F1/P1 → **c** (loco + coach spring brakes still hold the parked train; the T04 is redundant) | **3** (shares KCP-A/B) + **2** (vented 3/2 solenoid; the T04-line 2-ch switch must fall at every park) | **d** (≥ c) | As SF7. Y-T04 150 y, DC 60-90 % (PLUS+1 check) |
| **SF9** | Grade-scheduled forward TE limit **[E3.7b: 28.5 + 6.3 × clamp(g_eff/1.10 %); as-weighed ceiling; SEAT-2 ~~−3 kN~~ ~~[E3.7d] −1.5 fwd/−0.2 rev kN (33.3/30.0)~~ [E3.7g] ceilings 33.2/30.2 → 31.7/29.05 kN always active; RFID curve map]** | S1/F2/P1 → **b** (bounded by the sealed 42 cc stop + HPRV 380) | **B** | **b** (rechecked E3.7b) | PLUS+1 + inclinometer A, with B as plausibility. **RFID curve map not safety-relevant** (raises the cap within the ceiling only). **SEAT-2 safety-relevant**: Cat B, NC fail-safe wiring (open = occupied), cab indication; MTTFd high (mechanical, low duty). Ceiling = protected parameter |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ **SF10** | Reverse-start interlock **[E3.7b: measured ~~≥ 0.9 % (1.2 − 0.3)~~ **[E3.7e] ≥ 0.85 % (1.20 − stack)**; **[E3.7g] PASS margin 1.148/1.104; lockout = max(Rail grade map, sensor) in vertical-curve zones (none on Layout F); reverse BLOCKED with sand out**; default WET, DRY by confirmed rail check; WET + sand-out → inhibited at any grade]** | S2/F1/P1 → **c** | **2** (2 inclinometers cross-checked; reverse-motion monitor → penalty) | **c**, if Danfoss gives the MC050 MTTFd and the software follows ISO 13849-1 §4.6. **d** only with a safety PLUS+1 + CANopen Safety | Inclinometers high (DIS data class 447 y, ASSUMED similar), DC 90 % cross-check; MC050 DC 60 % (ASSUMED) |
| **SF11** | No-motion: < 85 mm (4 teeth) on both pony channels in 5 s, timer from proven release + Δp ≥ p_hold + 20 → penalty + O4, hold, then neutral **[E3.7b]** | S1/F1/P2 → **b** | **B** | **b** | Pony quadrature + 4 MS05 sensors (diverse) |

**[E3.7b] SF7 row:** the PL is unchanged (d). The proportional valve keeps de-energized = full open; the cut path is unchanged; KRPM (650/800) is still not counted. SF8 is unchanged. Sand-level inputs (SF10) are low-criticality (E3.7b-3). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

nop = 2,190 cycles/yr (365 d × 6 cycles/day, ASSUMED).

#### 0.13.6 I/O, Pilz and wire list
- **PLUS+1 (loco MC050):** **+4 DI, +1 DO, +3 CAN nodes.**

  | Point | Signal |
  |---|---|
  | **O22** | FLOAT-CLOSE |
  | **I31** | BYP-OPEN proof (2nd contact) |
  | **I32a / I32b** | CPS-A / CPS-B NC (charge low) |
  | **I33** | WET-RAIL selector **[E3.7b: WET/DRY selector; DRY needs the I5 ACK confirm]** |
  | **I34** (CAN1) | INCL-A, INCL-B |
  | CAN2 | KRPM status (read only) |
  | **O22** ~~[E3.7c: plain DO again]~~ | **[E3.7f] PWM closed-loop current 0.60 A on ~~IOX024-020~~ [E3.7g] IOX024-120 / MC088-015** ~~On/off Y-BYP pilot coil 1.25 A~~, still only through the SF7 chain |
  | **I35 [E3.7b]** | SEAT-2 second-crew seat switch (closed = empty) |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ **I36a-d [E3.7b]** | SAND-LOW hopper level sensors 1-4 (PNP, M12; 1 per hopper ASSUMED) |
  | I26 (existing) | RFID reader + **12 curve tags** + PLUS+1 curve map [E3.7b] |

  **[E3.7f: +12 DI on IX024-010, +1 PWM on IOX024-020, +5 CAN nodes; B0 ~~29/36~~ ~~[E3.7g] 30/36 (DBK-C coupled-proof)~~ **[E3.7h-7] 33/36 (+s22 Ch1/Ch2, KT04 EDM; +2 safe outputs)** - see E3.7f-10]** ~~[E3.7c: +10 DI (I35b), 0 PWM, +3 CAN]~~ ~~**[E3.7b] PLUS+1 totals vs E3.6k: +9 DI, +1 PWM DO, +3 CAN nodes**~~ (E3.7b alone: +5 DI, O22 re-typed). Slip needs no input (internal). **Confirm spare MC050 DI/PWM pins** against the Danfoss pinout; if short, add a PLUS+1 I/O expansion module on CAN1. Tender: KECU 12 V relay (no PLUS+1 point).

- **Pilz B0 + EF 16DI:** **24 → 27 of 36 (9 spare).** +2 CHG-OK Ch1/Ch2 (T0/T1 shared), +1 BYP-OPEN. **0 new safe outputs.**
- **J-LT1:** still 24/24. J-CC and J-LT2: unchanged.
- **Wire list (loco only):**

  | ID | From → to | Cable | Notes |
  |---|---|---|---|
  | W-HM1a | Loco 24 V/Pilz box (cab rear wall Y−) → **JB-HM1** (new IP67 box on the HM-1 carrier, **[E3.7c] X5350 Y−940 Z1325**) | **[E3.7c] 18** × 18 AWG shielded, oil-resistant, **6.8 m** | CPS-A 3, CPS-B 3, BYP proof 3, **105-T04-PS 4**, spare 5 |
  | W-HM1b | Same route | 4 × 16 AWG, **6.8 m** | Y-BYP ±, Y-T04 ±. **[E3.7c] VD Y-BYP ~~0.93 % at 1.25 A~~ **[E3.7f] 0.45 % at 0.60 A PWM**, T04 0.62 % at 0.83 A** |
  | M12 cordsets | CPS-A, CPS-B, BYP proof → JB-HM1 | M12 4-pin | |
  | DT plugs | Y-BYP, Y-T04 | DT | With suppressors |
  | ENG-STOP | Cab ENGINE-STOP mushroom NC-1/NC-2 → Pilz box | 4 × 18 AWG | |
  | KRPM | CAN2 stub at the MC050 (≤ 1 m) | | |
  | INCL-A/B | CAN1 daisy chain from the MC050 trunk (M12 A-coded) | | ~~Move the 120 Ω termination if they end the bus~~ **[E3.7g] mid-bus, no termination; ends = MC024-110 and IX024-010** |
  | **SEAT-2 [E3.7b]** | 2nd crew seat → MC050 I35 | 2 × 18 AWG, ~3 m | Closed = empty |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ **SAND-LOW 1-4 [E3.7b]** | Hoppers → loco 24 V panel / sander JB | M12 4-pin cordsets, ~5 m ASSUMED | PNP |
  | **KECU [E3.7b, tender]** | Stop loop (tender L/R mushrooms + J-LT1 pin 6) → KECU coil; NO in the ECU power feed **[E3.7g] 24 V coil, KECU ∥ KECU-S, NO in ALL ECU B+ pins** | Tender ~~12 V~~ **24 V** wiring | No new pin; **[E3.7g] pin-6 shop test plug** |

  Ch1 (+) and Ch2 (0 V) conductors share a sheath. The fault exclusion for a short between them needs protected routing (ISO 13849-2 D.5.2, PE).
- **24 V load:** +1.57 A (Y-BYP 1.2 A ASSUMED, relays, KRPM, inclinometers) → **28.3 A average** (**[E3.7b] +0.09 A sand sensors/seat → 28.4 A**). The worst case with the PA at full output + recharge is 52.3 A. The SENS 50 A charger and battery-buffer recommendation is unchanged. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

#### 0.13.7 Conflicts / gaps (E3.7)
1. **Charge signal on the loco.** The pump and its M3 charge port are on the tender, and Loco states "no 4th dry-break". **Loco must say how charge reaches the HM-1 T04 package.** CPS-A/B need a loco-side charge point upstream of the item-2 check.
   - **Fallback:** a pair of switches per channel on loop A and loop B on the loco (charge OK = A ≥ 18 AND B ≥ 18; the low side ≈ charge). These need ≥ 420 bar working ratings (4 switches).
   - Tender-side switches would need 2 J-LT1 pins, and J-LT1 is full.
2. **105-T04-PS (existing 2-ch BP-vent switch, 17 bar) has no wiring in this plan.** How does it vent the BP: EMV supply, or its own valve? Is it a B0 input? Loco to define it. If it goes into B0, it needs 2 more inputs (29/36).
3. **The float bypass valve and its proof switch are not in L-114 or S-504** (L4.2 drift list). Coil current, connector and location are needed. 1.2 A is ASSUMED.
4. **SF7 PL r e → d reduction:** PE to accept. Otherwise use 2 bypass valves in series-open logic (Cat 3 output).
5. **The 0.5 bar margin between the 20.5 bar CPS rising point and the 21 bar low idle is thin.** Measure the charge at low idle, hot oil, at commissioning. If it is lower, raise the idle or move the setpoints.
6. **SF10 at PL c relies on a standard MC050.** Danfoss MTTFd/diagnostic data and ISO 13849-1 §4.6 software practice are needed. **PE may ask for PL d,** which means a safety PLUS+1 controller + CANopen Safety.
7. **§8.3 row "Traction engine stops → MS05 spring brakes apply" was FALSE as drawn** (Stress check trap). It is corrected by SF8 (row updated).
8. **[E3.7b] Ramp vs hardwired cut (Loco):** the proportional NO valve is ramped by PLUS+1 (PWM), but the hardwired cut opens it at valve speed. If the CUT cases must also be ramped, that can only be done by hydraulic pilot damping (~3 s), never electrically. Loco + Stress to decide. Loco also owes the valve's proportional data (I_close, dither, response, proof switch). **[E3.7c] RESOLVED: hydraulic ramp, coil on/off, O22 plain DO (E3.7c-7).**
9. **[E3.7b] Motor small-displacement fallback vs O3:** O3 de-energized = 468 cc (large) is today's hill-start fail state. The fallback needs a hydraulic charge-loss default (Poclain/Danfoss).
10. **[E3.7b] ECU power cut (Tender/Kubota):** KECU must cut the ECU POWER feed for the 0.32 s timeout. Kubota to accept losing the after-run on an emergency stop. Tender to confirm the present J-LT1 pin-6 logic. **[E3.7g] Tender adopted the series-NC loop; KECU 24 V (Finder 40.61) + KECU-S; after-run (DOC + EGR) loss stays in the Kubota/AIE owner batch; CX wiring from AIE pending.**
11. **[E3.7b] Auto-sand-on-start vs SF10 revert:** routine start sanding is excluded from the WET revert, or DRY could never persist. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
12. **[E3.7b] SEAT-2 sees only a SEATED 2nd crew member:** needs an operating rule.
13. **[E3.7b] Coach:** the Y430 drops land 10 mm outboard of the DS box (Y+320..+420): an offset fitting, or Coach moves the DS envelope 10 mm. PS-BR 5.5 bar vs the 5.6 bar worst supply (0.1 bar).

#### 0.13.8 Commissioning tests (E3.7 + E3.7b, added to §17 as 3a-3g)
- **3a. SF7 static** (engine running, standstill, O22 on):
  - Unplug CPS-A → Y-BYP drops, BYP-OPEN made ≤ 0.5 s, B0 CHG FAULT latches after 0.5 s. Repeat with CPS-B.
  - Press the cab engine-stop → bypass open before charge < 18 bar (log the timestamps).
  - CAN tool: inject rpm 650 / kill EEC1 → KRPM drops.
  - E-stop → K1/K2 drop → open.
  - Pull the 24 V fuse → open (loop Δp → 0).
  - Jam the proof switch closed → BYPASS FAULT.
- **3b. SF7 dynamic (Stress-instrumented coupler):** 2 mph in 1st, cab engine-stop → float ≤ 0.5 s, run-in force logged. Repeat at 6 mph in 2nd only after 2 mph passes.
- **3c. SF8:**
  - **[E3.7h-7: tests 1063–1066 replaced by the E3.7h-7 commissioning tests 1–7]** ~~Standstill, O4 on, T04 released. Stop the engine → T04-line < 2 bar ≤ 10 s, brakes applied (proves the trap is gone).~~
  - Start-up: T04 stays applied until charge ≥ 20.5 bar + 2 s.
  - ~~E-stop with the engine running → T04 applies (B0 cut not defeated).~~
  - ~~Unplug CPS-B with charge OK → T04 applies + CHG FAULT.~~
- **3d. SF9/SF10:**
  - Zero both inclinometers on a surveyed level section. Check the reading on a known ≥ 1.2 % section to ±0.2 %.
  - Reverse start there → inhibited.
  - Offset sensor B by 0.5 % (CAN tool) or unplug it → INCLINE FAULT, reverse inhibited, TE at the level cap.
  - WET-RAIL on, 0.2 % grade → reverse inhibited.
  - Log loop Δp vs grade for the TE schedule.
- ~~3e (E3.7)~~ **3e. SF11 [E3.7b]:**
  - In test mode, hold the train on the independent brake with release proven and Δp ≥ p_hold + 20 → at 5.0 ± 0.2 s, if < 4 teeth: O13 + O4 first, Δp held until I25/I17a show applied, then neutral. Log the rollback (target ≈ 0).
  - Throttle before release is proven → no timer.
  - Inject 5 teeth on one channel only → no trip + sensor discrepancy.
- **3d+ [E3.7b] SF9:**
  - Standstill latch: tilt-inject a step while moving → the cap holds until 1 mph / 2 m, then filters at τ 2 s.
  - Pass a CURVE-BEGIN tag → compensation per the map; remove the tag → floor/odometry.
  - SEAT-2 occupied (and wire unplugged, or channels disagree) → ceiling ~~−3.0 kN~~ ~~[E3.7e] −1.5 kN fwd (33.3) / −0.2 kN rev (30.0)~~ **[E3.7g] −1.5 fwd (31.7) / −1.15 rev (29.05)** at level AND on grade, "2 CREW" shown.
  - Ceiling parameter CRC check.
- **3d++ [E3.7b] SF10:**
  - Power-up → WET.
  - DRY without the ACK → refused; selector left at DRY over a power cycle → WET.
  - DRY then a slip injection / manual sand / 4 h timer → WET. Auto-sand-on-start → stays DRY. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - SAND-LOW on the reverse-leading hopper in WET → reverse inhibited on level track. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - ~~Measured 0.9 % → inhibited in DRY.~~ **[E3.7e] Measured 0.84 % → allowed; 0.85 % → inhibited in DRY.**
- **3f. [E3.7b] Stall pressure build rate (Stress):**
  - Fit 2 fast loop A/B transducers (0-600 bar) + a ≥ 1 kHz logger, and log KRPM/CAN2, EEC1, CPS, I31 and coupler force.
  - At 2 mph in 1st, then 6 mph in 2nd, trigger a tender engine-stop (ECU power cut) and a fuel-cut stall.
  - Measure the 10-90 % loop Δp rise time and the retard rise rate (kN/s), the EEC1 loss → KRPM drop time (≤ 0.35 s), and the float time.
  - **Pass:** retard rise ≤ ~26 kN/s and peak coupler < 33.2 kN. **A Δp rise under 1 s at 2nd gear means 2nd gear fails too: STOP and report to Stress/Loco.**
- **3g. [E3.7b] SF7 ramp:**
  - PLUS+1 float → I falls linearly over 3 s, proof at ≤ 3.5 s.
  - During the ramp, open KCP-A → I = 0 at once, full open ≤ 0.2 s (or the hydraulic damping time if fitted). **[E3.7c] Cut case = hydraulic ~3 s ramp (Loco slow-venting pilot relief); BYP-OPEN ≤ 3.5 s.**
  - KRPM: 640 rpm → drop; 810 rpm → pick-up; idle rpm logged hot.

### 0.13 E3.7o-11: SDC ruling B (KT04 only), E13-R3 Grokky A adopted (per Stress, Grokky A), Loco E13-R5/R6 (PX-1/BSC-1, b1 ADOPTED, KES-3 deleted), parting drops K1/K2, Tender E3.7o-4, Source 3.34-E, Grokky drawbar cord + tender engine stop, Coach F7 r5

Numbers: `calc.py` block `E37o11` (+ addendum `b1`, `coach_F7r5`) → `calc_out.json`. Scenario models: /tmp/jac_tender_model.py (J-AC). Backups /tmp/*_pre_E37o11.

**(1) SDC loop: Grokky ruling B, ADOPTED (Loco agrees). Supersedes E3.7o-10 (2) mapping.**
- **Standstill** (s22 Ext.1 ≤ 1 mph true ≥ 3 s, 200 ms off-delay on the SDC element): an open plate/bar/door loop drops **only KT04-A/B** (traction permit / T04 release). **No K1/K2 drop, no EMV/PX-1/BSC-1 vent, no KES drop, no sand.** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **In motion:** cab alarm only (tender IX024 DIN #10 → CAN → MC088, 200 ms debounce, DM430E buzzer + generic message "GATE/BAR/DOOR OPEN – STOP"). Driver makes a normal service stop.
- The E3.7o-10 "3 s standstill → K1/K2" B0 change is **WITHDRAWN**. The SDC is **removed from every K1/K2 hold and from the B0 K1/K2 output logic.**
- **HMI generic. J-CC 44 RESERVED (spare) for future per-coach diagnostics.**
- **Proof that a loop opening can never vent BP (checked against wiring + B0 logic):**
  | BP vent / hold path | Driven by | SDC in it? |
  |---|---|---|
  | EMV ‖ PX-1 ‖ BSC-1 | K1 NO + K2 NO series (B0 O0/O1) | **No.** SDC element removed from the O0/O1 logic (Loco PNOZmulti program). No SDC wire is in any K1/K2 coil or EDM circuit. |
  | KES-1/KES-2 | coils parallel to K1/K2 | No (follows K1/K2 only) |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ KBP (sand Ch2) | BP-A + KES-1 NO-2 + KES-2 NO-2 | No (sand only, never vents) |
  | Float K-CF (b1) | PS-CF ‖ EMV node via diode pairs | No (float only, never vents) |
  | KT04-A/B | B0 O2/O3 | **Yes (only consumer)**, applies T04 at standstill, never vents BP |
  | SDC wiring | J-CC 41→42/43 → J-LT4 3/4 → B0 safe-input pair; diag tap tender IX024 DIN #10 | input-only; no coil in series |
  - **Only E-stop paths vent:** cab E-stop chain (+ drawbar cord + parting K-TLP contacts, items (9)/(11)), deadman, overspeed, B0 fatal fault (STOP state = all outputs off, by design).
  - **Loco to confirm in PNOZmulti Configurator:** the SDC input element uses the element-level fault reaction (discrepancy/cross-short → that element = 0 → KT04 only), NOT "switch off all outputs".
- **FMEA (added):** "SDC wire break / plate open / discrepancy at standstill → KT04 drop, no BP drop (fail-safe, departure blocked)"; "SDC open in motion → alarm only; residual: driver ignores alarm → O&M + Grokky ruling B accepted"; "SDC Ch1/Ch2 short to +24 V → B0 pulse test → element fault → KT04 hold".
- **Tests (replace E3.7o-10 2a sub-bullet):** (T-SDC1) standstill, open each plate/bar/door → KT04 drops ≤ 0.5 s, HMI DEPARTURE BLOCKED, **K1/K2 stay energised, BP gauge steady (≤ 0.1 bar change), no sand**. (T-SDC2) in motion ≤ 3 mph open a bar → alarm ≤ 0.5 s, no brake, no sand. (T-SDC3) open/close < 200 ms → nothing. **(T-SDC4 NEW, station dwell):** stop with service brake, lift all plates/bars on one side, wait 120 s → **no BP drop, no sand, traction inhibited (KT04 dropped, EDC demand refused)**; restow → permit returns after reset rules. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- Cock +30 mm (Z790, low point Z215) **accepted** then **superseded by Coach F7 r5 Z805 (item 13)**. KES-3 accepted then **deleted** (Loco E13-R5, item 3). ⟨E3.8 STALE: KES-3 SUPERSEDED (restored) – see §0.14⟩
- **Off-side gates → L3 lift-off bars + mid bars (Coach F7 r5): sensor count PROVISIONAL** (item 13). RSS 36 bar-seated mount (item 13).

**(2) Stress E13-R3 Grokky A: ADOPTED ("per Stress, Grokky A").**
- **F2:** K-CF aux (Finder 55.34 spare CO, Loco) → IX012, cross-checked against BP transducer I15a; mismatch 0.5 s filter, latched → departure hold + HMI. **Masked while K1/K2 are energised** (item 4c).
- **F4:** stock 3/2 NC booster supply-cut valve BSC-1 + T04 gated on BP < 4.3 (I15a). The **PX-1 pilot exhaust is a listed safety element.**
- **T04 gate scope (flag Stress):** the BP < 4.3 gate applies to SF13 path (a) PLUS+1 decel monitor only. B0 backups (b) 25 s backstop and (c) T_vent 3 s stay **ungated** (gating (c) would defeat the vent-failure backup).
- **Vent chain PL (calc E37o11.vent_chain):** E-stop → B0 (PL e) → K1 NO + K2 NO → EMV ‖ PX-1 ‖ BSC-1. Ch1 = K1 + EMV + BSC-1; Ch2 = K2 + PX-1 + 79HR relieving. ISO 13849-1 Annex C defaults (valves B10d 2e7, K1/K2 max-load 4e5, M22-K01 3.6e5), nop 3660/y: **DCavg 0.978, MTTFd/ch ~640 y → high (100 y cap), CCF 95 → Cat 3, PL d claimed (vent chain).** PX-1/BSC-1 DC 0 (proof-tested monthly: blocked-EMV test, A-101). **IX012/K-CF diagnostic = PL c ceiling, not in the vent path; the PL d claim does not rely on it.** Stress to confirm in SISTEMA.
- SRCS sand DCavg unchanged **0.617** (Halls were never in DCavg; item 7). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**(3) Loco E13-R5 implementation: ADOPTED.**
- **PX-1** ASCO 8321G001 24/DC (3/2 NC, **1/4 NPT** (datasheet; not 1/8), Cv 0.80/1.2 exhaust, **DC MOPD 200 psi = 13.8 bar ≥ MR 10 ✓**, min 10 psi, 10.6 W = 0.44 A). Replaces Source's 8320G182. ⟨E3.8 STALE: PX-1 now 8327G041 – see §0.14⟩
- **BSC-1** ASCO 8316G074 24/DC (3/4 NPT, Cv 4.8, air 150 psi = 10.3 bar ≥ MR relief → MR relief must be ≤ 10.3 bar; Source to verify the DC-coil MOPD row = 150 psi).
- Both on BP-1 ~X5675 Z1150, de-energised = exhaust/cut, coils in parallel with the EMV downstream of K1 NO + K2 NO. Fuses **F-BPR 1 A T / F-BSC 1 A T** (0215001.MXP, PTC 4-HESI) in the 24 V/Pilz box, cab rear wall. **SMBJ33CA bidirectional TVS at each coil (no plain diode – it slows exhaust).**
- Temperature flag (Source/Loco): ASCO DC nominal ambient 0–40 °C, DC fluid ≤ 49 °C; December nights at Moapa go below 0 °C → confirm dry-air low-temp rating or the HT/low-temp coil option.
- Pilot exhaust time (choked blowdown, exhaust Cv 1.2): 0.04 s (0.1 L) / 0.21 s (0.5 L) / 0.43 s (1 L). Negligible vs the 3.1–3.9 s BP fall. Loco to give the pilot volume.
- **KES-3 DELETED everywhere** (plan, buy list, Source note). No relay is added for F4. ⟨E3.8 STALE: KES-3 SUPERSEDED (restored) – see §0.14⟩
- Sand timing recorded (Loco): vent-only 30 m PASS; KES immediate sand 27.4–28.3 m; 2 % down 17.6–27.3 m; R80 curves only C2/C5 inside zones; siding #8 lead R84.9 pending Rail. SDC B and F-ST/O&M done on Loco's side. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**(4) Loco E13-R6 (b1) ADOPTED by Grokky: K-CF held via (battery bus → PS-CF 4.5 falling → D3+D4) OR (EMV node after K1 NO + K2 NO → D1+D2), 4 × 1N5408 (S-504 114-D-KCF).**
- **(a) SF6 vs service brake – as written, NO: the plan (§0.12.10, E3.6h) mapped SF6 BRK-REL onto the K1/K2 traction-permit output, and K1/K2 also drive the EMV. A service application would therefore drop K1/K2 and vent BP. FIX (ADOPTED here):**
  - **BRK-REL element → KT04-A/B (B0 O2/O3) only**, standstill-gated like the SDC: at standstill BRK-REL not OK → KT04 not granted / dropped (T04 applied, no traction start). In motion BRK-REL opening is ignored by the B0; **the PLUS+1 cuts traction functionally on I17a** (already in the release logic).
  - **The BRK-REL element is removed from the O0/O1 (K1/K2) logic.** Service applications never touch K1/K2, so the b1 hold stays on through any service application.
  - SF6 stays PL d as a **departure interlock** (B0 + KT04); in motion it is functional (PLUS+1). Stress to note.
  - Daily BRK-REL test (§0.12.10 step 3): check **KT04 drops** (I25 T04 applied) instead of the K1/K2 permit.
  - Loco to confirm the current PNOZmulti program matches; if it already maps BRK-REL to KT04 only, this is a document fix only.
- **(b) EMV node load OK, with conditions:** EMV (~0.44 A ASSUMED) + PX-1 0.44 + BSC-1 0.44 + K-CF ~0.04 = **1.36 A**. Each K1/K2 NO ≥ 2 A DC-13 at 24 V (Loco to give the K1/K2 P/N and EMV W). EMV-node fuse 2 A T (≥ 1.7 A, ≤ contact rating). 1N5408 3 A OK. **K-CF must-operate:** worst 21.0 V bus − 2.0 V diode pair − 0.3 V contacts = 18.7 V = 0.78 UN ≥ 0.75 UN (Finder 55 DC) → OK but thin; at 22 V 0.82 UN. If Loco's battery low limit is < 21 V, swap the pairs to SB560 Schottky (stock, already on the buy list; pair ~0.7 V).
- **(c) K1/K2 status to the MC088:** the B0 is **not on CAN** (no fieldbus module), and no existing input carries K1/K2 status exactly (KBP aux also drops on BP < 2.0). **Use the existing spare IX012 C1-P10 (0–36 V) as an EMV-node sense through 22 kΩ** (one resistor, no new pin/module). Back-feed if the lead shorts to +24 V: 1.1 mA → 0.65 V on K-CF = 2.7 % UN (cannot hold). F2 logic: expected K-CF = EMV node live OR BP ≥ 4.5 ± 0.2 (reset 5.2); mismatch 0.5 s latched. **Fallback (no pin):** KBP aux on P12 as the mask, accepting a latched F2 nuisance after a BP < 2.0 event with K1/K2 still energised.
- Residual (Loco): BP falls with no K1/K2 drop (head-end break, no B0 demand) → no float; now mostly closed by item (5) (a parting drops K1/K2).

**(5) NEW: a train parting drops K1/K2.**
- **Today: only indirectly.** The BRK-REL loop opened on a parting and SF6 dropped K1/K2, but fix (4a) removes that; the SDC → KT04 only; K-TLP/K-TL drop only the J-AC. **So after (4a) a parting would NOT drop K1/K2. FIX:**
- **K-TLP** (tender, Finder 7S.16.9.024.5420 force-guided, contact set TO VERIFY ≥ 4 NO): NO-1 AF265 coil (existing); **NO-2 tender engine stop (item 10)**; **NO-3 / NO-4 in series in the B0 cab E-stop chain Ch1 / Ch2**, carried loco↔tender on the **spare J-LT4 pins 5/6 (Ch1 out/back) and 7/8 (Ch2 out/back)**. No new B0 input; J-LT4 is now 8/8 used. ⟨E3.8 STALE: J-LT4 now 12-pin – see §0.14⟩
- A parting (any J-CC cord or EOT plug out → pilot open → K-TLP drop) or a loco–tender parting (J-LT4 unplugs) opens the E-stop chain → B0 drops K1/K2 → EMV ‖ PX-1 ‖ BSC-1 vent, KES → sand Ch2, b1 hold off → PS-CF floats. **Consistent with the tender engine stop: K-TLP drop → engine stop + K1/K2 drop.** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **PL:** both channels share one K-TLP relay (CCF) → the parting-detection subfunction is claimed **PL c** (force-guided, daily test: remove the EOT plug at the daily brake test → E-stop element trips, BP vents). The E-stop chain stays Cat 3 / PL d for its own devices; series-device fault masking (ISO/TR 24119) with ≤ 3 rarely operated devices → DC low kept (Stress to confirm).
- **Operational:** removing the EOT plug or a J-CC cord at standstill (planned uncoupling, shore power) now trips the E-stop → BP vents, engine stops. Light-engine moves need the EOT loop-back plug on the tender rear (already required for SDC/BRK-REL). O&M wording to Loco/Coach.

**(6) CONFIRM 1–4 to Loco.**
1. K1/K2 NO path: 1.36 A DC-13 total (item 4b); DC coils have no inrush; SMBJ33CA per coil. Requirement ≥ 2 A DC-13 at 24 V per contact. **Open: K1/K2 P/N + EMV W from Loco.**
2. **K-CF pin:** Loco's P5 (AIN/CAN shield) use is **rejected**: P5 is fixed 0–5.25 V (a 24 V-fed 1 kΩ contact over-ranges it) and in variable-address mode its voltage sets the CAN address. **K-CF → IX012 C1-P9 (0–36 V)** with a 4-state network: CO common → P9; NO → +24 V via 2.2 kΩ 2 W; NC → 0 V via 2.2 kΩ 2 W; 10 kΩ bias each way. Levels (ratio of C1-P2 supply): energised 0.846 (20.3 V), dropped 0.154 (3.7 V), open common 0.50, shorts 0 / 1.0.
   - **Final IX012-010 map:** P1 GND, P2 +24 (F-IOP), P3/P4 CAN1 ±, **P5 CAN shield/unused (AddrMode = 1 fixed)**, P6/P7 unused, **P8 drawbar pull-cord aux NO (DIN)**, **P9 K-CF aux 4-state**, **P10 EMV-node sense 22 kΩ (F2 mask)**, **P11 K-ST aux + 1 kΩ 2 W (rheo)**, **P12 KBP aux + 1 kΩ 2 W (rheo)**. IX012 full; IX024 loco C2-P8 (DIN) and C2-P12 (AIN) stay spare.
   - **"C2-P8 conflict" closed:** MC088 C2-P8..11 = PT1000 I23-1..4; IX024-010 C2-P8 = spare. Different devices.
3. **CAN1 address table (PROPOSED):** MC088 0x80; MC024 tender 0x81; IX024 loco 0x90; IX024 tender 0x91; **IX012 loco 0x92 (AddrMode fixed)**; INCL-A 0xA0; INCL-B 0xA1; DM430E 0x28 (bus TO CONFIRM); PNOZ B0 not on CAN. CAN0 J1939 unchanged (engine ECU 0x00). Terminations at MC024 and the pad IX024; MC088/IX012 stubs ≤ 0.3 m.
4. **IX024 fuse:** not on disk. Load IX024 0.15 + IX012 0.10 + 2 loop transducers 0.044 + KI5085 ~0.05 = 0.34 A → **F-IOP 2 A T 0215002.MXP, ≥ 18 AWG (ASSUMED)**, PTC 4-HESI. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**(7) Source rev 3.34-E rulings.**
1. **021506.3MXP CONFIRMED** (6.3 A T; 215 series 4–6.3 A IR 1000 A @ 72 VDC → OK at 32 V DC). 0215006.MXP does not exist. For the 1–2 A ratings (F-BPR, F-BSC, F-ST, F-MK, F-IOP) the datasheet gives only 100 A @ 500 VAC → Source to confirm a DC rating ≥ the branch prospective current, or pick a DC-rated 5×20 equivalent.
2. **Halls DROPPED** (CR9321 AC-only). Per-line current proof is **not in DCavg** (0.617 unchanged); the daily per-channel tick test (S-ST CH1/CH2-TEST, visual per nozzle) is the proof test. Series shunt rejected (an open shunt is common to both channels). Optional: LED/varistor DIN 43650 valve plugs if the valves have DIN coils. Fallback if Grokky wants automated proof: loop-through DC Hall transducers (CR5200-class, P/N TO VERIFY) → would need a 2nd IX012.
3. **One IX012**; map in (6)2.
4. **7S.23 count:** firm **7** (KCP-A/B, KES-1/2, KT04-A/B, 1 shared spare); KES-3 deleted; no F4 relay; conditional +2 (K-ST/KBP aux only if their existing relays lack a spare NO). Source's 8 = 7 + KES-3 → now **7**. K-CF is Finder 55.34 (Loco), not 7S. ⟨E3.8 STALE: KES-3 SUPERSEDED (restored) – see §0.14⟩
5. **BP-REG pilot valve = ASCO 8321G001** (item 3): 13.8 bar DC ≥ 10, exhaust ≤ 0.2 s for ≤ 0.5 L, switched by K1/K2 NO (not KES-3), F-BPR 1 A T. ⟨E3.8 STALE: PX-1 now 8327G041 – see §0.14⟩
6. **HDR-30-24:** each coach to confirm an **unshed 120 V AC** interior-lighting branch (Coach). Require NEC Class 2 per the Mean Well datasheet; if not listed, pick a Class 2 24 V DIN supply (Source). ⟨E3.8 STALE: markers on trainline DC – see §0.14⟩
7. F-MK ×4 confirmed **outside** the 18 PTC holders (coach marker boxes, in-line holders). UV wrap: T25F-C0 (+50 °C) only where fully shaded under the deck; elsewhere a UV-black nylon spiral wrap ≥ +85 °C (P/N TO VERIFY). Murr PUR: Source to confirm UV resistance on the cordset datasheet. SKINTOP 100-pack OK. **All series resistors 2 W** (1 kΩ ×2 + 2.2 kΩ ×2; 10 kΩ 0.6 W ×2; 22 kΩ 0.6 W ×1). **60 bar cord grip = SKINTOP ST-M 16×1.5 from the same pack + locknut**, if the Murr OD is inside its clamping range (item 8).

**(8) Tender E3.7o-4 rulings.**
- **J-AC:** free length = **saddle straight end to saddle straight end, including both nose wraps; NOT from the departure point.** Tender's Z121 comes from (i) coach end modelled Z775/R190 instead of the spec **Z900/R250** saddle, and (ii) a sign error in the fix study (D+90−(5510−xn) should be +). Our reproduction: Tender basis 5760/Z121; X5430 on spec basis: departure **5679 ≤ 5680**, low Z 206 (1,740) / **180 (1,790)** / 175 (1,800).
  - **DECISION:** accept X5430 saddle end, R250, nose X5680, bracket −80. **Free length 1,790 +10/−0** (restores J-CC break-first margin to 73 mm; at 1,740 only 23). **Not shortened** (≥ 23 mm shorter reverses the break order). Fallback if Tender's re-run on the Z900/R250 basis gives Z < 150: **raise the tender saddle +30 (Z930)**. BP hose clearances 95/114/129 noted.
- **60 bar switch cord grip: Option B on the −X wall CLASHES** (QO142 can at X2891 leaves 6 mm). **DECISION: Option B on the +X end wall**, ~Y1120 Z1175 (outer X3780); interior free X3700–3761 × Y1055–1185 × Z1135–1215 beside CR-1; avoids IX024 unplug zone Z1220–1300 and latch rods Y1190–1215; drip loop below. SKINTOP ST-M 16×1.5 + locknut (16.2 mm hole). Route +0.9 m, 7.5 m Murr enough. Tender to check ~40 mm exterior clearance; fallback Option A (Ø40 deck hole + welded 1-1/2" pipe-cap cup).
- **K-TL AF265 does NOT fit** Tender's zone [4930–5080, 310–400, 965–1065] = 150 × 90 × 100: AF265 is 140 W × 225 H × 180 D (fails H and D); AF190 105 × 196 × 152 also fails. Needs a stock NEMA 4X enclosure with interior ≥ 360 W × 360 H × 205 D (side-by-side with 150 mm rail K-TLP + F-KTL, 64 mm 2/0 bending each side) or ~200 × 470 × 205 stacked (~16 × 16 × 10 in class, P/N by Source). Tender to find the zone.
- **≤ 100 ms parting cut-off ACCEPTED.** Stow strap and Murr 7.5 m cordset noted.
- **Tender rear hose 0.53 m with the 200 mm pair:** Z269 / Z214 R70 steady / **Z183 R70 transient = exactly at the Z ≥ 183 limit (0 margin)**, slack 80 < 100 rule → **FLAG.** It is also inconsistent (20 mm shorter than the ruled 0.50 + 250 pair that gave Z203/slack 100). **Use 0.55 m** and Tender to re-run and give the basis. See also Coach Z805 (item 13).

**(9) Grokky: drawbar pull-cord E-stop.**
- Stock rope switch, positive-opening 2 NC + aux NO, IP67, rope-break/slack detection: **Schmersal ZQ900 series** (2NC+2NO variant, P/N TO VERIFY; alternates Pilz PSENrope, Banner RP-RM83). Switch on the loco drawbar pocket, rope ~1.6 m along the drawbar to an anchor on the tender beside the tender pin, so a separation pulls it and a cut rope trips it. Span variation must stay within the switch window (buff/draft ± 10–15 mm; Loco/Stress span check); if not, use a tongue-interlock lanyard.
- **2 NC in series in the existing B0 cab E-stop chain Ch1/Ch2** (B0 36/36 and 8DI4DO full). Fault masking with few rarely operated devices → DC low kept (Stress SISTEMA); alternative a PNOZ m EF 8DI (P/N TO VERIFY). Aux NO → **IX012 P8** → HMI "DRAWBAR CORD PULLED". Loco to give the location.

**(10) Grokky: tender engine stop on loop-open.**
- Tender files (§11.27b): the engine runs on an energize-to-run **KECU loop** (loco +24 V → cab ENGINE-STOP NC → J-LT1 pin 6 → tender L/R stop NC → KECU ∥ KECU-S coils). **DECISION: K-TLP NO-2 in series in the KECU loop on the tender side.** Loop-open only (pilot J-CC 47/48 or EOT plug), **not** on every E-stop. Stock contact, no custom part; 37 mA load.
- A loco–tender parting already opens J-LT1 pin 6 → engine stops. **Consistent with (5): K-TLP drop → engine stop + K1/K2 drop.**
- Caveats: planned uncoupling / EOT plug removal stops the engine (procedure: plug the tender EOT loop-back first); engine stop → charge loss → T04 apply (same as the existing severed-charge-line residual; Stress/Loco to note). Tender to give the CX stop input sense and the KECU relay status.

**(11) Float (Loco).** PS-CF 4.3–4.7 falling / reset ≥ 5.2. With **b1 adopted** the full-service float problem is solved by the K1/K2 hold; the 250 bar float stays **NOT adopted / open pending Grokky**. Electrical impact: none beyond b1 (D-KCF diodes, P10 sense).

**(12) Frozen table (run 20261028T082254, 20,516.8 kg) – supersedes E3.7o-9, HOLD programming until Stress confirms the +0.15 edge margin.** Δp model / pre-cal (bar): 1c fwd 29.80/28.35 → 276.9/263.4 / 253.0/240.5; 1c rev 27.50/26.24 → 255.5/243.8 / 233.2/222.4; 2c fwd 28.24/26.79 → 262.4/248.9 / 239.6/227.1; 2c rev 26.14/24.88 → 242.9/231.2 / 221.5/210.7. Clamps unchanged (ceilings unchanged): 304.8/279.7/285.3/263.0 (program Loco's published 285.2/262.9). Change vs E3.7o-9 +0.12…+0.14 kN; margin to ceilings 2.16–3.0 kN.

**(13) Coach F7 r5.**
- **10 lift-off bars, 0 gates. RSS 36 in service 22 pairs (12 + 7 + 3) – PROVISIONAL.** −1 if Grokky deletes the coach 4 Y+ SF02 (21); +10 if mid bars are monitored (32). **Buy 22 + 3 spare = 25.** ⟨E3.8 STALE: RSS 36 now 21/24 – see §0.14⟩
- At 32: aux 1.12 A, end-fed drop ~1.2 V → ≥ 22.8 V at 24 V (OK); **but 32 may exceed the RSS 36 series-cascade device limit (believed 31, TO VERIFY).** Recommend instead a **mechanical interlock**: the top bar cannot seat (and its RSS 36 cannot make) unless the mid bar is in its saddles. No extra sensors.
- **Bar mount:** RSS 36 on the fixed post, RST 36-1 actuator on the bar end. Gap 5 ± 3 → 2–8 mm, inside the assured switch-on distance (~12 mm, TO VERIFY); loose seating/bounce within that band does not drop the OSSD; residual chatter covered by the 200 ms debounce. Label "SDC loop, J-CC 41–46".
- **Hose: Coach Z805 – our view: ADOPT.** Coach–coach pair 250 → Z210.2 (margin 27.2 ≥ 25 ✓). Tender–coach pair 250 → Z207.4 (margin 24.4, 0.6 short) → measure the pair (≤ 240 passes) or raise the tender rear cock +15 (Z775). Coach's unequal-height model governs over our Z185. J-AC: cock top ~Z845 vs J-AC saddle Z900, ~170 mm lateral → clear; the J-AC sag (Z175–206) is at Y+530–590, outboard of the cocks.

### 0.13 E3.7o-10: Coach/Grokky/Rail rulings: platform WEST (Y−), train-wide emergency-exit gates, gate/door response (alarm + driver stop), ADA door, BP-REG pilot dump, hose margin, B10d from Eaton data

**(1) Platform side (Rail, GOVERNING; east/west flag CLOSED)**
- Layout F, T1 platform **WEST**, ch 84.6–159.6, edge Y1,535, Z805. Siding EAST at 4.5 m.
- CCW revenue loop, northbound at T1, so the platform is on coach **Y−**. No revenue reverse and no turning, so the orientation never flips.
- `route_redline/G_conflicts.md` ("east side") is an unadopted study and is NOT used.
- **Consistency check of the plan (done):**
  - Boarding flip plates are on Y− (6).
  - Gates are on Y+ (C1–C3) and on all 4 coach 4 end platforms. They are non-platform emergency exits.
  - Coach 4 ADA door Y− is the boarding door. ADA Y+ is off-platform (see (3)).
  - Platform-side sensors are on Y−.
  - The HMI texts are side-neutral (the series loop cannot name a side; see (4)). No plan item assumed east.

**(2) Gates: RULED train-wide** (10: C1–C3 Y+ × 2 each, coach 4 end platforms × 4). The C1–C3 "pending Grokky" status in E3.7o-6 is CLOSED.
- Emergency exits: **no padlock, no key**. A stock self-closing latch, operable by hand from either side.
- **Standard RSS 36-I1-D-ST + RST 36-1 only. The latching -R option is DROPPED** (a self-closing gate re-makes the loop).
- Mount and route as in E3.7o-6:
  - striking-post clamp bracket, 5 ± 3 mm set with the gate latched;
  - sag ≤ 8 mm, actuator ≥ 20 mm from the latch keeper;
  - ½ in LFNC down the post with a drip loop.

**(3) Coach 4 Y+ ADA door:** keyless inside thumb-turn or panic latch. Its door-closed sensor is the existing SF02 RSS 36 pair, **monitored in the SDC loop on J-CC 41–46.** Grokky wrote "J-LT4"; the loop is J-CC, and J-LT4 is loco↔tender only. No new sensor.

**Count (holds):** 6 plates + 10 gates + 2 SF02 + 3 tender doors = **21 in service, 24 bought** (incl. 3 spare).

**(4) Gate/door/plate open: response (Grokky ruling, supersedes the auto-brake/creep draft)**
- **At standstill:** loop open → no traction permit and no brake release (departure blocked). HMI "DEPARTURE BLOCKED – GATE/DOOR/PLATE OPEN".
- **In motion:**
  - Loop open ≥ 200 ms → **cab audible alarm + HMI "GATE/DOOR OPEN – MAKE A SERVICE STOP"**.
  - The **driver** makes a normal service stop. **No automatic brake application, no E-stop/EMV vent, no creep limit.**
  - The crew checks and closes it, then acknowledges on the HMI.
  - Opens shorter than 200 ms (bounce) are ignored.
- **Mapping (no new J-CC/J-LT4 pins, no new B0 I/O):**
  - **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1): SDC → KT04 only, no K1/K2)]** **B0 (PNOZmulti program change, Loco):** the SDC element (J-LT4 3/4 → existing B0 inputs) acts on the traction permit (K1/K2) **only when the s22 Ext.1 standstill (≤ 1 mph) has been true ≥ 3 s, with a 200 ms off-delay on the SDC element.**
    - **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1))]** In motion an open loop does **not** drop K1/K2, so there is no EMV vent, no KES drop and no sand. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
    - After the driver's stop it holds the train (no permit) until the loop is closed.
    - Existing inputs (SDC Ch1/Ch2, s22 Ext.1 Ch1/Ch2); timer elements only.
  - **Alarm source:** the SDC Ch1 diag tap moved from the loco I38 (now the KI5085, E3.7o-9) to the **tender IX024-010 spare DIN #10** at the J-CC 42 landing. It uses a 10 ms filter for the OSSD test pulses (pin TO CONFIRM with Tender/Loco). The status reaches the MC088 over CAN1. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
    - The MC088 applies the 200 ms debounce and drives the DM430E HMI buzzer/message. No new MC088 pin.
    - Tender doors keep their own diag (HMI "TENDER DOOR n OPEN").
  - **Car/side identification:** not possible from a series loop without per-sensor diag pins. The HMI says "GATE/DOOR OPEN"; the crew walks the train.
    - **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1): J-CC 44 RESERVED spare)]** Option (not adopted, needs Grokky): per-coach diag via the RSS 36 diag outputs on the spare J-CC 44.
- **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1))]** **Stress note:** SF-SDC becomes a **departure interlock** (standstill) plus an operational alarm in motion. It is no longer a stop function. The KES/Ch2 E-stop path is unchanged.
- **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1): closed, no K1/K2 drop)]** **Loco question:** with the plates in the loop, every station stop opens the SDC, so K1/K2 drop and the EMV vents the BP at every dwell, then recharges. Loco to confirm that is acceptable, or split the SDC action to the EDC permit only (needs a B0 output; there is none spare).

**(5) BP-REG pilot dump on E-stop: ACCEPTED (Grokky)**
- **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((3): KES-3 DELETED, PX-1/BSC-1 on K1/K2 EMV path)]** **B0 safe outputs: none spare** (O0/O1 traction permit K1/K2, O2/O3 KT04-A/B). So add **one stock relay KES-3**: Finder 7S.23 2NO+1NC force-guided, coil parallel to K1/K2 (same as KES-1/2). ⟨E3.8 STALE: KES-3 SUPERSEDED (restored) – see §0.14⟩
  - **NC in series in the existing K1/K2 EDM loop** (no new input).
  - **NO-1 holds a stock 24 V DC 3/2 normally-closed (exhaust-when-off) pilot-hold solenoid valve** in the BP-REG pilot line (Loco picks the port and size). It runs on fuse **F-BPR 1 A T** (PTC 4-HESI, loco 24 V panel group). PTC holders become **16 + 2 = 18**; end covers unchanged.
- **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1)/(3): SDC removed; valve = PX-1 on K1/K2 path)]** Any K1/K2 drop (E-stop, deadman, overspeed, B0 fault, SDC at standstill) de-energises the valve → the pilot exhausts → BP-REG output goes to 0. A stuck EMV or a fed BP-BST can then no longer hold the BP up.
- This closes the Q4 FMEA residual for B0 demands.
- Power: ~5 W valve + ~0.7 W relay, keyed.

**(6) Other rulings recorded**
- **Marker lamps dark on DC reserve: ACCEPTED.**
  - Tail-marker option assessed: **NOT ADOPTED**. The **EOT plug markers (J-CC 1/2) are already on the battery trainline**, so the last vehicle keeps a lit tail on reserve.
  - A diode-OR feed to the coach 4 rear body lamps would pull ~0.25 A from the J-CC main 24 V (V_far 21.85 → ~21.74 V, close to the 21.6 V limit). It would also run continuously, because the trainline sits above the 24 V PSU. Not worth it.
- **Parting cut-off ≤ 100 ms: ACCEPTED.** Test line updated.
- **Float 250/125 bar with 105-PS-CF at 4.5 bar falling: stays CONDITIONAL.** Loco must show either:
  - BP ≥ 4.6 bar through a full service application (measured), or
  - a setpoint between full service and emergency, with no trips on a full service and a rising reset ≥ 5.2 bar.
- **Overspeed measured-diameter check: ACCEPTED** (commissioning list).

**(7) Coach–coach hose low point: 2 mm margin REJECTED (need ≥ 25 mm, i.e. low point ≥ Z208)** (calc `E37o10.hose`, rope model, conservative)

| Option | Slack draft / chain-held | Low point | Result |
|---|---|---|---|
| As is: 0.80 hoses, cocks Z760 | 144 / 99 | Z185 (+2) | ✗ |
| **Raise coach-end cocks/glad-hand brackets +30 mm (Z790)** | 144 / 99 | **Z215 (+32)** | **✓ RECOMMENDED** |
| Raise +25 mm (Z785) | 144 / 99 | Z210 (+27) | ✓ (minimum) |
| 0.775 hoses | 94 / 49 | Z222 | ✗ slack < 100 |
| 0.75 hoses | 44 / −1 | Z261 | ✗ taut chain-held |
| Mid-span stock hose hanger/sling | n/a | n/a | not recommended (anchored to one car, the cars move relative to each other) |

- The raise moves the glad-hand body further above the J-AC (Z480–640). The 47.4 mm DS200 clearance does not shrink. Coach to check what sits above the cock (coupler/diaphragm).
- It also helps tender–coach (Tender's model governs; Tender to re-run).

**(8) Stress: M22-K01 B10d from Eaton (one value everywhere)**
- Eaton "Safety-relevant characteristic values … EN ISO 13849-1" (BL02008896):
  - M22-(C)K(C)01 with **pushbutton M22(S)-D…, general application: B10D 360,000** (AC15 230 V/3 A and DC13 24 V/1.5 A).
  - With M22-PV modular E-stop: 900,000.
  - Key selectors (M22-WRS3) are not listed.
- **Used everywhere: 3.6e5** (the conservative general value; the S-ST is a key selector, not an E-stop).
- **Results:**
  - **DCavg 0.617 ≥ 0.60 → Cat 3 for the trigger-to-relay part holds** (≥ 3e5 threshold met).
  - Without the K-ST/KBP cross-check: 0.555 ✗, so the cross-check is mandatory.
  - **Cab NC-4 at 3.6e5: 0.593 ✗ → NOT ADOPTED** (final).
- The fallback (a stock positive-opening contact with a published B10d ≥ 1e6) is not triggered.
- Margin is thin (1.7 points). If Stress wants margin, use a key switch with a published B10d ≥ 1e6 for S-ST (Source to find one with a published value; none picked here).
- **Commissioning:** "Standstill monitor ready ≤ 5 s after master ON (s30 + s22, stopwatch from the master switch to the s22 Ext.1 standstill output)". If it is slower: fit an on-delay arming relay in the KSE2 feed and add it to the DC calc. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

### 0.13 E3.7o-9: Loco E12-COST5 authoritative table ADOPTED; Loco done-items; Q1 diagnostics (IX012); Q2 float proposal (pending Grokky); Q4 latency/FMEA

**(A) Program table: AUTHORITATIVE** (`loco/e13brake/e13_weighin_table.md`, loco **20,516.2 kg** incl. the 2nd KI5085 pair). This replaces the interim 1-crew 29.67/27.38/28.22/26.12 and the clamps 285.2/262.9 + pre-cal 278.8/255.6/260.8/240.2. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

| Case | PROGRAM kN nom / edge | Δp model nom / edge | Δp pre-cal nom / edge | Clamp kN (model / pre-cal bar) |
|---|---|---|---|---|
| 1 crew fwd | **29.66 / 28.20** | 275.6 / 262.0 | 251.8 / 239.2 | 32.8 (304.8 / 278.7) |
| 1 crew rev | **27.37 / 26.11** | 254.3 / 242.6 | 232.1 / 221.3 | 30.1 (279.7 / 255.5) |
| 2 crew fwd | **28.10 / 26.64** | 261.1 / 247.5 | 238.4 / 225.8 | 30.7 (285.3 / 260.7) |
| 2 crew rev | **26.02 / 24.76** | 241.8 / 230.1 | 220.5 / 209.7 | 28.3 (263.0 / 240.1) |

- The 2-crew clamps are now **285.3 / 263.0** (= floor(TE/0.1076)). Our 0.1 bar query is closed.
- The R80 26.26 margins are negative on 1c rev edge (−0.15), 2c rev nom (−0.24) and 2c rev edge (−1.50). These are covered by the reverse rule (creep inside 0x9–0xC). Loco to confirm there is no R80 curve outside those zones (info only).
- Calc `E37o9.table` loads these rows. The interim `E37n.E12_COST5_table` status becomes SUPERSEDED.

**(B) Loco done-items recorded:**
- O23/C2-P33 is spare (J-LT4 pin 1 spare).
- The step-permit matrix is void and 10.1a-SCP14 is deleted.
- J-CC 44 is coach-side spare.
- Reverse rule confirmed.
- KI5085 pair on **IX024 C2-P2 (freed I38) + C2-P12**, so **IX024's only spare is C2-P8**. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- S-504: SND-LS 7, SND-BOSS 6 fabricated. This matches Source flag 8 (E3.7o-5): 7 sensors (6 + 1 spare), 6 fabricated bosses ✓.

**(C) Q1 valve diagnostics: NO current readback on O9–O12.**
- MC088-015 C2-P2..P5 are plain 3 A DOUT with no current feedback (Danfoss pinout). The E3.7o-2 "MC088 current self-test" is **struck**.
- Moving the outputs to the PWMOUT/current-feedback pins (C1-P37..46) is impossible: the MC088 is 40/40.
- **Chosen (cheapest stock route):** one **Danfoss IX012-010 (10100995) + mating bag 10102025** on CAN1 at pad IOP-1, beside the IX024.
  - It provides 3 universal DIN/AIN/FreqIN + 2 AIN/Temp/Rheo + 1 AIN/CAN-shield, IP67.
  - Power comes from the IX024 feed (+~0.1 A, Loco to confirm the fuse). Needs a new CAN node address (Loco).
  - It is cheaper and smaller than a second PNOZ m EF 8DI, and keeps the diagnostics non-safety, in the PLUS+1.
- **Inputs:**
  - **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((7)2 Halls dropped; (6)2 IX012 map)]** **4 Hall-effect DC current switches** (ifm/Hall CR9321-class, one per valve line after the OR-diodes, trip ~0.3 A, PNP TO VERIFY) → **IX024 C2-P8** (line 1) + **IX012 universal ×3** (lines 2–4).
  - **K-ST aux + KBP aux** (dry NO) → **IX012 AIN/Rheo ×2** in rheostat mode, each with a series 1 kΩ resistor. This gives 3 states (open / ~1 kΩ closed / ~0 Ω short to 0 V) and detects a shorted harness. This is what E3.7o-7 (2) needs for DCavg.
- **Logic (MC088):**
  - Command vs Hall per line: on with no current = open coil/valve; off with current = stuck output or the Ch1/Ch2 OR-path energised.
  - K-ST / KBP cross-check: 0.5 s filter, latched, departure hold.
  - The daily tick test (E3.7o-2) reads the Hall switches.
- **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((6)2)]** **Pins:** IX024 now full (C2-P8 used). The IX012 has 1 left (the AIN/CAN-shield pin is not used for I/O).

**(D) Q2 Loco PROPOSAL (PENDING Grokky): released/BP-fail floor 250 bar (1st gear 125, from 390), with 105-PS-CF re-tapped to the BP-BST outlet at 4.5 bar falling.**
- **Signal order (BP falling):** 4.5 (CF float) → 4.2/3.6 EOT → 2.0 KBP is monotonic ✓, so the float trips first.
  - K-CF 3.8 is on the caliper/CF supply (a different signal). It is unaffected but must not be confused with it.
- **Concern:** a full service application from 5.5 may take BP below 4.5. The float would then trip on normal service braking.
  - Loco must set the reset (rising) above the service band and below release (e.g. reset ≥ 5.2), or confirm a full service stays ≥ 4.6.
  - **Loco must show the stopping distance** with the 250/125 floor (it was 390) for the worst case: loaded, worn, 2 % down, 7 mph. Our sand credit (below) must not be double-counted. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Electrical impact:**
  - Same input/pin (105-PS-CF), no new pin.
  - The switch must be a pneumatic-range SUCO (0–10 bar class, adjustable ~4–6, bench-set and sealed like E3.7o-5 flag 1). If 105-PS-CF is currently a hydraulic-range switch, it is a **new part** (Source).
  - Wiring is unchanged.

**(E) Q3: s30 22.98 Hz AGREED** (7.00 mph true at a new Ø650 wheel; measured-diameter check at commissioning; lower the Hz if the wheel is oversize > Ø650.2).

**(F) Q4: BP fall 5.5 → 2.0 ≈ 4–5 s (ASSUMED, Loco) at 7 mph (3.13 m/s) = 12.5–15.6 m before either channel fires on a BP-fail demand.**
- **Sand credit:** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - E-stop: Ch1 is immediate (B0) and Ch2 is immediate (KES NO-2 → KBP drop → KSE2), with no BP latency. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **BP-fail-only demands:** no sanding credit for the first 4–5 s / ~16 m. Loco/Stress stopping-distance cases must start the sand credit at BP = 2.0, not at the demand. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **FMEA line (added to the SRCS FMEA):** "EMV stuck closed, or BP-BST keeps feeding the BP → BP stays > 2.0 → BP-A/BP-B do not trip → Ch1 and Ch2 do not sand on BP-fail." ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1): SDC no longer drops K1/K2)]** E-stop / deadman / overspeed / SDC still drop K1/K2 → KES, so Ch2 fires through KES NO-2 and Ch1 through the B0.
  - **Residual:** a BP-fail demand with no B0 demand (e.g. a coach BP leak while BP-BST feeds) gets no automatic sand. It is detected by the EOT 3.6 alarm. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **[E3.7o-10 ACCEPTED: KES-3 + pilot-hold valve, see E3.7o-10 (5)]** **Proposal (supported, to Loco/Grokky): "E-stop also exhausts the BP-REG pilot"** (a B0-dropped NC solenoid on the BP-REG pilot, or a KES contact in the pilot-dump valve circuit).
  - Then an E-stop vents the BP even with a stuck EMV, and the BP-BST cannot hold the BP up.
  - If adopted, the valve coil uses a spare contact; KES has no third NO, so add a Finder 7S coil-parallel relay or use a B0 spare output (Loco).

### 0.13 E3.7o-7 + E3.7o-8: Stress Ch2 check applied; KBP series contacts = KES-1 NO-2 + KES-2 NO-2 (Loco)

**Status:** Stress (`stress/electro_sand_plc/summary.md`) PASSES the Ch2 series-contact change. **Keep it. The BP rate-of-fall fallback is DROPPED.** Overspeed **22.98 Hz CONFIRMED** (7.00 mph true at Ø650, 6.78 at Ø630). All figures are estimates; B10d and ops/yr are ASSUMED and to be confirmed in SISTEMA. NOT PE-reviewed.

**(0) E3.7o-8 contact identity (Loco):**
- The KBP coil circuit is **+24 (F-SND2) → BP-A healthy contact → KES-1 NO-2 → KES-2 NO-2 → KBP coil**. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- KES-1/KES-2 are Finder 7S.23 2NO+1NC with coils parallel to K1/K2 on the B0 safe output.
  - NO-1 on each is in the SF7 float-bypass chain.
  - The NC is in the K1/K2 EDM loop (so a welded NO-2 is detected at the next cycle).
  - **NO-2 is free (Loco).**
- **No K1/K2 contact is used.** Every "K1/K2 NO / spare NO" in the Ch2 text means **KES NO-2**.

**(1) Key-off dump: FIXED**
- **s30 + s22 + K-ST coil** are moved from keyed control power to the **unswitched BT-1 side** (after the master switch, before the key).
  - New fuse **F-ST 2 A T** (PTC 4-HESI), in the Ch2 terminal group.
  - Standstill blocking now lasts as long as Ch2 (F-SND2) has power. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **KES at key-off:** the B0 is keyed, so at key-off KES-1/2 drop → NO-2 opens → KBP drops → Ch2 is armed. But K-ST is held by s22 Ext.1 33-34 (standstill), so its NC is open → **no sand**. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **KES coils stay on the B0 safe output** (feeding them unswitched would remove the E-stop trigger).
  - Key-off while moving → Ch2 fires (wanted; the EMV vents too).
- **Quiescent drain (master ON, key OFF):** s30 ~4.5 W + s22 ~1 W + K-ST coil ~0.7 W + 2 pony speed sensors ~0.8 W ≈ **7 W ≈ 0.29 A** (all TO VERIFY from Pilz/Finder/sensor data).
  - About 3.5 Ah per 12 h overnight (3.5 % of 100 Ah); about 170 h (~7 days) to 50 % DoD.
  - **O&M: "Master switch OFF at shutdown"** (added) → zero drain.
- **Key-on burst: eliminated.** The s30 stays powered across key cycles.
  - **Master-on:** the s30 boots (readiness TO VERIFY) while KBP is still dropped (B0 not up), so Ch2 can sand until the s22 asserts standstill. ≤ 5 s × 31.25 g/s ≈ **0.16 kg total**. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Accepted, with O&M "master ON at the shed/sand station". If the measured readiness is > 5 s, add an on-delay arming relay in the KSE2 feed and include it in the DC calculation. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**(2) DCavg: FIXED to ≈ 65 %** (calc `E37o7.DC`, Stress method)
- **K-ST aux NO and KBP aux NO** (spare force-guided contacts) go into **2 new PLUS+1 inputs**. The MC088 is 40/40 and the IX024 has only C2-P8 left after the KI5085 pair (E3.7o-9), so they go on the **new IX012-010** (E3.7o-9 (1)). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Cross-check in the MC088** (0.5 s discrepancy filter, latched):
  - K-ST must equal "moving" from s30/s22 status (MS05/s30 Out4 speed).
  - KBP must equal (KES energised AND BP > 2.0 from the BP-B/BP transducer status).
  - On a mismatch: **hold departure** (traction request refused from standstill) + HMI fault. Timing is non-critical: the fault only has to be found before the next demand.
- **S-ST RUN contact** becomes an **Eaton M22-K01 positive-opening NC** on the M22-WRS3-MS2 (B10d ≥ 1e6 required, TO VERIFY in SISTEMA).
- **Results** (included: S-ST RUN, KES-1 NO-2, KES-2 NO-2, KBP, K-ST, KSE2, BP-A, BP-B, 8DI4DO, **SB560 × 4**): ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - DCavg **0.648**; MTTFd Ch2 ≈ 1,790 y (capped 100) ✓ ≥ 60 %.
  - If the M22-K01 B10d is only 1e5, DCavg is 0.517 ✗. DCavg ≥ 60 % needs B10d ≥ ~3e5.
- **Optional cab mushroom NC-4: NOT ADOPTED NOW.**
  - The Eaton **M22-A4 (279437)** takes 4 elements (stock), so it fits.
  - But an unmonitored NC-4 lowers DCavg: 0.638 at B10d 1e6, **0.561 at 1e5**.
  - **Adopt only if SISTEMA gives M22-K01 B10d ≥ 1e6**: then the M22-A4 replaces the adapter, the spare M22-K01 becomes NC-4 in series with the KBP coil, and +1 new spare is bought. The cab E-stop CCF diversity rises to 20 for that demand.

**(3) CCF (Annex F, re-itemised): worst case 75, BP-fail 95.**
- **Separation 15** (MANDATORY): Ch1 (B0/8DI4DO → SB560 → O9–O12) and Ch2 (F-SND2/F-ST → KBP/K-ST/S-ST → KSE2 → valves) in **separate ducts and separate terminal groups** in the loco box. Own fuses. The KES NO-2 / KBP loop wiring is routed in the Ch2 duct. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Diversity:** 20 BP-fail / 0 E-stop worst case.
- **Overvoltage/overcurrent 15** (fuses, SMBJ33CA, SB560).
- **Well-tried 5.**
- **FMEA 5** (filed with the SRCS docs). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Training 0 → 5** if the O&M CCF note is added (added below).
- **EMC 25** (Pilz EMC install + BT-1 load-dump TVS).
- **Environment 10** (Finder/SUCO vibration ratings TO VERIFY).
- Without separation, the worst case is 60 ✗.

**(4) PL statement corrected: "PL c (valves are a single Cat 1 final element per line); Cat 3 claimed for the trigger-to-relay part only with DCavg ≥ 60 %".** The old "PL d achievable" is struck.

**PTC recount (E3.7o-5 flag 3 updated):** + **F-ST** (Ch2 group, beside F-SND2) gives **15 + 2 spare = 17 holders**. End covers stay **9** (F-ST joins the existing Ch2 rail group). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**O&M additions:**
- Master switch OFF at shutdown; master ON only at the shed/sand station. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- CCF awareness (separate ducts, like-for-like relay replacement).

### 0.13 E3.7o-6: Coach F7 r2 ISSUE + F7 r3 (gates, pending Grokky): door/plate/gate loop recount, J-AC, glad-hand slack closed, marker-lamp wiring

**(1) Opening count and loop: RSS 36 pairs in service = 18 coach + 3 tender doors = 21.**

| Opening type | Regular (each) | Coach 4 | Train |
|---|---|---|---|
| Flip plate (boarding, Y−) | 2 | 0 | 6 |
| Gate (FabEnCo G72-39, non-boarding) | 2 | 4 | 10 |
| SF02 (ADA door) | 0 | 2 | 2 |
| Total | 4 | 6 | 18 |

- Coach F7 r3 gates are **PENDING Grokky for C1–C3**. Coach 4 gates follow ruling 1.
- The pair count holds either way: a regular coach keeps 4, coach 4 keeps 6.
- **Buy: 21 + 3 spare = 24 RSS 36-I1-D-ST + RST 36-1 pairs** (was 19). If Grokky deletes the coach 4 end-platform openings: 17 + 3 = 20.
- **Which jumper carries the loop:**
  - The coach sensors are on **J-CC 41 (SDC OUT) → series through every coach → EOT plug bridge → 42/43 returns (Ch1/Ch2)**, powered from **45/46 (+24 V / 0 V aux, F-SDC 2 A T)**.
  - **J-LT4 is the loco↔tender M12 jumper only.** It carries the combined loop to the loco B0 on pins 3/4 (with 0 V on 2 and the K-LT3 loopback 5→6). No coach sensor connects to J-LT4.
  - Coach's "J-LT4 door loop" label should read **"SCP-14 SDC loop, J-CC 41–46"**.
- **J-CC pins:** unchanged. 41 SDC OUT; 42/43 returns; **44 SPARE** (coach-side, per Loco); 45/46 aux; 47/48 TRAINLINE PILOT. No new pins.
- **Series loop:**
  - 21 RSS 36-D (non-SD) in series. Schmersal: number in series unlimited, subject to line fusing and voltage drop; each unit adds ≤ 0.5 ms input reaction; risk time unchanged.
  - No wetting resistors: the RSS 36 OSSDs are semiconductor outputs; minimum current 0.5 mA is met by the B0 inputs. The 1.8 kΩ wetting stays on SUCO contacts only.
  - Diagnostic outputs are not trainlined (local LED only).
- **Aux load and voltage:**
  - 21 × 35 mA = **0.74 A** on F-SDC 2 A T.
  - Worst-case drop (all load at the far end, 60 m loop, 1.0 mm², hot) ≈ 1.9 V, so ≥ 21.2 V at the far sensor with the tender at the 23.1 V alarm point. ≥ 20.4 V (Ue −15 %) ✓.
- **Switch mount (flip plates):**
  - RSS 36-D-ST on a stock strut/angle bracket on the end post, X(xc+400…440), |Y| 1352–1377, Z1000–1040, slotted ±5 to set **5 ± 3 mm**. RST 36-1 on the plate edge.
  - **Check vs RSS 36 / RST 36-1:** S_ao 10 mm (8 mm with a mixed old/new version pair), S_ar 20 mm, hysteresis ≤ 2, height misalignment ≤ 8, axial ± 18.
    - 2–8 mm set band ≤ S_ao ✓ (order matched V2 pairs so S_ao = 10).
    - Plate deployed: the actuator is ≫ 20 mm away ✓.
- **Gates (F7 r3; [E3.7o-10] RULED train-wide, emergency exits):**
  - RSS 36-D-ST on a stock clamp bracket on the **striking post**; RST 36-1 on the leaf latch end; teach; **5 ± 3**.
  - Gate sag at the latch end is tolerated up to the RSS 36 8 mm height misalignment, so set it at mid-band and re-check yearly with the latch.
  - Swing: the closed gate seats against the striking post (the stop sets the gap). Self-close spring bounce/rattle must stay under ~10 mm opening (S_ar 20 less margin), or a moving-train SDC drop results.
    - ~~**Proposal (pending Grokky):** RSS 36-I1-D-**R**-ST + RST 36-1-**R** (18 N magnetic latching) at gates only, to hold the leaf against rattle.~~ **[E3.7o-10] DROPPED: standard RSS 36 only; bounce < 200 ms is debounced.**
  - Latch alignment: the actuator must not foul the (Source-to-pick) ~~latch/hasp~~ **[E3.7o-10] self-closing two-side latch, no lock/key**. Keep ≥ 20 mm between the actuator and the latch keeper, and fit the sensor below the latch.
  - Cable: an 8-pin M12 single-ended PUR cordset from the sensor, down the striking post in **protected liquid-tight flexible non-metallic conduit (½ in LFNC class)** clamped to the post. **Drip loop** at the bottom, then into the underframe raceway via a gland to the coach 24 V JB.
- **Note 11 FINAL:** "J-CC 44 = SPARE (STEP-ENABLE deleted). Pins 47/48 = TRAINLINE PILOT (K-TL)." Recorded.
- **Plate:** stock hinged aluminium ~800 × 250, P/N TBD (Source); 6 needed (12 if Grokky reverts the C1–C3 gates).

**(2) J-AC (Coach): CONFIRMED** against our J-AC.
- Meltric DS200 at Y+480–640, Z480–640; cord 1,740 free (+10/−0); Z900 saddle, nose R ≥ 250, each coach end.
- 65 lateral / 114.5 3-D to the BP glad-hand body; 47.4 DS200 to glad-hand body (≥ 45 ✓).

**(3) Glad-hand slack: the 104 mm item is CLOSED.**
- Coach adopted our 94/49 basis (0.20 pair). With the 0.25 coupled pair our corrected figure is 144/99 (E3.7o-4). All positive.
- Spiral wrap is shown on C-356 (Electro books it: UV-black, 8 m, E3.7o-5 flag 11).

**(4) Marker lamps (ACTION, Electro):** 4 per coach × 4 = **16 lamps** at X1093–1118 / X9042–9067, Y±1400, Z2605 centres. Trim's stock flush LED, ~100 × 50 × ≤ 25, P/N TBD; spec wide-input 10–30 V DC, ≤ 3 W, IP67.
- **No lighting trainline exists.** J-LT4 is loco–tender only, and J-CC has no lamp pins.
  - Putting 16 × 0.125 A = 2.0 A on the J-CC 1/37/38 main 24 V would raise the far-coach drop from 1.25 V to ~2.1 V, so V_far falls below 21.6 V (PN7594 limit) ✗.
  - On 45/46 aux it would exceed F-SDC 2 A and shift the sensor 0 V ✗.
- **Feed (chosen): local per coach.**
  - **Circuit MK:** 1 × Class 2 DIN 24 V DC PSU (Mean Well HDR-30-24 class, 30 W, TO VERIFY), fed from the coach's **unshed 120 V interior-lighting branch** (EL1, never shed). ⟨E3.8 STALE: markers on trainline DC – see §0.14⟩
  - Its output runs through **F-MK 1 A T** (Littelfuse 0215001.MXP in a PTC 4-HESI) to the 4 lamps. Lamps are on whenever J-AC is live (train in service).
  - On DC reserve / genset off the body markers go dark. The EOT markers (J-CC 1/2) and the loco markers stay on battery. Grokky to accept. **[E3.7o-10] ACCEPTED; tail stays lit via the EOT markers.**
  - **No J-CC/J-LT4 pins used; J-CC 44 stays spare.**
- **Harness, per coach:**
  - From the coach 24 V JB DIN rail (beside the J-CC landing) up the end-wall corner posts to each eave corner.
  - Cable: 2 × 18 AWG (0.75 mm²) UV/oil-resistant jacketed cable (SOOW/PUR class), in the corner post or under the eave trim.
  - Each lamp has a **Deutsch DT06-2S / DT04-2P** pair inside the eave cover, so it can be changed without cutting.
  - About 2 × 4 m (near end) + 2 × 12 m (far end) ≈ 32 m per coach.
- **Drop:** longest 12 m loop at 0.25 A ≈ 0.15 V ✓. Load 4 × ≤ 3 W = 12 W of 30 W ✓.
- **Mass (ESTIMATE, Coach to book):** cable ~2.0 kg + PSU 0.2 + connectors/glands 0.2 ≈ **2.4 kg per coach**, about +3 N per wheel. The regular F7 r3 margin of 144 N holds.

### 0.13 E3.7o-5: Source rev 3.33-E picks folded in (ALL HOLD), 13 flags ruled

**Picks adopted (buy list "Rev E3.7o-5"):**
- SUCO plain (= silver contacts):
  - BP-A/B and PS-BP-EOT: 0134-458-03-1-042, 2 + 1 each.
  - CPS-A/B: 0134-459-03-1-009, 2 + 1.
- J-LT4 loco receptacle: Binder 70 3482 287 08 (mount direction to confirm).
- 8DI4DO expansion: Pilz 772142.
- Finder 7S.16.9.024.5420, 3 + 1.
- 1.8 kΩ 1 W × 6.
- **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((2)/(4): K-CF = Finder 55.34 (Loco) + D-KCF b1)]** K-CF: SUCO 0170-458-03-1-042 + RJ2S-CL-D24 on SJ2S-05BS.
- K-TL: ABB AF265-30-11-11 1SFL547002R1111. **[E3.7o-11] Does NOT fit Tender zone 150×90×100; needs NEMA 4X interior ≥ 360×360×205 (§0.13 E3.7o-11 (8)).**
- K-LT3: ABB AF26-30-00-11 1SBL237001R1100.
- Southwire 558159 in the DS200 grip: PASS. Han gland fits the 24.9 mm cord: PASS.
- Changed by the flags below: SB540 → SB560, M22-WRS3 key code, Hydac range, T25R, Schurter, Lapp. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**Flag rulings**
1. **SUCO tolerance (catalogue ±0.5 bar BP/EOT, ±3.0 bar CPS): ACCEPTED only with bench-setting and verification.**
   - Each switch is bench-set on a calibrated rig (gauge resolution ≤ 0.05 bar BP, ≤ 0.2 bar CPS), slowly ramped. Required:
     - BP-A/B 2.0 ±0.15 falling; BP-A and BP-B within 0.2 of each other.
     - EOT 3.6 ±0.15 falling / 4.2 rising.
     - CPS 18.0 ±0.3 falling, rising ≤ 20.7 (keeps < 21 low idle, > 17 BP vent).
   - Adjuster sealed/painted, values tagged on the switch and recorded.
   - **Commissioning:** in-situ slow vent/charge against the loco gauge; must hold BP 2.0 ±0.3 and CPS 18 ±0.5. Repeat annually and after any switch change.
   - The ±0.5 catalogue band alone is NOT accepted.
2. **CPS type:** 0134-459 is a **diaphragm** switch. The buy list "hydraulic piston" text is corrected (and gold → silver).
   - Diaphragm proof/overload pressure must be ≥ 2 × the charge relief, from SUCO data. TO VERIFY by Source.
3. **PTC 4-HESI recount (basis: one holder per 5×20 fuse; one D-PTC end cover 3270100 at the open end of each contiguous rail group).**
   - Positions (F-STEP deleted): coach PS-BR × 4, F-JCC, tender heater, F-SDC, **F-KTL**, **F-1205**, **F-SND2** = 10. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
   - Plus E3.7o-6 **F-MK × 4** (coach markers) = **14 + 2 spare = 16 holders**. **[E3.7o-7: + F-ST → 15 + 2 = 17 holders; end covers unchanged at 9]**
   - F-1205 was already in the old count; F-KTL and F-SND2 were not. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
   - End covers by rail group: 4 coach JBs + 1 tender cabinet + 2 loco (F-1205 at the 24 V panel; F-SND2 in the Ch2 group, kept apart for CCF separation) = **7 + 2 spare = 9**. The MOQ note is unchanged. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
4. **PNOZ m EF 8DI4DO (0 °C min): CONFIRMED** in the heated loco B0/EF box (75 W PTC heater + NC thermostat set +10 °C).
   - The +5 °C cold-start rule applies: no traction permit until the box is ≥ +5 °C (thermostat/box-temperature check). Applies to the whole B0 stack.
5. **SB540 → SB560 (60 V) everywhere.** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
   - An OR-ing diode on a valve line sees the line positive transient when its own source is off: up to the SMBJ33CA clamp of ~53.3 V, which is above 40 V.
   - Vishay SB560-E3/54 class (TO VERIFY), × 8 + 2 spare (4 MC088 lines + 4 Ch1 lines).
6. **S-ST key:** order a **different lock**, **Eaton M22-WRS3-MS2 (111773)**, so the counter-reset M22-WRS (MS1) key cannot operate the sand-test switch. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
   - Contacts: **M22-K01 positive-opening NC for the RUN contact** (E3.7o-7) + M22-K10 (CH2-TEST), on the supplied adapter.
   - The second M22-K10 is dropped (not used).
7. **4th-line PS: Hydac EDS 3446-2-0100-000 (908129), 0–100 bar**, set to switch at **60 bar falling** (reset ~65 rising).
   - Overload rating vs the 4th-line relief: TO VERIFY.
   - Cordset: the 5 m Murr 6340500 has ~0 slack on Tender's ~5 m route, so use **Murr 7000-12221-6340750 (7.5 m, single-ended)**. Cut to length at the cabinet and enter through its own liquid-tight cord grip (E3.7o-4).
8. **KI5085 total 7 CONFIRMED** (4 sand-low + 1 spare + 2 at the 5 kg station level). Loco S-504: SND-LS 7, SND-BOSS 6. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
   - **Mount: FABRICATE 6 bosses (Loco S-504).** One-line justification: no catalogued stock 316 M30×1.5 weld boss exists (Source), and a nut-clamped through-hole in thin hopper sheet is not sand-tight or vibration-stable for a flush capacitive sensor. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
   - Simple turned 316 bar, M30×1.5 thread + O-ring face, × 6 (spare sensor needs none).
9. **F-KTL sizing (ABB AF265 DC 20–60 V: pull-in 400 W, holding 3 W, per ABB data).**
   - Worst case: the electronic coil draws ~400 W at Uc min, i.e. **≈17–20 A for ~20–60 ms** at 20–24 V.
   - Pulse I²t ≈ 20² × 0.06 ≈ 24 A²s. With a ~0.3 pulse factor (~10⁴ cycles) the fuse needs melting I²t ≥ ~85 A²s.
   - → **F-KTL 6.3 A T Littelfuse 0215006.MXP** (ceramic; I²t TO VERIFY ≥ 85 A²s). Was 1 A T.
   - Coil feed: the tender 24 V bus (battery-backed via J-LT1 4 AWG), **NOT the PULS UC10/CP10 buffer** (15 A limit).
   - **The AF265 coil current cannot run through the J-CC 47/48 pilot loop** (~2.6 Ω loop, 10 A Han DD pins). The pilot drives an **interposing relay K-TLP** (Finder 7S.16.9.024.5420 class, ~20 mA) in the tender, whose NO switches the AF265 coil locally via F-KTL.
   - **Timing flag:** ABB gives 40–80 ms coil-off to NO-open for this frame size (TO VERIFY). The "K-TL drops ≤ 50 ms" parting target becomes **≤ 100 ms** (relay ~10 ms + AF265). Pending Tender/Grokky.
10. **Schurter 0034.3117 DROPPED** (glass, 35 A breaking, not equivalent).
    - F-1205 = Littelfuse 0215001.MXP (ceramic). Alternate: any 5×20 time-lag **ceramic** fuse with ≥ 1.5 kA breaking (e.g. Bel 5HT series, TO VERIFY).
11. **Spiral wrap: T25R is NOT used outdoors.** Specify a **black UV-stabilised weather-resistant spiral wrap**, ≥ 85 °C, sized for the 24.9 mm J-CC cord (Panduit weather-resistant black variant or equal, TO VERIFY).
    - Quantity per E3.7o-4: 1.45 m × 5 cordsets = 7.3 → **8 m**.
12. **Han cordsets factory-assembled → cord-end parts removed** from the loose buy: hoods, glands, frames, DD modules and crimps at the 2 ends × 5 cordsets.
    - Kept loose: bulkhead housings 09 30 024 0301 × 7, receptacle frames/DD/crimps, covers, and the EOT plug (hood 09 30 024 0528 + frame + DD + crimps; it is not a cordset).
    - Hood P/N is **09 30 024 0528** (Coach C4.8).
13. **Lapp 0027647 (ÖLFLEX FD 855 CP 50G1) HOLD:** not in the global list.
    - Alternative: Harting's own cable for the factory cordset, or an equivalent PUR drag-chain 50G1.0, OD 22–32 (24.9 nominal), −40 °C flex, oil/UV resistant (igus chainflex CF6/CF9 class or Lapp FD 855 P, TO VERIFY).
    - The stow-hook R ≥ 4 × OD rule is re-checked if the OD changes.

### 0.13 E3.7o-4: Tender TB-3.15 rear face (stow hook, J-AC saddle), hose ruling 0.50/0.80, 60 bar switch cable

**(1) J-CC stow hook: ACCEPTED, with a strap tweak** (jumper_cord_E37m.md §7.5)
- Hook: stock rubber-lined, R ≥ 100, centre X5315 Y−380 Z480; 1.1 kg.
- Coil bottom **Z230**: ≥ 150 cord rule and ≥ 170 tie-top/ballast ✓. |Y|480 is inside gauge.
- 24 mm to the J-CC receptacle is acceptable: it is under its dummy cover when parked, and the cord is PUR.
- **Tweak:** add a stock retaining strap so the coil cannot swing into the hood or lever (or move the hook 20 mm inboard).

**(2) J-AC saddle: RECORDED**
- Post X5240–5278 Y420–458 Z535–905; FB50 × 6 saddle Y535–585; R250 rubber nose to ~X5760; cord CL Z900 at Y+560 ✓; 3.71 kg.
- Gaps: 95 mm to the BP glad hand; BP hose to J-AC cord 95/114/129.
- **Open check:** our 1,740 free assumed the cord departs at X5600. If the departure is at X5760 (TC span −160), the low point falls below Z169 and the model cannot show ≥ Z150. **[E3.7o-11] CLOSED: X5600 was the nose start (loose wording). Free length is saddle-end to saddle-end incl. nose wraps; ruled X5430 + 1,790 (§0.13 E3.7o-11 (8)).**
- **Request:** confirm the departure X. Accept if ≤ X5680; otherwise shorten the nose, or Tender shows ≥ Z150 with its model.

**(3) Hoses RULED (Grokky):** tender rear **0.50 m**, coach ends **0.80 m**; low point ≥ Z183 everywhere; Tender's model governs TC.
- **TC (Tender model):** Z272 tangent / Z224 R70 / Z203 transient; 100 slack at max span.
- **Our model now includes the 0.25 m coupled pair and the 60 mm body drop.**
- **CC 0.80/0.80 re-check:** slack 144 at draft / 99 chain-held ✓; low point **Z185** ✓ (2 mm margin in a conservative rope model). Passes, so no issue for Grokky.
- **Spiral wrap extended to the full J-CC free length (~1.45 m per jumper):** covers the 14 mm MR-hose-to-cord approach on the transient curve.
- **The E3.7o (2) hose conditions are superseded** by this ruling.

**(4) 60 bar 4th-line switch cable (Tender route)** **[E3.7o-11] Entry: Hoffman +X end wall, SKINTOP ST-M 16×1.5 (§0.13 E3.7o-11 (8)).**
- ~5 m M12 PUR from (2330, −650, 1290), down to Z1110, aft along the −Y wall to X2800, deck trough to the Hoffman floor hub (2955, 1040), then IX024-010 DIN #9; ~12 clips; ≥ 150 from the A-3100 and hot hoses; 0.55 kg.
- **Cabinet entry (cheapest stock option that holds 3R/IP):** use a **single-ended cordset** (moulded M12 female at the switch, **open leads at the cabinet**, cut to length).
  - It enters through **its own liquid-tight cord grip** (NEMA 4X/IP68, sized to the PUR OD; TO VERIFY), fitted in a new hole beside the floor hub.
  - No moulded connector has to pass the hub, and no split grommet or bulkhead receptacle is needed. A bulkhead M12 receptacle is the alternative if a pluggable cabinet end is wanted.
  - The cordset P/N and length are per E3.7o-5 (7).

**(5) K-TL / K-LT3:** unchanged. Tender front stays at Z1950, matched to the loco.

### 0.13 E3.7o-3: overspeed worst-case wheel, braking pad-force check, Ch2 K1/K2 status, 18 kg option gone

**(1) Overspeed: NEW (largest) wheels are the worst case.** With a fixed-Hz trip (s30 22.98 Hz on the 15-tooth pony ring), the true trip speed is proportional to the pony wheel diameter. The worst case is therefore the **LARGEST, NEW wheel**, not the worn one. **Correction to the "worn" wording relayed from Grokky.**
- True trip speed (mph): Ø630 → 6.78 / Ø640 → 6.89 / Ø650 → 7.00 / Ø655 → 7.05 / Ø660 → 7.11.
- 7.0 mph true is held up to Ø650.2. Stress's S5 30 m limit (7.25 mph) is reached at Ø673.4.
- **A-101 C-OS (commissioning) AND pre-season test step:**
  1. Measure both pony wheel diameters (tape/π-tape at the tread datum) and use the LARGER, D_meas.
  2. Compute and record the true trip speed: v = 22.98 × π × D_meas / 15 (m/s) → mph. It must be **≤ 7.0 mph true** (and well under 7.25).
  3. If D_meas > 650.2 (oversize), **re-set the s30 Hz** = floor_0.01(15 × 3.1293 / (π × D_meas)), and record the old/new value and the password-log entry.
  4. Enter D_meas as the HMI speed diameter parameter. Ramp to the trip on tangent and **record the HMI indicated speed at the trip: must be ≤ 7.0 indicated.**
  5. Sign and file the record. Repeat after any wheel change or re-profile.

**(2) Braking (Stress):** the 20/40 bar cap passes the stopping distance even with low pads, so there is **no pad-force scheduling** and the cap is **not reset** from pad force.
- **C-BRK (commissioning) now:** measure the bedded pad force per caliper. **Any > 25.75 kN → pad or caliper change** (not a cap change). Record it.
- The earlier "reset the cap from the measured pad force" step is deleted.

**(3) Ch2 K1 NO + K2 NO in series with the KBP coil (E3.7o-2 (4)):** **ACCEPTED IN PRINCIPLE, pending the Stress PL c / CCF re-check with the shared B0.** **[E3.7o-7: Stress PASS, fallback dropped. E3.7o-8: contacts = KES-1 NO-2 + KES-2 NO-2, not K1/K2.]** If it fails, the fallback is a separate **stock BP rate-of-fall trigger** (catalogue electronic pressure switch with a rate/delta function, or a 2nd SUCO at a higher falling setpoint with a timer-free relay; to be picked), kept independent of the B0 and the MC088.

**(4) 18 kg R-fwd box option:** confirmed **gone everywhere**: plan E3.7o (3)(b) struck, E3.7o-2 (5) "no box growth", buy list "DELETED", calc `E37o.sand.capacity`. The stray "alternative" in the buy-list E3.7o ops line is struck. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

### 0.13 E3.7o-2: valve-line diagnostics, Ch2 BP-fail coverage, sand ops rules (Grokky option A), overspeed 7.0 indicated, braking Δp cap 20/40

**(1) Why valve lines matter (Stress)**
- Both channels drive O9–O12, so losing a channel costs only ~1.2 s of onset.
- **Losing one valve LINE breaks the E-stop credit:**
  - S5 double: O9 lost → 32.9 m; O10 lost → 35.0 m; the limit is 30 m.
- The PL c sand credit therefore rests on the per-line tests below. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**(2) Tests and O&M (supersedes the E3.7n daily test where they differ)**
- **Daily pre-shift card (10.3b-E):**
  - steps 1–4 as E3.7n;
  - **plus a per-nozzle tick:** all 5 nozzles (F-fwd, R1-fwd, R2-fwd, F-rev, R-rev) seen to flow on BOTH the Ch1 and Ch2 runs. The observer ticks 5 boxes per run.
  - **plus the automatic SANDER SELF-TEST result** (3) = PASS. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Any blank or FAIL = no passenger service.
- **Weekly per-nozzle flow check (A-101 C-SND repeat):**
  - 60 s bag catch per nozzle; target **≤ 6.25 g/s (0.375 kg/min)**, low limit 4.7 g/s (−25 %, blockage).
  - Out of band → reset the regulator/orifice before service.
  - **Replaces the monthly recheck.**
- **Commissioning:** flow ≤ 0.375 kg/min per nozzle is MANDATORY (C-SND), recorded per nozzle.

**(3) Per-line valve diagnostics: recommendation (cheapest first)**
- **(a) RECOMMENDED, no hardware: MC088 current readback on O9–O12**, if those pins measure current (Loco to confirm the C2-P2..P5 pin type).
  - **Automatic SANDER SELF-TEST at key-on (standstill):** PLUS+1 pulses each line alone for 0.5 s (≈ 3 g of sand per nozzle). It reads the line current against a window of 0.7–1.3 × the commissioning value. O10 carries 2 coils, so one open coil = −50 % → FAIL. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **Continuous check:** in WET mode every start sands, so every start re-checks the leading pair. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Result: HMI "SANDER LINE n FAULT" plus a departure hold from the station. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - The PLUS+1 open-load *flag* stays OFF (it needs ≥ 0.5 A). This uses the measured current value, not the flag.
  - This covers coil open/short and wiring per line. Valve mechanics and nozzle blockage are covered by the daily per-nozzle tick and the weekly flow check.
- **(b) If O9–O12 are plain DOUT without current measurement:**
  - Loco moves them to free MC088 current-feedback pins (none known spare; Loco to say), **or**
  - add **4 × Hall DC current switches** (catalogue class, e.g. CR Magnetics CR9321 PNP, adjustable 0.1–2 A, TO VERIFY), one per line downstream of the OR point. They go to 4 loco IX024 DINs (non-safety diagnostics; pins TO CONFIRM). This sees current from ANY source, including Ch1 and Ch2.
- **(c) 8DI4DO output diagnostics:** Pilz semiconductor outputs detect shorts/cross-shorts, but open-load detection is not confirmed (TO VERIFY). The SB540 also isolates them, so they are **not relied on**. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **DC effect (ISO 13849):** the final-element block goes from "daily visual only" to a per-line electrical test at every key-on and every WET start, plus the daily tick. Est. DC ≥ 90 % on the electrical failure modes. Valve mechanics are covered by the proof test.

**(4) Ch2 BP-fail coverage: recommendation**
- **Gap:** if a BP-fail mode leaves the loco BP above 2.0 bar (e.g. the EMV fails to vent on E-stop), Ch2 never fires.
- ~~[E3.7o-3: ACCEPTED IN PRINCIPLE, pending Stress PL c/CCF re-check with shared B0; fallback = stock BP rate-of-fall trigger]~~ **[E3.7o-7: Stress PASS, KEPT; rate-of-fall fallback DROPPED. E3.7o-8: contacts are KES-1 NO-2 + KES-2 NO-2]** **Recommended (hardware, B0-driven, independent of the MC088):** put **K1 NO + K2 NO in series in the KBP coil circuit**, in series with the BP-A healthy contact.
  - **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1)/(5): SDC removed; parting added)]** K1/K2 are the force-guided EMV/traction relays dropped by the B0 on E-stop, deadman, overspeed, SDC open and B0 fault. Any K1 **or** K2 drop, or BP < 2.0, drops KBP. While moving, Ch2 then fires through K-ST.
  - ~~Uses the spare NO on K1/K2 (**Loco to confirm spares**). Otherwise add KES-1/KES-2 Finder 7S with coils parallel to K1/K2 and the NC in the existing K1/K2 EDM loop (no new input).~~ **[E3.7o-8] Uses KES-1 NO-2 + KES-2 NO-2 in series with the BP-A healthy contact (NO-1 = float-bypass chain; NC = K1/K2 EDM loop; Loco confirms NO-2 free). No K1/K2 contacts.**
  - **Trade-off:** Ch2's E-stop path now shares the B0 with Ch1 (less diversity). The BP-A pressure path stays purely hardware. CCF score is unchanged (≥ 65).
  - **Nuisance:** sanding on any K1/K2 drop while moving is wanted (it is always a fault or emergency stop). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **NOT recommended in Ch2:** MC088 BP rate-of-fall / BP-vs-MR discrepancy logic. It would make Ch2 depend on the MC088.
  - Use it instead as a **third, non-safety trigger:** the MC088 fires its own O9–O12 through the SB540s, plus HMI "BP FAULT". ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Pending Loco:** what each BP-fail mode does to BP pressure, and the fall time to 2.0 bar. If any mode leaves BP > 2.0 with K1/K2 still energised and the brakes not applying, revisit the BP-A setpoint or add a hardware BP-vs-MR switch.
- **Test change:** daily step 1 (CH2-TEST) now uses the **E-stop** (K1/K2 drop → Ch2 fires before BP falls). A **weekly** step tests the BP-only path: brake valve to emergency with S-ST CH2-TEST, K1/K2 held.

**(5) Sand operating rules (Grokky option A, via Loco)** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **No box growth.** Boxes stay 15 kg (13 usable); the 18 kg R-fwd option is deleted.
- Flow ≤ 0.375 kg/min per nozzle at commissioning (mandatory).
- **Forward boxes ≥ 5 kg at EVERY station departure:** implemented by the 5 kg KI5085 station hold (E3.7o (3)). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **WET mode:** scenes are drive-by (no scene stops) unless the forward boxes were topped up at the station after ride 3. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- Daily per-nozzle sander test + weekly per-nozzle flow check. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Can the drive-by rule be enforced? Recommendation: PROMPT, not interlock.**
  - A stop can never be inhibited (inhibiting braking is unsafe). The hard protection is already in place: SAND-OK per start, the ≥ 2 kg trip and the 5 kg station hold. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **PLUS+1 counts station departures (zone 0x3 exits).**
    - In WET mode, from ride 4 on, departure shows **"WET: SCENE STOPS INHIBITED – DRIVE-BY (TOP UP TO ENABLE)"** and a cab lamp. **WET = SCENES DRIVE-BY** applies by default from ride 4. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
    - The prompt clears only if a **top-up event** was seen at the station since ride 3: both forward 5 kg sensors went uncovered → covered during the dwell, or the crew pressed ACK "TOPPED UP" with both covered.
    - If the crew still stops at a scene with the prompt active: HMI log + buzzer, and the event is logged for the shift report.
  - Uses only the 5 kg sensors, no new hardware.

**(6) Overspeed ≤ 7.0 mph indicated**
- The s30 setpoint is unchanged: **22.98 Hz** (15-tooth ring on the pony axle). That is **7.00 mph true at Ø650 (new), 6.78 mph at Ø630 (worn)**, so the trip is ≤ 7.0 mph true at any wheel size.
- **"Indicated" requires the HMI speed to be scaled correctly.** The HMI speed (MS05/pony) uses a **measured** wheel diameter parameter, entered at commissioning and after any re-profile.
  - With the measured diameter the HMI reads true, so the trip occurs at ≤ 7.0 indicated.
  - If the parameter is left at 630 on a 650 wheel, the HMI under-reads by 3 %. The trip then shows 6.78 on the HMI at 7.0 true: safe.
- **Commissioning (C-OS):** ~~ramp to the trip on tangent and record the HMI speed at the trip; it must be ≤ 7.0.~~ **[E3.7o-3: superseded by §0.13 E3.7o-3 (1) C-OS + pre-season, measured wheel, true and indicated]** Add a PLUS+1 soft warning at 6.5 mph indicated.
- No governor and no speed cap (unchanged).

**(7) Braking Δp cap (Grokky):** **20/40 bar (1st/2nd) with the calipers applying**, superseding 100/200. Released stays 195/390. ~~It is reset from the measured bedded pad force at commissioning (C-BRK).~~ **[E3.7o-3: no reset; C-BRK pad force > 25.75 kN → pad/caliper change]** Parameter table updated.

### 0.13 E3.7o: REV2 ruling, hose rule, sand budget (Stress R6 adopted), SAND-OK per start, station 5 kg check, S10 re-site, Kwikee deletion (step permit removed), gold-contact sweep

**(1) Traction parameter table (Grokky ruling; supersedes the E3.7m/E3.7n tables)**

| Crew | Dir | Where | Limit | Status |
|---|---|---|---|---|
| any | FWD | all | fwd1 / fwd2 formula | RULED |
| any | REV | **outside** zones 0x9–0xC | **rev1 / rev2 formula (REV2_MODE = FORMULA)** | RULED E3.7o |
| any | REV | **inside** 0x9–0xC, or zone unknown / CAN > 1 s | creep: Δp ≤ 82 bar, ≤ 1 km/h | RULED |

- The R84.9 siding case is **withdrawn**: the siding stop is tangent. Siding 0x8 still arms reverse start-sand (and WET mode arms everywhere). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Program values = Loco's on-disk numbers** (relabelled; not "Stress interim"). ~~They stay **INTERIM until Loco's authoritative table arrives**~~ **[E3.7o-9: SUPERSEDED by the authoritative table, §0.13 E3.7o-9 (A): 1-crew 29.66/27.37 nom, 28.20/26.11 edge]**:
  - 1-crew: 29.67 / 27.38 nominal, 28.22 / 26.12 edge.
  - 2-crew: 28.10 / 26.02 nominal, 26.64 / 24.76 edge.
- **Tests:**
  - 10.3b-C5: the 2-crew R84.9 condition is removed. It now covers reverse start in C2/C5 → creep + O11/O12 sand 8 s, and at the siding → rev formula + O11/O12 sand. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Stall test 2: reverse outside the zones uses the rev1/rev2 values for 1 and 2 crew; inside the zones, creep for any crew.

**(2) Hoses (Grokky rule)**
- **Low point Z ≥ 183 everywhere.**
- **Tender–coach → 0.70 m** if Tender confirms positive slack at full draft and on R70. Our model at tender cock X5340 (ASSUMED): slack **312** at full draft (R70 included), **267** chain-held 45, low **Z229** ✓.
- **Coach–coach stays 0.80 m** if Coach reconciles 104 vs our 94 / 49 (both positive chain-held ✓, low Z282 ✓).

**(3) Sand budget: Stress R6 adopted (ruling A)** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Our E3.7n "~7 kg/night" is WITHDRAWN.** It used 60 starts, 2 nozzles per start, no slip factor, and did not count scene stops.
- **Stress basis:**
  - 6 laps, 82 forward starts, 8 s + 50 % slip/manual, a 3 s slide burst per stop, and one 30 s E-sand. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Nozzles per forward start: F-fwd 1 + R-fwd 2.
  - **R-fwd 15.75 kg per evening** (calc reproduces 15.75); **24 kg across all 4 boxes.**
- **Box capacity:** 15 kg fill − 2 kg reserve = 13 kg usable. The design case (11 scene stops per lap) **FAILS by 2.75 kg**. Fixes:
  - (a) A **station top-up of F-fwd + R-fwd after ride 3** (ops), or
  - ~~(b) an R-fwd box ≥ 18 kg (21 kg with +20 %).~~ **[E3.7o-2: REJECTED by Grokky, no box growth; boxes stay 15 kg]**
  - Break-even without a top-up: ≤ 8 scene stops per lap.
- **WET mode:** sand on every standstill start, anywhere, both directions (E3.7n (2)). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **SAND-OK is checked PER START (made explicit):** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - At **every s30 standstill** (station, scene, siding, unplanned), the B0 drops the departure permit latch.
  - The permit is re-granted only if **all 4 SL inputs are TRUE at that standstill**, so it is checked per start, not per station departure.
  - If SAND-OK is lost while moving: HMI alarm, no trip (the train is moving and sanding works). The next stop then refuses departure. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - The trip point is **≥ 2 kg of deliverable sand above the outlet heel** (sensor height set per box at commissioning by a weighed fill). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - This is part of the PL c sand function (E3.7n (4)). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **Ops consequence:** a trip at a scene stop strands the train (WET, no restart). The station refill line below prevents it.
- **Station ≥ 5 kg check (RECOMMENDED: a second KI5085 per forward box):** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - A single-point KI5085 cannot read two levels. Add a KI5085 on **F-fwd and R-fwd** at the **5 kg level**: 2 + the shared spare. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Wiring: to **2 loco IX024 spare DINs (pins TO CONFIRM with Loco)**.
  - PLUS+1 logic: WET + zone 0x3 + standstill + either below 5 kg → **station departure HOLD** + HMI "TOP UP FWD SAND". DRY → HMI alarm only. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **Not part of PL c** (an operational check). Weigh-in fill sets the height.
  - The departure-card item ("fwd boxes ≥ 5 kg") is kept as the backup.
  - **Why the sensor over the card:** catalogue part, cheap, and it removes reliance on crew judgment at night.
  - **WET-mode scene rule (ops):** scenes are drive-by unless the boxes were topped up after ride 3. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Flow commissioning (MANDATORY, A-101 C-SND):**
  - Set each nozzle to **≤ 0.375 kg/min** (air regulator / orifice). Bag-catch 60 s × 3 per nozzle; record.
  - **O&M:** re-check ~~monthly~~ **WEEKLY [E3.7o-2]** and after any regulator, nozzle or hose change. Above 0.375 → no service until reset.
- **Channels → nozzles (for Stress):**
  - **Ch1 (8DI4DO safe outputs) and Ch2 (KSE2 4 NO) EACH feed all 4 lines:** O9 F-fwd, O10 R-fwd (R1 + R2 tee), O11 F-rev, O12 R-rev, i.e. **all 5 nozzles, both directions**. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Ch1 stops 3 s after standstill (30 s safe cap). Ch2 stops at s30 standstill (no timer).
  - A Ch2 run after an s30/K-ST fault can continue until BP is recharged. That only happens after a stop, and the next start is then blocked by SAND-OK if the reserve has gone. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**(4) S10 Nativity re-sited (Rail): ch 1503.5 → 1505.0; S2 stays 1503.0**
- Both tags are on C5, pass-through only, on the same 54 mm spacer ≥ 51.6 mm below TOR. The register stays **47**, with S10 = 1505.0.
- **Joint rule:** no running-rail or check-rail joint within **1501.8–1506.2** (≥ 1.2 m from each tag). Rail is not laid yet, so set the joints with make-up rail. If a field joint falls inside, shift S10 by ≤ 0.5 m (1504.5–1505.5, still ≥ 1.5 m from S2) and tell Rail.
- **Cue timing:** S10 now fires 1.5 m later: +1.08 s at 5 km/h, +0.67 s at 8, +0.54 s at 10. That is acceptable for a pass-through scene, but if a CLICK cue delay exists, reduce it by 1.5 m / v.
- **Flag:** S2 and S10 are 2 m apart, so their audio cues start < 1.1 s apart. The CLICK must **queue S10 after S2**, or use scene-local speakers.

**(5) Coach F7 (agreed): flip plates; Kwikee powered steps DELETED**
- **Deleted:**
  - STEP-ENABLE (J-CC 44), the per-step IDEC RJ2S-CL-D24 relays + sockets (14), MC088 **O23** step-deploy permit (C2-P33 freed), and **J-LT4 pin 1** (freed);
  - the tender step-permit **SUCO 0134 (BP ≤ 4.5 bar) + spare**, and **F-STEP 1 A T**;
  - A-101 test 3 (step permit).
- **J-CC SDC pins:**

| Pin | Use |
|---|---|
| 41 | SDC OUT |
| 42 / 43 | Ch1 / Ch2 return |
| **44** | **SPARE** (was STEP-ENABLE) |
| 45 / 46 | +24 V / 0 V aux (RSS 36 supply) |
| 47 / 48 | TRAINLINE PILOT (K-TL) |

- **J-LT4:**

| Pin | Use |
|---|---|
| **1** | **spare** (was O23) |
| 2 | 0 V ref |
| 3 / 4 | SDC Ch1 / Ch2 |
| 5 → 6 | K-LT3 loopback |
| 7–8 | spare |

- **Each RSS 36 is now a plate-stowed (or door-closed) sensor.** Loop count = plate openings (**TBD in Coach F7 r2**; 12 assumed = 3 regular coaches × 4) + 1 SF02 bracket + 3 tender doors = **16** (aux 0.56 A).
  - Buy 16 + 3 spare pairs. The count is fixed by F7 r2: if the C4 doors get plates too, it is 18.
- **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1): KT04 only)]** B0 SDC logic is unchanged: SDC open → no traction permit and no brake release. **[E3.7o-10] Now only at standstill (s22 ≥ 3 s, 200 ms filter); in motion = alarm + driver service stop.**
- **Note 11 is agreed**, with the corrections "44 spare" and "47/48 TRAINLINE PILOT". The J-AC Z900 saddle is agreed.
- **5 × 20 PTC positions drop by 1** (F-STEP), so the end cover is still 9 + 2 → 8 + 2 (MOQ note only).

**(6) Gold-contact sweep (SUCO gold 5–24 V is below the 28.8 V charge)**
- **Every remaining SUCO 0134 is SILVER (10–48 V, 10 mA–4 A):**
  - **PS-BP-EOT ×2 + 1:** feeds the B0 via LR-3/LR-4 1.8 kΩ → **12.0 mA at 21.6 V**, 18.6 at 24, 22 at 30. ≥ 10 mA ✓.
  - **CPS-A/B 0134-459 (10–50 bar, 18 / 20.5)** on the 4th charge line: the NO drives the KCP coil (force-guided, ≥ 20 mA ✓); the NC goes to a PLUS+1 DI with **1.8 kΩ 1 W** wetting → 12 mA ✓. The silver contact code is TO VERIFY with SUCO via Source.
  - **BP-A/B (E3.7n):** silver. KBP coil ✓. The expansion inputs get 1.8 kΩ 1 W (**corrected from 2.2 kΩ: only 9.8 mA at 21.6 V**). 0.46 W at 28.8 V.
  - **K-CF SUCO 0170-458:** silver, drives the K-CF coil ✓.
  - **Tender step-permit SUCO:** deleted.
- **PS-BR is fully superseded by ifm PN7594 + Phoenix 2966265 (E3.7f).** The stale SUCO-gold brake-release lines (plan ~82, ~91, ~723; buy list ~330/345) are marked. SUCO 0134 survives only as PS-BP-EOT.
- **Not part of the sweep:** Phoenix 2966265 /21AU gold relay contacts (≤ 50 mA, 12–22 mA load) and the Schneider ZBE1016 gold-flashed block are not SUCO and stay as they are.

### 0.13 E3.7n: start-sand zone ends, WET-mode sanding, E12-COST5 (INTERIM), PL c emergency sand, J-AC re-size, glad hands closed, headlamp visor, SDC flip plates / SF02, Source rev 3.32, ADA landing keep-out

**(1) Start-sand zones (Rail basis rev 2.6 §4d) mapped to tags; register stays 47** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

| Zone | Begin tag | End tag | Note |
|---|---|---|---|
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ Station | 80.6 STATION APPROACH / STN SAND-BEGIN (merged, **is a tag**) | 174.5 STN SAND-END | unchanged |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ Siding | 177.6 SID SAND-BEGIN | 197.6 SID SAND-END | unchanged |
| C2 | 368.8 C2 CURVE-BEGIN (= 378.8 − 10) | **767.6** (existing C2 REV-ENTRY, renamed **C2 ZONE-END / REV-ENTRY**) | Rail's 693.4 is the curve end; zone end = 693.4 + 64.2 train + 10 |
| C5 | 1219.2 C5 CURVE-BEGIN (= 1229.3 − 10.1) | **1650.7** (existing C5 REV-ENTRY, renamed **C5 ZONE-END / REV-ENTRY**) | 1576.5 + 64.2 + 10 |

- **End tags were chosen over a timer.** A tag is position-true at any speed and for reverse moves. No new tags are needed, so the register stays **47** (two renames).
- **1 m rule:**
  - 767.6 is 24.9 m from C3-BEGIN 792.5.
  - 1650.7 is 12.3 m from Zone1 SLOW-BEGIN 1638.4, 11.1 m from S8 1661.8 and 15.2 m from C6-BEGIN 1665.9.
  - There are no crossings within 1 m. All pass.
  - **FLAG (Rail):** scene tags S2 Toy Soldier 1503.0 and S10 Nativity 1503.5 are only 0.5 m apart.
- **Reverse creep zones 0x9–0xC use the same bounds:**
  - C2 is 368.8–767.6 and C5 is 1219.2–1650.7.
  - When reversing, the head re-crosses the ZONE-END tag first, so creep applies about 10 m before the rear of the train reaches the curve.

**(2) Auto start-sand: WET mode (Grokky ruling, 14:38) and reverse arming** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **WET (the SF10 default):** start-sand arms on **EVERY start, anywhere, in both directions**. This closes Stress's turnout-ladder gap (ch 197.6–205.6, TO-N, TO-S). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **DRY:** the zone list stands: 0x3, 0x8, 0x9–0xC.
- **How the mode is selected (existing SF10, E3.7b-3):**
  - Power-up = WET.
  - DRY is set only by the rail check. All three must hold: standstill; I33 cycled WET→DRY after power-up; the "RAIL CHECKED DRY?" prompt acknowledged with I5 within 10 s.
  - The mode reverts to WET on any of: slip, manual or slip sand, 4 h elapsed, I33 set to WET, or a power cycle. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **E3.7n adds: any fault state = WET.** The faults are:
  - I33 not plausible (open wire reads WET, because I33 is wired so that open = WET);
  - CAN loss or zone 0x0 for more than 1 s;
  - an incline fault;
  - a PLUS+1 parameter CRC fault.
- **Direction:** start-sand is direction-dependent. FWD fires O9 + O10; REV fires O11 + O12. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **Siding 0x8 arms REVERSE starts too.** This is the condition for the 2-crew siding reverse start: loco on the R84.9 return, band edge 1.059×.
  - **C2/C5 reverse:** start-sand arms O11/O12 for 8 s or until 5 km/h. In practice reverse is creep (≤ 1 km/h), so it runs the full 8 s and then stops; a slip retriggers it. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Sand use, WET mode (ASSUMED rates):** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - 0.10 kg per start (2 nozzles × 0.375 kg/min × 8 s).
  - ~60 starts per night ≈ 6 kg, plus ~1 kg slip/manual sanding ≈ **7 kg per night**. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - If every start is forward, each forward box uses ≈ **3.5 kg per night**.
- **Refill rule (O&M):** refill **every night to full**. Each box's sand-low switch sits at the level that leaves ≥ 2 kg per box: one E-sand 30 s cap (0.94 kg for the train) plus ~10 starts. **Loco to confirm that box capacity is ≥ 3.5 kg + 2 kg reserve per forward box.** If it is not, refill mid-shift (sand-low alarm). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**(3) Loco E12-COST5 traction limits: INTERIM (HOLD on Loco's 8-row table)**
- **Formulas and rounding (adopted):**
  - fwd1 = min(32.8, 32.8 − (R2 − 22.96)/0.103)
  - rev1 = min(30.1, 30.3 − (R1 − 22.73)/0.119)
  - **fwd2 = min(30.7, 32.8 − (R2cc − 23.14)/0.103)**
  - **rev2 = min(28.3, 30.3 − (R1cc − 22.91)/0.119)**
  - R = kg × 0.00980665, recorded to 0.001 kN and evaluated unrounded. TE is floored to 0.01 kN. Δp is floored to 0.1 bar, using model TE/0.1076 and pre-cal TE/0.1164 − 3.
- **Loco's 8-row table** is reproduced exactly by calc `E37n.E12_COST5_table` (formula and rounding check). It is **INTERIM, awaiting Loco's authoritative table, and NOT loaded**: the loco mass is 20,515.5 kg, not 20,470.5, so the table is up to 0.04 kN high. The calc only warns on a mismatch.
- ~~**Interim PROGRAM values (Stress, lower):**~~ **[E3.7o-9: SUPERSEDED, see §0.13 E3.7o-9 (A); the 2-crew rows are unchanged, 1-crew rows now 29.66/28.20, 27.37/26.11, Δp 275.6/262.0, 254.3/242.6]**

| Case | kN | Δp model | Δp pre-cal |
|---|---|---|---|
| 1-crew fwd nom / edge | 29.67 / 28.22 | 275.7 / 262.2 | 251.8 / 239.4 |
| 1-crew rev nom / edge | 27.38 / 26.12 | 254.4 / 242.7 | 232.2 / 221.3 |
| 2-crew fwd nom / edge | 28.10 / 26.64 | 261.1 / 247.5 | 238.4 / 225.8 |
| 2-crew rev nom / edge | 26.02 / 24.76 | 241.8 / 230.1 | 220.5 / 209.7 |

- **Clamps:** 32.8 / 30.1 / 30.7 / 28.3 kN. floor(TE/0.1076) gives 304.8 / 279.7 / **285.3 / 263.0**; ~~Loco published 285.2 / 262.9. **We program Loco's lower values** and ask Loco to check.~~ **[E3.7o-9] Loco's authoritative table publishes 285.3 / 263.0 (pre-cal 278.7/255.5/260.7/240.1); PROGRAM these.**
- **Creep:** 82 bar = 8.82 kN (model) / 9.89 kN (pre-cal).
- **Deleted:** `level_start_need_2crew_kN` and its assert (calc E7l2 f).
- **SF9:** the TE_26.5 grade shape uses **measured pitch only**. RFID curve compensation raises TE_cap (the schedule) only and is not fed into the ceiling shape (calc SF9 `ceiling_E37n`).
- **2-crew REV outside zones:**
  - As found: E3.7m had Grokky's interim "creep everywhere". Then the 2-crew limits were ruled (1.045× accepted), and the siding reverse start at 1.059× was accepted with reverse start-sand. That implies the rev2 formula applies outside 0x9–0xC. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Parameter **REV2_MODE = CREEP_ALL (default until Grokky confirms) | FORMULA**. **Asked Grokky.**
- **Loop A/B Δp transducers:** IX024 C2-P10/P11 (adopted); O23 on C2-P33 (C1-P31 freed).
- **Transducer fault** (< 3.6 mA or > 21 mA for 200 ms, NE43):
  - One loop faulty: use the healthy loop. Cap = the band-edge row for the current crew and direction. Cross-check alarm if A/B differ by > 15 % in steady traction.
  - Both loops faulty: **creep** (≤ 1 km/h by speed, open-loop pump displacement limit set at commissioning to ≤ the 82 bar equivalent). HMI "TRACTION DEGRADED: RETURN TO STATION"; no new departure from the station.
  - In all cases the 350 bar limiter and 380 relief stay as the hard backstop.
  - **Reason:** without Δp the TE cap cannot be enforced closed-loop. The 350 bar limiter alone allows ~37.7 kN, which is above every cap.
- **Shunt:** Vishay MBB02070C2500DC100 250 Ω 0.6 W. 20 mA → 0.10 W; 30 mA → 0.225 W. OK. A direct 24 V short would be 2.3 W, so the transducer supply fuse protects it.

**(4) Emergency sand PL c (Grokky): Cat 3 with diverse channels. Supersedes (1) of E3.7m: KESM, KT-SND1/2 Finder 80.01, 1N5408 diode-OR, and "s22 standstill output"** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Correction:** PNOZ s22 750132 is a **relay expansion of the s30 750330 speed monitor**. It has 2 channels, each with 3 NO safety contacts (13-14/23-24/33-34) + 1 NC aux (41-42, **not for safety**). The s30 does the standstill (≤ 1 mph) detection. s22 Ext.1 13-14/23-24 already feed the B0 (E3.7h-7).
- **Ch1 (programmable):**
  - B0 + a **new PNOZ m EF 8DI4DO** (P/N TO VERIFY), whose 4 safe semiconductor outputs feed the 4 valve lines O9–O12, **each through an SB540**. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Triggers: E-stop (direct) or BP-B < 2.0 bar, AND moving (s30 via s22 G1).
  - Safe timers: 3 s overrun after standstill and 30 s cap.
  - Output test pulses are < 1 ms, so the valves do not respond.
- **Ch2 (hardwired, no timers):**
  - Path: F-SND2 4 A T → **KBP NC** → **K-ST NC** → **S-ST RUN contact** → **KSE2** coil. KSE2 has 4 separate NO contacts, one per valve line, **with NO diode** (E13-BRAKE ruling). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **KBP** is held in by BP-A, the BP switch healthy contact. It drops when BP falls.
  - **K-ST** is driven by the **s22 Ext.1 33-34 NO** (closed at standstill), so its NC = moving.
  - **Fail-safe directions:**
    - If s22 or the K-ST coil is dead, Ch2 sands even at standstill (benign). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
    - If K-ST is stuck energised, Ch2 is blocked. Ch1 is unaffected, and the daily test detects it.
  - **Finder 80.01 timers are removed from the safety path.** Every series timer has a dangerous stuck-ON failure mode. Ch2 stops at the s30 standstill instead.
- **BP switches (E13-BRAKE):**
  - BP-A/BP-B are **SUCO 0134 with silver contacts, 2.0 ± 0.3 bar FALLING**, on the BP-BST outlet tee at ~X5675 Y+100 Z1150.
  - BP-A drives the KBP coil (≥ 10 mA, so silver is in range).
  - BP-B and the BP-A mirror feed expansion inputs, each with a **1.8 kΩ 1 W wetting resistor** [E3.7o: was 2.2 kΩ, 9.8 mA at 21.6 V too low] (12 mA at 21.6 V).
  - **EOT/BP-fail logic:** BP-fail = 2.0 bar falling, with the 390 bar BP-fail floor adopted. PS-BP-EOT on C4 is unchanged.
- **E-stop in Ch2:** the E-stop vents BP via the EMV (K1/K2), so Ch2 follows after the BP fall time (**Loco to give the fall time to 2.0 bar**). Ch1 fires at once.
- **MC088 side (E13-BRAKE):** SB540 Schottky on each MC088 output; no diode on the relay side. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **Back-feed check:** when KSE2 or Ch1 drives a line, the MC088 and Ch1 SB540s are reverse-biased (40 V VRRM > 28.8 V). The only effect is Schottky reverse leakage (≤ a few mA hot) into an off MC088 output. This is acceptable with MC088 open-load diagnostics OFF on O9–O12. **Not raised with Loco.** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Each valve keeps its local SMBJ33CA TVS.
- **Expansion inputs (8/8):**
  - BP-A mirror, BP-B, KSE2 NC feedback (EDM), F-SND2 OK; ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **SL1–SL4** (KI5085 sand-low, one per box, per Grokky's 4 + 1 spare). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **B0 input 36:** **S-ST CH2-TEST**, a spring-return 3-position key switch. In CH2-TEST, input 36 inhibits Ch1; in CH1-TEST, the S-ST contact opens Ch2.
  - This leaves **B0 spare inputs = 0**. **B0 base safe outputs: none spare and none needed** (KESM and its "E-STOP OK" output are deleted). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Sand-low (departure interlock), part of the safety function:** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Each KI5085 PNP output goes to its own safe input; ON = sand present, so a broken wire reads low. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - The B0 grants the departure permit only with all 4 boxes OK.
  - There is no shared series relay chain, so **there is no single-channel logic weak point**. The remaining single element is each sensor; a stuck "sand present" is covered by the daily trip test. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - I36a–d HMI alarms are retained via IX024. The interposing K-SL1–4 relays are deleted.
- **PL c justification (ISO 13849-1):**
  - **Cat 3:** single-fault tolerant from trigger to relay contact. The valve is a single final element per line: Cat 1 well-tried, high MTTFd, daily proof test.
  - **MTTFd (B10d ASSUMED, TO VERIFY):**
    - Finder 7S 10 M at low load: KBP ~2,200 ops/y → 45,000 y; K-ST ~15,000 ops/y → 6,800 y.
    - SUCO 1 M at 2,200 ops/y → 4,500 y.
    - Each channel is capped at 100 y = **high**.
  - **DC:** Ch1 PNOZ internal 99 %; BP-A/B cross-check 99 %; KSE2 EDM 99 %; K-ST 0 % (daily test). **DCavg ≥ 60 % (low)**. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - ~~**CCF score:** separation 15 + diversity 20 + EMC/overvoltage 25 + environment 10 = 70 ≥ 65.~~ **[E3.7o-7] CCF re-itemised: separation 15 (separate ducts/terminal groups, mandatory) + diversity 20 BP-fail / 0 E-stop + overvoltage 15 + well-tried 5 + FMEA 5 + EMC 25 + environment 10 = 95 / 75 worst ≥ 65.**
  - ~~**Result: PL d achievable; PL c required ✓.**~~ **[E3.7o-7] Result: PL c (valves = single Cat 1 final element per line); Cat 3 for trigger-to-relay only with DCavg ≥ 60 % (0.648 with the E3.7o-7 aux cross-check); PL c required ✓.** Common BT-1: a dead battery is a dead train (no traction).
  - **Stress note:** the E-stop distance sand credit should allow for the loss of one valve line (single final element), or rely on the daily test. Final E-stop numbers wait on Loco's F2 Δp cap and sand response time. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Daily pre-shift sander test (A-101 10.3b-E and O&M):** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  1. S-ST CH2-TEST, at 2–3 mph: brake valve to emergency → all 5 nozzles sand (observer), and the HMI shows KSE2 EDM OK. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  2. S-ST CH1-TEST: E-stop at 2–3 mph → all nozzles sand and stop ~3 s after standstill. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  3. At standstill, unplug one KI5085 (rotate the box daily; all 4 weekly) → "SAND LOW" and the departure permit is refused. Plug it back in → permit restored. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  4. Log it. Any failure = no passenger service.
- **Hardwired float K-CF (adopted):** SUCO 0170-458 at 3.8 bar falling on the caliper supply drives the 105-CF NO cartridge via the K-CF relay (silver contact, ≥ 10 mA). Loco front sandboxes 2 at ~X4075 (approved). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Braking Δp cap (Stress basis):** calipers apply at ~~100/200~~ **20/40 bar [E3.7o-2, Grokky]** (1st/2nd) and release at 195/390 (unchanged). **Commissioning step (A-101 C-BRK):** measure the bedded pad force and reset the cap **before passenger running**. **[E3.7o-3: cap NOT reset from pad force; C-BRK = pad force check, > 25.75 kN → pad/caliper change]**

**(5) J-CC / J-AC / glad hands** (jumper_cord_E37m.md §7)
- **Chain-held at 45** (Rail coach–coach 40 (38–45), tender–coach 35 (33–45)) on 2.08 m −25: design slack **CC 118 / TC 538 ≥ 100 ✓**, no lengthening. Low point TC Z215 / CC Z331.
- **168 vs 134:** design slack = script − 34 mm fixed-length allowance until the Harting gland/make-up is verified.
- **J-AC:** Southwire Type W 2/0 4C 558159 (OD 47.6, 4.113 kg/m, R 236) on Meltric DS200 (cord grip for 1.874 in **TO VERIFY**).
  - **Free 1,740 +10/−0, saddle Z900 at Y+560, nose R ≥ 250.**
  - AC − CC slack ≥ 148 CC / 193 TC, so J-CC always breaks first. Low TC Z178.
  - Z775 fails (Z73). Coach/Tender to provide a J-AC Z900 saddle.
  - Coach c47 item (2) **matches → CLOSED**.
- **Glad hands ADOPTED** (Grokky): Y±730, cocks X−50, Z760, 0.80 m hoses. |Y|950 is withdrawn.
  - Not taut on R70 even with the chains held (CC slack 94 draft / 49 chain-held).
  - Model notes: CC 94 vs Coach's +104. TC rope low point Z106 (stiff-hose Coach Z200; tender cock X5340 ASSUMED; 0.70 m TC hoses → Z229 if needed).
  - **Tender confirmed** Y±730/Z760 at the tender rear (~45/~94 mm clear). Tender is trimming the PL8 plates to Z640 and moving the cord stow hook out of |Y| 650–900 above Z640. The J-CC saddle stays at Y−560/Z775.
  - **Stow hook requirement (ours):**
    - on the J-CC side, |Y| ≤ 640 (or below Z640);
    - Z ≥ 300 so the stowed cord loop stays ≥ 150 above the rail;
    - within the 1,377 min free length of the saddle;
    - hook radius ≥ 100 (4 × 24.9 OD static, TO VERIFY on the Lapp sheet);
    - not in the hose zone (|Y| 650–900).
  - Tender's move meets this by construction. **Tender to send the final hook X/Y/Z for the record.**
  - **Glad-hand item CLOSED.** J-CC gets a stock spiral wrap across the hose zone (~75 mm cord-to-hose).

**(6) Headlamp visor and rim (Trim, agreed)**
- **Visor:** 6061 L 1.5 × 1.5 × 1/8 in, mitred peak ~305 + 2 × ~120 side returns, riveted at the top edge, 38 mm projection, top ~Z3624 (no added height). Brass-tone half-round rim. **Visor + rim booked at 0.6 kg.**
- **Mass:** box 4.54 + TVN95112 2.09 + visor/rim 0.60 + wiring/gland/vent 0.50 + filter 0.10 = **7.83 kg**, CG ~X141 Z3501. Loco carries 7.64 + 0.6 = 8.24 (conservative) and is reconciling.
- **Beam:** the visor edge is 34.5 above the lens top over 38 → 42° cut-off, outside the PAR56 beam → no cut-off.
- **Gauge:** +3.2 mm per side and ~3 mm throw → margin ~1,165 ✓.
- **Door stay:** bottom hinge + 90° stay, anchored on the box side wall ≤ Z3560 (below the visor return leg Z3586–3624), inside the 64 mm side margin, ~276 long. Clip-in warm disc; DIM rule unchanged.

**(7) SDC: Coach F7 r1 (c47 note 11)**
- **Note 11 (verbatim, Coach):** "11. SCP-14 loop: J-CC 41 OUT, 42/43 return Ch1/Ch2, 44 STEP-ENABLE (coil only to local IDEC RJ2S-CL-D24 per unit), 45/46 +24 V/0 V aux, 47/48 spare. Coach 4: Schmersal RSS 36-D-ST + RST 36-1 on the SF02 latched stowage bracket = departure block (closed only when stowed and latched), 2-ch series. Regular doors: switch only if the J-LT4 flip plate is chosen. EOT Han DD slot D bridges 41->42/43; no EOT plug = open loop. Han 24E retired -> Han 24B double lever at every end."
  - **Correction for our drawings: "47/48 spare" → "47/48 TRAINLINE PILOT (K-TL)" (E3.7m).**
  - **There are no E-341/E-342 SVGs in /workspace/electrical**, so the note is recorded here for when those sheets are drawn.
- **C4 SF02:** the RSS 36 pair on the latched stowage bracket = departure block. It replaces the C4 bridge-plate switch (same count).
- **Regular doors:** 12 end-platform side openings (3 coaches × 4). If Coach chooses the hinged flip plate, add 12 RSS 36 "stowed" pairs on J-CC 42/43 (via J-LT4 at the tender). If Coach chooses a fixed filler, add none.
- **Count with flip plates:** 14 steps + 1 SF02 + 3 tender doors + 12 = **30 sensors**; aux 30 × 35 mA = 1.05 A on 45/46 (F-SDC 2 A); drop ≤ 2.3 V lumped.
- RSS 36 series count is unlimited (31 only for -SD). Reaction times add.
- B0 sees Ch1/Ch2 only, with ~~I38~~ **[E3.7o-10] tender IX024 DIN #10** as the Ch1 diag tap. There is no per-sensor diagnosis: the HMI says "SDC OPEN"; the crew walks the train.
- **Buy as sensor + actuator PAIRS** (I1 one-time teach): 30 + 3 spare. Sao 10 / Sar 20 → stowed gap design 5 ± 3 mm.
- **FLAG: c47 "Kwikee deleted."** The 14 step switches and STEP-ENABLE (J-CC 44, IDEC per unit) assume powered Kwikee steps. Coach to say what replaces them (fixed steps → no step switches, so the count drops by 14 and 44 becomes spare), so we can update the count, pins and O23.

**(8) Source rev 3.32: answers (detail in the buy list)**
- **SUCO 0134 gold** (5–24 V DC, 3–50 mA) is below the 28.8 V charge, so use **silver (10–48 V, 10 mA–4 A)** everywhere: relay coils directly; safe inputs with a 1.8 kΩ 1 W wetting resistor (E3.7o).
- Tender step-permit set 4.5 bar vs our 3.6 falling: these are separate functions. PS-BP-EOT is **3.6 falling / 4.2 rising**; the step permit is Source's 4.5 if it is the "brakes applied" permissive (Grokky's value governs). Confirm which one.
- **Phoenix 1441930 is a PCB-solder receptacle:** we need a panel-mount pre-wired shielded M12 8-pin A-coded receptacle (rear PG9/M16 or 0.5 m leads) → Source to propose.
- F-1205 1 A T: **Littelfuse 0215001.MXP** (5 × 20 time-lag) or Schurter 0034.3117, to fit the PTC 4-HESI 5 × 20 holder.

**(9) Tender 4th-line pressure switch (Loco E12)**
- ~60 bar falling, persistent pump fault. **Hydac EDS 3446-2-0250-000** (electronic, 0–250 bar, PNP, 9–35 V, M12; TO VERIFY) set to 60 bar falling.
- Wired to **tender IX024-010 DIN #9** (next free after 4 zone + strobe + 3 door diag; pin TO CONFIRM against the IX024-010 table). PLUS+1 delay ≥ 10 s → "4TH LINE LOW" (action per Loco).
- Routing: M12 4-pin PUR cordset from the tee in the tender pump bay to the tender cabinet gland (~5 m ASSUMED).

**(10) Rail rev 2.8: coach 4 ADA landing ch 103.0–110.6, Y1,535 → ≥ Y3,480**
- **No platform lights, poles, junction boxes or PA/scene speakers in it**; in-slab conduit under it is fine.
- Electro wayside items are not there (pedestal/XU-1 at 173.2). **No station PA/lighting layout exists in the plan yet**, so this keep-out is a rule for whoever sites them.

**(11) Shore service point:** provisional, with the owner (unchanged).

**(12) A-101 test additions**
- **10.3b-C5:** add siding REVERSE start (2-crew, loco on R84.9 return) → O11/O12 sand 8 s / 5 km/h. C2/C5 reverse start → O11/O12 8 s at creep. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **10.3b-C7 (new):**
  - WET mode: start fwd and rev off-zone on the turnout ladder (ch 197.6–205.6, TO-N/TO-S) → leading pair sands. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - DRY mode (rail-check confirmed): same spots → no sand. In zones → sand. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Unplug CAN or force an I33 open wire → WET.
- **10.3b-E (new):** daily sander test per (4). **C-BRK:** ~~braking Δp cap reset from the bedded pad force~~ **[E3.7o-3] bedded pad force measured; > 25.75 kN → pad/caliper change**. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

### 0.13 E3.7m: emergency sanding, sand-low interlock, headlamp landscape, ADA on T1, Rail rev 2.5 tags, crew/zone parameter table, jumper merge, train parting
Source: user Rev E3.7m (14:12) + Loco/Grokky steerings 14:12–14:18, Rail `track_structure/notes/electro_reply_r25.md`. Calc: `calc_out.json` → `E37m`. Jumper: `jumper_cord_E37m.md` (§6 added) / `.py` (`chain_held`).

**(1) Hardwired emergency sanding (Stress option A), independent of the MC088** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Sandboxes (Loco LOCO_BASIS):** 4 (2 per powered truck); rear pair body-mounted at X6400; **front pair location not in the Loco sheets (FLAG Loco)**. 5 valves: F-fwd O9, R-fwd O10 (+ R2-fwd tee on O10), F-rev O11, R-rev O12, each < 0.5 A (Loco coil table). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Supply:** **F-SND 4 A T** (PTC 4-HESI 5×20) from the loco 24 V battery bus BT-1, **ahead of K1/K2 and the MC088 planes**, so it survives E-stop and MC088 loss. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Trigger (de-energise = fire):**
  - **KESM** (Finder 7S force-guided, 24 V) held in by a **B0 safe output "E-STOP OK"** (spare B0 output ASSUMED; Loco/PE confirm). Any cab or tender E-stop, or a dead B0, drops it. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **KBP** (same type) held in by the **loco BP pressure switch** (closed = BP healthy). Use the existing loco BP switch if Loco has one on the BP; otherwise add **SUCO 0134 gold, 3.6 bar falling** (as PS-BP-EOT). BP fail or wire break drops it. **[E3.7o: superseded by E3.7n (4) BP-A/B silver 2.0 bar]**
  - KESM NC ∥ KBP NC → trigger branch. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Gate and duration:**
  - ~~**Moving only:** PNOZ s22 auxiliary "not standstill" (> 1 mph) output → **KT-SND1 Finder 80.01 off-delay 3 s** (sands down to ~0, then stops 3 s after standstill). At standstill (e.g. power-up with BP uncharged) nothing fires.~~ [E3.7n: superseded] ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - ~~**Cap:** **KT-SND2 Finder 80.01 interval 30 s**, powered from the trigger branch (limits sand if s22 sticks "moving").~~ [E3.7n: superseded] ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - Chain: F-SND → (KESM NC ∥ KBP NC) → KT-SND1 → KT-SND2 → **KSE coil** (Finder 55.34.9.024.0040, 4 CO 7 A, socket 94.04). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Direction: ALL sanders fire (both directions).** Chosen over F/N/R contacts: the reverser is read by Hall sensors through the controller (no spare hard contact), and drivers centre it on an E-stop, so direction is often unknown. Trailing sand is harmless. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **[E3.7n: SUPERSEDED by §0.13 E3.7n (4) - no relay-side diode, SB540 on MC088 and Ch1]** ~~**Valve feed (diode-OR):** each of the 4 valve lines (O9, O10, O11, O12) is fed by a KSE contact through **1N5408** AND by its MC088 output through **1N5408**. Neither source can back-feed the other; a dead or shorted MC088 output cannot block the hardwired feed. Diode drop ~1 V → 20.6 V at the valve at 21.6 V bus (valve pickup OK, Loco confirm). **Each valve gets a local TVS (SMBJ33CA class)** because the MC088 output clamp no longer sees the coil. MC088 open-load diagnostics stay OFF on O9–O12 (E3.7l-2).~~ [E3.7n: superseded] ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Load:** 5 × ≤ 0.5 A = ≤ 2.5 A + relays 0.27 A ≤ 3.2 A on F-SND 4 A.  ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Sand quantity:** 5 nozzles × 0.375 kg/min (ASSUMED): typical E-stop (≤ 8 s) **0.25 kg**, 30 s cap **0.94 kg**. Set each level switch so **≥ 2 kg/box stays below it** (Loco box size). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Station auto-sand stays in PLUS+1 on O9–O12** (unchanged; see (7)). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **[E3.7n: now PL c Cat 3, §0.13 E3.7n (4)]** ~~**PL note:** supplementary function, single channel, daily functional test (Cat B/1, ~PL b). If Stress credits sand in the E-stop distance, it becomes a safety function → PE to rate (PL c target, 2nd trigger relay + test).~~ [E3.7n: superseded] ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**(2) Sand-low departure interlock** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Sensors:** **ifm KI5085** (M30×1.5 capacitive, PNP, NO/NC selectable, IO-Link, IP65/IP67, −25…+80 °C, < 18 mA, M12) **× 4 + 1 spare**, one per box, M30 stainless weld boss/bulkhead in the box wall at the reserve level; teach "empty" with sand ≥ 20 mm below the face. Configured **output ON = sand present** (a wire break reads as LOW). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Wiring:** each PNP output → existing **I36a–d** (loco IX024 C1-P10/P11/P12, C2-P1; per-box HMI alarm) AND an interposing relay **K-SL1…4** (Finder 34.51.7.024.0010). K-SL NO contacts in series = **SAND-OK**. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Permit (decided): SAND-OK → the last spare B0/EF 16DI input (36/36; B0 now FULL).** B0 logic: SAND-OK is needed only to **grant** the traction permit from standstill (s22). Losing it while moving is ignored (HMI alarm only). Not in series with the K1/K2 coils (that would trip the B0 EDM). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- PL: departure permissive, PL a/b.

**(3) Headlamp: Hammond EJ12108AL LANDSCAPE (Trim pick; Loco OK; Grokky approved subject to gauge)**
- 305 W × 254 H × 203 D, top ~Z3624 (≤ Z3650 hard), no collar. Replaces EJ10106AL (and the Trim waiver request).
- **Terminal room:** 203 − 127.3 ≈ **76 mm** (need 25; ~46 margin after a 5 mm seat).
- **Lens centred on the 305 × 254 face:** Ø177 lamp → 64 mm each side, 38.5 top/bottom; ring 30620B centred.
- **Door:** the Eclipse Jr door hinge is on a long (305) edge (ASSUMED; confirm on the Hammond spec sheet). Landscape puts it top or bottom: **hinge at the BOTTOM** (drop-down door with a 90° stainless stay/lanyard). A top hinge would swing into the visor. Check the open door clears the '27' plate on the smokebox face (Loco).
- **Lamp: TVN95112 50 W heated** (heater only < +5 °C); **warm filter kept**, clip-in disc in contact with the heated glass inside the ring (check for frost on the first cold night).
- **Heat:** area 0.382 m² → 30 W LED ΔT ≈ 18 K; summer 40 °C + 18 + 12 solar ≈ **70 °C = lamp limit**. Show season ~45 °C OK.
- **Daytime-limit rule (PLUS+1 via existing K-HLD dim-force):** if outdoor ≥ 30 °C AND daytime (sunrise + 1 h … sunset − 1 h, PLC clock) → force DIM; BRIGHT on demand for max 5 min, then auto-DIM 10 min.
- **Load-shed:** the headlamp is a 24 V signal lamp, already in the 24 V budget at 50 W and the 2 h reserve; **never shed**. Heater draw falls inside that 50 W.
- **Mass for Loco nose ballast:** box 4.54 (Hammond ship weight, conservative) + lamp 2.1 + ring 0.4 + wiring/gland/vent/gasket 0.5 + filter 0.1 = **7.64 kg** (+ visor ~0.5 ASSUMED, Trim), CG ~X150 / Z3477 vs **25 kg booked @X175/Z3495 → −17.4 kg** at the nose.
- **Gauge:** 305 wide = ±152.5 on CL; R70 end throw at the nose ~208 (ASSUMED pivots X4075/X7275), sway at Z3624 ~321 (scaled from Tender TB-3.14), +150 → 832 vs 2,000 half-width → **PASS by ~1,170 mm**. Height Z3624 ≪ Z4050 (ENV-1). The 305 exceeds the HL-1M envelope width (280) by 25 – a Loco envelope, accepted by Loco.

**(4) Tender door interlocks: CONFIRMED** (Grokky). The RSS 36 × 3 on the tender doors are in the SDC as designed in E3.7l-2 (h).

**(5) Coach permit behaviour: CONFIRMED (Coach).** Losing the permit only blocks a new deploy (no retract under a rider); retract stays on the Kwikee door-close input; a deployed step holds the SDC loop open.

**(6) ADA on T1 + Rail rev 2.5 tags**
- **LOADING STN 1478.9: tag and zone DELETED.** ADA boarding is at the STATION STOP (head 162.7) on T1 at the coach 4 door, ch 106.26–107.33 (105.26–108.33 with ±1 m), with the C4 bridge plate. No tag needed.
- **Electrical items tied to loading:** the **C4 bridge-plate-stowed RSS 36 becomes MANDATORY in the C4 SDC chain** (was the optional ramp switch; uses a bought spare). O23/STEP-ENABLE logic unchanged (zone-independent). No Electro wayside item lies in the level landing ch 104.26–109.33 (pedestal and XU-1 are at 173.2). Platform lighting is not in this plan; whoever sites it keeps it out of ch 104.26–109.33.
- **Register = 47 (master, Rail-checked): 33 main + 3 siding + 11 scene.**
- **STN SAND-END 172.7 → 174.5** (≥ 1 m from XU-1 at 173.2; 1.3 m). In-track tag (54 mm below TOR), so the pedestal keep-clear 170.8–175.5 (wayside/cord) is not affected. 3.1 m short of SID SAND-BEGIN 177.6; siding stop 187.6 unaffected. **Station starts:** head at 162.7 ± 1 is inside 80.6–174.5 → zone 0x3 at standstill → start-sand arms. Sanding ends ≤ 11.8 m past the stop (or ≥ 5 km/h / 8 s first). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Shore feed 39 m / 6 AWG stays PROVISIONAL**: the service point is unknown (Rail asks Grokky). Measure service point → XU-1 west riser, + ~11 m through XU-1 to the pedestal. The ch 181.4 row in electrical_interface_F.csv is stale (use 173.2). No ch 80.6 lube event.

**(7) Auto start-sand arm list (Grokky ADOPTED):** zone **0x3** (Zone1 + STATION-SAND), **0x8** (SIDING-SAND), **0x9 C2 R80, 0xA C2+X2, 0xB C5, 0xC C5+X5**. Zone 0x0/CAN timeout > 1 s → sand on every start (fail-safe). Logic otherwise as E3.7l-2 (i). Extra sand: C2/C5 starts are unplanned only (ASSUMED ≤ 2/night × 0.10 kg = +0.2 kg/night). The hardwired E-sand and the sand-low interlock still apply. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**(8) PLUS+1 parameter table (traction caps; Loco/Grokky 14:15 + Grokky interim)**

| Crew | Dir | Where | Limit | Status |
|---|---|---|---|---|
| 1 | FWD | all | 32.8 kN cap; weigh-in nominal 29.71 (Loco) / 29.69 (Electro) | FINAL |
| 1 | REV | outside zones 0x9–0xC | 30.1 kN cap; 27.42 / 27.44 | FINAL |
| any | REV | **zones 0x9–0xC (R80/C2/C5), or zone unknown/CAN > 1 s** | **creep: Δp ≤ 82 bar, ≤ 1 km/h** | FINAL, **crew-independent** |
| 2 | FWD | all | 30.7 kN cap; 26.40 / 26.39 | **INTERIM – HOLD pending Stress/Loco** |
| 2 | REV | **everywhere** | **creep: Δp ≤ 82 bar, ≤ 1 km/h** | **INTERIM (Grokky) – HOLD pending Stress** |

- SS-2 I35a/b now selects only the 2-crew ceilings; it no longer gates the zone reverse cap. Forward in the zones unchanged. Creep basis 82 bar (replaces 83). R1c formula unchanged. Rev anchor 30.3 is intended (the cap governs).
- **Weigh-in record:** both values kept (Loco rounded down to 0.01 kN; Electro floor 29.69 / 27.44 / 26.39 / 24.58). Differences 0.01–0.03 kN exceed rounding → Loco's R values carry more decimals. PLUS+1 is programmed with the measured weigh-in result. 28.5 floor vs 26.36 level start: pending Loco/Grokky/Stress.
- **O&M rule:** no reverse starts on R80/C2/C5 with any crew; always restart forward.

**(9) J-CC jumper study merged (`jumper_cord_E37m.md`)**
- **Han B 24B, double locking lever (Han-Easy Lock) at every end and on the EOT plug.** Han 24E is out everywhere. Harting: bulkhead 09 30 024 0301 (24B-HBM-DL); hood 19 30 024 0528 (side entry M40, 4 pegs); gland CGM-M M40 19 00 000 5098; frame 09 14 024 0361 / 0371; 4 × Han DD 09 14 012 3002 / 3102 (5th optional in E/F); crimps 09 15 000 6102 / 6202; cover 09 30 024 5405. J-CC module/housing choices unchanged.
- **Cord:** Lapp ÖLFLEX FD 855 CP 50G1 (art. 0027647 TO VERIFY), **Harting factory-assembled cordset, 2.08 m +0/−25 (E3.7m-B; study chose 2.05 m, lengthened for the chain-held case) × 4 + 1 spare**, male one end / female the other, ends marked "TOWARD LOCO" / "TOWARD EOT".
- **Receptacle long axis vertical (centre Z560), side-entry hood with gland up, R100 strapped bend, saddle cord CL Z775 (was 720), nose R ≥ 190.** Saddle ≥ 300 N breakaway kept.
- **E3.6f "1,000 mm free cord" WITHDRAWN.**
- **Glad hands proposed at |Y| ≈ 950** (clear of the parking units and jumper loops); Coach/Tender to check.
- **Train parting (Grokky conditions):**
  - (a) J-CC is all SELV (every pin 24 V); J-LT1/2/4 SELV. Above SELV across a joint: **J-AC** (120/240 V, no branch breaker) and **J-LT3**. New **K-TL** (3P ≥ 225 A AC-1, 24 V DC coil, tender) on the J-AC feed, coil through the **TRAINLINE PILOT J-CC 47 → EOT plug bridge 47→48 → 48** (J-CC now 48/48); **K-LT3** on the J-LT3 feed via **J-LT4 5→6** loopback in the loco. A torn J-CC/J-LT4 or a missing EOT plug drops them (HMI "TRAINLINE PILOT OPEN"). J-AC/J-LT3 cords must carry ≥ 100 mm more slack than J-CC/J-LT4 (re-size J-AC in E3.7n). Tender to place K-TL/K-LT3. PE to confirm.
  - (b) Chain-held separation (R70 outside, full draft + 35 mm chain): coach-coach slack 162 mm (128 on the conservative table basis) at the 2,055 minimum; tender-coach 582. Lowest point at the 2,080 maximum Z215 (≥ 150 ✓). **The chain-held case does not break the cord.**

**(10) Test procedure additions (A-101)**
- **E-sand 1:** at ~5 mph on test track, press the cab E-stop → all 5 nozzles sand; stops ~3 s after standstill. Repeat with a tender E-stop, and with the BP vented (BP-fail). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **E-sand 2:** unplug the MC088 C2 connector, repeat → still sands. Force s22 "moving" on the bench → KT-SND2 stops sanding at 30 s. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **E-sand 3:** at standstill with BP uncharged and E-stop pressed → NO sanding. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **E-sand 4 (back-feed):** KSE energised, MC088 off: measure < 1 V at each MC088 O9–O12 pin. O9 on alone → only the O9 valve. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Sand-low:** lower each box below its switch → HMI alarm for that box; permit cannot be granted at standstill; with the train moving, no permit drop. Pull each KI5085 M12 → reads LOW. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **10.3b-C5 zone reverse creep:** in a 0x9–0xC zone tag sim, select REV with SS-2 = 1-crew and then 2-crew → Δp ≤ 82 bar, ≤ 1 km/h in both; FWD unchanged. Outside zones: 1-crew REV 30.1 cap; 2-crew REV creep (interim). Zone 0x0/CAN pulled → REV creep + sand on start. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **10.3b-C6 start-sand in C2/C5:** stop in a 0xB (C5) zone, start FWD → O9+O10 sand until ≥ 5 km/h or 8 s; repeat in 0x9. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Headlamp:** door opens to 90° clear of the visor and the '27' plate; 30 min BRIGHT at > 30 °C daytime sim → auto-DIM after 5 min.
- **Parting pilot:** unplug any J-CC cord or the EOT plug → K-TL drops ~~≤ 50 ms~~ **[E3.7o-10] ≤ 100 ms (accepted)**, J-AC dead at every receptacle (test lamp); unplug J-LT4 → K-LT3 drops, J-LT3 dead.

### 0.13 E3.7l-2: siding stop 187.6, headlamp, tender cabinet parts, Δp mapping, step + tender-door chain, auto-sand

Calc: `calc_out.json` → `E37l2` (all asserts pass). Layout: `hoffman_layout.png` re-run, 0 clashes.

**E3.7l-2 (c) Siding stop / pedestal (Rail rev 2.4): HOLD RELEASED (stake-out before the pour)**
| Item | Value | Check |
|---|---|---|
| Siding stop tag / stop board | ch 187.6 (was 194.2); board post 2.5 m E, E 723931.15 / N 4054985.60 | only siding tag; gauge 2.0 m zone → PASS |
| Pedestal | ch 173.2, 3.5 m E of siding CL, 8.0 m from main; E 723936.29 / N 4054972.11 | my −6.6 m shift of the 179.8 point: 723936.32 / 4054972.10 (3 cm) |
| Inlet / cord | inlet rests ch 172.6–173.2; stop − pedestal 14.4 m unchanged; 7.6 m 63ASO, lateral 2.2, drape 1.5 → reach ±5.7 m vs 0.6 | PASS |
| Bollards | ch 171.7 / 173.2 / 174.7 at 2.5 m; cord hook on the pedestal | PASS |
| Tender cabinet at the stop | Hoffman at ch 171.8–172.8; door open Y2158, NEC space Y2214 vs bollard line Y2500 | 342 / 286 mm clear |
| XU-1 | ch 173.2, both tracks straight; risers ≥ 2.5 m from outer CLs | PASS |
| No-stop bands 378.8–757.6, 1229.3–1640.7 | STATION 162.7 and SIDING 187.6 PASS; scene tags are pass-by | **[E3.7m] LOADING 1478.9 DELETED – ADA on T1 at the station stop.** ~~FLAG: LOADING STATION (ADA) 1478.9 is inside 1229.3–1640.7 → Rail to re-site if it is a stop** |
| Shore feed | source = building cluster W of the main (§3.5); bore/duct under both tracks at XU-1 | was ≤ 31.6 m; worst case +6.6 m → **39 m design**; 6 AWG Cu: 2.09 % at 40 A, 2.61 % at 50 A, + cord 0.41 % → **2.5 % PASS**. 6 AWG min stays (4 AWG optional). **Open: Rail/site to give the service-point coordinates.** |

**E3.7l-2 (d) Loco headlamp (Teknoware Beam PAR56, EJ10106AL)**
- Lamp (datasheet, verified): TL-TVN95112 heated 50 W (plan/buy list) vs TL-TVN95012 30 W (Trim F9 L8): **model mismatch, flag**; keep TVN95112 for winter. 24/37.5 V, 16.8–50 V; 177 × 177 × 127.3; M4 screw terminals; IP66 front / IP65 back; −40…+70 °C; inrush ≤ 5 × Inom.
- Current: 50 W 2.08 A at 24 V, 2.98 A at 16.8 V (+10 % 3.3 A); 30 W 1.25 / 1.79 A. 5 A DC time-delay fuse, 14 AWG ~13 m, VD 2.3 %: PASS.
- Depth: inside 152 mm: flush mount 152 − 127.3 − ~5 seat ≈ 20 mm (FAIL vs 25); proud mount on a 3 mm gasket ≈ 29.7 mm; +20 mm collar ≈ 50 mm. **Loco says room is exactly 25 mm → zero margin.** **[E3.7m] SUPERSEDED: EJ12108AL LANDSCAPE, no waiver (§0.13 E3.7m (3)).** ~~Recommendation: deeper box Hammond EJ12108AL (305 × 254 × 203, verified; EJ10108AL does not exist) with a Trim waiver for 305 H vs 290 H, UNLESS the ring-seat dimension of the real ring (United Pacific 30620B) is confirmed, in which case proud mount + 20 mm collar on EJ10106AL.**
- Ring: United Pacific 30620B 7 in 304 SS (alt Land Rover 407HLRSS / 407HLRAKSS + STC1614), rivnuts in cover/collar; lamp glass is the window; EPDM closed-cell gasket; M12 vent + 4 mm drain; M20 IP68 gland at the bottom rear corner with drip loop; break out the 4-core after the gland.
- Heat: 0.24 m² box, 30 W → ΔT ≈ 23 K: ~48 °C show season vs 70 °C OK; summer sun ≈ 75 °C → limit daytime running. Mass ~8–9 kg vs 25 kg booked.

**E3.7l-2 (e) Tender cabinet parts (Source E3.7k lookups)**
1. **IX024-010 (10100998) replaces IX012** in the tender: 4 zone bits + strobe (5 DIN) + 3 tender-door diag DIN (h); unterminated stub ≤ 0.3 m; CAN1 terminations stay at MC024 and pad IX024; distinct node/source address (GUIDE).
2. **PTC 4-HESI (5X20) 3270200** for all 5×20 positions (coach PS-BR × 4, F-JCC 5 A T, tender heater 6.3 A T, new F-SDC 2 A T, F-STEP 1 A T, loco F-1205 1 A T); end cover 3270100 UNVERIFIED.
3. **IDEC RJ22S-CL-A120 × 3 (all K-SH)** on SJ2S-05BW (catalogue socket table); 100 µA min load; no wetting resistor on PNOZ channels.
4. Accepted P/Ns: M22-WRS 216887 + M22-K10 + M22-A; Sterling RSLUG Pt1000 B 2-wire (lead error < 1 °C up to ~24 m of 0.22 mm²); SGX 2/0; Blue Sea 5190 in 5191; DRC26 11071844 / 10105649; Myers ST-6/3/2; icotek KEL-DPZ 24|25 43710.
5. **Fan: Pfannenberg PF 32.000 115 V (11632151055) + PFA 30.000** (SF09/hoods dropped). 80 m³/h with filter (Hammond combo data 65). With 6.5 W/K surface credit: ΔT 6.6 K (80) / 7.8 K (65); dirty −25 % ASSUMED: 8.3 / **9.6 K** → OK ≤ 10 K; filter change at each pre-season check. Fan-only dirty would be 13.4 K → PF 42.000 if Tender wants ≤ 9 K without surface credit. Thermostat Pfannenberg FLZ NO 17121000000. **L2 = 2.4 + 3.33 + 0.23 = 5.96 A (6.92 A with the loco box heaters) vs 16 A: PASS.** PF is IP54/Type 12: Tender's sun shield must rain-hood the fan and filter for the 3R rating.
6. **MC024 + tender IX024 mount** (no Hoffman side panel exists): 6061-T6 flat bar 1/4 × 8 in, 490 long, at X3755–3761 Y985–1188 Z1290–1780, held by two 1-1/4 × 1-1/4 × 3/16 in 6061 angles bolted to the CP4236 back panel (Z1520–1560, Z1730–1770). MC024 X3718–3755 Y1018–1188 Z1600–1770 (80 mm unplug below); IX024 X3703–3755 Y1060–1167 Z1300–1458 (DTM unplug Z1220–1300); CR-1 shifted −8 to X3700–3750. All Y ≤ 1188, clear of the ASSUMED latch-rod zone. Charger side gap 7 mm (was 13): Tender to confirm SENS side clearance. Alt: Concept CAM102 adjustable-depth kit + CMC channel.

**E3.7l-2 Tender Q1 / Q2**
- **Q1 (QO2225SL sub-feed, 3/0 to the 185SE box):** QO main-breaker loadcenter: line lugs on the main breaker at the top when mounted normally (ASSUMED; check the Square D instruction sheet for the 225 A conversion kit). 3/0 leaves down the gutter to the 2 in floor hub (Myers ST-6), 1 wire per terminal → NEC 312.6 gutter ≥ 102 mm (4 in); conduit bend ≈ 8 × OD ≈ 125 mm (ASSUMED) inside the 254 mm depth; LFMC under the deck to the 185SE 3R box; hub at the bottom, duct seal at both ends, drip loop. Grokky to rule on the deck hole.
- **Q2 (CSD423610 3-point latch rods):** hinge at −X, latch edge at +X. Rods ASSUMED in X3700–3761, 25 mm deep from the door skin (Y1190–1215), full height, rollers top/bottom. **Amber lamp + sight hole move −60 mm to X3620–3660** (was 3680–3720 inside the rod zone). Door fan PF 32.000 at X3420–3597 Z1180–1357 (87 mm in, Y1128–1215; 15 mm to the UPS buffer); exhaust filter PFA 30.000 at X3420–3597 Z1900–2077. Confirm with the Hoffman door drawing.

**E3.7l-2 (f) Traction ceiling mapping (PLUS+1 Δp loop)**
- TE = 4·Vg·Δp/(20π) × 0.90 × 3 × 0.97 / 0.725 → **0.10763 kN/bar (1st, 468 cc), 0.05381 (2nd, 234 cc)**; 2nd gear 340 bar → 18.3 kN.
- Ceilings: ~~INTERIM~~ **FINAL per Loco E12-COST4, see (k) below**: 1 crew 32.8 / 30.1; 2 crew 30.7 / 28.3, replacing the E3.7l "kept 31.7 / 29.05".
- ~~Weigh-in 30.75 / 28.32, 29.25 / 27.17~~ **superseded by (k): program the weigh-in result.**
- I/O: crew count = SS-2 I35a/b C1-P47/48 (mapped); gear O3 C2-P1 + feedback I24 IX024 C1-P8 (mapped). **GAP: loop A/B Δp transducers are not mapped (MC088 40/40) → loco pad IX024 C2-P10 / C2-P11 (AIN 0–5 V, 4–20 mA 0–400 bar via 250 Ω, like s30 Out4)**; Δp loop over CAN1 (check ≤ 20 ms cycle). 350 bar limiter / 380 relief are backstops. ⟨E3.8 STALE: transducers 0-600 – see §0.14⟩
- Gear interlock: load the 1st-gear Δp limit before O3 changes; on I24 disagreement, power-up or feedback loss use the 1st-gear (lower) limit.
- Parameter table (password + CRC): Δp_max_1c_fwd/rev, Δp_max_2c_fwd/rev, k_1st, k_2nd, gear-change dwell, auto-sand params (i), open-load detection OFF list. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**E3.7l-2 (g)+(h) Step + tender-door safety chain "SDC" (hardwired; Loco recommendation adopted)**
- Sensors: **Schmersal RSS 36-I1-D-ST + RST 36-1** (same family as the gates): one per Kwikee step (14 ASSUMED: 4 × C1–C3 + 2 × C4), closed (OSSD on) only when fully stowed; one each on the Hoffman door and the 2 genset side doors (closed = on). 17 new + 3 spare = 20.
- **Chain:** 2-channel conventional series cascade. **J-CC 41 SDC OUT (+24 V start from tender F-SDC 2 A T) runs out through every coach to the EOT plug; the EOT plug (slot D Han DD) bridges 41→42 and 41→43; the return Ch1/Ch2 on J-CC 42/43 passes the last coach's step sensors first, then each coach forward, then the 3 tender door sensors**, then **new jumper J-LT4** to a spare B0/EF 16DI pair (33 → **35/36**). No EOT plug / missing coach / unplugged J-LT4 / any step out / any tender door open = chain open.
- **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1): SDC → KT04 only)]** B0 config: SDC OK is required for the **traction permit K1/K2** and for **KT04-A/B release enable** (brake stays applied). PL d path via B0; PE to confirm in SISTEMA.
- **I38** (loco IX024 C2-P2) = diag tap of SDC Ch1 at the loco terminal (10 ms input filter for OSSD test pulses; PE to confirm the tap). Tender-door diag: 3 RSS 36 diag outputs → tender IX024 spare DINs (HMI "TENDER DOOR n OPEN").
- **J-CC pins:** 41 SDC OUT, 42 SDC Ch1 return, 43 SDC Ch2 return, **44 STEP-ENABLE (+24 V permit)**, **45 +24 V aux, 46 0 V aux** (sensors + permit coils off the main trainline; V_far 21.85 V unchanged), 47–48 spare. 48/48 frame → 46/48 used. Rear receptacle: pin 41 live SELV under the dummy cover. **[E3.7o: 44 STEP-ENABLE DELETED (Kwikee deleted) → 44 spare; 47/48 TRAINLINE PILOT]**
- **J-LT4 (new loco↔tender jumper, J-LT1 is 24/24):** M12 A-coded 8-pin shielded PUR, 2.5 m, panel receptacles both ends: 1 O23 STEP-PERMIT (loco→tender), 2 0 V ref, 3 SDC Ch1, 4 SDC Ch2, 5–8 spare. 2 A / 30 V per pin, loads ≤ 0.35 A. Add to the coupling checklist. **[E3.7o: pin 1 O23 STEP-PERMIT FREED → spare]**
- **O23 plane:** per Loco's own spares list, C1-P31 belongs to the **plane C2-P35** group (permit-gated) and cannot be given another plane. With O23 there, the permit would die whenever K1/K2 drop (i.e. when the SDC opens at a deployed step). **Move O23 to C2-P33 (DOUT 2 A, plane C2-P37, unswitched 30 A fuse).** **[E3.7o: O23 DELETED (step permit removed); C2-P33 freed to Loco]**
- **Permit path (hardwired, not software-only):** MC088 O23 (Loco matrix: brake applied, T04 vented, zero speed, neutral) → J-LT4 pin 1 → tender **SUCO 0134 gold BP switch, closed at BP ≤ 4.5 bar (ASSUMED SP)** → F-STEP 1 A T → J-CC 44. In each coach, J-CC 44 energises one **IDEC RJ2S-CL-D24 (or RJ22S-CL-D24) relay per step** (~25 mA ASSUMED; 14 × = 0.35 A; 60 m × 1.0 mm² loop drop 0.76 V); its contact switches the **Kwikee's local 12 V supply / door-switch input**. Motor current stays local (coach 120 V → 12 V PSU); only coil current crosses the train line. Loss of permit must block a NEW deploy only, not retract a deployed step (Coach to confirm against the Kwikee control; UNVERIFIED). **[E3.7o: DELETED - Kwikee steps deleted: O23 permit, tender SUCO 0134 (BP ≤ 4.5) + spare, F-STEP, 14 IDEC RJ2S-CL-D24 + sockets all removed]**
- Matches Coach E-341/E-342 note 11 (one RSS 36 per step, closed when stowed, series through the train to Loco I38).
- Open-load detection OFF on O23 (0.35 A) and on the sander/relay outputs (< 0.5 A threshold): documented as parameters; commissioning check by measurement (J-CC 44 at the C4 rear with O23 forced) and a daily sander nozzle visual. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- Loco 24→12 V DC/DC for the 2 SNDH-H pony sensors (Loco booked unit): fed from the loco 24 V bus through **F-1205 1 A T (PTC 4-HESI)**; load ~0.05 A at 24 V (budget).
- Tender doors (h) mounting: RSS 36 on the frame, RST 36 on the leaf at the latch edge, nominal gap 5 mm (check against the datasheet switching distances), M8/M12 pigtail → M20 IP68 gland → 4-core shielded PUR (or M12 cordsets) in the existing tender raceway to a new terminal row TB-SDC on CR-1. Open doors reach Y2150–2158 (gauge OVER) → traction blocked by the SDC while any door is open. Lockable latches stay as the primary for the genset doors.

**E3.7l-2 (i) Auto-sand on starts in the station / siding zones (Grokky; Loco logic adopted)** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Arm:** RFID zone bit STATION or SIDING, from the tender IX024-010 over CAN1 to the MC088 (no new inputs). **Trigger:** speed < 0.3 km/h AND traction demand > 0 AND direction selected. **Sand:** leading-direction sanders **FWD O9 C2-P2 + O10 C2-P3; REV O11 C2-P4 + O12 C2-P5** until ≥ 5 km/h or 8 s. **Slip** (pony vs driven speed) retriggers. **Lost/unknown zone bit or CAN timeout > 1 s → sand on every start** (covers power-up inside a zone). Manual button overrides. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- Zone tags (both ends): STATION zone = STATION APPROACH 80.6 (merged event) to **STN SAND-END ~~172.7~~ 174.5 [E3.7m, Rail rev 2.5]** (main); SIDING zone **SID SAND-BEGIN 177.6 / SID SAND-END 197.6** (siding, with the stop tag 187.6). Direction-aware: entering at either end sets, leaving at the other clears. ~~Lubricator rule~~ void (Rail rev 2.5, all wayside lubricators deleted); on-board stick lubricant still contaminates, so auto-sand stands. Spacing ≥ 3.0 m kept. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- Sand use ~0.1 kg per start, ~60 starts/evening ≈ 6 kg (ASSUMED): Loco to confirm box size/refill; SAND-LOW I36a–d stay as alarms. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩


**E3.7l-2 (j) Rail basis rev 2.5: wayside lubricators L1–L9 DELETED (on-board sticks + hand application)**
- Lubricator keep-clear rule VOID. **E3.7l lubricator moves REVERTED:** X3 REAR-CLEAR 1107.1; X2 ZONE-END 551.0 / REAR-CLEAR 615.2; C1-END 358.8 and C2-BEGIN 368.8 un-merged; C3-BEGIN 792.5, C4-BEGIN 999.1, C5-BEGIN 1219.2, C6-BEGIN 1665.9 (originals); S8 re-site dropped. Kept: 3.0 m min spacing (main 3.0, siding 10.0: PASS) and the no-stop bands 378.8–757.6 / 1229.3–1640.7.
- New tags: STN SAND-END ~~172.7~~ 174.5 [E3.7m]; SID SAND-BEGIN 177.6 / SID SAND-END 197.6 (siding); **C2 REV-ENTRY 767.6 and C5 REV-ENTRY 1650.7** (curve END + 64.2 train + 10 lead, so the 2-crew reverse creep zone is set before the leading coach enters the curve). Register: 33 main + 3 siding = 36 fixed + 12 provisional scene tags = **48 vs Rail's 50** (ask Rail for its list). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Keep-clear ch 170.8–175.5 to 2.214 m east of the siding CL (tender door swing):** pedestal 3.5 m, bollards 2.5 m (ch 171.7 / 173.2 / 174.7), cord hook on the pedestal: all outside → PASS. **Cord path:** inlet CS6375LC at tender X2650–2750, Z750–850, behind skirt door A9g (open during charging, to Y1510); pedestal is 0.33 m forward (−X), away from the Hoffman hinge (X2820); plug top Z850 is below the Hoffman door bottom (Z1121) and the genset doors (Z1180), so the cord runs under both door swings with the doors open: PASS, **provided the pedestal cord hook is ≤ ~1.0 m high** (Rail/site to set).
- Tender door interlocks (h): designed as above, ~~status: pending Grokky confirmation~~ **[E3.7m] CONFIRMED (Grokky).**

**E3.7l-2 (k) Loco E12-COST4 FINAL controller limits (supersede all interim values)**
| Case | Cap kN | Δp model / pre-cal at cap (bar) | Nominal weigh-in kN | Δp model / pre-cal (bar) | My check |
|---|---|---|---|---|---|
| 1 crew fwd | 32.8 | 304.8 / 278.8 | 29.71 | 276.0 / 252.3 | ≤ 0.1 bar; weigh-in 29.69 |
| 1 crew rev | 30.1 | 279.7 / 255.6 | 27.42 | 254.8 / 232.6 | exact; weigh-in 27.44 |
| 2 crew fwd | 30.7 | 285.2 / 260.8 | 26.40 | 245.3 / 223.8 | ≤ 0.1 bar; weigh-in 26.39 |
| 2 crew rev | 28.3 | 262.9 / 240.2 | 24.55 | 228.1 / 207.9 | ≤ 0.1 bar; weigh-in 24.59 |
| 2 crew rev in C2/C5/R80 zone | creep only ≤ 1 km/h | ≤ 83 bar | — | 8.93 kN model / **10.01 kN pre-cal** | **flag: 83 bar is 0.01 kN over 10 on the pre-cal map; use 82 bar (9.89 kN)** |
- Mapping: model 0.1076 kN/bar; pre-cal Δp = TE/0.1164 − 3 bar; 2nd gear (234 cc) 340 bar = 18.3 kN. Program the weigh-in result: 1 crew fwd = min(32.8, 32.8 − (R2c − 22.96)/0.103), rev = min(30.1, 30.3 − (R1c − 22.73)/0.119); 2 crew same on R2cc/R1cc, capped 30.7 / 28.3.
- **Flags:** (1) the rev formula anchor 30.3 is above the 30.1 cap, so the cap governs for R1 < 22.75 t: harmless, confirm intent. (2) Weigh-in rounding differs by ≤ 0.04 kN (1 rev 27.44 vs 27.42; 2 rev 24.59 vs 24.55). (3) **Nominal weigh-in values 27.42 / 26.40 / 24.55 sit below the SF9 28.5 kN floor (and 2 rev 24.55 below the E3.7g Stress 2-crew level-start figure 26.36 kN; 2 fwd 26.40 has only 0.04 margin): Loco/Stress/Grokky to confirm the floor is clipped by the ceiling and starts still pass.**
- Crew count: SS-2 I35a/b C1-P47/48 (no new input) + optional start-up screen entry (the higher crew count wins). Zone: RFID code from the tender IX024 over CAN1 (code table below). Δp loop primary; 350 limiter / 380 relief unchanged.
- **RFID zone code table (4 bits + strobe, CLICK → tender IX024 → CAN1; PROPOSED, Loco to mirror in GUIDE):** 0x0 NO DATA / invalid (fail-safe: sand every start, creep cap ON in reverse with 2 crew); 0x1 open track; 0x2 Zone1; 0x3 Zone1 + STATION-SAND; 0x4 X2; 0x5 X3; 0x6 X4; 0x7 X5; 0x8 SIDING-SAND; 0x9 C2 R80; 0xA C2 R80 + X2; 0xB C5 R80; 0xC C5 R80 + X5; 0xD–0xF spare. C2 zone tags: C2 CURVE-BEGIN 368.8 … C2 REV-ENTRY 767.6; C5: C5 CURVE-BEGIN 1219.2 … C5 REV-ENTRY 1650.7 (direction-aware set/clear). Rail to confirm C2 and C5 are the R80 curves. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- Auto-sand outputs final: O9 C2-P2 + O10 C2-P3 (FWD; R2-fwd valve paralleled on O10), O11 C2-P4 + O12 C2-P5 (REV); open-load OFF on O9–O12. Pair P2/P3 = 3 coils each < 0.5 A → < 1.5 A ≤ 4 A at 70 °C: PASS. Test A-101 10.3b-C4. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**E3.7l-2 Test procedure additions (A-101)**
1. Stall pull on a drawbar load cell, each direction, 1 crew then 2: trim Δp to the weigh-in ceiling −0/−0.5 kN; keep the printout. Gear interlock: command 2nd→1st, confirm the 1st-gear limit is active before O3 changes; pull I24 → 1st limit.
2. Stall pull values per (k) FINAL table; 2-crew reverse in C2/C5 zone: Δp ≤ 82–83 bar, ≤ 1 km/h.
2a. SDC (tender doors ~~pending Grokky~~ CONFIRMED E3.7m): open each step and each tender door in turn → B0 permit drops ≤ 0.5 s, brake release blocked, I38/HMI shows it; remove the EOT plug and unplug J-LT4 → chain open. **[E3.7o: plate-stowed sensors replace steps]**
   - **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1) T-SDC1..4)]** **[E3.7o-10] SDC response:** at standstill open each plate/gate/door → no permit, HMI DEPARTURE BLOCKED; in motion (≤ 3 mph test) open a gate → alarm + HMI within 0.5 s, NO brake application, NO sand; open/close < 200 ms → no alarm; stop with the gate open → after 3 s at standstill the permit drops. E-stop → BP-REG pilot exhausts (BP-REG output 0) with the EMV blocked closed. **Standstill monitor ready ≤ 5 s after master ON** (else fit the arming relay). **Wheel measured-diameter check** for the 22.98 Hz setting. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
3. Step permit: with O23 forced ON and BP > 4.5 bar → no 24 V at J-CC 44 (C4 rear); BP ≤ 4.5 → 24 V; measure ≥ 21 V at C4. **[E3.7o: TEST DELETED (step permit removed)]**
4. Auto-sand (A-101 10.3b-C4): in each zone, start from standstill FWD and REV → correct nozzle pair sands until 5 km/h / 8 s; outside the zone → none; unplug CAN1 at the tender IX024 → sands on every start; manual button works at all times. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

### 0.13 E3.7l: T04 energy closed, traction ceilings K2-a, RFID tags vs lubricators, X3 REAR-CLEAR, tender heater ruling

> **[E3.7l-2 (j)] Rail rev 2.5 deleted all wayside lubricators: the lubricator-driven tag moves, merges and the S8 re-site below are REVERTED (originals restored); 2-crew ceilings below are superseded by Loco E12-COST4 FINAL (see E3.7l-2 (k)).**

**E3.7l-1 T04 energy / speed cap (CLOSED by Stress/Grokky)**
- Layout F is dead level (0 %). The max effective grade is 0.88 % (curve resistance on R80). The BP-fail energy is 33.5 kJ vs the 85.9 kJ rating at 7 mph, so the T04 BP-fail item is **CLOSED**.
- **No governor and no speed cap.** The E3.7k-F RFID GRADE-CAP 5 mph proposal is **NOT ADOPTED**: no GRADE-CAP tags and no map entries.
- The E3.7k decel-monitor thresholds **stand** (A1 82 % at 6 s; A2 0.10 m/s² armed +1.5 s; backstop 25 s FINAL).
  - **They were validated on a conservative 2 % down case.** Layout F is 0 % (max effective 0.88 %), so they hold with margin.
  - Re-check them only if a future layout adds real grade.

**E3.7l-2 Traction ceilings (Stress K2-a)**

| Case | Was (E3.7g) | **E3.7l** | Note |
|---|---|---|---|
| 1 crew fwd / rev | 33.2 / 30.2 kN | **32.8 / 30.1 kN** | Stress K2-a; PLUS+1 TE_ceiling parameters |
| 2 crew (SEAT-2, I35) fwd / rev | 31.7 / 29.05 kN | **31.7 / 29.05 kN (kept)** | Both are already below K2-a. Retire the SEAT-2 derate only if Stress/Loco confirm that K2-a covers 2 crew. | **[E3.7l-2] SUPERSEDED → 30.7 / 28.3 FINAL (Loco E12-COST4).**

- SF9 cap = 28.5 + 6.3 × clamp(g_eff/1.10 %). At 0.88 % the schedule gives 33.54, so it is clipped to 32.8 (1 crew) or 31.7 (2 crew). The 2-crew need at 0.88 % is 31.21 kN ≤ 31.7: PASS.
- Commissioning coupler-peak acceptance becomes < 32.8 kN (1 crew). The 33.2 references in older blocks are superseded.
- **Loco to confirm** how the ceilings map onto the drive: a pump Δp/pressure cut-off or EDC current limit vs the motor displacement per gear. See the report.

**E3.7l-3 RFID tags vs lubricators (rule: tag ≥ 5 m after and ≥ 10 m before any lubricator, CCW travel = increasing ch)**
- Lubricators (layout F): L5 250, L1 368, L2 560, L6 792, L7 999, L8 1105, L3 1219, L4 1420, L9 1666 (may be deleted).
- **[E3.7m] SUPERSEDED: register = 47 master (33 main + 3 siding + 11 scene), Rail rev 2.5.** ~~Register checked: 43 tags~~ (19 fixed + 12 curve + 12 scene/loading, the scenes provisional). Rail quotes 50, and **7 are unaccounted for**: Rail must send its register.

| Tag | Old ch | Clash | **New** | Effect |
|---|---|---|---|---|
| X3 REAR-CLEAR | 1107.1 | 2.1 m after L8 | **1112.1** (Rail) | 3 mph held 5 m longer (conservative). rc_offset[X3] = +5.0 m (odometry hold 69.2 m). 31.9 m before X4 SLOW-BEGIN. |
| X2 ZONE-END | 551.0 | 9.0 m before L2 | **565.0** | Zone ends 14 m later (conservative). **X2 REAR-CLEAR follows → 629.2** (clear). Alternative 550.0 (zone 1 m short) is rejected. |
| C1 CURVE-END + C2 CURVE-BEGIN | 358.8 / 368.8 | 9.2 m before / 0.8 m after L1 | **merged: 1 tag at 357.0** | T2 is a 20 m tangent with L1 in the middle. The C2 cap is set 21.8 m ahead of the TS. Non-safety. |
| C3 CURVE-BEGIN | 792.5 | 0.5 m after L6 | **782.0** | 20.5 m ahead of the TS (earlier compensation, non-safety) |
| C4 CURVE-BEGIN | 999.1 | 0.1 m after L7 | **merged into X3 SLOW-BEGIN 987.9** | 11.1 m before L7; 21.2 m ahead of the TS |
| C5 CURVE-BEGIN | 1219.2 | 0.2 m after L3 | **merged into C4 CURVE-END 1204.5** | 14.5 m before L3; 24.7 m ahead of the TS |
| C6 CURVE-BEGIN | 1665.9 | 0.1 m before L9 | **1656.0** | Clear even if L9 stays. If L9 is deleted, it may return to 1665.9. |
| S8 Elf Village (scene, provisional) | 1661.8 | 4.2 m before L9 | **re-site ≤ 1656.0 or ≥ 1671.0**, or OK if L9 is deleted | Scene trigger only |

- Result: **0 clashes on the 28 fixed/curve tags** (was 43 → 40 tags after 3 merges). Min tag spacing 3.0 m (≥ 2 m ASSUMED for the Q300 read). Close calls kept: X3 SLOW-BEGIN 987.9 (11.1 m before L7), X5 ZONE-END 1409.2 (10.8 m before L4), C1 CURVE-BEGIN 234.2 (15.8 m before L5).
- A merged tag carries several map events (the PLUS+1 map is keyed by tag ID). No I/O change.
- **Parametric:** calc `tag_register()` builds every tag from the zone, curve-TS/ST and lubricator chainages plus the offsets/merges, and `lub_check()` re-checks them. **Possible layout G (R70 loop) would move the chainages:** re-run with the G tables. Do not hard-code chainages in the PLUS+1 map before the layout freezes.

**E3.7l-4 Tender cabinet heater (Grokky conditional ruling): KEEP HGL 046 + KTO**

| Condition (CR 027 02700.9-00) | Check | Result |
|---|---|---|
| 1. J-LT3 L2 < 16 A steady with margin | L2 deco 2.4 A + 4.6 A = **7.0 A**. The code basis is 80 % of the 20 A QO220PGF = 16 A → margin **9.0 A** (5.8 A even against a 12.8 A basis; cold PTC +20 % → 7.9 A) | PASS |
| 2. 14 A inrush vs the L2 breaker curve | 14 + 2.4 = 16.4 A for seconds (PTC) < the 20 A thermal rating. Magnetic pickup ~200 A. The GFCI sees no residual current. | PASS |
| 3. Fits the Hoffman layout | 128 W × 165 H × 100 D needs ~228 × 265 mm with 50 mm sides / 100 mm above the outlet. The right-bottom bay X3410–3700 holds Tender's UPS zone (250 × 200 booked), leaving ~110 mm. HD-2 (Z1386) is 71 mm above the outlet. Clearance to the MC024 and the charger keep-out is OK; the bottom bay is the limit. | **FAIL** |

- Mild weather: no overheat risk. The built-in thermostat (set +10 °C) keeps it off, and the fan-failure cut-out applies. Not decisive.
- **Decision: STEGO HGL 046 04641.9-00 + KTO 011 01146.9-00 stays** (E3.7k-A layout unchanged, 0 clashes). **KTO count stays 4.**
- Reversal path: if Tender can shrink the UPS zone to ≤ 110 mm wide and HD-2 is cut back over the heater, the CR 027 goes at X3530–3658, Z1150–1315 and the KTO count becomes 3. This needs a layout re-run.

### 0.13 E3.7k: Hoffman re-plan, AGM34 move, controller option B FINAL (Loco MC088 map), Loco E3.7i answers, T04 60 s release proof, Stress r6 decel thresholds, Rail HOLD lifted + gauge rev 2.2, Tender TB-3.14h, Source heater picks (28 Oct 2026). WINS over E3.7j and older text where they differ

Numbers are in `calc_out.json` → `E37k` (calc.py). The drawing is `hoffman_layout.png` (made by `hoffman_layout.py`). Backups are in `/tmp/*_pre_E37k`. Nothing has been ordered, sent or posted.

**E3.7k-0 Rail combined reply: HOLD LIFTED**
- Every "RELEASED [E3.7k, Rail combined reply]" label in this plan, the buy list and calc is now **RELEASED [E3.7k, Rail combined reply]**.
- **Spacer:** the 54.0 mm spacer is surface-mounted on the tie at the track CL (no pocket). ACCEPTED.
  - The tag top must sit ≥ 51.6 mm below the new TOR (≥ 45.6 mm at 6 mm wear). Ours is 54.4 mm: PASS.
  - Remove the tags before any machine tamping. Hand tamping is OK.
  - Screws may be 19 mm longer if the tip stays ≥ 25 mm above the tie bottom. Pre-drill.
- **Stop and pedestal:** stop ch 194.2 and pedestal ch 179.8 are CONFIRMED. E 723934.40 / N 4054978.41 come from the alignment, so **stake before pouring**. **[E3.7l-2] Superseded: stop 187.6 / pedestal 173.2 (Rail rev 2.4).**
- **Bollards and cord hook:** ≥ 2.0 m from the siding CL for ch 55.6–188.6, and ≥ 2.1 m for ch 188.6–~205. Our 2.5 m bollard line passes both.
- **Under-track conduit (replaces my ASSUMED ≥ 600 mm placeholder in E3.7j-3):**
  - casing top ≥ 1,270 mm below TOR (≥ 700 mm below subballast);
  - Sch 80 PVC sleeve, with a steel casing where cover is reduced;
  - crossing at 90°, centred in a tie crib, ≥ 1.2 m from rail joints, outside the turnout zone;
  - backfill in 150 mm lifts at 95 % ASTM D1557, or flowable fill; re-level at 30 days.
- **XU-1 at ch 179.8:** CLEAR. **[E3.7l-2] XU-1 now ch 173.2, both tracks straight.**
- **Light Tunnel arch (overhead is not provided):**
  - everything (fixtures and cable) ≥ 4,200 mm above TOR across the full width;
  - a primary fixing plus a safety cable on every fixture;
  - no cable spans between separate supports.
  - **Recorded as a Trim/lighting requirement.** Scene XU-n numbers wait for Trim.
- **Solar wayside lubricators (self-powered, no feed from us):** L1–L4 existing (chainages not given to me); L5 ch 250, L6 ch 792, L7 ch 999, L8 ch 1105, L9 ch 1666.
  - Keep-clear rule for our work: no trench, pull box or riser within 3 m along the track of a lubricator (applicator bars, hoses, cabinet), and ≥ 1.0 m from its cabinet [ASSUMED rule].
  - **Tag check (layout F tags, calc E35):** L5, L6, L7 and L9 are each > 10 m from every fixed tag (nearest: L7 ch 999 vs X3 SLOW-BEGIN ch 987.9 = 11.1 m).
  - **L8 ch 1105 vs the X3 REAR-CLEAR tag at ch 1107.1 is only 2.1 m apart: POSSIBLE CLASH → Rail question.** Proposal: move REAR-CLEAR to ch 1112.1 (+5 m). A later rear-clear is conservative because the 3 mph limit holds 5 m longer.
  - The 12 curve tags (Rail places them) and L1–L4 → Rail to check the same ≥ 5 m spacing.
- **Structure gauge (Rail basis rev 2.2 / Page rev 4.2; replaces the E3.7j-3 rule everywhere live).** Lateral clearance from track CL, including loco sway:

  | Location | Minimum lateral clearance |
  |---|---|
  | Outside of curves R ≤ 80 (C2, C5, any R70) | **2.15 m** |
  | Outside of curves 80 < R ≤ 150 (turnout leads R84.9, C6 R90, C1 R105.95, C3 R132.5, C4 R125) | **2.1 m** |
  | Tangent, and the inside of every curve | **2.0 m** |

  Height ≥ Z4200 minimum, **Z4650 recommended**.
- **Re-check of wayside electrical items against the new gauge:**

  | Item | Where | Clearance | New rule | Result |
  |---|---|---|---|---|
  | Shore pedestal | ch 179.8, straight | 3.5 m siding / 8.0 m main | 2.0 | PASS | **[E3.7l-2] ch 173.2: PASS (2.0 m zone).**
  | Bollards / cord hook | ch 55.6–188.6 / 188.6–205 | 2.5 m line | 2.0 / 2.1 | PASS |
  | XU-1 risers and pull boxes | ch 179.8 | ≥ 2.5 m from each outer CL (set) | 2.0 (2.1 if a riser falls on a lead) | PASS | **[E3.7l-2] ch 173.2: PASS.**
  | Scene audio, PA speakers | none placed (PA is on-train) | rule | 2.0 / 2.1 / 2.15 | RULE updated |
  | Scene trigger photo-eyes / reflectors | none placed (on-train RFID preferred) | rule | 2.0 / 2.1 / 2.15 | RULE updated |
  | RFID tags | in-track, below TOR | 54.4 mm under TOR | vertical rule | PASS |
  | Light Tunnel legs | Trim, not sited | rule | legs ≥ 2.15 m outside R ≤ 80, 2.1 m outside 80 < R ≤ 150, else 2.0 m; arch ≥ Z4200 (4650 rec.) | RULE to Trim |
  | Lubricator cabinets | Rail's items | keep-clear above | — | RULE |

  **No placed electrical item fails, so nothing moves.** The only items newly affected are not-yet-sited scene items on the outside of C2/C5 (2.1 → 2.15 m) and on the outside of C1/C3/C4 or the turnout leads (2.0 → 2.1 m). They are covered by the rule.

**E3.7k-A Hoffman CSD423610 re-plan (Grokky: catalogue before custom)**
- **[r-6c add.12f PROPOSED] PA rows HR-PA1..4** (24 V stud + F-PA at X3324 Y1078 Z1564; support, penetration, bus/SENS terminals MISSING; 2 mm service gap flagged): see results_E38r6c/pa_r20e_player_preamp_can_addendum12f_E38r6c.md
- **Enclosure (nVent data, verified):** 42 × 36 × 10 in = 1067 H × 914 W × 254 D, 14 ga steel, Type 4/12, IP66, 3-point latch, door opens 210°.
  - Panel CP4236: 1021 × 869.
  - Panel stand-off is not published: panel face at Y983 is ASSUMED.
- **Placed at:** outer X2866–3780, Z1116–2183, Y951–1219 (CMFK brackets mounted horizontally, 15 mm rear).
  - Interior: X2885–3761, Z1135–2164, door inner Y1215.
  - Mass (Tender data): 50.3 kg body + 0.36 brackets + 18.5 panel [CALC].
- **Misfit 1: the ASCO 185SE ATS (406 W × 913 H × 203 D) does not fit.** QO142 375 + charger 432 + 2 × 13 side keep-out = 833 of the 869 mm panel; adding the ATS gives 1,213.
  - **Option (a), recommended:** the ATS stays in its own catalogue Type 3R box, inboard of the Hoffman in the aft bay at X2850–3256, Y741–944, Z1100–2013, door facing −Y.
    - The battery move frees this space.
    - Working space in front: Y−200…741 = 941 mm ≥ 914 (NEC 110.26), 762 mm wide (walkway X2850–3600). PASS, but the battery and its box lid must stay outside that space (they do: Y ≤ −200).
    - Feeder ATS → QO142: 3/0 in a 2 in chase nipple / short LFMC into the Hoffman top-left via a Myers-type hub.
  - Option (b): a smaller ATS (e.g. an open-type transfer switch that fits on the panel) is not catalogue-equivalent and needs re-listing. Not recommended.
  - Option (c): a deeper or wider Hoffman (CSD48xx class) does not fit Tender's 960 mm zone. Rejected.
- **Misfit 2: PDB reserve [200 × 150 × 120].** There is no room above the QO142, which reaches Z2110. Options:
  - use the QO142 sub-feed/feed-through lugs;
  - put the PDB inside the ATS 3R box gutter.
  - **Tender to choose.**
- **Layout (front elevation; full table in calc `E37k.hoffman.layout`, drawing `hoffman_layout.png`):**

  | # | Item | X | Y | Z | Mount |
  |---|---|---|---|---|---|
  | 1 | QO142L225PGRB (surface can, own gutters) | 2891–3266 | 983–1098 | 1145–2110 | panel |
  | 2 | Charger SENS S2 | 3279–3711 | 983–1104 | 1700–2005 | panel |
  | 3 | charger keep-out top 152 (exhaust) | 3279–3711 | — | 2005–2157 | keep-out |
  | 4 | charger keep-out bottom 102 (intake); side 13 mm to 3266 / 3724 | 3279–3711 | — | 1598–1700 | keep-out |
  | 5 | **MC024 group** (catalogue side mounting panel, connectors −Z) | **3724–3761** | **1045–1215** | 1600–1770 | side wall |
  | 6 | MC024 80 mm unplug zone | 3724–3761 | 1045–1215 | 1520–1600 | keep-out |
  | 7 | HD-1 duct 40 × 60 | 3279–3700 | 983–1043 | 1546–1586 | panel |
  | 8 | K-SH relays (A9d) on DIN, **no sub-box** | 3279–3369 | 983–1063 | 1420–1530 | panel |
  | 9 | K-BH / K-CH contactors | 3377–3467 | 983–1073 | 1420–1505 | panel |
  | 10 | CLICK PLC + I/O on DIN | 3475–3700 | 983–1071 | 1430–1532 | panel |
  | 11 | HD-2 duct 30 × 60 | 3279–3700 | 983–1043 | 1386–1416 | panel |
  | 12 | QO2L70RB shore disconnect | 3279–3400 | 983–1083 | 1145–1381 | panel |
  | 13 | UPS PULS UC10 + buffer | 3410–3600 | 983–1113 | 1250–1380 | panel |
  | 14 | Heater STEGO HGL 046 400 W (fan, horizontal) | 3410–3632 | 983–1083 | 1150–1235 | panel |
  | 15 | KTO 011 thermostat | 3645–3678 | 983–1026 | 1150–1210 | panel |
  | 16 | IX012 RFID-zone expander (size ASSUMED) | 3724–3761 | 1060–1210 | 1300–1450 | side wall |
  | 17 | **CR-1 vertical DIN:** X24T, F-JCC, divider/X24T-ALM, TB-BR, test/field terminals | 3708–3758 | 983–1048 | 1150–1500 | panel |

  - Clash check in calc: **0 clashes**, everything inside the interior and the door line.
  - The MC024 group is in Tender's window X3724–3761, Y ≤ 1215.
  - The charger is no longer behind the QO142.
- **Working clearance and access:**
  - The 914 mm door swings outboard (lineside).
  - NEC 110.26 working space (914 deep × 762 wide × 2.0 m high) is needed on the ground/platform outside the door. This is still Tender's OPEN lineside item.
  - Breaker handles ≤ Z2000 (QO142 rows ≤ Z1950).
- **Bending space:** the QO142 and QO2L70RB are listed enclosures with their own gutters.
  - In the Hoffman, the 3/0 ATS feeder enters at the top-left directly above the QO142 main lugs: ≥ 102 mm straight entry (NEC 312.6(A), 3/0, 1 wire/terminal). Hoffman top-to-QO142 top is 1135 → 2110, i.e. 54 mm below the roof inside. **FLAG:** route the 3/0 into the QO142 top knockout with a 90° chase nipple from the Hoffman top hub, and keep the conductor bend inside the QO142 gutter.
- **Entries (all on top/bottom; none through the back plate):**
  - **Top:** 2 in hub ATS feeder; 1 in J-LT3 / deco; M25/M32 cord grips for J-LT1/2.
  - **Bottom:** 3/4 in shore feed to the QO2L70RB; DTM harnesses to the MC024 via a catalogue cable-entry frame (split grommet frame, IP65 class); 120 V heater/fan feed.
  - Hubs: Myers-type watertight.
- **Heat:**
  - Load ≈ 220 W (charger bulk + UPS + PLC/relays).
  - Sealed, the exposed area is ≈ 1.18 m² → ΔT ≈ 34 K: **FAIL** (CLICK/charger).
  - Needed airflow: 66 m³/h at ΔT 10 K (82 at 8 K).
  - **Fix: a catalogue filter fan ≥ 100 m³/h free-blow (≥ 70 m³/h with outlet filter)** low on the door + matching outlet filter high on the door (in front of the charger exhaust zone) + rain hoods. 120 V AC, own KTO/KTS thermostat ON at 35 °C. **Source to pick** (Pfannenberg PF 32.000 / nVent TFP class).
  - The enclosure becomes **Type 3R/12** (door face is outdoor), not Type 4.
- **Cold:**
  - Wall-mounted Hoffman heat-loss area (IEC 60890, back not counted) = 1.98 m² × 5.5 × 20 K (−15 → +5 °C) = **218 W, no internal credit**.
  - Pick **STEGO HGL 046 04641.9-00**: 400 W, 120 V resistance fan heater, < 75 °C surface, DIN, 222 × 85 × 100, 1.4 kg. It is 1.8× the need and cycles on a **KTO 011 01146.9-00** (ON < +10 °C).
  - Current 3.33 A on J-LT3 L2. Resistive (no PTC surge), so the 20 A 2P GFCI is fine.
  - Supplementary fuse **6.3 A T** in a fuse terminal; 16 AWG leads.
- **Tender TB-3.14h-5 (custom cabinet basis, if the Hoffman is not adopted):**
  - Tender's 400 W assumption is kept as the J-LT3 L2 budget: +3.3 A → **L2 5.7 A**, under 16 A.
  - Tender's 3.35 m² × 5.5 × 20 = 368 W need stands for the custom cabinet; 400 W gives 1.09×. **The louvres must be closed or shuttered in winter**: open louvres lose ≈ 1.6 kW by stack effect.
  - **Source's CR 027 (550 W at 60 Hz, 14 A PTC inrush, 128 × 100 × 165) is REJECTED.**
  - **No ≥ 368 W catalogue heater fits Tender's booked 110 × 80 × 170 box.** Tender must re-book ≥ 230 × 100 × 100 + clearances for the HGL 046, or adopt the Hoffman (placed above).
  - **This replaces my E3.7j tender-cabinet heater placeholder.**

**E3.7k-A2 Tender TB-3.14h (folded in)**
1. **Watchdog:** booked as specified. Test 4d is extended in Tender maintenance item 25. Recorded.
2. **K-SH spare = 2nd pole of K-SH2 → SHORE-LIVE-2 on MC024 C2-P6** (0.46 m run).
   - One function per pole. Separate C/NO terminals, **no common with PNOZ ch2**.
   - The MC024 is now **14/14 inputs** (C1-P5 = AIN/CAN shield only).
   - The watchdog arms on `MOVING AND SHORE-LIVE-2` (E3.7j-5 option).
   - RJ2S minimum load at a few mA / 24 V → Source. If marginal: the gold-contact variant, or a 2.2 kΩ 0.5 W wetting resistor (≈ 11 mA) to 0 V at the input.
   - **A9d:** 3 relays in a 1554T2GY (180 tall) don't fit the 150 mm envelope. Fix: **DIN-rail the 3 RJ2S/SJ2S directly**, no sub-box (Hoffman row 8, or a 120 mm TS35 in the K-SH envelope in the custom cabinet with a catalogue DIN terminal cover). **Hammond 1554T2GY deleted.**
3. **X24T / F-JCC deeper positions: clear.** F-JCC has 0–5 mm spare, so the fuse terminal must be ≤ 60 mm including the rail.
   - UT 4-HESI height is not confirmed ≤ 60 → Source to read it. If over, use a low-profile 5 × 20 fuse terminal (≤ 55 mm on TS35 class).
   - Test/field terminals go on **Y1080–1140**.
4. **CLICK rail at Z1347 (body Z1296–1398) ADOPTED** for the custom cabinet. C1-P12 and C2-P1 runs are 0.48 m each. The Hoffman layout places it per row 10.
5. **Heater:** see above.
6. **CH tube 3/8 × 0.049 J525 recorded.** The ≥ 60 s release timeout stands (E3.7k-E).

**E3.7k-B AGM34 start battery move (Tender proposal X2850–3200, Y−450…−200)**
- **FLAG:** the AGM34 is the **PTI-38 genset start battery (Isuzu 4LE2X)**, not the V3307. The V3307 uses the Odyssey 31M. The starter current is not published, so I use 300 A design and 400 A sensitivity (this also covers V3307-class starters).
- **Route:** post → under-walkway tray → partition X2800 → starter ≈ X2550 (ASSUMED) = **2.29 m one way, 4.58 m loop** (dedicated negative to the engine block). Was 1.5 m.
- **Voltage drop at 60 °C** (target ≤ 0.5 V loop at 300 A):

  | Cable | 300 A | 400 A |
  |---|---|---|
  | 1/0 | 0.51 V | 0.68 V |
  | 2/0 | 0.41 V | 0.54 V |
  | 4/0 | 0.26 V | 0.34 V |

  **Pick: stock 2/0 SAE J1127 SGX battery cable** (+ and −), tinned lugs, adhesive heat shrink.
- **Protection:** **300 A MRBF terminal fuse** on the + post (Blue Sea 2151-class MRBF terminal block, Source P/N). MIDI tops out at 200 A and would nuisance-blow at 300–400 A cranking, so it is **rejected**. The master switch is kept.
- **Box:** vented AGM box (VRLA, low gassing) with a lid lock and insulated terminal boots.
  - Low inlet / high outlet, vented to the outside, not toward the cabinet or the ATS.
  - Not a step: the lid sits at the walkway edge Y−200.
- **Hot parts:**

  | Part | Clearance | Result |
  |---|---|---|
  | Hydraulic reservoir | 395 mm | ✓ |
  | Return filter | ≥ 435 mm | ✓ |
  | Cooler / plenum | 255 mm in X | ✓; discharge goes up and away |
  | MR tanks | X3600+ | ✓ |
  | V3307 package | behind the partition | ✓ |

  Condition: keep ≥ 150 mm from any hot-oil hose (case drain, cooler feed), or fit a heat shield.
- **Cables:** under the walkway in split loom with P-clips every ≤ 300 mm. Partition pass-through in a fire-stop grommet. Not in the aisle Y−250…350 above deck.
- **Verdict: ACCEPT with these conditions:** 2/0, 300 A MRBF, venting, ≥ 150 mm from hot hoses, terminals boot-covered, aisle clear.
  - **Check for Tender:** the box at Y−250…−200 is 50 mm inside the lt45 aisle line (Y−250…350). Tender to confirm, or shift the box to Y−500…−250.

**E3.7k-C Controller option B FINAL (Grokky 13:21); base = Loco `MC088_io_map.md`**
- **Option A (2 × IOX024-120) and the MC050 are RETIRED everywhere live.** The E3.7g-C1 IOX#1/#2 tables and the MC050 rows are history only.
- **Reconciliation against the plan (differences):**
  1. **I15a/b BP/MR** are on AIN/Temp C1-P29/30 via 250 Ω (1–5 V) instead of the native 4–20 mA pins, because C1-P47–49 carry SS-2/WET as DIN. Accepted: +2 shunts in the cab.
  2. **s30 Out4 4–20 mA speed cross-check is missing** in Loco's map → **IX024 C2-P9 (AIN 0–5 V) via a 250 Ω shunt** at the pad.
  3. **RFID zone bits:** the E3.2 path CLICK DO → MC050 DI is gone with the MC050, and Loco's map has no RFID input. → **NEW: Danfoss IX012-class CAN I/O expander** in the tender (beside the CLICK/MC024, CAN1 stub ≤ 0.3 m). It takes a 4-bit zone code + strobe from CLICK DOs. **Source to confirm the P/N.**
     - Alternative: CLICK Modbus → CAN gateway (catalogue, but a new protocol path). Not preferred.
  4. **M22-WRS counter-reset key → C1-P50** (the last cab input).
  5. **T04 counter / advisory indication:** shown on the cab display via CAN. No output needed.
  6. **I23 axlebox temperature:** the plan said "PT100 / switch". In rheo mode (1.33 kΩ pull-up) a PT100 gives ≈ 1.0 count/°C, too coarse. → **Specify PT1000 class B, 2-wire** (≈ 3.7 counts/°C), pin mode Temp/Rheo. Loco/Source to choose the sensor.
- **Datasheet checks (Danfoss AI00000004 + BC152886484248):**
  - **AIN/Temp/Rheo (C1-P27–30, C2-P8–11):** 0–5.25 V (max discernible 5.21–5.30 V, offset ≤ 105 mV), or 0–10 kΩ rheostat with a 1.33 kΩ pull-up.
    - In voltage mode, set PinConfig to the 5.25 V range (no pull-up).
    - Throttle 0.5–4.5 V fits.
    - 4–20 mA × 250 Ω = 1.0–5.0 V fits. Set out-of-range fault < 0.8 V / > 5.15 V; 21 mA = 5.25 V saturates (OK as a fault).
    - Mux update may be 20.48 ms: fine for these signals.
  - **FreqIN 6/6, no spare.** **The SF11 no-motion check and the decel monitor (E3.7k-F) use the pony pair C1-P25/26** (undriven axle, so not fooled by hydrostatic retard or wheel slide). MS05 I8–I11 are for traction and slip only.
  - **Plane C2-P35** is fed through the B0 traction permit and carries **O1/O2 only**. **Its spares C1-P31–34 and C1-P39/40 are reserved for permit-gated traction loads ONLY** (never T04/KT04, counter, lamps or alarms).
    - O4 (T04 release) is on plane 37, unswitched, with its own hardwired KT04 chain per E3.7h-7. OK.
    - O22 is on C1-P41 (plane 36), SF7 chain unchanged.
  - **Pair limits (≤ 4 A at 70 °C):**
    - O1+O2 EDC ≤ 2 × 0.75 A;
    - O14a+b ≤ 2 × 1 A;
    - O3+O4 ≤ 2 × 1.5 A;
    - O9+O10, O11+O12 ≤ 2 × 0.5 A;
    - O13 (2 A pin) ≈ 0.5 A;
    - O17 relay coil ≈ 0.1 A.
    - All within limits, coil currents ASSUMED: **Loco to confirm.**
  - **CAN1 (C1-P20–22):** 120 Ω at the MC024 (tender end) and at the IX024-010 (pad end). The MC088 and the new IX012 are unterminated stubs ≤ 0.3 m. CAN0 C1-P3–5 is J1939 (unchanged).
- **Final count:**

  | Device | Inputs | Notes |
  |---|---|---|
  | MC088-015 | **40/40** | + 2 AIN/CAN shield pins used as shields |
  | MC088 FreqIN | **6/6** | no spare |
  | MC088 outputs | 17/32 | 15 spare, 6 of them permit-gated |
  | IX024-010 | 12 used | spare C2-P2, C2-P8, C2-P10–12 |
  | MC024 | **14/14** | |
  | IX012 (new) | 5 used | ASSUMED |

- **Pin table: Loco's `MC088_io_map.md` is adopted as the pin table of record**, with these Electro amendments:
  - C1-P50 = M22-WRS COUNTER-RESET key (DIN, pull-down, key NO to +24 V);
  - C2-P8–11 = I23-1…4 **PT1000** Temp/Rheo mode;
  - C1-P29/30 shunts 250 Ω 0.1 % on P-CO XL carriers beside the MC088;
  - IX024 C2-P9 = s30 Out4 via 250 Ω;
  - plane C2-P35 spares reserved as above.
  - Connectors: MC088 C1 DRC26-50 / C2 DRC26-38 (Deutsch DRC16-50S / DRC16-38S plug kits, Source P/N); IX024 per Loco.
- **Mount:** X8330–8614 below the s30/s22 box (Z < 1700), plugs DOWN, drip loop, ≥ 100 mm bend clearance. W-HM1c is 12-core 16 AWG, ~7.5 m.
- **Final BOM row:**
  > IOM-MC088 | Danfoss PLUS+1 MC088-015 controller, P/N 10105470, 1 off, control stand X8330–8614 (plugs down) + DRC26-50 / DRC26-38 mating plug kits; IX024-010 P/N 10100998, 1 off, IOP-1 pad; IOX024-120 rows qty 0; MC050 qty 0. No public stock: long-lead batch item (Source 3.26).

**E3.7k-D Loco E3.7i answers (recorded)**
- KT04-A/B on B0 safe outputs **O2/O3** (free). Recorded.
- The s22 fits in the s30 box. Recorded.
- **Pony Hall sensors:** Honeywell SNG-Q / SNDH-H class, × 2 + 1 spare. Source to pick.
- The MC088 fits the stand.
- **Accumulator:** HYDAC SBO 0.5 L, pre-charge 13.5 bar, between SOL port 2 and the T04 choke (upstream of the choke).
  - Hold 37.8 s worst case (≥ 30 s and ≥ backstop 25 + 5). It vents through the SOL. Existing switches monitor it.
  - **Hold test: DAILY** (was weekly) + annual pre-charge check.
- **105-T04-PS is not BP-vent proof.** I15 BP < 1 bar is diagnostic only. The G2 backstop (25 s, E3.7k-F) is the safety backstop.
- **T04 coil:** a moulded DT06-2S cordset is OK. Custom row 13/14 is reduced accordingly (no made-up lead for the T04 coil).
- **SF7 fast shift is STRUCK.** Orifice ≤ 0.43 mm (Danfoss confirmation in the batch).
- **New hydraulic 70 bar relief + Ø1.5 orifice at the 4LM inlet.** No I/O.

**E3.7k-E T04 release proof ≥ 60 s (Grokky 13:27; Tender: any CH tube wall, cold ~32 s, warm ~1.5 s)**
- **Change:** every T04 release-proof / release-confirm timeout = **T_rel = 60 s** (parameter, adjustable 30–90 s, password + CRC protected). Replaces the 2 s I25 timeout (§6 start-up line).
- **Traction-enable is inhibited until release is proven:** I25 made AND T04-line ≥ 15 bar 2-channel AND 2 s dwell. During the wait the display shows "T04 RELEASING (cold)".
  - Timeout at 60 s → fault "T04 RELEASE FAIL", traction stays inhibited, T04 stays applied (fail-safe).
- **Apply-side conflict check:** none.
  - The 25 s backstop, the 3 s T_vent and the decel monitor all start at a stop demand D (BP vent) and act on the APPLY path.
  - The 60 s timer runs only at start-up / release with traction inhibited, and a D during the wait aborts the release.
- **Optional maintenance advisory:** release > 5 s when warm (hydraulic oil I28 > 30 °C or engine run > 20 min, ASSUMED thresholds) → "T04 SLOW RELEASE: check choke/filter/oil". Display only, no trip.
- **Warm-up idle interlock (alternative): REJECTED as primary.** It delays every start by a fixed time even when warm, and it does not prove release. It can be kept as an operating rule (idle ≥ 2 min below +5 °C).
- **Logic table row (replaces "2 s timeout → fault"):**

  | Condition | Action |
  |---|---|
  | Permit + O4 on, release not proven | Traction inhibited; timer runs |
  | Proven < 60 s | Traction enabled after 2 s dwell |
  | > 60 s | T04 RELEASE FAIL, latch, reset at standstill with key |
  | D during wait | Abort, O4 off |
  | Warm and > 5 s | Advisory |

- **Tests (added to commissioning):**
  - **T-60a:** cold start (oil < +10 °C): measure the release time, record it (expect ~32 s), and confirm traction is inhibited until proven.
  - **T-60b:** block the release (isolate the charge to the T04 line): at 60 s ± 1 the fault latches and traction stays inhibited.
  - **T-60c:** warm start: release ≤ 5 s, no advisory. Restrict the choke: the advisory appears.
  - **T-60d:** BP vent during the wait: release aborts, O4 off.

**E3.7k-F Stress r6 decel monitor (81.8 t; worst legitimate stop 14.38 s / 27.27 m from 7 mph, wet, 2 crew, 2 % down, worn pads, hydro lost)**
- **A1 (speed check) changed: trip if v(t0 + 6 s) > 82 % of v0** (was 75 %, which FAILED: worst legitimate 72.7 %).
  - **2/3 rule:** 82 % ≡ 0.094 m/s² ≤ 2/3 × 0.142 = 0.095. It meets the rule; the margin is thin but conservative, because t0 = vent-confirm at 0; at t0 = 0.5 s the worst legitimate case is 66.8 %.
  - **Alternative 72 % at 8 s** (0.110 ≤ 0.116) was rejected: it detects 2 s later.
  - **Failed-brake check (calc `E37k.decel_monitor.failed_brake_v_pct`, friction absent, hydro per Loco profile):**

    | Case | v at 6 s (% of v0) | v at 8 s (% of v0) | Result |
    |---|---|---|---|
    | 2 % down | 95.5–98.1 | 105–107.5 | 82 %-at-6 s trips with a 13–16 point margin |
    | Level, no hydro | 90.6 | 87.5 | trips |
    | Level, hydro working | 57.8–60.5 | 54.7–57.3 | NEITHER A1 option trips |

    In the level, hydro-working case, **A2 catches it** once the hydro ramps out at t0 + 6 s (3 s average decel ≈ 0.05 < 0.10), and the 25 s backstop covers it.
- **A2 (3 s average decel < 0.10 m/s²): arming delay 1.5 s after vent-confirm** (first window ends at t0 + 4.5 s). Minimum legitimate value 0.166; 2/3 = 0.111 ≥ 0.10. PASS.
- **Backstop T_backstop = 25 s: FINAL** (no longer PROVISIONAL). Worst legitimate stop 15.7 s × 1.5 = 23.6 ≤ 25. Accumulator 37.8 s ≥ 30.
- **Logic table row (replaces E3.7i (a)):**
  - A1: v(t0 + 6) > 0.82 v0;
  - OR A2: 3 s average < 0.10 m/s², windows from t0 + 1.5 s, while v > 1 mph;
  - speed from the pony pair;
  - t0 / v0 at vent confirmed.
  - (b) backstop 25 s FINAL. (c) T_vent 3 s unchanged.
- **Tests (replace E3.7i tests 8–10 values):**
  - Monitor test mode, failed-brake simulation (BP vent with the brake cylinders isolated on a level run):
    - A2 trips by t0 + 9 s;
    - on a 2 % down section A1 trips at t0 + 6 s.
  - Legitimate stop on wet/condemn pads (or simulated v profile): no trip.
  - Backstop at 25.0 ± 0.2 s.
- **[E3.7l] CLOSED, see E3.7l-1: layout F is level; BP-fail 33.5 kJ vs 85.9 kJ at 7 mph. No speed cap, no governor; the thresholds stand.** ~~OPEN (Grokky ruling):~~ the T04 backup apply on wet 2 % down from 7 mph is 156.6 kJ against the 85.9 kJ rating (max start speed 5.3 mph). If Grokky adopts a **5 mph limit on those grades**:
  - The A1/A2 thresholds are % of v0 or absolute decel, so they are still valid.
  - **The s22 ≤ 1 mph gate is unaffected.**
- **[E3.7l] NOT ADOPTED (no GRADE-CAP tags, no 5 mph limit):** ~~Per-section speed cap (cheap, proposed):~~ use the existing RFID tags + PLUS+1 chainage map. Add GRADE-CAP-BEGIN/END zone codes (2 tags per section, or map entries keyed to existing tags), and PLUS+1 limits the EDC target to 5 mph there.
  - **No new I/O** beyond the IX012 zone-code path (E3.7k-C3).
  - It is non-safety (PL a / operational, like the curve map). If Grokky wants it safety-rated, it needs a second s30 setpoint (s30 is fixed-threshold): not cheap.
  - Rail must give the 2 % down chainages.

**E3.7k-G Source heater picks + resistors (decisions)**
- **Box material: specified PAINTED STEEL for both boxes** (the plan named only "IP54 box" / "NEMA 4 box"). The heater sizing basis is steel, and steel avoids the polycarbonate limit next to a 120 °C outlet.
- **s30/s22 box (400 × 400 × 200):** **STEGO CS 060 06000.0-00, 50 W** (≈ 45 W at 120 V) against a 32.2 W need (1.40×). Touch-safe, Cl. II, 110 × 60 × 90 DIN: fits at the bottom with ≥ 100 mm free above the outlet (the box is 180 mm deep inside).
- **B0/EF box (300 × 500 × 200):** **STEGO CS 060 06010.0-00, 100 W** (≈ 90 W) against a 64.2 W need (1.40×). The HG 140 75 W has only 1.05× margin, so it is rejected.
  - Mount it at the bottom on its own DIN rail, outlet ≥ 100 mm below any wiring duct or the B0. **Loco to confirm there is a 60 mm DIN slot at the bottom of the box.**
- **J-LT3 L1:** 1,500 + 150 = 1,650 W = **13.75 A**, under 16 A (80 % of 20 A). Cold inrush 2.5 + 4.5 A for seconds is fine on the 20 A GFCI.
- **L2:** 2.4 + 3.33 (tender heater) = 5.7 A. The loco box heaters stay on L1 per the Tender basis.
- **Thermostats: KTO 011 01146.9-00 (UL + CSA) × 4** = s30 box, B0 box, tender heater, 1 spare. The CR 027 is not used, so there is no built-in thermostat case.
- **Min/max thermometers: Traceable 4127 × 3** (2 loco boxes + tender) OK, pending mounting: probe at the PNOZ/CLICK, display on the box door inside or the crew-readable face, magnet/adhesive. Mass to be confirmed.
- **P-CO XL-UT 3036799 on UT 4-TG 3046142: ACCEPTED on the maker listing.** Pin pitch/Ø stays a batch question, not blocking.
  - Dissipation:
    - divider (56 kΩ class) ≪ 0.1 W;
    - 250 Ω shunts 0.10 W at 20 mA;
    - LR 1.8 kΩ 0.32 W at 24 V / 0.42 W at 27.6 V float / 0.50 W at 30 V equalize.
  - Against a 50 % derate at 60 °C (0.5 W) all pass. The LR resistors hit the limit only during equalize, so they are kept. If Phoenix's curve comes in lower, the LR moves to a higher-rated DIN resistor module.
- **Resistor count (corrects Source's 11 and my E3.7j "4 per resistor"):**

  | Location | Fitted |
  |---|---|
  | LR-1…4 (s30 box) | 4 |
  | LR-5/6 + BP/MR shunts (cab, beside the MC088) | 4 |
  | R1/R2 + MC024 shunts I12a/I12b/I13 (tender) | 5 |
  | s30 Out4 shunt (pad) | 1 |
  | **Total** | **14** |

  - With one carrier every 4th position, a group of n needs 4n − 3 UT 4-TG → **13 + 13 + 17 + 1 = 44 UT 4-TG**, plus 4 spare = **48 to order**.
  - Carriers: 14 + 6 spare (LR × 3, divider × 2, 250 Ω × 1).
  - Source's 44 is the right number on a different basis (14 resistors in 4 groups, not 11 × 4).
- **PN7594 (13:28 decision):** **RS PRO 162-3245 AV mounts DROPPED.** PS-BR is **hard-mounted to Stress's 337 Hz bracket** with a stock clamp/saddle (Stress restraint_parts_answers §5: AV mounts put a 76 Hz resonance in the 5–150 Hz band). The **FT Pro BF0404-300 tail (≥ 300 mm)** is kept. **Supersedes E3.7j-6 "stiff mounts ~~ACCEPTED~~ **[E3.7k] SUPERSEDED: AV mounts dropped, hard-mount on the Stress 337 Hz bracket**".**

### 0.13 E3.7j: Rail Page rev 4.0 (60 lb rail, siding fouling at 3.8 m centres, structure gauge) + Stress r6 mass (28 Oct 2026). WINS over E3.7i and older text where they differ
Backup `/tmp/*_pre_E37j`. Calc `E37j`.

**E3.7j-1 RFID tags on 60 lb rail**
- ASCE 60 is 4.25 in (108.0 mm) tall vs ASCE 40 3.5 in (88.9 mm): **TOR +19.05 mm.** TOR is now **120.6 mm above the tie top** (was 101.6, same plate).
- The reader face stays **290 mm above TOR** (fixed on the loco).

  | Case | Tag top above tie | Tag top below TOR | Nominal gap | Gap band (new/worn) |
  |---|---|---|---|---|
  | 40 lb, 35.0 mm spacer (E3.5) | 47.2 | 54.4 | ~347 (calc 344) | 315–415 |
  | 60 lb, 35.0 mm spacer kept | 47.2 | 73.4 | ~366 | ~334–434 (beyond the 415 test band) |
  | **60 lb, 54.0 mm spacer (PROPOSED; **RELEASED [E3.7k, Rail combined reply]**)** | **66.2** | **54.4** | **~347 (unchanged)** | **315–415 (unchanged)** |

- **Decision: raise every tag 19 mm** (all 36 G7 tags + 14 curve tags, i.e. all 50 spacers).
  - **RELEASED [E3.7k, Rail combined reply]** (Rail's combined reply: spacer vs tie pocket, surveyed UTM, conduit note, XU-1, Light Tunnel arch). **Spacer 54.0 mm** (was 35.0), milled from ≥ 57 mm HDPE/StarBoard stock (Source to confirm stock; one piece, not stacked).
  - The tag stays recessed with M4 × 20 stainless button heads.
  - **Spacer-to-tie fixings 19 mm longer** than the E3.5/Rail item.
- **Envelope:** tag top ≤ 69.0 mm above the tie top (≥ 51.6 mm below TOR). 66.2 passes with 2.8 mm to spare. Every rotor and reducer clearance is measured from TOR, so it is unchanged (≥ 163 mm to the brake rotor).
- **Fallback, if Rail prefers the 35 mm spacer:** the field read test (§17 test 7) must cover a 435 mm gap. No reader or RF change.
- The siding/main read separation is now 3.8 m at the fouling points (was 4.5 m). Low RF power and a narrow beam are still adequate; check this in the read test.
- **Installation note (Rail):** pocket/spacer seat on the tie top at the track CL, square to the CL, tag top 66.2 ± 1 mm above the tie top, measured with a straightedge across the railheads at 54.4 ± 1 mm below TOR. Drill pilots. No metal within 50 mm of the tag edge except the recessed screws.

**E3.7j-2 Siding stop mark and shore pedestal**
- Rail moves the north fouling point to the 3.8 m track-centre point, so the stop moves **about 1.6 m south (**RELEASED [E3.7k, Rail combined reply]**): stop ch 195.8 → 194.2; pedestal (stop − 14.4 m) ch 181.4 → 179.8.**
- **UTM ≈ E 723934.40 / N 4054978.41.** This is an ESTIMATE, shifted along the 163.1° bearing; Rail to issue the surveyed value.
- **Cordset: NO change.** The pedestal and the stop move together, so the inlet-to-pedestal offset is unchanged: 14.7 ± 0.3 m behind the coupler, lateral 3.5 − 1.3 = 2.2 m. The 25 ft (7.6 m) 63ASO cord stays.
  - FLAG only if Rail moves the stop and the pedestal by different amounts. The rule is stop − 14.4 m, so the cord is unchanged as long as Rail keeps the rule.
- The pedestal is now 1.6 m further from the north turnout lead (ch 188.6): **10.4 m clear**.
- **Shore-feed underground run:** building cluster (west of the main) → bored/ducted under the main and siding in one tie crib → pedestal. It was 25–30 m; now **≤ 31.6 m (design 32 m)**.
  - **Min 6 AWG Cu THWN-2 L1/L2/N + 10 AWG EGC** (50 A pedestal). The site electrician confirms against the pedestal lugs.
  - **VD at 240 V (transformer primary, L-L):**

    | Feed | 40 A | 50 A |
    |---|---|---|
    | 6 AWG, 31.6 m | 1.69 % | 2.12 % |
    | 4 AWG, 31.6 m | 1.07 % | 1.34 % |

  - The cord adds 0.41 %, so the total is 2.1 % at 40 A with 6 AWG. Both stay under 3 % feeder / 5 % total. 4 AWG is optional.
- Bollards and the cord hook: ≥ 2.0 m from the siding CL (straight track). Suggest the bollard line at 2.5 m, in line with Rail's stop-board post. The cord must be stowed on the pedestal before any movement; the drive-away trip (§0.10) stays.

**E3.7j-3 Structure gauge (Rail Page rev 4.0) and lineside electrical check**
- **Rule (replaces 4,300 / 2,000 everywhere live):**
  - height ≥ **4,200 mm ARL**, **4,650 recommended**;
  - lateral ≥ **2.0 m** from the CL, **2.1 m on the outside of curves R ≤ 100 m**; **[E3.7k SUPERSEDED by Rail basis rev 2.2: 2.15 m outside R ≤ 80, 2.1 m outside 80 < R ≤ 150, 2.0 m tangent/inside, E3.7k-0]**
  - **NO overhead lines over the track: all crossings underground.**
- **Loco ENV-1 (Z4050 × Y±1650):** 150 mm under the 4,200 minimum (600 under 4,650); 350 mm lateral (450 outside curves). Every train-mounted electrical item must stay inside ENV-1: end-platform SPWK horns, door/marker lamps, Christmas LED channels, the headlight and any roof antenna. Coach/Trim to confirm on their drawings.

  | Lineside item | Check | Result |
  |---|---|---|
  | Shore pedestal | 3.5 m from the siding CL, 8.0 m from the main, straight | **PASS** |
  | Pedestal bollards / cord hook | ≥ 2.0 m (2.5 m suggested) | PASS if placed as noted |
  | Shore feed | bored/ducted under both tracks | **already underground: PASS**; under-track detail below |
  | RFID tags (in-track) | below TOR: tag top 54.4 mm under TOR (lower envelope) | PASS (E3.7j-1) |
  | Stop board / FP marks (Rail) | post ≥ 2.0 m (2.5 proposed); FP marks flush | Rail's item, consistent |
  | G13 optional trackside scene audio (speaker, player) | poles/boxes ≥ 2.0 m (2.1 m outside R ≤ 100); nothing over the track | **RULE**: set at re-siting |
  | Scene trigger sensors (photo-eye / magnet) | photo-eye from one side at ≥ 2.0 m (2.1 m outside curves), retro-reflector at ≥ 2.0 m on the far side, at ground level. A magnet/inductive sensor in-track stays below TOR − 51.6 mm like the tags | **RULE**. Prefer the on-train RFID trigger (no lineside power) |
  | Scene lights / poles (Trim, scenes TBD, re-siting) | poles and fixtures ≥ 2.0 / 2.1 m; anything over the track ≥ 4,200 (4,650 rec). **No festoon, string or cable spans across the track** | **RULE**. **FLAG: the "Light Tunnel" scene**: arches over the track must clear 4,650 (4,200 min) across the full ±2.0 m. Each leg is fed from its own side by underground conduit; any lights on the arch top are structure-mounted, never a free span. Rail to rule whether arch-mounted lighting counts as an "overhead line". |
  | Overhead crossings | none in my plan | Any future one → underground, per the next block |
  | PA | on-train only (70 V line in J-CC) | no lineside PA. PASS |

- **Underground crossing standard (all lineside power and Class 2 signal):**
  - **PVC Schedule 40** (NEC 352) for general burial: **≥ 450 mm (18 in) cover** (NEC Table 300.5, column 3); **≥ 600 mm (24 in) under farm lanes, roads, driveways and parking**.
  - **Schedule 80** for risers and where exposed to damage (NEC 352.10(F), 300.5(D)), with expansion fittings at risers.
  - **Under the track: Schedule 80 PVC**, bored or trenched square to the track in a tie crib, never under a rail joint or a turnout. Depth below the bottom of tie and subballast is **per Rail's under-track note** (placeholder ≥ 600 mm cover below the subballast, ASSUMED until Rail issues it).
  - Extend the conduit to ≥ 2.0 m from each outer track CL (2.1 m outside curves) before any riser or pull box. No splices under the track. One spare conduit per crossing.
  - Warning tape 300 mm above. Tracer wire on nonmetallic runs. 120 V power and Class 2 (speaker/sensor) in **separate conduits** (NEC 725.136), which may share a trench.
- **Crossings known now:** **XU-1 shore feed under the main + siding at ch ≈ 179.8** (tie crib at the pedestal). Scene power and signal crossings: **TBD; scene XU-n waits on Trim re-siting the scenes on Layout F**, then Rail numbers them. XU-1 is **RELEASED [E3.7k, Rail combined reply]**. Each one gets an XU-n number and a chainage from Rail. **[E3.7l-2] XU-1 → ch 173.2.**

**E3.7j-4 Mass (Stress r6)**
- Train mass **81,777 kg; Stress r6 uses ≥ 81.8 t.** **UNCONFIRMED INTERIM PLACEHOLDER:** Stress cannot confirm 78,801 kg as the r5 train mass (the r5 file books only the loco, ~20.17 t). The rescale below assumes it anyway and is **to be replaced by Stress r6 at ≥ 81.8 t (tender 8,732 kg)**:
  - decel × 0.964 (placeholder): nominal 0.228–0.257 m/s², worst single 0.180–0.199 m/s²;
  - stops 13.7 / 17.3 s;
  - A1 (75 %) margin 1.39×, A2 (0.10 m/s²) margin 1.80×. No false trip.
- 17.3 s < the 25 s backstop, so the accumulator hold ≥ max(30, T_backstop + 5) is unchanged.
- The thresholds and the backstop stay provisional until r6 (rule: ≤ 2/3 of the worst legit decel).

**E3.7j-5 Tender TB-3.14f (same rev; backup `/tmp/*_pre_E37j2`)**
- **Watchdog (Tender option (b)): CLICK S-O5 CLICK-RUN → MC024 C2-P1.**
  - **The 0.5 s debounce is CONFIRMED, but only because the trip is gated on motion.** No debounce can both ride out a CLICK program transfer or reboot and still give a timely drive-away trip:
    - a STOP→RUN transfer or a power-up boot holds the outputs off for seconds;
    - the CLICK PLUS only rides out ≤ 10 ms supply dips (AutomationDirect);
    - so the "nuisance at standstill" problem is solved by gating, not by a longer debounce.
    - 0.5 s covers relay contact bounce and bus transients. At 1 mph it is 0.22 m of travel, well inside the cord slack.
  - **Logic (MC024 application):**
    1. `MOVING` = PLUS+1 pony speed > 0.3 mph (CAN1 drive-away bit) **OR** CAN1 timeout > 1 s (fail-safe: no speed data counts as moving).
    2. `WD_LOW` = C2-P1 low continuously for > **0.5 s**.
    3. `MOVING AND WD_LOW` → C2-P9 200 ms pulse, repeat after 2 s up to 3 pulses (same as SHORE-TRIP REQ). Alarm **"STAGING PLC STOPPED – SHORE TRIPPED"** on CAN to the cab display; logged.
    4. **At standstill the watchdog is NOT armed for tripping.** C2-P1 low > 5 s at standstill → advisory alarm "STAGING PLC STOPPED" only (no trip). A program transfer, reboot or cranking dip at standstill never trips shore power.
    5. The MC024 keeps the watchdog-trip alarm until C2-P1 has been high for 5 s at standstill. The A9g breaker itself is manual reset (unchanged).
    6. If the train is moving when the CLICK is not running and shore is not connected, the A9g breaker trips anyway. That's harmless, but the alarm text tells the crew to reset A9g before the next hook-up.
  - **Optional (Tender to check):** if a spare K-SH (IDEC RJ2S) pole exists, wire it to MC024 C2-P6 as SHORE-LIVE-2. The arming becomes `MOVING AND SHORE-LIVE-2`, which removes the shore-off trip and lets the MC024 do drive-away without the CLICK. That would use the last spare input; only C1-P5 (AIN/CAN shield) would remain.
  - **Procedure:** CLICK program transfer only at standstill (maintenance sheet). Test 4d is extended to stop the CLICK with the pony simulated > 0.3 mph and confirm the trip in ≤ 1.0 s. At standstill, confirm there is no trip.
  - The CLICK has no dedicated RUN relay, so S-O5 is a programmed relay DO. A frozen scan trips the CLICK's internal watchdog, which turns the outputs off, so a steady output is enough (no heartbeat needed).
- **Positions: Tender's TB-3.14f counter-proposal ADOPTED** (the E3.7i-5 proposals clashed with the QO2L70RB [3646–3767, Y1144–1244, Z1170–1406] and K-SH [Z1420–1570]).

  | Item | Envelope [X, Y, Z] mm | Note |
  |---|---|---|
  | MC024-110 | 3738–3775, 1050–1230, 1600–1770 | Connectors −Y, 80 mm unplug zone Y970–1050; 24 mm from the heater contactors |
  | F-JCC | 3738–3775, 1060–1080, 1790–1870 | TS35 at Z1830 |
  | X24T strip | 3738–3775, 1060–1200, 1790–1870 | TS35 at Z1830; 18 mm from the lamp keep-out |

  - **CHECK (new FLAG): a 37 mm X column is too shallow for DIN terminals on a rail on the end wall.** PT 2,5 is 35.3 mm above the rail + 7.5 mm rail = **42.8 mm**. A fuse terminal (PT 4-HESI class, ASSUMED) is ~65–70 mm.
    - Fix: deepen only the F-JCC/X24T envelope toward −X. At Z1790–1870:
      - X3710–3775 (65 mm) is clear for Y1060–1200 (divider box ends at X3709; charger R keep-out X3692–3705 ends at Z1805, Y ≤ 1071).
      - X3705 is clear for Y1060–1080 only above Z1805.
    - **Proposed: X24T [3725–3775, 1080–1200, 1790–1870]; F-JCC [3705–3775, 1060–1080, 1806–1870]** (or a lower-profile fuse terminal ≤ 55 mm incl. rail). Tender to clash-check.
    - The MC024 (35 mm body) fits the 37 mm column.
  - Clash check (calc `E37j.TB314f.clash`, incl. QO2L70RB, K-SH, SENS keep-outs, K-BH/K-CH per TB-3.13d): MC024, unplug zone, F-JCC, X24T and the deeper proposals are all **clear**.
  - **Wire runs (Tender, Manhattan + 20 %) adopted:** F-JCC → X24T-ALM:1 **0.24 m**; X24T-ALM → MC024 C2-P5/C1-P9 **0.41 m**; MC024 C2-P10 → lamp **0.54 m**; MC024 C2-P9 → A9g relay **2.38 m**.
    - These are short, so voltage drop and noise are negligible. Keep the C2-P5/C1-P9 pair twisted, 0.5 mm².
  - **MC024 temperature:** rated **−40…+70 °C ambient** (Danfoss AI00000011). Cabinet air at 43 °C outside + stack ΔT 8–9.6 K gives ~51–53 °C at the top. With the SENS charger plume next to it (charger top keep-out X ≤ 3692, Z1805–1957), allow ≤ 60 °C local. **Margin ≥ 10 K: OK.**
    - Add an NTC point near the MC024 to the hot-soak test (§17 4d); alarm at 60 °C.
    - The F-JCC fuse derating at 60 °C (~0.9, typical) must be checked against the J-CC load when Source names the fuse.
- **CLICK PLC position: NOT DEFINED** in my plan or in the Tender files. This is a **PROPOSAL** for Tender's layout.
  - **Size:** CLICK PLUS C2-03CPU-2 is 85 W × 101.8 H × 80.5 D (87.8 overall). With ~2 I/O modules (≥ 12 DI / 12 DO, ~25 mm each ASSUMED) and end brackets, the group is ~170 W × 102 H × 88 D.
  - **AutomationDirect rules:** mount horizontally (not upside down or vertical); 51 mm clear to the cabinet and equipment, 38 mm to ducts; **operating 0…55 °C**.
  - **Proposed: rear-aft pocket [3679–3775, 960–1140, 1300–1500]**, TS35 horizontal along Y at Z1400 on the end-wall plate. This is the coolest air below the MC024.
    - Clear of TB-BR (top Z1255), the fan reserve (Z ≤ 1290), the QO2L70RB/K-SH (Y ≥ 1144), the MC024 unplug zone (Z ≥ 1600) and the deleted float-charger zone.
    - **Conflicts to rule:**
      - (a) it sits 13 mm inside the SENS bottom keep-out corner [3260–3692, 950–1071, 1398–1500];
      - (b) top/bottom clearance is 49 mm vs the 51 mm AutomationDirect asks.
    - If Tender rejects this, the CLICK needs a place in the Hoffman re-plan or a small separate enclosure.
  - **Run lengths (Manhattan + 20 %, ESTIMATE):** CLICK S-O4 → MC024 C1-P12 **≈ 0.42 m**; CLICK S-O5 → MC024 C2-P1 **≈ 0.42 m** (0.5 mm² TXL, DTM contacts).
  - **NEW FLAG: the CLICK minimum is 0 °C** (handled with the Pilz cold issue in E3.7j-6). Desert winter nights can drop below 0 °C at the stabled train. Options:
    - a cabinet anti-condensation heater with a thermostat (on shore or the 24 V bus);
    - a CLICK variant/PLC rated −20 °C (Source);
    - or accept that the CLICK may be out of rating at cold start. Its function (staging/shed) is not safety, but **the shore-trip latch is**.
    - Tender/Source to choose. My recommendation is a thermostat heater, on while shore is connected.
- **Hoffman CSD423610 (not ruled): feasibility only, no re-plan yet.** Group limits X3724–3761 (37 mm), Y ≤ 1215, interior 56 mm narrower.
  - **MC024:** fits in X only with no backing plate (35 mm in 37 mm). The Y span 180 → Y1035–1215, and the −Y unplug zone (80) then reaches Y955, probably past the interior back (interior depth ~250). **The connectors would need to rotate to face −Z.** Marginal.
  - **F-JCC / X24T:** **do NOT fit** (42.8–70 mm deep vs 37). Needs a rail on the back panel (terminals facing +Y): re-plan.
  - **CLICK** (proposed X3679): outside X3724 → re-plan.
  - **Divider rail / lamp:** the lamp moves to the door (Tender). The divider rail X3651–3709 must be re-checked against the 56 mm narrower interior.
  - **Verdict:** the Hoffman needs an Electro re-plan of the whole 24 V/controls corner (MC024 orientation, X24T/F-JCC rail, CLICK, divider). Not done until the enclosure is ruled.

**E3.7j-6 Source rev 3.26 (HOLD: record only, nothing ordered, no vendor contact)**
- **(1) Cold limit. PNOZ s22 = 750132** (screw terminals; 751132 is the spring version), 265 g, 22.5 × 98 × 120. Rated **−10…+55 °C**.
  - **Site climate (Overton NV, WRCC station 265846, 1939–2012; nearest record to Logandale):**
    - record lows **8 °F = −13.3 °C** (3 Jan 1954) and **11 °F = −11.7 °C** (31 Dec 1953);
    - mean January minimum −0.3 °C; ~18 nights a month at ≤ 0 °C in Dec/Jan.
    - **Design low −15 °C.**
  - **Where the boxes sit:**
    - **s30 + s22** are in their own IP54 box in the control stand [X8090–8290, Y700–1100, Z1700–2100], 400 × 400 × 200.
    - **PNOZ m B0 + EF 16DI** are in the cab rear-wall NEMA 4 box (~300 W × 500 H × 200 D).
    - The cab is unheated when the train is off shore, so the box air ≈ outside air overnight.
  - **Same-limit check across the Pilz parts (datasheets):**

    | Part | Rated low | Below the limit possible? |
    |---|---|---|
    | PNOZ s30 750330 | −20 °C | No |
    | PNOZ s22 750132 | −10 °C | **Yes** |
    | PNOZ m B0 772100 | **0 °C** | **Yes**, most nights |
    | PNOZ m EF 16DI 772140 | **0 °C** | **Yes**, most nights |

    - The B0 and EF 16DI are the **worse case**, and both say "condensation not permitted". (Same for the tender CLICK at 0 °C; the MC024 is fine at −40.) Storage −25 °C (B0) covers the unpowered record low.
  - **Fix (both boxes, one solution): thermostat-controlled enclosure heaters, catalogue DIN/clip parts.** Stego/Pfannenberg class semiconductor PTC heater + a separate NC thermostat (e.g. Stego KTO 011 class), set **ON below +10 °C**. Source to give the order numbers.
    - **Sizing** (calc `E37j.SRC326`, −15 °C design, still air, k = 5.5 W/m²K steel / 3.5 polycarbonate, minus internal dissipation):

      | Box | Target | Need (steel) | Need (polycarbonate) | Pick |
      |---|---|---|---|---|
      | s30/s22 box | ≥ −5 °C | 32 W | 19 W | **40 W** (20 W only if the box is polycarbonate) |
      | B0/EF box | ≥ +5 °C | 64 W | 39 W | **75 W** |

    - **Source's 10–20 W suggestion is too small for the B0 box.**
    - **Supply: 120 V AC from the J-LT3 cab branch** (shore or genset), not 24 V DC. 115 W on 24 V would be ~4.8 A off the battery overnight. Load is +~1.0 A at 120 V; the overnight shore case stays well inside 40 A per leg.
    - A 24 V DC heater is acceptable only if it is gated by shore-live.
    - The tender cabinet (CLICK 0 °C) gets the same thermostat heater (Tender to place).
  - **Cold-start rule (commissioning and daily):**
    - Do **not** apply 24 V to the Pilz system (or the CLICK) with box air **below +5 °C** or with visible condensation.
    - If the train was off shore overnight, connect shore or genset and pre-heat until the box thermometer reads ≥ +5 °C. The warm-up time is measured at commissioning (≥ 45 min ASSUMED).
    - Each box gets a catalogue stick-on min/max thermometer.
    - **Commissioning test:**
      - one cold night with the heaters on, logging the box minimum;
      - one warm-up from cold, timing it;
      - confirm the thermostat switching point.
- **(2) Finder KECU-S socket = 93.01.7.024 (no suffix; LED + EMC diode, 6–24 V DC).** **99.80.3.000.00** is confirmed for the KECU 95.95.3 socket. Recorded.
- **(3) Finder 7S.23.9.024.0210: 7 total** (KCP-A/B, KES-1/2, KT04-A/B + 1 spare). Matches E3.7h.
- **(4) Eaton amber lamp:** M22-L-Y **216774**, M22-A **216374**, M22-LED-W **216556 vs 216557** (sources conflict) → **batch**: Source to confirm that the article is the white 12–30 V AC/DC LED element. Set code 78639217.
- **(5) Stock (public pages, seen 28 Oct):**
  - IOX024-120 is available at several resellers; PNOZ s22 at Shortec.
  - MC088-015, IX024-010, TWK heated, PTI-38, ASCO 185SE and PNOZ m EF 16DI are not shown → batch.
  - **MC088 stock risk vs controller option B (MC088-015 + IX024, preferred, pending Loco):** if MC088-015 can't be confirmed in time, fall back to **option A (2 × IOX024-120 11130952 + MC050 set)**. Option A's I/O fit is already verified (E3.7h-2). Loco should know this before choosing.
  - **IOX024-120 11130952 is the current part** (successor of IOX024-020 11062251). The earlier "replaced" flag is retracted.
- **(6) No catalogue moulded DTM12 / DT06-2S cordset exists.**
  - Use the **Danfoss mating bags 10100945 (20–24 AWG) / 10102023 (16–20 AWG)** with a made harness for JB-HM1 → IX024.
  - The 2-pin Y-BYP / Y-T04 coil leads are made from catalogue DEUTSCH DT06-2S + W2S wedge + size-16 contacts (16–20 AWG).
  - Custom list row 12/13 changed; **row 14 added** (justified custom item).
- ~~**PN7594 mounts: 2 × RS PRO 162-3245 M6 + FT Pro BF0404-300 G1/4 300 mm hose tail: ACCEPTED as stiff.**~~ **[E3.7k] SUPERSEDED: AV mounts dropped; hard-mount on the Stress 337 Hz bracket, BF0404-300 tail kept (E3.7k-G).**
  - Source estimates the mounted natural frequency fn ≈ 180 Hz. Coach-body excitation on this track at ≤ 10 mph is mostly < 50 Hz (ASSUMED). Transmissibility is 1.03 at 30 Hz and 1.44 at 100 Hz (ζ 0.05).
  - Resonance at 180 Hz would need > 2 g body input there to reach the **20 g** rating (not plausible on a coach body).
  - **Do NOT use softer mounts.** fn 15–40 Hz would sit in the bogie/track band and work the hose and the M12 cord.
  - Conditions:
    - the hose tail has a loop, clipped ≤ 150 mm from the switch;
    - the M12 cord is P-clipped ≤ 150 mm from the connector;
    - body-mounted only (no IEC 61373 certificate).
- **Resistor carriers P-CO XL-UT 3036799 on UT 4-TG 3046142:** the plug is 12.3 mm wide on a 6.2 mm pitch.
  - Every 2nd terminal leaves only **0.1 mm**, which fails ≥ 10 mm. **Fit one carrier on every 4th terminal position** (3 empty UT 4-TG or plain UT 4 spacer positions between): clear gap **12.5 mm** ✓.
  - **UT 4-TG count = 4 per fitted resistor**, not 1. **[E3.7k] corrected: 4n − 3 per group → 44 for 14 fitted resistors (+4 spare), §0.13 E3.7k-G.** Group length is 24.8 mm per resistor.
  - The resistor sits in series across the opened knife (ASSUMED; Source to confirm the plug-pin geometry). A closed knife shorts the input to 0 V → input reads 0 → fail-safe (permit off).
  - **Dissipation:** LR 0.32 W at 24 V, 0.50 W at 30 V (PR01 1 W at 70 °C); divider R1/R2 < 15 mW. Pilz box LR-1…4 total 2.0 W at 30 V.
  - The P-CO XL 1 W single-arrangement rating is acceptable. 60 °C derating is unpublished → batch. The box ambient in the December season is far below 60 °C.
- **Harting / Phoenix recorded:**
  - Han DD male 09 14 012 3002 / female 09 14 012 3102, crimps Han D 1.0 mm² male 09 15 000 6102 / female 09 15 000 6202;
  - through-run UT 6-QUATTRO/2P 3060568 (grey; 3060571 blue);
  - UT 4-HESI (5X20) 3046032 ×4 for the coach PS-BR fuses.
- **Retire stale Source rows:** F11 (old Han E 24 jumper; superseded by Han-Modular 24B + 4 × Han DD) and E37b-KECU (TE F4 V23134-B0052-X270 + VCF4-1002, cancelled in E3.7g; KECU = Finder 40.61 + 95.95.3 + 99.80).

### 0.13 E3.7i: Grokky acceptance of E3.7h; T04 counter, SF12/SF13 PL, charge-loss accumulator, Stress decel monitor (28 Oct 2026). WINS over E3.7h and older text where they differ

**E3.7i-0 ACCEPTED (Grokky):** the E3.7h items: 0.8 A fuse, cost changes, custom list, option B preferred (pending Loco), sprocket rejection, T04 logic.

**E3.7i-1 T04 in-motion apply counter (replaces E3.7h-7 5/8/10):**
- **Event:** T04 release lost (I25 falling, or T04-line 2-ch < 15 bar) while pony speed > 1 mph. Logged with UTC time, speed at apply, peak speed, time to standstill, counter value and cause.
  - **Cause codes:** ESTOP, LOOP, OVERSPEED, UNCOUPLE, CHG, SF7, **DECEL** (new, E3.7i-4), VENTFAIL, BACKSTOP, O4-FUNCTIONAL, POWERLOSS, UNKNOWN.
- **Non-volatile** counter and event log in the PLUS+1 loco controller (non-volatile memory, written at the event). Mirrored on the DM430E.
  - Power loss: speed is written to non-volatile memory every 100 ms. At power-up, if there was no clean shutdown and the last speed was > 1 mph, it is logged as POWERLOSS.
- **Thresholds (Grokky):**

  | Count | DM430E | Effect |
  |---|---|---|
  | **≥ 3** | Amber **"T04 MAINTENANCE ALERT – n in-motion applies"** | Acknowledge per shift; no restriction |
  | **≥ 6** | Red **"INSPECT T04 BEFORE NEXT SERVICE"** | The traction enable is refused at the next power-up (after the current service day ends) until the inspection is logged |
  | **≥ 8** | Red **"T04 LOCKED OUT – INSPECT/REPLACE PER POCLAIN"** | Traction enable refused (out of service) until inspected or replaced per the vendor |

- **Reset/acknowledge:** only by a maintenance key switch **or** a DM430E maintenance password (PLUS+1 service tool level). Each reset writes a log entry: time, maintainer ID, count before/after, action (inspected / replaced / Poclain report reference) and free text. The counter is never cleared silently. Replacing the brake resets it to 0; an inspection-only clears the alert level but keeps the count history.
- **Note:** the lockout is a PLUS+1 (functional) interlock, not a safety function. It refuses the traction enable; it does not apply anything.

**E3.7i-2 PL (Grokky):** PL r **c** for SF12 and SF13 is accepted. **SF12 stays built to PL d** (s30 + s22 + B0 + KT04-A/B force-guided with EDM).

**E3.7i-3 Charge loss: check valve + small accumulator (Loco's hydraulic parts; referenced only)**
- **Hold:** ≥ **30 s** at worst-case leakage, and always **≥ T_backstop + 5 s**. With the provisional 25 s backstop that is 30 s. If Stress r6 raises the backstop, the hold rises with it.
  - **FLAG to Grokky:** "≥ 20 s" is not enough with the 25 s backstop.
- **No trapped pressure.**
  - Check valve between the 20 bar reducer and 105-T04-SOL port P. Accumulator on the T04 side (port A), so it **vents with the T04 through the solenoid to tank** whenever the solenoid drops, and the T04 applies.
  - Only the small P-side volume between the check and the solenoid stays at pressure when de-energized; Loco to add a bleed screw/gauge port there.
  - **FLAG:** the accumulator oil also leaves through the T04 choke, so the T04 **apply time grows**. Loco to re-check the 1.0 s / 3.0 s apply and the choke placement. Commissioning test 6 re-measures it.
- **Pressure monitoring (no new parts):** with the accumulator on port A, the existing **T04-line 2-ch switch (15 bar)** and **105-T04-PS (17 bar)** already see accumulator pressure. No extra switch, so it costs nothing.
  - **Hold test (PLUS+1 maintenance menu, weekly + annual):** at standstill, air brakes applied (BP vented), engine stopped, O4 held. PLUS+1 times until the T04-line switch falls below 15 bar, with a cap of T_backstop + 10 s.
    - **PASS ≥ max(30 s, T_backstop + 5 s).** It is logged; a FAIL is a red alert and traction is refused.
    - The gas pre-charge is checked annually with the bleed block per the accumulator maker.

**E3.7i-4 Stress decel monitor (adopted) + new timers**
- **Order of triggers after the stop demand D** (E-stop / loop / overspeed / uncouple / SF7 / SF8). Each one drops the T04.

  | # | Trigger | Where | Path |
  |---|---|---|---|
  | (c) | Vent not confirmed: BRK-REL loop not open within **T_vent = 3 s** | **Pilz B0** | Safety (SF13) → KT04-A/B |
  | (a) | **Decel monitor (PRIMARY):** **A1** v(6 s) > ~~0.75~~ **[E3.7k] 0.82 × v0**, **OR** **A2** 3 s average decel < **0.10 m/s²**, ~~evaluated from t ≥ 3 s~~ **[E3.7k] windows armed 1.5 s after vent-confirm** while v > 1 mph. t = 0 and v0 are taken at vent confirmed | **PLUS+1 loco controller** | Functional/diagnostic → **drops O4** (in series with KT04, so no new I/O) |
  | (b) | **Backstop T_backstop = 25 s** (**[E3.7k] FINAL**, Stress r6) after D | **Pilz B0** | Safety (SF13) → KT04-A/B |
  | (d) | Speed ≤ 1 mph (holding) | **s30 + s22 → B0** | Safety (SF12) → KT04-A/B |

- **Why (a) runs in PLUS+1:** it needs v0, a speed curve and a decel average. The s30 only has fixed speed limits and the B0 has timers but no speed arithmetic.
  - (b), (c) and (d) stay in the Pilz safety path, so **SF13 PL c does not rely on (a)**. (a) is an earlier diagnostic layer.
  - **Gate:** (a) is armed only when PLUS+1 sees D (I15 BP < 1 bar or EMV state) **and** BRK-REL open (I17a). A PLUS+1 fault outside a stop demand cannot use (a).
- **Stress's 50 % at 6 s is changed to 75 % (false-trip check).**
  - At v0 = 7 mph, 50 % at 6 s needs ≥ 0.26 m/s² from vent confirmed. Stress's nominal 13.2 s stop is 0.237–0.267 m/s² (v6 = 49–55 % of v0) and the worst single failure 16.7 s is 0.187–0.206 m/s² (v6 = 60–64 %), so **50 % would false-trip at 7 mph on legit stops**.
  - **75 %** trips below 0.13 m/s² at 7 mph: margin **1.44×** to the worst single failure. **A2 at 0.10 m/s²** gives **1.87×**.
  - At low v0, A1 is weaker (3 mph: trips below 0.056 m/s²) and A2 governs.
  - **[E3.7j] Mass:** Stress r6 uses **≥ 81.8 t (81,777 kg)**. **Unconfirmed interim placeholder** (Stress cannot confirm the r5 basis of 78,801 kg; r5 books only the loco ~20.17 t): if the stops were at 78,801 kg, decel scales × 0.964: nominal 0.228–0.257, worst single 0.180–0.199 m/s² (stops 13.7 / 17.3 s). A1 margin 1.39×, A2 1.80×: still no false trip; 17.3 s < 25 s backstop. **Replace with Stress r6 (≥ 81.8 t, tender 8,732 kg).**
  - **Rule for Stress r6:** both thresholds ≤ **2/3 of the worst LEGIT decel** (wet, 2 crew, 2 % down). If the worst legit decel is < 0.15 m/s², A2 drops to 2/3 of it.
  - A train that accelerates on a downgrade with weak brakes gives negative decel, so A2 trips at t = 6 s.
- **Wheel slide:** the monitor uses the **unbraked, undriven pony** (96T, PLUS+1), so driven-axle slide/spin does not affect it. The pony cannot lock.
  - Plausibility: |pony − s30 Out4| > 10 % + 0.5 mph for > 1 s → use **max(pony, s30)** and alarm "SPEED SENSOR DISAGREE". That is the conservative choice, giving an earlier trip.
  - If the pony reads 0 (sensor loss) with s30 > 1 mph → use s30. If both are lost → (b) backstop.
- **Speed sources and low-speed resolution (answer to Stress):**

  | Source | Target/sensor | 1 mph | 3 mph | 7 mph | Latency at 1 / 3 mph |
  |---|---|---|---|---|---|
  | PLUS+1 pony reference (decel monitor, SF11) | **96T pony wheel, 2 Hall gear-tooth sensors in quadrature** (L4 `pony_reference`; NOT IG5594) on 2 PLUS+1 DIN/AIN/FreqIN pins (1 Hz–10 kHz, period measurement) | 21.0 Hz (21.7 worn), 47.6 ms/tooth, ~12 ms/edge | 63.1 Hz, 15.9 ms | 147 Hz | ≈ 160 / 125 ms (100 ms filter + 1 period + 10 ms loop, ASSUMED) |
  | Pilz s30 (overspeed, SF12 ≤ 1 mph gate) | **15T ring, 2 × ifm IG5594 M18** | 3.28 Hz (3.39 worn), 304 ms | 9.85 Hz, 102 ms | 23.0 Hz | s30 ≈ 1/f + 16 ms ≈ 320 / 118 ms |
  | s30 Out4 4–20 mA → PLUS+1 AI | cross-check only | | | | + AI filter |
  | MS05 I8–I11 (driven) | plausibility only (slide/spin) | | | | |

  - Speed quantization from period measurement is negligible. Tooth-spacing error (±0.5 %, ASSUMED) dominates: ≈ ±0.005 mph at 1 mph.
  - A2 resolves 0.10 m/s² over 3 s = 0.30 m/s = 0.67 mph of change, about 60× the noise.
  - **Yes, PLUS+1 can run (a).** Frequency inputs used: 4 MS05 + 2 pony = 6, within the "≤ 6 frequency inputs" condition for option B.
- **Timers (summary):** T_vent 3 s (B0); A1 6 s / 0.75 v0, A2 3 s window / 0.10 m/s² (PLUS+1); **T_backstop 25 s provisional** (B0; was 15 s); G1 3.28 Hz; accumulator hold ≥ max(30 s, T_backstop + 5 s).
- **SF table (replaces the E3.7h-7 SF12/SF13 rows):**

  | SF | Function | Triggers / action | Cat | PL r | PL achieved |
  |---|---|---|---|---|---|
  | SF12 | T04 speed gate | (d) s30 + s22 ≤ 1 mph → B0 → KT04 | 3 | **c (accepted)** | **d (kept)** |
  | SF13 | T04 backup apply | (c) vent not confirmed in 3 s, (b) backstop 25 s → B0 → KT04 → solenoid vents T04 (+ accumulator through the solenoid) | 2 | **c (accepted)** | **c** |
  | (SF13 diag.) | Decel monitor | (a) PLUS+1 → O4 drop | B (not credited) | n/a | diagnostic layer |
  | SF8 | Charge loss | as E3.7h-7 + accumulator holds the T04 released ≥ 30 s so the gate/monitor decides the apply | 3 | c | d |

- **I/O:** no new hardware I/O for (a) (it uses the O4 drop). +1 PLUS+1 AI (s30 Out4) as in E3.7h. B0 unchanged at 33/36 (only the timer changed). DM430E: new screens (counter, hold test, decel-trip event).
- **Commissioning additions:**
  - 8. Gentle stop: service brake only from 7 mph and from 3 mph at the lowest legit decel Stress gives → no DECEL trip.
  - 9. Simulated weak brakes: isolate half the coach brakes from 5 mph → A2 or A1 trips; logged DECEL.
  - 10. Backstop: inhibit (a) in test mode → T04 drops at 25 s.
  - 11. Accumulator hold test: PASS ≥ 30 s.


#### E3.7i-5 Tender TB-3.14b follow-up (same rev; backup /tmp/*_pre_E37i2)
- **Divider (COACH-24V monitor, X24T-ALM → MC024 C2-P5): CONFIRMED.**
  - C2-P5 is configured **AIN 0–5.25 V, NO pull-up/pull-down** (input load 233 kΩ). Any other range or a pull resistor changes the ratio, so the calibration must be repeated after any config change.
  - R1 56 kΩ / R2 8.2 kΩ to C1-P9 (sensor ground). Ratio loaded 0.12392, unloaded 0.12773.

    | Bus | Pin, loaded (as built) | Pin, unloaded (reference only) |
    |---|---|---|
    | 22.0 V | 2.726 V | 2.810 V |
    | 23.1 V (alarm) | **2.863 V** | 2.950 V |
    | 23.6 V (clear) | 2.925 V | 3.014 V |
    | 24.0 V | 2.974 V | 3.065 V |
    | 36 V | 4.461 V | 4.598 V |

    Tender's figures are verified: 2.863 V loaded vs 2.950 V unloaded at 23.1 V. The PLUS+1 thresholds use the loaded values.
  - **Tolerance:** 1 % resistors alone give about ±0.40 V at the bus, plus the Danfoss AIN error. The **2-point calibration at 22.0 / 24.0 V** against a reference meter (Tender maintenance sheet item 22) removes the gain and offset part. Residual ±0.15 V (ASSUMED). The calibration is mandatory at commissioning and after any MC024, divider or C2-P5 config change.
- **Shunt trip: source CONFIRMED as MC024 C2-P9.**
  - The MC024 is the only controller on the UC10 hold-up (YR20 diode-OR), so the pulse drive matches the A9h row, test 4d and Tender's diode-OR.
  - **The CLICK keeps the trip logic and the latch.** Triggers: XC-THERM, BYPASS FAIL, resistor > 2 s, drive-away. On a trip the CLICK sets **S-O4 SHORE-TRIP REQ** (24 V DO, held until manual reset), hardwired to **MC024 C1-P12** (DIN, active high, pull-down).
  - **MC024 logic:**
    - On a REQ rising edge (20 ms debounce) → C2-P9 on for 200 ms.
    - If REQ is still ON after 2 s → one repeat pulse, max 3 pulses per REQ.
    - Then the CAN fault "SHUNT-TRIP NO EFFECT" (the CLICK sees SHORE-LIVE still true).
    - No MC024-side latch: the CLICK holds the latch.
  - **C1-P12 chosen** (pure DIN). C2-P1 stays a spare DIN. MC024 inputs: **12 of 14** used.
  - **C2-P9 rating:** 3 A PWMOUT/DOUT (high-side). The load is 76 mA (67 mA coil + 9 mA in the built-in 2.7 kΩ), i.e. 2.5 % of rating. OK.
    - **Inductive load:** keep the **1N5408 across the VF4 relay coil at the relay** (A9g box), cathode to +. The MC024 output's internal clamp is then not stressed.
    - Configure C2-P9 as plain DOUT (not PWM/current control).
    - Open-load diagnostics are unreliable at 76 mA, so proof is by **test 4d** (functional trip) and the monthly shunt-trip test.
  - **[RESOLVED E3.7j-5: Tender chose (b); logic in §0.13 E3.7j-5]** **FLAG (Tender to decide):** the CLICK is not on the UC10 hold-up, so a trip raised while the CLICK is unpowered cannot reach the MC024. Options:
    - (a) accept: the CLICK runs whenever shore is live, since it is on the 24 V bus;
    - (b) wire the CLICK RUN relay contact to spare MC024 C2-P1. If RUN is lost and the MC024 reads pony speed > 0, the MC024 fires C2-P9 on its own (drive-away only).
    - Recommend (b) if a CLICK RUN output exists.
- **[SUPERSEDED by E3.7j-5: Tender TB-3.14f counter-proposal adopted; the rows below clash with the QO2L70RB and K-SH]** **Positions (X/Y/Z, tender coordinates). No MC024, F-JCC or 24 V DC strip position is defined in the plan or Tender §11.x, so these are PROPOSALS for Tender's clash check.**
  - Constraints used:
    - cabinet right wall X2820–3780, Y944–1244, Z1100–2200;
    - QO142 X2875–3250 Z1150–2115; charger X3300–3732 Z1800–2105; UC10/CP10 backplate X3380–3650 Z1150–1350 (Y1120–1124);
    - SENS keep-out from Z1398; K-BH/K-CH backplate X3646–3766 Z1600–1730 (Y1141–1144);
    - X24T-ALM rail X3651–3709 Z1780–1860; lamp keep-out X3680–3720 Z1880–1920;
    - DIN reserve / TB-BR X3710–3775 Y980–1105 Z1170–1290; freed float-charger zone X3712–3772 Y980–1040 Z1360–1450.

    | Item | Proposed envelope [X, Y, Z] mm | Notes |
    |---|---|---|
    | **MC024-110** (body 158.2 × 97 × 35 + mated DTM 12-pin plugs + bend ≈ 80 mm) | **PROPOSED [3738–3775, 1050–1230, 1300–1470]**, on the inside face of the aft end wall (2 mm Al plate, 4 × M5), long axis along Y, connectors facing −Y | Clear of TB-BR (Z ≤ 1290) by 10, contactor backplate (Z1600) by 130, door (Y1244) by 14. Overlaps the freed float-charger zone, which is OK only if that zone is truly empty. Leave ≥ 80 mm for unplugging. |
    | **F-JCC** (J-CC feed fuse, 5 A T, fuse terminal) | **PROPOSED [3738–3775, 1060–1080, 1500–1580]**: first position on the 24 V DC strip rail | The load side feeds J-CC and the 0.5 mm² tap to X24T-ALM:1, ~0.5 m. |
    | **24 V DC terminal strip X24T** (+24 / 0 V distribution, ~12 × 5.2 mm feed-through + end stops ≈ 110 mm) | **PROPOSED [3738–3775, 1060–1200, 1500–1580]**: horizontal TS35 rail along Y at Z1540 on the same end-wall plate | 20 to the contactor backplate (Z1600) and 30 above the MC024 envelope. Short runs to the MC024 C1-P1/P2 (~0.3 m) and to X24T-ALM (~0.5 m). |
  - If the aft end wall is not free: the fallback is the MC024 outside the cabinet on the deck-side frame (IP67, DTM sealed) near the pull box [3700–3770, 860–940, 800–880], with F-JCC and X24T on a rail at Z1500–1580 on the end wall. Tender to choose.
  - Run lengths in §0.12.5 / E3.7h-5 stay ASSUMED until Tender books positions.

### 0.13 E3.7h: Grokky rulings on E3.7g, Tender MC024 I/O schedule, owner cost rule (28 Oct 2026). WINS over E3.7g and older text where they differ

Calc block `E37h` (and the updated `E37g` trainline) in `calc.py` / `calc_out.json`. ASSUMED values are marked. No prices.

**E3.7h-1 Coach PS-BR fuse: 0.8 A T, Littelfuse 0477.800MXP** (Grokky; replaces 0477.500MXP)
- **Fuse data (datasheet):** 5×20 ceramic, time-lag, 500 VAC / **400 VDC**, 1500 A at 400 VDC, I²t 0.909 A²s, cold resistance 0.430 Ω (× 1.10 self-heat ASSUMED).
- **Holder:** Phoenix UT 4-HESI (5X20), unchanged.
- **Load:** 0.168 A (21 %).
- **Far coach (design case: 23.6 V battery, 2.84 A, 60 °C):**
  - **21.85 V hot / 22.21 V cold** (was 21.69 / 22.05).
  - **One parallel pin open: 21.75 V hot: PASS** (was 21.59, fail).
  - Tender-to-far drop 1.252 V; total drop 1.751 V.
- **Protection check downstream of the 0.8 A fuse: PASS.**
  | Item | Conductor | Rating |
  |---|---|---|
  | PN7594 cordsets, Murrelektronik 7000-12221-634xxxx (4 / 7.5 / 10 / 15 m) | 4 × 0.34 mm² (22 AWG) PUR | 4 A per contact; cable 4.8 A max (Murrelektronik data) |
  | PN7594 supply pins 1/3 | M12 A-coded | 4 A; switch draws < 35 mA |
  | 2966265 coil A1/A2 + the PN7594 OUT lead, coach JB | **0.5 mm² minimum with ferrules** (now stated on the drawing) | ~3 A in an enclosure (ASSUMED derated) |
  | UT 4-HESI → relay / M12 terminals | 0.5 mm² minimum | as above |
  | UT 4-HESI holder | – | 6.3 A class |
  - **Smallest conductor:** 0.34 mm² in the moulded M12 cordsets. Ampacity 4.8 A = 6 × the fuse rating.
  - **Fault current at the far cord end:** ≈ 8.3 A ≈ 10 × In (bounding).
    - The time-lag fuse clears in ≈ 0.1–0.3 s (ASSUMED from IEC 60127-2 sheet 5).
    - The cable's I²t withstand of ~1500 A²s (k = 115) is far above the fuse let-through.
  - **Inrush:** 4 × PN7594 ≈ 0.02 A²s (ASSUMED) against 0.909 A²s melting, about 45× margin.
  - **FLAG (Coach):** coach JB internal wire size is ASSUMED. Coach must confirm ≥ 0.5 mm²; nothing smaller is allowed on this branch.

**E3.7h-2 Controller: PENDING LOCO** (both options documented in E3.7g-C1)
- **Preferred: MC088-015 (P/N 10105470) + IX024-010.** Conditions: Loco confirms stand space for 284 × 106 mm and ≤ 6 frequency inputs.
- **Otherwise option A:** MC050-155 + 2 × IOX024-120 (P/N 11130952) + IX024-010.
- **Cost comparison (no prices; Source/owner to price):**
  | | B: MC088-015 + IX024 | A: MC050-155 + 2 × IOX024-120 + IX024 |
  |---|---|---|
  | Loco PLUS+1 boxes | **2** | 4 |
  | Mating kits | DRC26-50 + DRC26-38 + 2 DTM12 bags | MC050-155 set (E1) + 6 DTM12 bags |
  | Mounts | stand + pad (1 module) | stand + cab wall + pad (2 stacked) |
  | Fused 24 V feeds / CAN nodes to commission | 2 / 2 | 4 / 4 |
  | Extra field harness | W-HM1c 12 × 16 AWG ≈ 7.5 m home-run (O3, O9–O13 + returns) | 2 IOX DTM harnesses + 2 CAN drops/stubs + power feeds |
  | Crimped pins (ASSUMED estimate) | ≈ 75 | ≈ 75 |
  | Wiring labour | one stand harness + 1 long pull | 3 local harnesses, 2 extra nodes to set up/terminate |
  | Software | one application | MC050 application + 2 expansion modules |
  | Spares to stock | 1 controller + IX024 | MC050 + IOX + IX024 |
- **Likely cheaper overall: B.**
  - One controller replaces three modules: fewer connector kits, mounts, fuses and CAN nodes.
  - The added cost is about 7.5 m of multicore and one pull.
- **Caveats:**
  - MC088-015 unit cost and lead time against MC050-155 + 2 IOX (Source).
  - The MC088 is the older DSP platform: Loco to confirm the software port.

**E3.7h-3 ACCEPTED (Grokky):** trainline option B (E3.7g-A3/A4) and the tender alarm at **23.1 V falling / 23.6 V rising, 10 s**.
- 23.1 V sits above the computed minimum of 22.9 V with the 0.8 A fuse, so it is kept as accepted.

**E3.7h-4 SF7**
- **Accepted in principle:** orifice route to swash neutral in ≥ 2.0 s on charge loss. Pending Loco and a **Danfoss neutral-return statement** (H1P EDC with orifices: time to neutral at loss of charge), which is added to the owner vendor batch.
- **MS05 fast-shift fallback is STRUCK.** It conflicts with O3: de-energized = 468 cc (large) is the fail-safe state, so a fast shift would need O3 energized at the moment of charge loss.

**E3.7h-5 Tender: KECU/KECU-S ADOPTED; tender MC024-110 I/O schedule**
- **Tender adopted KECU** (Finder 40.61.9.024.0000) **and KECU-S** (Finder 34.51) per E3.7g-D2.
- **Owner/vendor batch:** the AIE ECU fuse size, and the CX stop-input polarity/current.
- **No MC024 I/O table existed; this one is ours.** MC024-110: 14 inputs, 4 outputs, 2 × DTM 12-pin (Danfoss AI00000011).
- Signals come from the §6 I/O list (I12, I13, I14, I22, I27, I28, I30) and the §0.10 shunt row.

  | Pin | Type | Signal | Notes |
  |---|---|---|---|
  | C1-P1 | Power − | 0 V | |
  | C1-P2 | Power + | +24 V (main bus via YR20 diode-OR, §0.12.5) | |
  | C1-P3 / C1-P4 | CAN+ / CAN− | CAN1 (120 Ω end at this node) | |
  | C1-P5 | AIN / CAN shield | **spare, 0–5.25 V** | Shields are bonded at the loco only (§0.3) |
  | C1-P6 | DIN | I14a hydraulic reservoir level low | |
  | C1-P7 | DIN | I14b return-filter ΔP | |
  | C1-P8 | 5 V sensor + | not used | 4–20 mA senders are 24 V loop-powered |
  | C1-P9 | Sensor ground | **analog reference for the C2-P5 divider** | |
  | C1-P10 | DIN | I27 oil-cooler temperature switch (NC) | |
  | C1-P11 | DIN | I30 DECO-ANIM-EN request (from staging PLC DO) | |
  | **C1-P12** | DIN | **[E3.7i-5] SHORE-TRIP REQ** from CLICK DO S-O4 (24 V sourcing, active high, pull-down) → fire C2-P9 | |
  | **C2-P1** | DIN | **[E3.7j-5] CLICK-RUN watchdog** from CLICK DO S-O5 (24 V, active high, pull-down). Low > 0.5 s while MOVING → C2-P9 shunt pulse (§0.13 E3.7j-5) | |
  | C2-P2 | DIN/AIN/FreqIN | I12a pump pressure A, 4–20 mA → 250 Ω → 1–5 V | |
  | C2-P3 | DIN/AIN/FreqIN | I12b pump pressure B, same | |
  | C2-P4 | DIN/AIN/FreqIN | I13 charge pressure, same | |
  | **C2-P5** | DIN/AIN/FreqIN | **NEW: COACH-24V monitor**, divider, AIN 0–5.25 V range | |
  | C2-P6 | DIN/AIN/FreqIN | **spare** | |
  | C2-P7 | AIN/Temp/Rheo | I22 fuel level (rheostat sender; 250 Ω shunt if 4–20 mA) | |
  | C2-P8 | AIN/Temp/Rheo | I28 hydraulic oil temperature (NTC on Temp, or 4–20 mA via 250 Ω) | |
  | C2-P9 | PWMOUT/DOUT | Shore shunt-trip relay drive, 200 ms pulse, ~76 mA (§0.10 A9g row) | **Confirmed E3.7i-5** |
  | **C2-P10** | PWMOUT/DOUT | **NEW: amber "COACH 24V LOW" lamp, ~15 mA** | |
  | C2-P11 / C2-P12 | PWMOUT/DOUT | **spare** | |

  - **Totals:** inputs 11 of 14 used (spare: C1-P5, C1-P12, C2-P1, C2-P6). Outputs 2 of 4 used. **[E3.7i-5] Now 12 of 14 (spare C1-P5, C2-P1, C2-P6).** **[E3.7j-5] Now 13 of 14 (spare C1-P5 AIN/CAN shield, C2-P6).**
  - **[RESOLVED E3.7i-5: MC024 C2-P9 drives; CLICK keeps logic/latch]** ~~FLAG: §0.10 says "Tender PLC DO" for the shunt pulse, but the A9h row says "MC024 DO". This schedule puts it on the MC024. If Tender prefers the CLICK PLC, C2-P9 becomes spare.~~
- **Divider:**
  - **R1 56 kΩ** (bus side), **R2 8.2 kΩ** (to C1-P9). Both 1 % metal film, ≥ 0.6 W.
  - Mounting: catalogue DIN component carriers, the same type as LR-1…6.
  - Input set to **AIN 0–5.25 V, no pull-up/down** (233 kΩ).
  - Ratio 0.1239 (loaded by 233 kΩ; unloaded 0.12773 → 23.1 V reads 2.950 V) [E3.7i-5]: **23.1 V → 2.863 V; 23.6 V → 2.925 V; 30 V → 3.718 V; 36 V → 4.461 V.**
  - Draws 0.47 mA at 30 V. R1 dissipates 18 mW.
  - **Accuracy:** Danfoss worst case is 120 mV at the pin over −40…70 °C, i.e. ±0.97 V at the bus. (The direct 0–36 V range is worse, ±1.1 V.)
    - **2-point calibration at commissioning** (22.0 / 24.0 V against a reference meter) is expected to give ±0.15 V (ASSUMED).
    - Advisory alarm only.
  - **Diagnostics:**
    - Reading < 1.0 V (open R1 or lead) → "COACH 24V SENSE FAULT" plus the lamp.
    - Reading > 4.6 V (open R2) → the same fault, since a valid bus cannot exceed 4.46 V.
- **Tender-side terminals:** a new terminal group **X24T-ALM** on the tender 24 V DC terminal strip, beside the J-CC feed fuse F-JCC (5 A T):
  | Terminal | Connection |
  |---|---|
  | :1 | Tap from the **load side of F-JCC** (0.5 mm²) |
  | :2 | R1 out / R2 top → MC024 **C2-P5** (DTM contact 0462-201-20141 in the spare C2 cavity, 20 AWG) |
  | :3 | R2 bottom → MC024 **C1-P9** |
  | :4 | Shield / spare |
  - The tap needs no own fuse: it is 0.5 mm² behind the 5 A fuse with a 56 kΩ series resistor.
- **Amber lamp:**
  - **Parts:** **Eaton M22-L-Y** (flush yellow lens, IP66/IP67/IP69K front) **+ M22-A** front fixing adapter **+ M22-LED-W** (white LED element, 12–30 V AC/DC, ~15 mA; Eaton's standard combination for coloured lenses). Same RMQ-Titan family as the M22 E-stops.
  - **Location:** the tender DC/PLC panel door aft of X2800 (right side), at walkway eye height. Legend plate "COACH 24V LOW".
  - **Cutout:** Ø22.3 mm (+0.4/−0), standard 22.5 mm series; panel 1–6 mm.
  - **Depth behind the door:** about 45 mm for the M22-A + LED element (Eaton overall 56.4 mm including the bezel). **Allow 70 mm clear** for screw terminals and wire bend; verify from the Eaton drawing.
  - **Wiring:** C2-P10 → lamp X1; X2 → 0 V.
  - The PLUS+1 DOUT cannot detect an open load below 0.5 A, so the lamp is **tested at power-up** (2 s on).
- **J-LT1/J-LT2:** no change. The cab display text comes over CAN1.

**E3.7h-6 Owner cost rule (via Grokky):** catalogue, in-stock, standard enclosures/harnesses/connectors; fewest-box controller if cheaper. Custom only where nothing standard works.
- **(a) Custom / fabricated / non-catalogue electrical items:**
  | # | Item | Standard alternative or why custom |
  |---|---|---|
  | 1 | J-CC / J-LT1 Han-Modular jumper cords | Built only from catalogue Harting hoods, frames, modules, crimps and cord. No catalogue jumper with this module mix exists. **Source to ask Harting for factory-assembled cords** (a standard service) as the first option. |
  | 2 | Pin-6 shop test plug | Catalogue Han parts + catalogue Eaton M22-PVT45P/K01 in an **M22-IY1 surface enclosure** (pendant). Custom because no standard part can stop the engine with J-LT1 parked without defeating the loop. |
  | 3 | EOT marker plug (LED markers on a J-CC parking plug) | No catalogue end-of-train plug for this connector. Built from the catalogue Han parking housing + 24 V LED markers. |
  | 4 | Divider R1/R2 and LR-1…6 resistors | Catalogue resistors in catalogue DIN component carriers. A catalogue alternative (signal transducer, e.g. Phoenix MINI MCR class) exists but is a larger part for an advisory signal: keep resistors. |
  | 5 | Pad IOP-1, IP-1 plate, pad-edge bracket (Loco) | No catalogue mount fits the HM-1 carrier. Keep the flat plate; use **catalogue P-clips / cable-tie mounts / strain-relief plate** on it. |
  | 6 | Saddle hangers (Tender/Coach) | Need ≥ 300 N breakaway; no catalogue hanger known. Keep; Source to check catalogue breakaway cord supports first. |
  | 7 | Overspeed tone ring + sensor brackets (F3) | Axle-specific; no catalogue part. |
  | 8 | RFID reader bracket (G6) | Truck-specific; no catalogue part. |
  | 9 | A9c transformer inrush box | Catalogue parts in a catalogue Fibox box. No catalogue 240 V / 50 A transformer inrush limiter known; **Source to check** before building. |
  | 10 | JB-HM1 drilling (glands/receptacles) | Normal panel work on a catalogue Hammond box. **Changed:** one larger catalogue Hammond 1554 size instead of a 2nd box (E3.7g-C5), if Loco has space. |
  | 11 | Field-terminated multicores (W-HM1a/b/c, SS-2, WET, KECU loop, coach through-run) | Standard cable, field-terminated. Moulded cordsets are not practical for multi-device runs. |
  | 12 | DTM harness JB-HM1 → IX024 (~0.5 m) | ~~catalogue moulded DTM06-12S cordset~~ **[E3.7j-6] none exists (Source 3.26) → Danfoss bag 10100945/10102023 + made harness (row 14).** |
  | 13 | Y-BYP / Y-T04 coil leads | ~~catalogue moulded DT06-2S cordsets~~ **[E3.7j-6] none exists → made leads (row 14).** |
  | **14 [E3.7j-6]** | **Made DTM/DT harnesses: JB-HM1 → IX024 (Danfoss bag 10100945 20–24 AWG / 10102023 16–20 AWG) and Y-BYP / Y-T04 coil leads (DEUTSCH DT06-2S + W2S + size-16 contacts)** | **Justified custom:** Source 3.26 found no catalogue moulded DTM12 / DT06-2S cordset (custom overmould only, 20–40 business days). All parts are catalogue; only the assembly is made. |
- **(b) Preferences applied:**
  - SAND-LOW 1–4 via a catalogue 4-port passive M12 distributor with moulded cordsets. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - CPS / BYP / T04-PS on catalogue M12 front-mount receptacles.
  - Tender relay box is a **catalogue Hammond 1554 or Fibox size near 150 × 120 × 100** with the maker's DIN-rail kit. Source to pick an in-stock size.
  - Han DD / Han-Modular are standard modules only.
- **(c) Controller:** see E3.7h-2. **B is likely cheaper overall; PENDING LOCO.** **[E3.7j-6] MC088-015 stock not shown (Source 3.26) → risk to B; fallback A (2 × IOX024-120 11130952, in stock).**
- **(d) Lead time / stock (Source to confirm stock):**
  - Eaton complete unit M22-L-Y-W was backordered at one distributor → order the **modular M22-L-Y + M22-A + M22-LED-W** (widely stocked).
  - 0477.800MXP: factory lead 15 weeks, but distributor stock was seen → buy from stock, 8 pieces.
  - **FLAG (likely long lead):**
    - Danfoss MC088-015 / IOX024-120 / IX024-010.
    - TWK heated NBN-G/S3 (heated variant).
    - PowerTech PTI-38.
    - ASCO 185SE.
    - Pilz PNOZ m EF 16DI.
  - No obvious in-stock equivalent swap for these without re-design; Source to report stock before ordering.

**E3.7h-7 T04 (MS05 spring brake) = PARKING/HOLDING ONLY (Grokky 12:45; rated for only 10 in-motion applies). WINS over every older "charge loss / E-stop / SF7 → O4 drop (T04 applies)" line.**
- **New stop philosophy.** E-stop, safety-loop break, overspeed (s30), uncoupling (DBK-C), SF7 and SF8 charge loss now do two things only:
  1. **Vent the brake pipe:** drop the EMV (K1/K2, B0 safe output), plus O13 penalty as a functional duplicate.
  2. **Pump to neutral:** the traction permit removes the EDC supply; SF7 also floats.
  - **105-T04-SOL stays energized** until the speed gate below lets it drop.
- **The T04 drops (applies) only when one of these is true** (B0 logic, PNOZmulti Configurator timers; the demand D is latched until a standstill reset):
  - **(G1) Speed ≤ 1 mph:** safe output Ext.1 of the existing PNOZ s30 750330 via a catalogue **PNOZ s22 contact expansion** (Pilz; 2 relay functions to PL e). Uses the same 2 × IG5594 sensors and 15-tooth ring, so **no new sensors**.
    - Standstill/low-speed limit **3.28 Hz** = 15 × 0.44704 / (π × 0.650). Set with the NEW wheel Ø650, so with a worn Ø630 wheel it trips at 0.97 mph (conservative).
    - s30 reaction ≈ 1/f + 16 ms ≈ 0.32 s.
  - **(G2) Timeout ~~T_max = 15 s~~ [E3.7i] T_backstop 25 s provisional (B0) + PLUS+1 decel monitor primary** after D. Basis: a 7 mph stop at an assumed 0.6 m/s² takes 5.2 s, + 2 s BP propagation = 7.2 s, ×1.5 → 15 s. **Stress to confirm** against the worst downgrade stop time.
  - **(G3) BP-vent failure:** after D, the BRK-REL loop (Ch1/Ch2, already in B0; opens when every coach PS-BR and the EOT SUCO see the vent) is not open within **T_vent = 3 s** (ASSUMED; set ≥ 2 × the measured value at commissioning, max 5 s) → T04 drops immediately.
    - This is the backup, and it **overrides G1** (stopping beats brake wear).
    - Uncoupled loco: the loop is open by definition. PLUS+1 I15 BP < 1 bar within 5 s is the diagnostic, not safety, proof (FLAG Loco).
  - **(G4)** Normal park: the driver PARK request with G1 true; B0 fault or loss of 24 V (fail-safe apply, unavoidable).
- **Wiring change (W-HM1b unchanged):**
  - **O4 (PLUS+1 functional release) → KT04-A NO 13-14 → Y-T04+; Y-T04− → KT04-B NO 23-24 → 0 V.**
  - **KT04-A/B** = Finder 7S.23.9.024.0210 force-guided (catalogue, same as KCP/KES), coils on a **B0 safe semiconductor output pair** (ASSUMED free, since §0.13 counts 0 of 4 used by E3.7; Loco to confirm the B0 output map; else a catalogue PNOZ m EF output expansion).
  - KT04-A/B NC 31-32 in series → B0 EDM input.
  - **Removed from the O4 leads:** the B0 traction-permit contact and **KCP-A/B NO-2** (KCP NO-1 still breaks Y-BYP and CHG-OK still goes to B0). KCP NO-2 is now spare.
  - **Startup release lockout kept:** B0 energizes KT04 only with CHG-OK Ch1/Ch2 made for ≥ 2 s (20.5 bar rising) **and** G1 standstill.
  - Traction enable still waits for T04-line ≥ 15 bar (2-ch) + 2 s.
- **B0 I/O:** +2 inputs (s22 Ext.1 Ch1/Ch2, test pulses T0/T1) + 1 (KT04 EDM) → **33/36** (was 30/36). +2 safe outputs (KT04-A/B).
- **PLUS+1 I/O:** +1 AI for s30 Out4 4–20 mA speed (via 250 Ω, on a spare IX024 universal input, B, or IOX, A) as the counter's cross-check speed. MS05 speed I8–I11 is the primary.
- **HYDRAULIC FLAG (Loco/Grokky): charge loss applies the T04 by itself.**
  - The T04 release pressure comes from charge via the 4th dry-break line and the 20 bar reducer (nominal 24, min 21; full release 15 bar). On charge loss the release line falls and the T04 applies (≈1.0 s delay, 3.0 s rise through the choke) **whatever the solenoid does**, so an in-motion apply on charge loss **cannot be prevented electrically**.
  - **H-a (recommended; [E3.7i] ADOPTED, hold ≥ 30 s, accumulator on the T04 side):** a catalogue check valve + a small diaphragm accumulator (e.g. HYDAC SBO class) + a bleed/isolation block and gauge port, **between the reducer and 105-T04-SOL**.
    - Size it for ≥ 15 bar after T_max plus solenoid/piston leakage (Loco to size from the T04 release volume).
    - The solenoid still vents the T04 when de-energized, so G1–G4 all still work. The old "check-valve trap" problem is gone because KT04/B0 now decide the drop.
  - **H-b:** accept the charge-loss in-motion apply and count it (no hardware).
  - **H-c:** an independent electric release pump (more parts; not preferred).
  - 105-T04-PS (17 bar falling) still vents the BP when the release pressure is lost; this is consistent with the new philosophy.
- **In-motion apply counter (PLUS+1 loco controller + DM430E):**
  - Event = T04 release lost (I25 falling or T04-line 2-ch < 15 bar) **while speed > 1 mph** (I8–I11; s30 Out4 cross-check).
  - **Log (non-volatile):** UTC time, speed at apply, peak speed, time to standstill, counter value, and cause: ESTOP / LOOP / OVERSPEED / UNCOUPLE / CHG / SF7 / VENTFAIL / TMAX / O4-FUNCTIONAL / POWERLOSS / UNKNOWN.
  - Power loss: speed is written to FRAM every 100 ms; at power-up, no clean shutdown and last speed > 1 mph → POWERLOSS event.
  - **Proposed thresholds (Grokky to set):**
    - **[E3.7i: superseded by 3/6/8]** ≥ 5: amber DM430E "T04 IN-MOTION APPLIES n/10 – INSPECT AT END OF DAY".
    - **≥ 8:** red "INSPECT T04 BEFORE NEXT RUN", maintenance acknowledgement required.
    - **≥ 10:** **lockout**: PLUS+1 refuses the traction-enable request until a Poclain-procedure inspection or replacement and a password reset in the service tool.
    - A stricter alternative is 3 / 6 / 8 if uncounted applies are a concern.
- **SF table after the change (PL r per PE; ASSUMED where marked):**
  | SF | Function | Action now | Cat | PL r | PL achieved |
  |---|---|---|---|---|---|
  | SF-ES | E-stop / loop / overspeed / uncouple | EMV vents BP + traction permit off (EDC neutral). **No direct T04 drop** | 3 (B0 + K1/K2 + EMV) | d | **d** (unchanged) |
  | SF7 | Float on stall / charge loss / engine stop / emergency | Bypass float + EDC neutral (orifice ≥ 2 s) + **BP vent (EMV via B0) + O13**. ~~O4 drop~~ | 3 + Cat 2 valve | d | **d** |
  | SF8 | Charge loss / engine off | KCP-A/B → CHG-OK → B0 → EMV vent + traction permit off; KCP NO-1 opens Y-BYP. ~~KCP NO-2 cuts T04~~. Startup release lockout kept via KT04 | 3 | c | **d** (hydraulic self-apply: see FLAG) |
  | **SF12 (NEW)** | T04 speed gate (no electrical T04 drop above 1 mph except G2/G3) | s30 + s22 Ext.1 → B0 → KT04-A/B | 3 (s30/s22 Cat 4 PL e; B0 PL e; KT04 force-guided with EDM) | c (equipment damage, ASSUMED) | **d** |
  | **SF13 (NEW)** | T04 backup apply on BP-vent failure or T_max | B0 timer + BRK-REL loop → KT04-A/B drop → 105-T04-SOL vents | 2 (two series contacts, but one 3/2 valve proved at every park by the T04-line 2-ch switch) | c (backup to SF-ES d, ASSUMED) | **c** |
- **Commissioning tests (replace §0.13.3 SF8 tests):**
  1. E-stop at ~5 mph: the BP vents and BRK-REL opens < T_vent; **the T04 stays released until s22 Ext.1 (≤ 1 mph)**, then applies; the counter does not increment.
  2. BP-vent failure: isolate the EMV exhaust (test cock) and E-stop at ~3 mph → T04 drops at T_vent; counter +1, cause VENTFAIL.
  3. T_max: hold the s22 input high by simulation (B0 test mode) → T04 drops at T_max.
  4. Start-up: T04 stays applied until CHG-OK ≥ 20.5 bar + 2 s.
  5. Unplug CPS-B with charge OK → CHG FAULT, BP vents, T04 applies only at ≤ 1 mph.
  6. Stop the engine at standstill → T04 applies. With H-a, check the accumulator hold time ≥ T_max with O4 on, then de-energize and the T04 applies ≤ 4 s.
  7. Weld test: jumper KT04-A 13-14 → B0 EDM fault, traction refused.

**E3.7h-8 Danfoss status (checked 28 Oct 2026, PowerSource + distributors):**
- **IOX024-120 = 11130952 is the current Danfoss part.** Its PowerSource page is live with no discontinued or successor notice. Danfoss's "service only" archive does not list it. HydraSpecma/Holstein list 11130952 as current.
  - The reseller line Source saw ("Danfoss Controller IOC I8 O8(24A) … IOX024120 … replaces original part 11130952", Blueperry) describes **the same IOX024-120 (8 in / 8 out / 24 A)**. It is a reseller cross-reference, not a new Danfoss P/N. **No change.** Source to send the reseller's P/N if it differs.
- **MC088-015 = 10105470: active** (PowerSource page live, no notice). Do not confuse it with the Flodraulic variant 11104472 (discontinued).
- **IX024-010 = 10100998: active** (PowerSource page live; datasheet AI00000010 = 18 inputs incl. 7 DIN/AIN/FreqIN; mating bags 10102023 / 10100945).

**E3.7h-9 Tender TB-3.14 (KECU socket; lamp/rail reserved):**
- **Pins (FIRM):** COACH-24V AI = **MC024 C2-P5** (AIN 0–5.25 V), reference **C1-P9**. Amber lamp DO = **MC024 C2-P10**.
- **Locations (Tender):**
  - Lamp: 22 mm, RH cabinet door at **X3700 Z1900**.
  - Divider/terminal rail **X24T-ALM** at **X3651–3709 Z1780–1860**. The X24T-ALM:1 tap is a 0.5 mm² lead from the F-JCC load side to this rail (no own fuse; 56 kΩ series).
  - This **supersedes** "beside F-JCC" and "door aft of X2800" in E3.7h-5.
- **KECU socket: Tender's paralleling IS the Finder-documented route.**
  - The 40.61 is 1 CO (11/12/14), but on all 95-series DIN sockets (95.05, 95.55, 95.P5, 95.85.3, 95.95.3) the socket rating is **10 A per terminal**. Finder's footnote, for 40.61: **"For currents > 10 A, contact terminals must be connected in parallel (21 with 11, 24 with 14, 22 with 12)"** (Finder S40 datasheet, 95-series pages). The socket's 21/24/22 terminals are wired to the 40.61's doubled contact pins.
  - **No 95-series socket is rated 16 A per terminal**, and the 40.52 (8 A/pole) does not help. So **keep the 95.95.3 and parallel 11//21 and 14//24** when the ECU fuse is > 10 A.
  - **40.61 contact:** 16 A, DC1 breaking 16 A at 30 V.
  - **ERROR FIX: the 99.02.3.000.00 module does NOT fit the 95.95.3.** The 95.95.3 takes **99.80** modules → **99.80.3.000.00** (diode) or **99.80.9.024.99** (LED + diode, 6–24 V DC).
  - **Final:** **KECU = 40.61.9.024.0000 + 95.95.3 + 99.80.3.000.00** (095.91.3 clip, supplied with SPA packaging).
  - **Fuse rule:**
    - **≤ 10 A:** single terminals.
    - **10 < fuse ≤ 15 A:** parallel 11//21 and 14//24 with equal-length 1.5 mm² links.
    - **> 15 A:** ISO 280 ≥ 30 A swap (unchanged).
  - Check the total-socket-current/ambient curve (L95) at the cabinet temperature.
  - **KECU-S = 34.51.7.024.0010 + 93.01.7.024** **[E3.7j-6: no suffix, Source 3.26 confirmed]**.

**E3.7h-10 Source CS-38: sense the drive sprocket teeth instead of the pony tone ring. VERDICT: REJECTED for the s30 overspeed and the T04 speed gate. Keep PZ-2a (cost route MF-29: stock 3/4 in plate profile). Nothing rescaled.**
- **Data (Loco L4 `drive_L4.json`, Source CS-10/11/38):**
  - 45T ANSI 120-2 split rim ring on the **DRIVEN axle**: pitch 38.1, PD 546.2, OD 569, root ≈ 524.0, tooth height ≈ 22.5 mm, pitch at OD 39.7 mm.
  - Ferrous: steel ring, 4140 hub; flame/induction-hardened teeth optional.
  - Inside the **oil-bath chain case on the SPRUNG motor bracket**; the axle has ±25 mm primary travel (stops ±22) and ±1 mm lateral float.
  - Drivers Ø1450 new / Ø1430 condemning.
- **Numbers:**
  - 9.879 pulses/m (new) / 10.017 (worn).
  - **1 mph:** 4.42–4.48 Hz, tooth period **223–226 ms** (pony 15T: 3.28 Hz / 304 ms).
  - **7 mph:** 30.9–31.4 Hz; s30 latency ≈ 48 ms. Set for Ø1450 → 6.90 mph at Ø1430 (safe side).
  - **Resolution and latency PASS** (≤ 300 ms; marginal vs a 200 ms target).
- **FAILS:**
  1. **Not an independent reference.** The s30 ring is on the UNBRAKED, UNDRIVEN pony on purpose (L4 `pony_reference`: "PNOZ s30 overspeed stays INDEPENDENT").
     - A driven/braked axle **slides** under emergency air braking (reads ≈ 0) and **spins** under traction (reads high).
     - A slide during an emergency stop would make the SF12 gate read "≤ 1 mph" at speed and **apply the T04 in motion**, which is exactly what E3.7h-7 must prevent.
     - It would also hide an overspeed during a downgrade slide. Slip error is unbounded, so overspeed accuracy cannot be stated.
  2. **Mounting.** The sensor must be unsprung to hold a 2–3 mm gap, but the 45T sits inside the sprung oil-bath case; the only unsprung parts inside are the axle and hub. A case-mounted sensor sees ±25 mm gap change. No catalogue mount exists, so this would be new custom work, contrary to the cost rule.
  3. **Target quality.**
     - ANSI teeth taper to a narrow tip, so radial sensing at the OD gives a narrow, gap-sensitive target for an M18 face (needs ≈ ≥ 18 mm flat).
     - Axial sensing of the tooth flank only works in the free arc (≈ 128°, ~14 teeth), where chain sidebars at the tangent points can give false pulses.
     - The 2 split joints add pitch jitter.
  4. **SF11 85 mm / 4-tooth rule.** That rule is on the 96T PLUS+1 pony wheel (21.3 mm/tooth); it is NOT affected by CS-38. If anyone also proposed replacing the 96T wheel with the 45T: 101.2 mm/tooth at the rail; 4 teeth = 405 mm (FAIL); quadrature 25.3 mm/edge → 3 edges = 76 mm would be the only way to stay ≤ 85 mm, and fails 1–2 anyway.
- **2-channel diversity** would be geometrically possible (two sensors n + ¼ pitch apart in the free arc, ¼ pitch ≈ 9.9 mm at OD), but it does not cure the common cause (axle slide/spin).
- **Kept:** PZ-2a 15T on the pony (3.284 Hz at 1 mph, 22.98 Hz at 7 mph); PLUS+1 96T pony wheel; SF11 85 mm.
  - Cost: make PZ-2a from stock 3/4 in plate profile (Source MF-29), not Ø200 bar.
  - The driven axle stays a PLUS+1 plausibility channel only (already: MS05 I8–I11).

### 0.13 E3.7g: coach 24 V trainline (option B + alarm), Stress round 5, Loco AIR-11 / E3.7f answers, Tender reply, Source 3.20 (28 Oct 2026). WINS over E3.7f and older text where they differ

Calc block `E37g` in `calc.py` / `calc_out.json`. ASSUMED values are marked. No prices.

**Part A: Coach 24 V trainline (Grokky option B, no per-coach DC-DC)**

**E3.7g-A1 Design case**
- **Battery:** 2 × Lifeline GPL-27T AGM in series (loco BT-1), with no charger and no genset.
- **Design end-of-discharge 23.6 V (11.8 V per block):** Lifeline's recommended 50 % DoD limit, under the battery-only bus load (~29.5 A, about C/3.4), at −10 °C.
  - Lifeline gives 11.83 V (1 h rate) to 12.11 V (8 h rate) per block at 50 % DoD and 25 °C, so about 11.95 V at C/3.4.
  - Cold derate −0.15 V per block (ASSUMED).
- **Why not the 10.5 V/block (21.0 V) absolute endpoint:** no conductor can give 21.6 V at the far coach from 21.0 V. The tender LV alarm (A5) marks the 23.6 V-equivalent point instead.
- **Design current:** 2.27 A × 1.25 = **2.84 A** (4 coach boxes + EOT), 0.71 A per coach.
- **Far load:** the C4 PS-BR-B PN7594 at the end of its 15 m M12 cord must see **≥ 21.6 V**.
- **Cordsets:** the 6 × 4 m, 6 × 10 m and 2 × 7.5 m cords and the other 15 m cords each feed a nearer switch (≤ 44 mA). They are not in series with the far switch. The far switch's 15 m cord is included.

**E3.7g-A2 Conductor resistance** (mΩ/m; Cu α = 0.00393)
- **Hot (60 °C) is used for the drop:** sun-loaded jumpers and raceways, heated coach interiors and the tender cabinet.
- Hot wire with a cold battery is a bounding envelope. Self-heating is negligible at < 1 A per core.
  | Size | 20 °C | −10 °C | 60 °C |
  |---|---|---|---|
  | 18AWG | 21.4 | 18.88 | 24.76 |
  | 1.0 | 19.5 | 17.2 | 22.57 |
  | 2.5 | 7.98 | 7.04 | 9.23 |
  | 4 | 4.95 | 4.37 | 5.73 |
  | 6 | 3.3 | 2.91 | 3.82 |
  | 0.34 | 57.0 | 50.28 | 65.96 |
  | 4AWG | 0.83 | 0.73 | 0.96 |
- **Contacts and fuses:**
  - Han DD ≤ 3 mΩ per mated pair (Harting).
  - Terminal joint 0.5 mΩ, M12 pair 5 mΩ (both ASSUMED).
  - Tender 5 A fuse + holder 30 mΩ (ASSUMED).
  - ~~**C4 0.5 A T: Littelfuse 0477.500MXP, 1.056 Ω cold (datasheet) × 1.15 = 1.21 Ω** [Source 3.20]. The earlier 0.35 Ω was optimistic.~~ **[E3.7h] C4 0.8 A T: Littelfuse 0477.800MXP, 0.430 Ω cold (datasheet) × 1.10 = 0.473 Ω (Grokky).**

**E3.7g-A3 Chosen arrangement**
- **Jumpers:** 3 × 1.0 mm² per pole. **+24 V on J-CC pins 1 + 37 + 38; 0 V on pins 2 + 39 + 40.**
- **J-CC connector:** a **4th Han DD module in slot D** of the existing Han-Modular 24B hinged frame (6 slots; 3 were used). **J-CC 40 of 48 used**; pins 41–48 spare.
- **Pin rating:** Han DD is **10 A per contact**, 250 V, crimp 0.14–2.5 mm². Load is 0.95 A per pin (1.42 A with one pin open).
- **Coach through-run:** a separate **2 × 6 mm² (10 AWG)** power pair in RW-DC, replacing the pin 1/2 cores of the 36-core through-run.
  - Han DD only takes 2.5 mm², so the 6 mm² lands on DIN terminals beside each J-CC, with 3 × 1.0 mm² tails to the pins.
- **Coach JB stub:** 2 × 2.5 mm².
- **Tender bus to J-CC:** 2 × 4 mm².
- **Tender fuse:** 5 A T stays. It protects each 1.0 mm² core alone.
- **Spare cores:** the old 36-core cord has no spare cores, so the 4th module and a ≥ 41-core cord replace it.

**E3.7g-A4 Drop at the design case** (hot 60 °C, 2.84 A, 23.6 V battery)
  | Series element | Drop V |
  |---|---|
  | battery cable BT-1 -> loco 24 V panel, 7.3 m 4 AWG loop, whole bus on battery (29.5 A ASSUMED) | 0.414 |
  | loco panel -> tender 24 V bus via J-LT1 P1/P2 (Han 100A), ~6 m 4 AWG loop, tender share 6.8 A ASSUMED | 0.085 |
  | tender J-CC feed fuse 5 A T + holder (30 mOhm ASSUMED, hot) | 0.085 |
  | tender bus -> J-CC rear receptacle, 3 m 4 mm2 loop + 4 terminals | 0.103 |
  | jumper 1 (1.6 m plug-plug), 3 x 1.0 mm2 per pole | 0.068 |
  | jumper 1: 2 mated Han DD pairs per pole, 3 pins in parallel | 0.011 |
  | coach 1 through-run 12 m 6 mm2 loop + 4 terminal joints (to C4 JB only on C4) | 0.266 |
  | jumper 2 (1.6 m plug-plug), 3 x 1.0 mm2 per pole | 0.051 |
  | jumper 2: 2 mated Han DD pairs per pole, 3 pins in parallel | 0.009 |
  | coach 2 through-run 12 m 6 mm2 loop + 4 terminal joints (to C4 JB only on C4) | 0.200 |
  | jumper 3 (1.6 m plug-plug), 3 x 1.0 mm2 per pole | 0.034 |
  | jumper 3: 2 mated Han DD pairs per pole, 3 pins in parallel | 0.006 |
  | coach 3 through-run 12 m 6 mm2 loop + 4 terminal joints (to C4 JB only on C4) | 0.133 |
  | jumper 4 (1.6 m plug-plug), 3 x 1.0 mm2 per pole | 0.017 |
  | jumper 4: 2 mated Han DD pairs per pole, 3 pins in parallel | 0.003 |
  | coach 4 through-run 6 m 6 mm2 loop + 4 terminal joints (to C4 JB only on C4) | 0.034 |
  | C4 JB stub out and back, 3 m 2.5 mm2 x 2 + 4 joints | 0.041 |
  | ~~C4 PS-BR branch fuse 0477.500MXP 0.5 A T: 0.255~~ **[E3.7h] C4 PS-BR branch fuse 0477.800MXP 0.8 A T** | **0.099** |
  | C4 JB DIN wiring to relay / cord terminals | 0.005 |
  | C4 PS-BR-B 15 m M12 cordset 6341500 (0.34 mm2 ASSUMED) at 44 mA + 2 M12 pairs | 0.087 |
  | **Total** | ~~1.907~~ **[E3.7h] 1.751** |

- ~~Far coach: 21.69 V hot / 22.05 V cold (0.5 A fuse)~~ **[E3.7h] Far coach: 21.85 V hot / 22.21 V cold ≥ 21.6 V: PASS** (margin 0.25 V hot). Tender-to-far drop 1.252 V; other rows unchanged.
- **One parallel pin open (2 × 1.0 mm²):** ~~21.59 V hot, 0.01 V short~~ **[E3.7h] 21.75 V hot: PASS (margin 0.15 V).**
- ~~**Margin note:** the C4 0.5 A fuse alone drops ~0.25 V.~~ **[E3.7h] Grokky chose 0.8 A T (0477.800MXP).** ~~ **Option for Grokky:** 0.8 A T (Littelfuse 0477.800MXP, 0.43 Ω, I²t 0.909 A²s; load 0.168 A = 21 %) gives ≈ 21.84 V hot, and ≈ 21.74 V with one pin open. Otherwise keep 0.5 A as ruled.~~
- **Comparison:** existing all-18 AWG gives 17.46 V hot / 18.81 V cold, FAIL. ~~E3.7f "far coach ≈ 22.5 V at 26.4 V float"~~ (float case only).
- **Rejected options:** 2 × 1.0 mm² + a 4 mm² through-run, and 3 × 1.0 mm² + a 4 mm² through-run. Both fail.

**E3.7g-A5 Tender low-voltage alarm** (kept; alarm only, no per-coach DC-DC)
- **Where it measures:** tender 24 V at the load side of the J-CC 5 A fuse, on a spare **MC024 (tender PLUS+1) analog input** with a 0–36 V divider. ~~Tender to confirm a spare AI and a spare DO for the lamp.~~ **[E3.7h] MC024 C2-P5 (56 k / 8.2 k divider) and lamp DO C2-P10, Eaton M22-L-Y; E3.7h-5. ACCEPTED.**
- **SET 23.1 V falling / RESET 23.6 V rising, 10 s delay.**
  - Set = 21.6 V + tender-to-far drop 1.41 V + 0.05 V tolerance.
- **Where it shows:**
  - Cab DM430E display, amber and logged: "COACH 24V LOW – START GENSET/CHARGER".
  - Amber lamp on the tender panel.
- **No J-LT1 pin:** the status goes over CAN1 on J-LT2.
- **No trip.** If the voltage keeps falling, the PN7594s drop out to "NOT RELEASED" (fail-safe).

**E3.7g-A6 Commissioning far-coach check** (kept)
- **Setup:** battery only (genset and charger off), all coach loads on.
- **Measure:** V at the tender fuse, V at the C4 PS-BR-B M12 pins 1–3, and the feed current.
- **Project:** loop R = ΔV/I, scaled to 2.84 A, 60 °C and 23.6 V.
- **PASS if the projected far V ≥ 21.6 V,** i.e. the tender-to-far drop at design is ≤ 1.41 V.
- **Alarm check:** confirm the alarm sets at 23.1 V on a variable supply.

**E3.7g-A7 Pins and parts**
- **Pin counts:** J-LT1 stays 24/24. J-CC goes 36 → 40/48. J-LT2 unchanged. EOT plug: markers stay on pins 1/2; slot D blank.
- **Coach:**
  - 2 × 6 mm² through-run plus DIN terminals at both J-CC ends.
  - 2.5 mm² JB stub.
  - 4th module on both J-CC receptacles.
  - **Coach to confirm the 12 m through-run length (ASSUMED) and the RW-DC fill.**
- **Tender:** 2 × 4 mm² bus to J-CC, the 4th module on the rear J-CC, the alarm AI and the lamp.
- **Source:** ≥ 41-core 1.0 mm² shielded jumper cable (ROBUST class); confirm the outer diameter fits the 24B hood entry.

**Part B: Stress round 5 (Grokky rulings; supersedes "don't change live values")**

**E3.7g-B1 SF9 seat ceilings**
- **Operating ceilings:**
  - 1 crew: ~~33.2 fwd / 30.2 rev~~ **[E3.7l] 32.8 fwd / 30.1 rev (Stress K2-a)**.
  - 2 crew: **31.7 fwd / 29.05 rev**.
  - Seat drop from 1 crew: −1.5 fwd / −1.15 rev. Against the as-weighed 34.8 fwd, the 2-crew drop is −3.1 fwd.
- **34.8 / 34.28 fwd and 30.2 rev are the as-weighed physical values only.**
- **Weigh-in rule:**
  - ceiling_fwd = 33.2 − (W_R2 − 22.58)/0.103
  - ceiling_rev = min(30.2, 30.4 − (R1 − 22.38)/0.119)
  - 2 crew: −1.5 fwd / −1.15 rev.
- **Cap re-check:** min(28.5 + 6.3 × clamp(g_eff/1.10 %), ceiling) **never exceeds the new ceilings** (calc check = True):
  | g_eff % | schedule | ceiling 1 crew | ceiling 2 crew | TE 1 crew | TE 2 crew |
  |---|---|---|---|---|---|
  | 0 | 28.5 | 33.2 | 31.7 | 28.5 | 28.5 |
  | 0.5 | 31.36 | 32.92 | 31.42 | 31.36 | 31.36 |
  | 0.88 | 33.54 | 32.71 | 31.21 | 32.71 | 31.21 |
  | 1.01 | 34.28 | 32.61 | 31.11 | 32.61 | 31.11 |
  | 1.1 | 34.8 | 32.57 | 31.07 | 32.57 | 31.07 |
  | 1.5 | 34.8 | 32.37 | 30.87 | 32.37 | 30.87 |
  | 2.0 | 34.8 | 32.09 | 30.59 | 32.09 | 30.59 |
- **Grade shape:** the calc keeps the TE_26.5 grade shape (e.g. 32.09 / 30.59 kN at 2 %). This is conservative. **Stress/Grokky to confirm** whether 33.2/31.7 already include grade.
- **Floor:** 28.5 kN, not reduced. 2-crew level start 26.36 ≤ 26.68: PASS.
- **Cab display:** "2 CREW −1.5/−1.15 kN".

**E3.7g-B2 DBK-C coupled-proof switch**
- **Confirmed into B0, now 30/36** **[E3.7h-7] → 33/36**. Wiring is loco-local; no J-LT1 pin.
- If it reads uncoupled while running, it is treated as charge loss: ~~SF8 T04 applies~~ **[E3.7h-7] BP vents, EDC neutral** and SF7 floats, latched; T04 via the speed gate.

**E3.7g-B3 SF10 and TE ramp**
- **SF10:** 0.85 % PASS, margin 1.148 (1 crew) / 1.104 (2 crew).
- **Reverse is BLOCKED with sand out.** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Lockout grade** = max(Rail grade map, sensor) in vertical-curve zones. Layout F has none.
- **TE command ramp ≥ 0.5 s** in PLUS+1.

**E3.7g-B4 SF7 (flag to Loco)**
- **PLUS+1 tracks only the traction-side port:** I12 pA in FWD, pB in REV. It never uses max(pA, pB).
- **1st gear:** swash-to-neutral ≥ 2.0 s on charge loss (Danfoss to confirm the orifices). ~~OR MS05 fast shift ≤ 0.2 s.~~ **[E3.7h] Orifice route ACCEPTED in principle (Grokky), pending Loco + a Danfoss neutral-return statement (vendor batch). Fast shift STRUCK (E3.7h-4).**
- **Conflict:** the MS05 route conflicts with O3 de-energized = 468 cc (large), so the orifice route is preferred.
- **Commissioning:** measure the coupler peak; it must be < 33.2 kN.

**E3.7g-B5 PS-BR: FINAL** (Grokky, Loco AIR-11; supersedes "provisional")
- **Tap:** on the **SUPPLY side of a 5.8 bar reducer** on each coach.
- **PN7594 SP 5.90 / rP 5.55 bar FINAL.** rP 5.55 ≥ 5.5 (Stress): PASS. Worst-case reset 5.32 ≥ 5.2.
- **The Coach SP 5.6 conflict is CLOSED.**
- **EOT:** SUCO falling point **3.6 ± 0.1 bar, set at commissioning** (EOT 4.2 / 3.6).
- **Stress flags kept for the record:**
  - Transient minimum 6.34–6.47 after back-to-back releases.
  - Coremo D 2N rating ≥ 7.4 bar unconfirmed.
  - Tow valve limited to 1 mph.
- **PN7594 mechanical** [Source 3.20]: 260.5 g; 50 g shock / 20 g vibration; **no IEC 61373 certificate**.
  - **Mount on the body only** (bolster web), on 2 × M6 rubber anti-vibration mounts.
  - The G1/4 port goes on a **≥ 300 mm flexible hose tail**, never a rigid pipe carrying the switch's mass.
  - First-article vibration/inspection after the first 50 h. PE item.

**Part C: Loco AIR-11 and answers to E3.7f**

**E3.7g-C1 I/O platform** (Grokky: fewest boxes)
- **IOX024-020 (11062251) is DISCONTINUED** (Danfoss PowerSource; Source 3.20).
- **Successor: IOX024-120, P/N 11130952** (listed on PowerSource, no discontinue notice).
  - 8 universal PWMOUT/DOUT/PVGOUT, 3 A, closed-loop current capable (O22 0.60 A OK).
  - 8 inputs: 5 DIN/AIN/FreqIN, 2 DIN, 1 AIN/CAN shield. 1 CAN. 9–36 V.
  - **158.2 × 97.0 × 35.0 mm**, 2 × DTM 12-pin (C1 grey A-key, C2 black B-key).
  - **Pinout and outline are identical to the -020.** Mating bag 10102023 (16–20 AWG).
- **The IX family (IX012-010, IX024-010) is input-only.** No member has outputs.
- **Outputs needed: 17**, incl. 3 closed-loop PWM (O1, O2, O22): O1–O4, O9–O13, O14a/b, O15, O17, O19–O22.
  - **O15 = 1 output** (alerter buzzer + lamp). Fault lamps and the oil-temperature warning go on the **DM430E display**.
  - O16 is J1939 TSC1 on CAN2 and O18 is on RFID Ethernet; neither uses a pin.
- **Option A (Loco): MC050-155 + IOX#1 (cab) + IOX#2 (pad) + IX024-010 (pad) = 4 loco PLUS+1 boxes.**
  - **Change vs Loco:** O4 moves to IOX#1 (cab): its feed passes the B0 permit + KCP-A NO-2 in the cab chain; on the pad it would run 2 x 6.8 m extra. IOX#1 is then 8/8 (0 spare); IOX#2 6/8.
- **Option B: MC088-015 (P/N 10105470, active) replaces MC050-155 + both IOX; + IX024-010 on the pad = 2 loco PLUS+1 boxes (FEWEST).**
  - I/O: 42 inputs (6 DIN/AIN/FreqIN, 18 DIN, 4 DIN/AIN, 8 AIN/Temp/Rheo, 4 DIN/AIN/4-20 mA, 2 AIN/CAN shield), 32 outputs (13 DOUT 3 A, 6 HDOUT 6 A, 3 DOUT/PVG Pwr, 10 PWMOUT closed-loop 3 A), 2 CAN, DRC26-50 + DRC26-38, ~284 x 106 mm footprint.
  - Fit: 17 outputs incl. 3 closed-loop PWM (O1, O2, O22) -> 15 spare; inputs: MC050-155 36 + SS-2 2 + WET 1 = 39 <= 42 but only 6 FreqIN: Loco to confirm the speed-sensor count and that the stand takes 284 x 106.
  - Extra wiring: O3, O9-O13 home-run from the cab to the pad: 1 x 12-core 16 AWG ~7.5 m (W-HM1c).
- **Recommendation:** Option B (fewest boxes, per Grokky) if Loco confirms stand space and FreqIN count; else Option A with IOX024-120 x 2.
- **Open-load diagnostics:** PLUS+1 open-load status needs >= 0.5 A: O15, O19-O21 relay/lamp loads cannot use it on either option; power-up lamp/relay test instead.
- **Coverage:** every output in the plan has a home in both options.
- **Did the 3-box count beat a bigger MC0xx?** No: the MC088-015 does it in 2.

**IOX#1 (cab rear wall), Option A, IOX024-120:**
  | Pin | Function |
  |---|---|
  | C2-P3 | O22 FLOAT-CLOSE PWM 0.60 A closed loop |
  | C2-P4 | O4 MS05 brake release (via B0 permit + KCP-A NO-2, cab chain) |
  | C2-P5 | O14a whistle |
  | C2-P6 | O14b bell |
  | C2-P7 | O15 alerter buzzer + lamp |
  | C2-P8 | O19 KT1 |
  | C2-P9 | O20 KT2 |
  | C2-P10 | O21 DECO-ANIM-EN-LOCO |
  | C1-P6 | I35a SS-2 Ch A (DIN) |
  | C1-P7 | I35b SS-2 Ch B (DIN) |
  | C1-P10 | I33 WET/DRY |
  | C1-P11 | spare |
  | C1-P12 | spare |
  | C2-P1 | spare |
  | C2-P2 | spare |
  | C1-P1/P2/C2-P11/P12 | power |
  | C1-P3/P4/P5 | CAN1 H/L/shield |

**IOX#2 (pad IOP-1), Option A, IOX024-120:**
  | Pin | Function |
  |---|---|
  | C2-P3 | O3 MS05 two-speed (de-energized = 468 cc) |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ C2-P4 | O9 sander F-fwd |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ C2-P5 | O10 sander R-fwd |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ C2-P6 | O11 sander F-rev |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ C2-P7 | O12 sander R-rev |
  | C2-P8 | O13 service-penalty valve |
  | C2-P9 | spare |
  | C2-P10 | spare |
  | inputs | C1-P6/P7, C1-P10..P12, C2-P1/P2 spare (7 DI-capable) |
  | C1-P1/P2/C2-P11/P12 | power |
  | C1-P3/P4/P5 | CAN1 H/L/shield |

**E3.7g-C2 Pad IOP-1 at X4920 Y−990 Z1448** (replaces X5250)
- **Fasteners:** M6 / 1/4 in at 2.26 N·m (Danfoss).
- **Hole pattern:** Danfoss outline (IX024-010 / IOX024-120) gives 158.2 / 144.5 / 142.0 / 114.4 / 97.0 / 35.0 / 25.2 mm but does not dimension hole centres unambiguously; 97.0 is the overall width, so a 144.5 x 97.0 slot pattern would sit on the housing edge -> MEASURE FROM A SAMPLE (or the Danfoss 3D model) before drilling; Loco slots O7 allow +/- 1 mm.
- **Layout:** horizontal, stacked, DTM plugs forward, >= 100 mm clear, drip loop, strain relief on the pad-edge bracket (not on the end cap). Option B leaves only the IX024-010 on the pad.
- **CAN1 re-check:**
  | Segment | m |
  |---|---|
  | MC024-110 tender (120 Ohm end) -> J-LT2 -> MC050/MC088 (existing E3 trunk) | 15.0 |
  | stand -> IOX#1 cab rear wall (ASSUMED) | 2.0 |
  | IOX#1 -> IP-1 INCL-A/B (E3.7c 5.4 m) | 5.4 |
  | IP-1 X5220 Y-154 Z1302 -> pad X4920 Y-990 Z1448, x1.2 route | 1.54 |
  | IOX#2 -> IX024 stacked jumper | 0.4 |
  - **Trunk 24.3 m ≤ 30 m (TWK): PASS.** DM430E <= 1 m, others <= 0.3 m.
  - **Termination:** 120 Ohm at the tender MC024-110 and at the pad end module (IX024-010, last on the trunk); the MC050 end resistor is REMOVED (it is mid-bus now). Check 60 Ohm CAN_H-CAN_L with power off. This supersedes the §0.3 "MC050 120 Ω" end and the E3.7f "IX024 end" statement (both ends are now defined).

**E3.7g-C3 SS-2 and WET/DRY move to the cab**
- **Positions:** SS-2 at X9025 Y−925 (was 5.6 m + 0.5 to JB-HM1); WET/DRY at X8370 Y+915 (was 7.5 m + 0.5).
- **DECIDED: land both on cab inputs.**
  - Option A: IOX#1 C1-P6/P7 (SS-2 Ch A/B, separate pins) and C1-P10 (WET).
  - Option B: MC088 DIN pins.
  - Saves ~13 m (Loco).
- **SS-2 stays dual-channel.** LR-5/LR-6 (1.8 kΩ 1 W, ≥ 10 mA) move to the cab terminal strip beside the module.
- **SF9 diagnostics are unchanged:**
  - Ch A/B discrepancy > 0.5 s → occupied + "SEAT-2 FAULT".
  - CAN timeout → occupied.
  - Both channels were already on one module, so there is no new common cause.

**E3.7g-C4 E-stop:** Eaton **M22-PVT45P FIRM** (Loco) with **3 × M22-K01** (existing stop-loop NC + NC-1 + NC-2), wired direct, **+ 1 spare = 4**.

**E3.7g-C5 JB-HM1** (Hammond 1554WA2GY, 180 × 180 × 90, X5055–5235, 52 places, max 5 × M20 down)
- **Terminals: OK.** 42 → ~33 after SS-2/WET/LR-5/6 leave.
- **Cable entries: DO NOT FIT.** Option A needs 14 entries; Option B needs 21 (adds W-HM1c + 6 valve leads).
- **Fix:** (1) SAND-LOW 1-4 into a passive 4-port M12 distributor on the pad-edge bracket, homerun direct to IX024 (not via JB); (2) the 5 M12 sensors on M12 front-mount receptacles; (3) still 9-10 entries -> replace with a longer IP68 box (>= 10 bottom entries) or add a 2nd 1554WA2GY (JB-HM1B) for the 5 M12 receptacles + 2 coil leads. Loco to choose by space. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

**E3.7g-C6 Sand-sensor cords:** to the pad-edge distributor (X4920 Y-990 Z1448): hopper sensor |dX| <= 2.4 m (X2520-7320) on the Y- side with dZ ~0.9 m; <= 0.8 m on the Y+ side. Beyond: 10 m 7000-12221-6341000. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- Usable cord 4.5 m (0.5 m for drip loop and strain relief); route factor 1.25.
- **Loco to give the hopper positions.**

**Part D: Tender reply (written against E3.7b)**

**E3.7g-D1 Pin-6 loop:** Tender adopts the series-NC pin-6 loop. The CX wiring from AIE is still pending.

**E3.7g-D2 KECU at 24 V** (the 12 V negative is the engine block)
- **Loop:** +24 V (loco) -> cab M22-K01 NC -> J-LT1 pin 6 -> tender L/R NC -> KECU || KECU-S -> 0 V(24).
- **KECU:** Finder 40.61.9.024.0000 1CO 16 A, DC1 16 A at 30 V, coil 650 mW (~27 mA), on socket 95.95.3 + 99.02.3.000.00 diode module; NO in ALL ECU B+ pins; valid only if the AIE ECU fuse <= 15 A, else ISO 280 mini relay >= 30 A, 24 V coil.
- **KECU-S:** Finder 34.51.7.024.0010 slim 1CO 6 A (~7 mA) on **93.01.7.024** socket [E3.7j-6]: dry contact to the CX stop input (polarity independent); gold variant if the CX input is < 10 mA.
- **Location:** 150 x 120 x 100 IP66 DIN box on the X2800 partition, V3307 bay, X2690-2790 Y-1000..-850 Z1500-1620 (replaces the 12 V panel flap socket).
- **Load resistors:** loop ≈ 34 mA, well above the M22-K01/mushroom minimum, so **no 1.8 kΩ load resistor is needed**.
- **24 V budget:** +0.034 A continuous (engine running) on 26.5 A -> negligible; battery-only design 29.5 A unchanged.
- **Fail-safe:** loss of loco 24 V or J-LT1 parked → engine stops (hence D5).

**E3.7g-D3 After-run:** DOC + electric EGR only (no DPF/SCR). An E-stop loses the ECU memory write and the EGR park (ASSUMED). **Owner/vendor batch: Kubota/AIE to accept.**

**E3.7g-D4 KRPM:** KRPM stays 650 drop / 800 pick-up: the pick-up must sit below hot low idle, otherwise the bypass never re-closes at idle; 900 would equal or exceed an 850-900 idle, while 800 works for either and is verified against the measured hot idle at commissioning.

**E3.7g-D5 Pin-6 shop test plug**
- **What it is:** Tender J-LT1 receptacle shop plug: P1 (+24 tender bus) -> 1 A inline fuse -> red M22-PVT45P + M22-K01 pendant -> pin 6. It occupies the J-LT1 receptacle, so the loco jumper cannot be coupled while fitted (self-interlocking); red tag + lanyard, stowed in the tender locker; tender 24 V must be live (charger on shore/genset).
- **Procedure (maintenance and commissioning):**
  1. Fit only with J-LT1 parked and the loco uncoupled.
  2. Log it fitted and removed.
  3. Press the pendant mushroom to prove the engine stops.
  4. Remove and stow the plug before coupling J-LT1.
  5. Pre-departure check: "J-LT1 coupled, test plug stowed".

**Part E: Source rev 3.20 code check**
- **M22-K01 × 4 OK.** Buy list "2 extra NC" corrected.
- **Finder 7S.23.9.024.0210: 5** = KCP-A, KCP-B, KES-1, KES-2 + 1 shared spare. **Confirmed.**
- **2966265 gold contacts, 50 mA max:**
  - PS-BR/EOT chain current with LR-3/4 is 18.6 mA at 24 V / 22.0 mA at 30 V = **44 % of rating, margin 2.27×**.
  - B0 T2/T3 test pulses carry the same resistive current. Cable-capacitance edges (< 1 µs, ~0.15 µC) are negligible.
- **KR-ERV 2966171 4+1:** hold removed.
- **Coach PS-BR fuse:**
  - ~~**Littelfuse 0477.500MXP** (5×20 T 0.5 A)~~ **[E3.7h] Littelfuse 0477.800MXP (5×20 T 0.8 A, 400 VDC / 1500 A DC interrupting, published; Grokky)** replaces the 0218.500MXP, which has no published DC rating.
  - **8** (4 + 4 spare). Holder: **Phoenix UT 4-HESI (5X20) × 4** kept (5×20).
  - Drop effect is in A4.
- **Resistors:** 9 (LR-1…LR-6 + 3 spare).
  - **DIN component terminal spec for Source:** a TS35 component/disconnect terminal with a plug-in component carrier for an axial 1 W resistor; ≥ 30 V; published permitted power loss ≥ 0.6 W per carrier at 60 °C.
  - Dissipation 0.32 W at 24 V / 0.50 W at 30 V (50 % of 1 W). The 1 W resistor must be derated to ≤ 0.6 W at 60 °C.
  - **Source to pick the Phoenix/WAGO P/N against that published loss limit.** If no carrier publishes ≥ 0.6 W, mount the resistors on a separate DIN resistor board.
- **PN7594:** see B5.

### 0.13 E3.7f: Grokky acceptances, O22 PWM firm, IOX024-020 firm, K1/K2 → KES, E-stop blocks, IX024 relocation, PS-BR tier 3, Coach C4.3, Rail level (28 Oct 2026). WINS over E3.7e and older text where they differ

**E3.7f-1 E3.7e ACCEPTED (Grokky).**
- ACCEPTED: the SF10 threshold of **0.85 % measured, with the heated TWK NBN-G/S3 REQUIRED**; the **IX024-010**; and the seat-drop sweep (~~−1.5 / −0.2 kN~~ **[E3.7g] superseded: 33.2/30.2 1 crew, 31.7/29.05 2 crew**).
- **Owner's vendor batch (no contact):**
  - Axiomatic AX130750 relay DC-13 rating at 24 V.
  - TWK heated-sensor offset/drift over −25..+70 °C, and the 30 m maximum transmission length.
- **Rail answer (closes the grade-map item):** Layout F has **no vertical curves**. Rails are dead level over the whole loop and siding at formation 437.31 m (`F_profile_5m.csv`); only the ditches fall 0.3-0.5 %. Construction tolerance is < 0.1 %.
  - The vertical-curve zone list is **EMPTY**. **No extra RFID tags** (the 12 curve tags stay; curve resistance is not a pitch effect).
  - **"Rail grade map" is CLOSED.** Rail issues a map only if the owner picks a graded variant.
  - **SF9 and SF10 stay as built-in protection, with the heated inclinometer.** On Layout F the SF9 cap sits at its 0 % value and SF10 will not trip from track grade.

**E3.7f-2 O22 = closed-loop current PWM, 0.60 A (Loco CONFIRMED).** All "E3.7c plain DO" text is history (struck below).
- **MC050 check** (Danfoss data sheet AI152986480798en-000403, MC050-155 / 15B):
  - The loco controller is the **MC050-155** (§0.3 control stand).
  - It has **only 3 outputs: 2 PWMOUT/DOUT/PVGOUT** (closed-loop current capable) **+ 1 DOUT/PVG Pwr**. The 36 other pins are inputs.
  - The plan already lists ≥ 13 loco output functions (O3, O4, O9-O12, O13, O14 ×2, O15, O19-O21).
- **Decision: NO spare closed-loop PWM on the MC050. ~~The IOX024-020 (P/N 11062251) is a FIRM buy~~ [E3.7g] IOX024-020 DISCONTINUED → IOX024-120 (11130952) or MC088-015, E3.7g-C1** (no longer conditional).
  - O22 = ~~IOX024-020~~ **[E3.7g] IOX024-120** **C2-P3** (PWMOUT, closed-loop current, 0.60 A set point; dither per the valve data). This pin is PROPOSED; to agree with Loco.
  - Mount: cab rear wall beside the 24 V/Pilz box (so O22 enters the SF7 chain locally), on CAN1. Supply: PLUS+1 fused 24 V.
  - O22 still feeds Y-BYP ONLY through the SF7 chain. Open-load reading = "float by chain" when the chain status shows open (Loco confirmed).
  - The TVS stays SMBJ33CA class at the coil.
  - **W-HM1b VD at 0.60 A: 0.45 %** (6.8 m, 16 AWG).
- **FLAG to Loco:** where do O3-O21 physically land today (an existing output expander?). The MC050-155 cannot host them, and this is not resolvable from the plan.

**E3.7f-3 K1/K2 → KES-1/KES-2 FIRM (Grokky + Loco).** Finder **7S.23.9.024.0210** force-guided relays (2NO+1NC, 5 A DC-13) replace the unknown K1/K2 spare contacts in the bypass chain.
- KES-1 goes on the + lead and KES-2 on the 0 V lead, both coils driven like K1/K2. The DC-13 flag is closed.

**E3.7f-4 Cab ENGINE-STOP contact blocks (Grokky RULED: ≥ 1 A DC-13, direct-opening, NO interposing relay).**
- **Pick: Eaton M22-K01** (cat. 216378), 1 NC. **Rated operational current at DC-13, 24 V = 3 A** (Eaton product data, verified online). Eaton states all M22 NC blocks are positively driven. IP66 with the operator; −25..+70 °C.
- **Operator:** 22.5 mm **Eaton M22-PVT45P** (45 mm mushroom, twist-release, IP67/IP69K) with its adapter. **3 × M22-K01**: the existing stop-loop NC (J-LT1 pin 6) + NC-1 + NC-2.
  - If the existing cab mushroom is not M22 series, the operator is replaced (Loco to confirm series and contact count).
- Schneider ZBE102 (0.5 A at 24 V) is rejected. Loco's interposing relay is NOT used (Grokky's ruling stands).

**E3.7f-5 IX024-010 relocated: HM-1 carrier next to JB-HM1, ~~X5250 Y−940 Z1325~~ [E3.7g] pad IOP-1 X4920 Y−990 Z1448, on a Loco pad on L-105.**
- ~~**Runs back to the cab: only SS-2 and the WET/DRY selector.**~~ **[E3.7g] No runs back: SS-2/WET land in the cab.** Everything else lands locally through JB-HM1, with a ~0.5 m DTM harness JB-HM1 → IX024.
  - **SS-2:** **5.1 m**, 4 × 18 AWG shielded (+24, Ch A, Ch B, spare). Was 3 m to the MC050. VD negligible (0.03 %).
  - **WET/DRY selector:** **6.7 m**, 3 × 18 AWG. Was cab-local.
  - Seat and selector positions are ASSUMED (X8700 Y−900 / X8370 Y+900); Loco to fix.
  - ~~Option to agree with Loco: land SS-2 and WET on spare IOX024-020 inputs in the cab instead, saving ~12 m.~~ **[E3.7g] DECIDED: SS-2/WET on cab IOX#1 inputs C1-P6/P7/P10 (or MC088), LR-5/6 in the cab, E3.7g-C3. The 5.1 m / 6.7 m runs below are superseded.**
- **SS-2 wetting (Delta 6552-002 needs ≥ 10 mA):** a Danfoss input (pull-down 14.1 kΩ) draws only ~1.7 mA. Fit **1.8 kΩ 1 W to 0 V per channel (LR-5/LR-6) in ~~JB-HM1~~ [E3.7g] the cab, beside IOX#1** → 15.0 mA per channel; 0.32 W at 24 V, 0.50 W at 30 V.
- **CAN1:** ~~MC050 → IOX024-020 → INCL-A/B → IX024-010 at the bus end (the 120 Ω termination moves there). About 22 m total~~ **[E3.7g] MC024-110 (120 Ω) → J-LT2 → MC050 (no term) → IOX#1 → INCL-A/B → pad IOX#2 → IX024-010 (120 Ω); ~24 m, E3.7g-C2**, under the TWK 30 m limit; OK at 250 kbit/s.
- **JB-HM1 terminals:** +16 terminals and 2 component terminals. Loco/Electro to check the 1554WA2GY rail length; else upsize the box.
- **IX024-010 footprint for Loco** (Danfoss data sheet AI00000010en):
  - Envelope **158.2 × 97.0 × 35.0 mm** (L × W × H, including the connector header).
  - The drawing shows 144.5 / 142.0 / 114.4 mm dimensions; take the hole pattern from the drawing.
  - Fasteners **6 mm (1/4 in), 2.26 N·m**. Stack, end or side mount; IP67 with mating connectors.
- **Connector clearance:** two DTM 12-pin connectors on one end (C1 grey A-key, C2 black B-key). The mating DTM06-12SA is **37.8 × 30.1 × 15.2 mm** (TE).
  - **Keep ≥ 100 mm clear beyond the connector end** (plug + wire bend / drip loop).
  - Connectors **downward** if mounted vertical. Strain relief must not bear on the end cap.

**E3.7f-6 PS-BR tier 3 RELEASED (Source rev 3.18, Grokky confirmed).** Tiers 1 (mechanical) and 2 (dry-contact electronic) have no compliant part.
- **Parts:**
  - Switch: **ifm PN7594** (−1..10 bar, G1/4, 18-30 VDC, < 35 mA, power-on delay < 0.3 s).
  - Relay: **Phoenix PLC-RSC-24DC/21AU (2966265)** gold, one per switch.
  - Quantity: **16 in service (8 positions × 2) + 2 spare** of each. The **EOT stays SUCO 0134 × 2**. **9 contacts per channel.**
- **Settings: SP 5.90 / rP 5.55 bar, ~~PROVISIONAL pending the Coach rework / Grokky~~ [E3.7g] FINAL (Grokky + Loco AIR-11), tap on the supply side of the 5.8 bar reducer; Coach 5.6 conflict closed.**
  - Coach is reworking to the D 2N's published 6 bar max and proposes SP 5.6 on all coaches.
  - Worst-case reset 5.32 (≥ 5.2 OK). If SP 5.6 is adopted, rP must be ≥ 5.45 (worst 5.22).
  - The setting lock goes in the vendor batch.
- **Pinout:** 1 = +24, 3 = 0 V, 4 = OUT1 PNP NO → relay coil A1 (A2 to 0 V), 2 = unused.
  - Relay **11/14 NO goes in the chain where the SUCO contact was**: J-CC pins and B0 logic unchanged. The existing 4-core cords are reused, 3-wire.
- **Power:** each coach's 24 V trainline junction box gets a ~~**0.5 A**~~ **[E3.7h] 0.8 A (0477.800MXP)** **time-lag fused branch** (Grokky; fused DIN terminal, 5 × 20). It feeds 4 switches + 4 relays, with the relays on that box's DIN rail.
  - Load 4 × (35 + 7) mA = **0.168 A (34 % of the fuse)**.
  - Inrush: PN7594 inrush is not published (ifm batch). Estimated I²t ≈ 0.02 A²s (4 × ≤ 10 µF ASSUMED) vs ~1 A²s fuse melting → OK.
- **Coach JB load and trainline:**
  - Coach box **0.4 → 0.57 A**.
  - J-CC pin 1 coach control feed **1.6 → 2.27 A** (~~18 AWG~~ **[E3.7g] see E3.7g-A3**, 5 A at the tender).
  - ~~Distributed VD 3.9 V → far coach ≈ 22.5 V at 26.4 V float (≈ 20.1 V on a 24.0 V battery), above the PN7594's 18 V minimum.~~ **[E3.7g] far coach ≥ 21.6 V at the 23.6 V design battery (E3.7g-A4).**
  - ~~Below ~21.9 V at the tender, the far coach falls under 18 V.~~ **[E3.7g] tender LV alarm 23.1/23.6 V;** below ~19.3 V at the tender the far coach falls under 18 V. That is fail-safe ("not released").
- **Fail-safe:** loss of 24 V → relay off → "not released". One fuse per coach feeds both channels, so a blown fuse opens both (safe).
- **Force-guided relays are NOT required for PS-BR: single NO per channel, dual channel, and the Pilz B0 cross-check detects a welded contact (Grokky ruling).**
  - The B0 0.5 s discrepancy catches a single welded NO on the next release cycle.
  - FMEA row added; PE item.
- **New commissioning test (kept):** each PS-BR **falling point ≥ 5.2 bar**. Bleed slowly from above SP and log the relay drop pressure per switch.

**E3.7f-7 EOT SUCO gold 3 mA minimum vs B0 inputs 2.5-5.3 mA: load resistors.** **[E3.7o: EOT switches now SILVER; 12–22 mA through LR-3/4 meets the 10 mA silver minimum at 21.6–30 V]**
- **LR-3** at the Ch1 return (J-LT1 23) and **LR-4** at the Ch2 return (J-LT1 11): **1.8 kΩ 1 W to 0 V** at the B0, as CHG-OK.
  - Chain current: **18.6 mA at 24 V, 22.0 mA at 30 V**.
  - **B0 T2/T3 test-pulse outputs are rated 0.1 A each** (PNOZ m B0 manual 1002660-EN, Technical details) → **≤ 22 % used**.
  - 13-22 mA through the 2966265 gold contacts: Phoenix maximum for the gold layer is in the vendor batch.
- **Dissipation (Pilz box, LR-1..4): 1.28 W at 24 V, 2.0 W at 30 V.**
  - Mounting as LR-1/2: DIN component terminals outside the Pilz housing, ≥ 10 mm clear, labelled.
  - An open or shorted resistor reads 0 → fail-safe.

**E3.7f-8 Other Source 3.18 picks released.**
- ~~**KECU:** TE F4 V23134-B0052-X270 (12 V, 680 Ω suppression resistor, no diode) in a TE VCF4-1002 flap socket, screw-mounted on Tender's 12 V panel. The DIN base is waived.~~ **[E3.7g] KECU = Finder 40.61.9.024.0000 (24 V, 16 A) + KECU-S Finder 34.51 in a 150 × 120 × 100 IP66 DIN box on the X2800 partition, E3.7g-D2.**
  - The ECU fuse value is open with Tender. The ≥ 1 A minimum load needs confirming.
- **SAND:** 4 + 1 Balluff BCS00P0 capacitive sensors + 4 Murrelektronik 7000-12221-6340500 5 m cords. They now run to IX024 via JB-HM1; Loco to confirm 5 m reaches. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **RFID:** 12 + 2 curve tags, same SKU as G7 (Confidex Ironside Classic M780), on G7a spacers. Add the tie fixings (24 + 10 %) that Source flagged.
- **KIT3f:** borrow from Stress, else rent (HYDAC HDA 4748 ×2 + HMG 4000 + STAUFF adaptors).

**E3.7f-9 Coach C4.3.**
- **RW-HV drops** are now at Y470 with a 100 mm offset fitting to the DS box top at Y370; B end mirrored, 0 clashes.
  - **RW-HV1 10.83 m raceway / 12.13 m branch, VD 0.42 %** (FS12 10 AWG) / 0.64 % (8 AWG at 24 A).
  - **RW-HV2 3.07 / 4.37 m, VD 0.15 % / 0.23 %.**
  - Unchanged from E3.7b: the 90 mm shorter deck leg is offset by the 100 mm fitting.
- **Cordsets VERIFIED:** 6340750 (7.5 m) and 6341500 (15 m). Total 20 unchanged.
- **KR-ERV RELEASED: Phoenix PLC-RSC-24DC/21 (2966171)**, not /21AU. **HOLD removed.**
  - The HE05IN loop current is unpublished. Measure it at commissioning; swap to /21AU (2966265) only if it reads ≤ 10 mA.
- **EOT SUCO: 4.2 bar rising / 3.6 bar falling** (Grokky; 4.6 failed at BP 5.0). This replaces 4.6/4.0 everywhere live.
- **Pneumatic note:** the 7.3 bar regulator moves to the tender rear (train-wide); C4 keeps only its reservoir and check valve. No electrical change.

**E3.7f-10 I/O and SF/FMEA deltas.**
- **IX024-010:** 12 DI as E3.7e (HM-1 carrier), plus LR-5/6.
- ~~**IOX024-020 (firm):** O22 PWM; 7 spare DI-capable inputs; 7 spare outputs.~~ **[E3.7g] IOX024-120 ×2 (option A) or MC088-015 (option B), pinouts E3.7g-C1.**
- **MC050-155:** unchanged.
- **B0:** ~~29/36~~ **[E3.7g] 30/36 (DBK-C)**, no new inputs; LR-3/4 added.
- **Coach:** +4 PN7594 + 4 relays + 1 fused branch per coach (no new J-CC pins).
- **FMEA rows added:** PS-BR relay welded NO; PN7594 output stuck ON; coach 24 V loss; LR open/short; IX024 CAN loss.

### 0.13 E3.7e: Grokky calls (SF10 tolerance stack, CAN I/O expansion, seat-drop sweep) + Loco bypass-coil correction (28 Oct 2026). WINS over E3.7c and older text where they differ

**E3.7e-1 SF10 reverse-lockout threshold = 1.20 % − inclinometer tolerance stack (Grokky). Replaces the flat 0.9 %. [E3.7f: ACCEPTED]**
- **Source:** TWK NBN-G/S3 data sheet 17266 (twk.de/data/pdf/17266_e0.pdf).
  - Static angle accuracy: ±0.3° at 25 °C, **±0.8° over −40..+85 °C**.
  - Accelerometer offset: ±5 mg at 25 °C, ±20 mg over −40..+85 °C.
  - Gain error: ±0.4 % at 25 °C, ±0.7 % over temperature.
  - An **active-heating** option is available (350 mA at 12 V).
- Conversions: 1° = 1.745 % grade; 1 mg = 0.1 %.
- **Stack, % grade:**

  | Term | Case A: heated sensor, MAX-of-A/B logic | Case B: unheated, MAX logic |
  |---|---|---|
  | Sensor offset/drift after the commissioning zero | 0.17 (±0.1°, Stress figure; TWK to confirm for the heated sensor) | 0.66 (datasheet temperature part 0.5°, scaled from 125 K to the −25..+70 °C span, 0.38°) |
  | Zero reference: surveyed level spot, ~1 mm in 2 m | 0.05 | 0.05 |
  | Pad misalignment on IP-1 (±0.1°): pitch removed by the zero; roll cross-talk remains (Stress) | 0.04 | 0.04 |
  | Suspension pitch at standstill, brakes applied (Stress) | 0.05 | 0.05 |
  | 2 s standstill filter residual (gyro-fused, idle vibration, ASSUMED) | 0.03 | 0.03 |
  | Gain error, 0.7 % of a 1.2 % reading | 0.01 | 0.01 |
  | A/B cross-check allowance: **0 with MAX logic** (0.15 if A/B are averaged) | 0 | 0 |
  | **Worst-case sum / RSS** | **0.35 / 0.19** | 0.84 / 0.67 |
  | **Threshold, worst case / RSS** | **0.85 % / 1.01 %** | **0.36 % / 0.53 %** |

- **Result: threshold = 0.85 % MEASURED, opposing grade.**
  - This is case A, worst-case sum. It is used because SF10 is a safety function (PL c) and the few terms are partly correlated, so RSS is not justified.
  - **Conditions:**
    - **Heated** NBN-G/S3 variant (TWK to confirm the drift figure in writing).
    - SF10 uses the **larger** of A and B in the opposing direction, never the mean.
    - The ±0.3 % A/B disagreement remains a fault (reverse inhibited).
- **Without the heated sensor the stack is UNREASONABLY LOW:** 0.36 % (worst case) or 0.53 % (RSS). That would block reverse starts on most of the line's grades.
  - With no zero at all (full datasheet ±0.8° plus ±0.1° mounting), the threshold is **negative**, i.e. unusable.
  - If the heated variant is not available, the options are: a seasonal re-zero inside a narrow temperature band, or reverse only with sand working (Grokky). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Not in the stack: loco pitch vs train-average grade.** Stress says the two can differ by up to the full 1.1 % on a vertical curve. That is handled by the Rail grade map: inside mapped vertical-curve zones SF10 uses the mapped maximum grade (RFID-synced, like the curve map). ~~**Rail to supply the vertical-curve zones.**~~ **[E3.7f] CLOSED: Layout F is dead level, zone list empty (E3.7f-1).**
- **Commissioning calibration:**
  1. Survey a level reference spot (≥ 2 m of rail, both rails, ±1 mm, recorded).
  2. With the loco on it, brakes applied and engine at idle, take a 30 s average and zero A and B in pitch and roll.
  3. Turn the loco end-for-end if the track allows, repeat, and use half the difference as the residual (check ≤ 0.05 %).
  4. Verify on a surveyed 1.0 % section: reading 1.0 ± 0.1 %.
  5. **Daily:** at the station spot, |A|, |B| ≤ 0.1 %, else re-zero and log.
  6. Re-zero after any pad or sensor work.
- **Parameter:** the threshold is protected (password + CRC). The 0.85 % value supersedes the 0.9 % in E3.7b-3, the SF table and test 3d++.
- **Test 3d++ revised:** measured 0.84 % → allowed; 0.85 % → inhibited in DRY.
- **24 V:** the heated sensors add ~0.35 A ASSUMED, so the load is **~28.8 A**.

**E3.7e-2 CAN1 I/O expansion: Danfoss PLUS+1 (proposed, to agree with Loco). [E3.7f: IX024-010 ACCEPTED; relocated to the HM-1 carrier; IOX024-020 FIRM, E3.7f-2/5]**
- **Primary: IX024-010** (P/N 10100998).
  - 18 inputs: 6 DIN, 7 DIN/AIN/FreqIN, 4 AIN 0-5 V, 1 AIN/CAN shield.
  - 10-36 V, IP67, 2 × Deutsch DTM 12-pin (mating bags 10102023), **no outputs**.
  - **13 DI-capable pins vs 12 needed.**
- ~~**If the MC050 has no spare PWM output**~~ **[E3.7f: FIRM, MC050-155 has no spare PWM, E3.7f-2]** for the bypass: use the **IOX024-020** (P/N 11062251) instead or as well. It has 8 inputs (7 DI-capable) and 8 universal PWM/DOUT outputs (3 A, closed-loop current). Its 7 DI-capable inputs are too few for all 12, so **IOX024-020 + IX024-010**, or the MC050 keeps O22.
- **Mount:** ~~loco cab rear wall, next to the 24 V/Pilz box~~ **[E3.7f] IX024-010 on the HM-1 carrier at X5250 Y−940 Z1325 (Loco pad on L-105); IOX024-020 at the cab rear wall** **[E3.7g] pad IOP-1 X4920 Y−990 Z1448 (IX024 + IOX#2); IOX#1 = IOX024-120 in the cab**, on CAN1. Supply from the PLUS+1 fused 24 V.
- **Danfoss to confirm:** the DIN thresholds with 24 V PNP signals (pull-down mode) and the 0-36 V range on the universal pins.
- **CAN timeout → restrictive defaults:** SEAT = occupied, SAND = low, I33 = WET, CPS/BYP status = fault. That means a reduced ceiling, reverse inhibited and traction limited. Safety still sits in the B0 and the hardwired chain. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩

  | IX024-010 pin | Type | Signal | Was |
  |---|---|---|---|
  | C1-P8 | DIN | **I35a** SS-2 Ch A (closed = empty) | MC050 TBD |
  | C1-P9 | DIN | **I35b** SS-2 Ch B (closed = empty) | MC050 TBD |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ C1-P10 | DIN | **I36a** SAND-LOW 1 | MC050 TBD |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ C1-P11 | DIN | **I36b** SAND-LOW 2 | MC050 TBD |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ C1-P12 | DIN | **I36c** SAND-LOW 3 | MC050 TBD |
  | ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ C2-P1 | DIN | **I36d** SAND-LOW 4 | MC050 TBD |
  | C2-P2 | DIN/AIN/Freq | **I33** WET-RAIL selector (open = WET) | MC050 I33 |
  | C2-P3 | DIN/AIN/Freq | **I31** BYP-OPEN status (PNP, made = open) | MC050 I31 |
  | C2-P4 | DIN/AIN/Freq | **I32a** CPS-A NC status | MC050 I32a |
  | C2-P5 | DIN/AIN/Freq | **I32b** CPS-B NC status | MC050 I32b |
  | C2-P6 | DIN/AIN/Freq | **I37a** 105-T04-PS Ch1 status (aux of the B0 channel) | new |
  | C2-P7 | DIN/AIN/Freq | **I37b** 105-T04-PS Ch2 status | new |
  | C2-P8 | DIN/AIN/Freq | spare | — |
  | C2-P9..P12 | AIN 0-5 V | spare (analog only) | — |
  | C1-P5 | AIN / CAN shield | CAN shield | — |

  **TO AGREE WITH LOCO.** If MC050 pins are free, I31/I32a/b/I33 can stay on the MC050. Moving I31 and I32a/b frees MC050 pins but adds ~20-50 ms of CAN latency to non-safety status only.
- **105-T04-PS status:** the B0 owns the channels (E3.7c-8). PLUS+1 gets a status copy for diagnostics, through a B0 auxiliary output or a second contact (Loco's switch type TBD).
- **I/O totals vs E3.6k:**
  - **+12 DI** (I35a/b, I36a-d, I37a/b, plus the E3.7 DIs).
  - **+1 PWM again** (see E3.7e-4).
  - **+3 CAN nodes (+1 with the IX024-010)**.
  - **B0 ~~29/36~~ [E3.7g] 30/36.**
  - **No new J-LT1, J-CC or J-LT2 pins.**

**E3.7e-3 Seat-switch drop sweep (Grokky accepted Loco's values, E3.7d). [E3.7f: ACCEPTED]**
- ~~Every live reference now reads −1.5 kN fwd / −0.2 kN rev (33.3 / 30.0 kN).~~ **[E3.7g] superseded, see the E3.7g-B1 table.** Only struck-through history keeps 3 kN.
- ~~**Updated table**~~ **[E3.7g] HISTORY, superseded by the E3.7g-B1 table** (calc `E37b.SF9.table`, as of E3.7e; ceiling = min(Stress TE_26.5 formula, Loco as-weighed 34.8 fwd); 2-crew = −1.5, capped at 33.3):

  | g_eff % | Schedule kN | Ceiling 1 crew | Ceiling 2 crew | TE 1 crew | TE 2 crew |
  |---|---|---|---|---|---|
  | 0 | 28.50 | 34.80 | 33.30 | 28.50 | 28.50 |
  | 0.5 | 31.36 | 34.80 | 33.30 | 31.36 | 31.36 |
  | 0.88 (R80) | 33.54 | 34.80 | 33.30 | 33.54 | 33.30 |
  | 1.10 | 34.80 | 34.76 | 33.26 | 34.76 | 33.26 |
  | 2.0 | 34.80 | 34.28 | 32.78 | 34.28 | 32.78 |

  ~~Reverse: 30.2 kN, or 30.0 kN with SS-2 occupied.~~ **[E3.7g] Reverse 30.2 kN, or 29.05 kN with SS-2 occupied.**
- **Note to Stress:** 2-crew TE is now 1.5 kN higher than the −3 kN case Stress assessed (32.78 vs 31.28 kN at 2 %). Grokky accepted Loco's values; Stress should re-run the 2-crew stack for the record.

**E3.7e-4 Bypass coil suppression and DC-13 ratings (Loco correction; supersedes E3.7c-7's coil data).**
- **Loco's latest data: Y-BYP is PWM-driven at ~0.6 A** (this supersedes the 11:50 on/off 1.25 A figure; **Loco to confirm the final coil**).
  - **O22 is a PWM output again**, driving only through the SF7 chain.
  - **Open-load fault suppression via chain status is confirmed by Loco** (as E3.7b: O22 open-load = "float by chain" when the chain status shows open).
  - The 3 s cut-case ramp stays **hydraulic** (Grokky).
  - VD at 0.6 A over 6.8 m of 16 AWG = **0.45 %**.
- **Suppression:** a **bidirectional TVS, SMBJ33CA class (33 V stand-off), at the Y-BYP coil terminals**, or a coil connector with built-in bidirectional suppression. **No plain freewheel diode.**
  - It does not conduct during normal PWM freewheel (~−0.7 V through the PLUS+1 output diode), so current control is unaffected.
  - It clamps the coil energy when a hardwired contact opens mid-PWM. The 33 V stand-off is above the 30 V maximum supply.
  - **Y-T04** keeps its own suppressor: built into the coil or P6KE39CA.
- **DC-13 at 24 V, 0.6 A, for every hardwired contact in the bypass chain:**

  | Contact | Rating | Verdict |
  |---|---|---|
  | KCP-A/B Finder 7S.23.9.024.0210 | 5 A DC-13 (Source) | **OK** |
  | Cab ENGINE-STOP NC-1/NC-2 blocks | Part not fixed. If Schneider Harmony **ZBE102**: DC-13 **0.5 A at 24 V** (durability rating; Ie listed only as 0.55 A at 125 V) | **FLAG: < 0.6 A.** Use a block with ≥ 1 A DC-13 at 24 V (e.g. Eaton M22-K01 class, confirm), or an interposing force-guided relay (KES type), or PE acceptance given the TVS clamp |
  | KRPM Axiomatic AX130750 relay | Datasheet: 5 A resistive at 220 VDC / 250 VAC only; no DC-13 figure; 6 A fast fuse advised | **FLAG: DC-13 rating is a vendor ask**, bundled with the lost-comms safe-off batch item |
  | ~~K1/K2 spare NO (existing EMV relays)~~ **[E3.7o-8] KES-1 NO-2 + KES-2 NO-2 (Finder 7S.23)** | ~~Type unknown~~ Finder 7S.23 force-guided | **Loco: NO-2 free (E3.7o-8)** ~~**FLAG: Loco to identify.** If none qualifies, fit KES-1/2 as Finder 7S.23 (OK)~~ |

### 0.13 E3.7c: Source rev 3.16 picks + Grokky rulings + Loco data (28 Oct 2026). WINS over E3.7b and older text where they differ

**E3.7c-1 Part picks (Source rev 3.16, accepted by the owner).** Buy list Rev E3.7c.
| Tag | Primary | Alternate | Notes |
|---|---|---|---|
| **PS-CH = CPS-A / CPS-B** | **SUCO 0134-459-03-1-009** diaphragm, 10-50 bar, gold, factory-set **18 bar falling / 20.5 bar rising** (18-21 window, ~12 % hysteresis) | Norgren 18D 0882160 | **On the new 4th charge line at the loco** (E3.7c-2). Replaces the "piston type" spec | **[E3.7o gold sweep: SILVER contacts (10–48 V, 10 mA–4 A); gold 5–24 V is below the 28.8 V charge]**
| **KCP-A / KCP-B** | **Finder 7S.23.9.024.0210** force-guided 2NO+1NC, 5 A DC-13 | Finder 7S.34.9.024.4310 | NO-1 Y-BYP 1.25 A, NO-2 T04 0.83 A: **25 % of the rating, OK**. NC → B0: see E3.7c-3 |
| **KRPM** | **Axiomatic AX130750** J1939 relay | — | 650 drop / 800 pick-up, 0.3 s timeout. **Lost-comms safe-off (relay OPEN) is a vendor-batch item**; verify in test 3g |
| **INCL-A / INCL-B** | **TWK NBN-G/S3**, J1939, SIL2 / PL d | — | On pad **IP-1** (E3.7c-8). SF10 logic stays **PL c / Cat 2** |
| **TVS 2 + 1** (Y-BYP, Y-T04) | **Built into the coils / DT plugs on Loco's valve order** (preferred) | **P6KE39CA** bidirectional at the plug | No plain diodes. **[E3.7e] Y-BYP: SMBJ33CA-class at the coil terminals (E3.7e-4); Y-T04 unchanged** |
| **JB-HM1** | **Hammond 1554WA2GY** + **1554WPL**, **24 × WAGO 2002-1201**, **3 × M20 glands** | — | At **X5350 Y−940 Z1325** (Loco) |
| **WET-RAIL selector (I33)** | **Schneider XB4BD21** 2-position maintained, 1 NO, legend **"WET RAIL"** | — | See E3.7c-6 |

**E3.7c-2 Charge sensing: Grokky RULED.**
- A **4th loco–tender hydraulic line** (dry-break) brings charge pressure to the loco for the **T04 release**. This also answers how the T04 pilot gets pressure.
- **CPS-A/B** (SUCO 0134-459-03-1-009) sit on that line **at the loco** as low-pressure switches and drive KCP-A/B.
- A parted line or open dry-break means pressure loss, so KCP drops: **fail-safe**.
- **Deleted:** Loco's proposed ≥ 420 bar loop-switch option (4 switches, 2 in series per channel).
- **Scope:** the 4th line and its dry-break are **Loco/Tender hydraulic scope. No electrical pins.**
- **Charge levels:** 24 bar nominal, **about 21 bar at low idle (ASSUMED)**.
  - CPS pick-up at 20.5 bar leaves **only 0.5 bar margin at idle**.
  - **CPS 18 / 20.5 and KRPM 800 / 650 are SET AND VERIFIED AT COMMISSIONING** (hot low-idle rpm unknown).
  - If hot idle charge is below 20.5, Loco raises idle or the CPS window is reset (Grokky).

**E3.7c-3 KCP NC into the B0: contact load FLAG, fixed.**
- The Finder 7S minimum load is ≥ 10 mA (Source). A PNOZ m B0 input draws **5 mA (2.5-5.3 mA)** per manual 1002660-EN, Technical details. That is **SHORT**.
- **Fix:** a **1.8 kΩ 1 W resistor from each CHG-OK input to 0 V** at the B0. **[E3.7d, Grokky accepted]** Dissipation 0.32 W at 24 V, 0.46 W at 28.8 V max (46 % of rating). Mount as a DIN component terminal (resistor in a terminal-block housing) or on standoffs, ≥10 mm from wiring duct and neighbouring devices; outside the Pilz housing; label LR-1/LR-2.
  - Contact current: 13.2 mA at 19.2 V, 15.8 mA at 24 V.
  - Resistor power: 0.5 W at 30 V.
  - T0/T1 test-pulse load: ≤ 22 mA of 100 mA.
- An open or shorted resistor reads 0, so it fails safe.
- PE/Source to confirm the Finder minimum. A gold low-load variant would remove the resistor.

**E3.7c-4 PS-BR setpoint: Grokky RULED, ~~5.7~~ [E3.7d] 5.9 bar rising (falling ≈ 5.2 = full release). Hysteresis tolerance: SUCO's 10-30 % band would put the falling point anywhere from 4.1 to 5.3 bar, so the switch must be ordered/set with hysteresis ≤ 12 % (vendor ask), or a tighter-hysteresis part substituted.**
- C4 supply is **6.74 bar**: compressor 7.5 / 8.5, C4 regulator at 7.3, 40 L reservoir.
- The rule (≥ full release + 0.3, ≤ supply − 0.8) gives **5.5-5.94 bar** on the **existing Coremo D 2N 8/8**.
- **[E3.7d] Set PS-BR = 5.9 bar rising, ≈5.2 bar falling (≤12 % hysteresis required).** Confirm against the SUCO 0134 range and hysteresis for the ordered range code.
- The TBD and the D 3N 4+4 alternative are removed.
- **Note:** falling 5.0 is 0.2 bar below full release (5.2). Between 5.2 and 5.0 the calipers begin to drag while the switch stays made. The PE/Grokky should accept this or ask for tighter hysteresis.
- EOT ~~stays at 4.6 / 4.0~~ **[E3.7f] 4.2 / 3.6**. C4 (6/8) uses the same setpoint unless Coach says otherwise.

**E3.7c-5 SF9 seat switch: Loco SS-2 data.**
- **SS-2** is on the fireman seat, **2 channels → I35a / I35b** (+1 DI vs E3.7b). **Occupied OR disagree → reduced ceiling.**
- **Ceilings, from Loco's as-weighed data (newer, so these are used):**

  | | Full | Seat occupied |
  |---|---|---|
  | Forward | ~~34.8 kN~~ **[E3.7g] 33.2 kN** (34.8 as-weighed) | ~~33.3 kN~~ **31.7 kN** |
  | Reverse | 30.2 kN | ~~30.0 kN~~ **29.05 kN** |

- **Difference from Stress:** the Stress formula gives a 35.39 kN level ceiling. Loco's 34.8 is 0.59 kN lower, and Loco also adds a reverse ceiling. The SF9 cap is min(formula cap, Loco ceiling), with protected parameters.
- **[E3.7d] RESOLVED, Grokky accepted Loco's values (33.3/30.0 kN).** ~~Conflict, Loco PROPOSED, pending Grokky:~~ Loco's seat drop is **1.5 kN** fwd and 0.2 kN rev ~~against Grokky's ~3 kN ruling~~ (accepted). It is a protected parameter.
- **Ceiling only (Grokky):** the 28.5 kN floor is not reduced. **Pending Stress:** a 2-crew level start at the 28.5 kN floor must need ≤ 26.68 kN.
- **The always-active ruling stands.**
- **Operating rule OP-CREW-2 (Grokky ADOPTED):**
  - A second crew member must be **seated with SS-2 made before any start and while moving**.
  - **No standing in the cab while moving.**
  - The driver checks the SS-2 cab indicator before each start. The §17 daily checklist adds "SS-2 indicator matches crew count".
- **Cab placards:**
  - **P-CAB-1** "SECOND CREW: REMAIN SEATED - NO STANDING WHILE MOVING", at the fireman seat.
  - **P-CAB-2** "WET RAIL: DRY needs selector + screen ACK, standstill only", at the I33 selector.

**E3.7c-6 SF10.**
- **Excluding routine auto-sand from the WET revert is ACCEPTED** (Grokky). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **XB4BD21 suits I33.** Wire it with the contact **OPEN = WET (left), CLOSED = DRY (right)**, so a broken wire reads WET.
- DRY = the WET→DRY transition plus the **display acknowledge on I5** within 10 s at standstill.
- Add WET / DRY position marks to the "WET RAIL" plate.

**E3.7c-7 SF7 float bypass: Loco data; Grokky ruled the ramp is HYDRAULIC.**
- **[E3.7e SUPERSEDED: PWM ~0.6 A, O22 PWM again, E3.7e-4]** ~~**Y-BYP is a 24 V on/off pilot coil, about 1.25 A (Loco PROPOSED).**~~ Energized = drive, de-energized = float.
- **The 3 s ramp is done by a slow-venting pilot relief**, so the coil just snaps. A hard cut (I = 0) and a PLUS+1 float both give the same ~3 s hydraulic ramp.
- ~~**O22 REVERTS to a plain digital output (no PWM).**~~ **[E3.7e: O22 PWM again]** The E3.7b proportional valve, the +1 PWM output, the PLUS+1 current ramp and the "open-load = float by chain" PWM handling are all withdrawn. O22 still feeds the coil **only through the SF7 hardwired chain** (unchanged).
- **The E3.7b "proportional NO valve" text (§0.13 E3.7b, §6.2 O22, conflict 8, tests 3d+ and 3g) is SUPERSEDED by this item.**
- **Proof switch BYP-OPEN:** M12 PNP NO, **made = open**, to B0 + I31. The **B0 proof window goes from 1.0 s to 3.5 s** (ramp + 0.5 s) pending Loco's proof timing (does it make at crack or at full open?). The PLUS+1 I31 check uses the same window.
- **Test 3g:** with O22 on, open any chain contact. Y-BYP drops at once, the loop ramps over ~3 s, and BYP-OPEN makes ≤ 3.5 s. Repeat via PLUS+1 float: the same ramp.
- ~~**Coil drive:** KCP NO-1 at 1.25 A is OK (E3.7c-1). Home-run VD is **0.93 %** (6.8 m, 16 AWG). TVS as E3.7c-1.~~ **[E3.7f] PWM 0.60 A, VD 0.45 %, SMBJ33CA (E3.7e-4 / E3.7f-2).**

**E3.7c-8 Loco locations, T04 coil, 105-T04-PS.**
- **JB-HM1 at X5350 Y−940 Z1325.** Home run is **6.8 m** (was 6.9 m ASSUMED).
  - VD: Y-BYP 1.25 A → **0.93 %**; **T04-SOL 0.83 A → 0.62 %**.
  - W-HM1a goes up to **18 × 18 AWG**: CPS-A 3, CPS-B 3, BYP proof 3, 105-T04-PS 4, spare 5.
- **Inclinometer pad IP-1 at X5220 Y−154 Z1302.** CAN1 daisy-chain in/out, **about 5.4 m each way** from the MC050 (control stand, entry ~Z1605 ASSUMED).
  - VD at 0.15 A on 0.34 mm² is 0.35 %.
  - It adds about 11 m of CAN trunk, no stub, far inside 250 m at 250 kbit/s.
  - This supersedes the ~X8300 CL mount.
- **105-T04-PS:** 2 channels on the T04 release line. When it opens, it vents the brake pipe and cuts traction (hydraulic/pneumatic).
  - **Electro RECOMMENDS B0 monitoring:** Ch1/Ch2 on test pulses T2/T3 with 0.5 s simultaneity. Open or discrepancy → drop the traction permit and latch, plus the cab alarm.
  - **B0 inputs go from 27 to 29 / 36.**
  - Why not the traction-cut chain: the B0 gives discrepancy detection and a latched diagnosis, and the series chain already carries the valve currents.
  - Wired via JB-HM1 (4 cores in W-HM1a) with 2 M12 cordsets if Loco's switches are M12.
- **T04-SOL** current is now 0.83 A (was 0.9 ASSUMED); KCP NO-2 is OK.
- **24 V load stays 28.4 A** (+0.05 A Y-BYP).

**E3.7c-9 I/O and pins (supersedes the E3.7b totals).**
- **PLUS+1 vs E3.6k: +10 DI** (E3.7b's +9 plus I35b), ~~**no new PWM output** (O22 is a plain DO again)~~ **[E3.7f] +1 PWM (O22 on IOX024-020)**, **+3 CAN nodes** (+2 expansion modules).
- **B0: ~~29/36~~ [E3.7g] 30/36** (+2 for 105-T04-PS, +1 DBK-C coupled-proof).
- **No new J-LT1, J-CC or J-LT2 pins.**
- Confirm the spare MC050 DIs, else add a CAN1 I/O expansion module.

## 1. What the existing design already fixes electrically (inventory)

| Topic | Existing decision | Source |
|---|---|---|
| Drive type | Diesel-hydrostatic. AIE Kubota V3307-TIE4AB-KEA-1 in tender T2 → Danfoss H1P053 (G1 shaft, L35: 350 bar limiter / 400 bar HPRV, charge 24-28 bar). **No battery or electric traction.** | `train/calcs/PE/PF-CT_design_basis.md` §6; `train/drawings/B-601`; `loco/LOCO_BASIS.md` §1 |
| Engine package | 55.4 kW (74.3 hp) at 2,600 rpm **NET INT.**; L3 uses 45.6 kW continuous. **90 A alternator. Control Inc CX-series control panel. Battery cables (no battery). Inline coolant heater.** 5 ft extension harness. SAE B/13T pump drive. Quote dated 10/21/2026, **expires 10/28/2026 (today)** | `aie_quote.pdf`, `aie_p-1.png` |
| Final drive **[L4, Grokky 28 Oct]** | **Chain drive, no gearbox: 4 × Poclain MS05 468/234 cc two-speed motors with built-in spring-applied, hydraulically released brake, 15:45 ANSI 120-2 chain (3:1).** The H1B110 + Dodge option (L3 option A) is dropped | Grokky E3 decision; `ms05.pdf` |
| Speed control | 6 mph governed (owner-selected 28 Oct; PE to confirm). Independent **7 mph overspeed trip → BP vent (emergency) + pump to neutral**, from 2 axle sensors on a separate relay (D1-n) | PE calc D1-f, D1-n |
| Engine anti-stall | 35 kW pump power limit **in software** (**EDC** + PLUS+1; AC-2 dropped in L4). H1P has no hydromechanical limiter | PE calc D1-e; Grokky L4 |
| Anti-slip | Speed sensor per motor. De-stroke the pump/motor if any axle runs above 110 % of the slowest. Also caps the reducer input at ≤ 1,790 rpm | PE calc D1-l, D1-m |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ Sanders | Speed sensors → anti-slip, sanders, 7 mph trip. Wet starts need sand | B-601 drive notes; `stress/out_traction_power.json` |
| Brakes | Automatic air, BP 5.0 / MR 8.5 bar (8 bar feed pipe). Spring-applied air-released calipers on every axle. Relay/distributor valve + aux reservoir per vehicle. Driver's brake valve plus emergency valves in the cab and at the guard position. **Compressor on an engine PTO (AWAIT AIE).** The electric brake compressor and VFD are retired | B-601; `train/tender-lt45-engineering.html` |
| Hotel power | **35 kW continuous (ISO 8528 COP) 120/240 V 1-ph 60 Hz genset in the tender**, a separate Kubota-powered set. Basis model PowerTech PTI-38 (Source Bot; 1-ph reconnect, 43 °C derate in writing pending). Envelope ≤ 1,700×800×1,000, ≤ 900 kg. 45 kW is the alternative and needs a tender re-layout | E-701; PE §8; T-201 |
| AC one-line | Main breaker 175 A 2P. Tender AC panel + staging controller (≤ 33 kW). N-G bond at the genset (separately derived), GEC to frame. Trainline **type W 2/0 3C+G** (195 A ASSUMED), 179 A on the first jumper, VD 2.6 % over 65 m. **#4 XHHW-2 fixed wiring in LFMC [E3.1] 70 A branch per coach.** Jumpers ≥ 200 A locking and interlocked (no live pins exposed). EGC through every jumper. Bonding jumpers across truck pivots | E-701; PE H1-a…d, §10 |
| Coach HVAC | **Already a heat pump in L3:** "one inverter heat-pump (mini-split class) per coach + one RenewAire HE05IN ERV per coach" with the 33 kW staging controller (PE package **§10** design statement; §8 G1-c "inverter heat pumps soft-start"). Coach-climate page: "Retain standard inverter heat-pump/mini-split investigation", COP 2 at 20 °F. Hot-humid demand 31.08 kW (G1-b; 28.68 kW after the E3 brake-charger removal). HVAC unit model **not selected**: CL4 rejected Cooper&Hunter, Bosch and Gree for the above-door pocket. **Note: PE package §9 is coach structure and has no HVAC statement** | PE §10, §8 G1-b/G1-c; `train/txt/coach-climate.txt`; `assumptions_open_items` B10; `coach-climate-cl4/analysis.json` |
| Emergency lighting | Battery-backed for 90 min per coach. Exit/orientation 10 W per coach (plan EL1). GFCI on 120 V receptacles | E-701 note 5; PE §10 |
| Christmas LEDs | **Trim Bot (supersedes F5 strip figures): ~1.26 kW input expected** (~226 m of UL-listed IP65 **Diode LED BLAZE Wet** (4.79 W/m, 2700K, 24 V) in sealed lensed channels; alternate WAC InvisiLED Outdoor; ~1.08 kW LED + ~50 W wreaths at 90 % PSU efficiency). **1,475 W allocated** (coach 300 × 4, loco 175, tender 100), 1.5 kW cap. Groups (F5, rough): static ~1.20 kW at allocation, animated ~0.17 kW. The 85 % controller cap is optional margin. (Stress Bot's earlier 0.8 kW is superseded) | Trim Bot Finish Plan F5 + update; Grokky F2 §4 |
| Interlocks | Platform side gates latched with **proximity-switch interlocks in the traction-enable loop (fail-safe)**. Stowed stairs have proximity switches in the same loop | PE §9 |
| Overhead / structure gauge **[E3.7k: lateral now 2.0 / 2.1 (outside 80<R≤150) / 2.15 m (outside R≤80), Rail basis rev 2.2 / Page 4.2]** **[E3.7j, Rail Page rev 4.0; replaces 4,300/2,000]** | **Height ≥ 4,200 mm ARL (4,650 recommended)**; **lateral ≥ 2.0 m from CL (2.1 m on the outside of curves R ≤ 100 m)**; **NO overhead lines over the track: all crossings underground** (§0.13 E3.7j-3). Train stays inside Loco ENV-1 (Z4050 × Y±1650) | Rail Page rev 4.0; PE C16b; A-001 |
| Fuel | 150 L shared. 5 h evening at full traction + 30 kW genset uses 95 L | PE E-run |
| Route | **Alt D (R60, PRELIMINARY; radius open, chainages will shift): loop 1,696.5 m, CCW from ch 0.** 75 m station ch 95-170, passing siding ch 9.1-249.5 east of the main. Farm-lane crossings likely at ch ~307 / 475 / 1407 (VERIFY). 3 mph slow zones; curves at 6 mph | `route_redline/electrical_interface_D.md` / `.csv` |
| Consist | Loco, tender T2, coaches 1-3 (32 seats), coach 4 accessible (11 seats + 2 bays). 1 crew per car | A-001; design basis §4 |
| Codes | NFPA 70-2023 Art. 400/445/250/522/525; ASTM F2291-23 / F1193 / F770; ASCE 21 [TC]; Ord. 5378 | design basis §2; `county/` |

**Conflicts found (L3 wins unless Grokky rules otherwise):**
1. **Motors. [RESOLVED E3]** Grokky picked L4: MS05 two-speed + chain, EDC pump. The I/O list carries only that option (§6).
2. **Pump.** T-201 still says H1P045. L3 uses H1P053.
3. **Alternator voltage.** The AIE quote does not state it. 12 V is ASSUMED (standard for the V3307).
4. **Coach HVAC.** C-301 says "roof/underfloor unit AWAIT". PE §10 says "inverter heat pump".
5. **Seasonal case gap.** The PE package sizes the genset for **summer hot-humid**. The ride runs in the **Christmas season, in the evening**. No heating case exists in the PE package. **[E2/E3] Electro Bot has run the 20 °F case on the L3 CL1.1 basis (§3.4).** With heat pumps at the COP floor of 1.44 it is 31.25 / 32.75 kW, under the 33 kW shed point. Strip heat is now banned (Grokky E3).
6. **PE section reference.** The E3 brief cites "PE package section 9" for the heat pump. The heat-pump statement is in **§10** (and §8 G1-c). §9 is coach structure.

---
## 2. System architecture
- **Prime movers (tender):** Kubota V3307 traction engine (hydraulic pump + PTO air compressor) and a separate 35 kW genset (hotel AC). Each has its own 12 V starting system.
- **Four electrical systems**, kept separate:
  1. **AC hotel, 120/240 V 1-ph.** Genset → tender AC panel → AC trainline → 4 coach panels. Shore inlet for yard power.
  2. **12 V engine bus (tender).** Kubota battery, starter, 90 A alternator, ECU and Control Inc CX panel, tender sensors and solenoids. Negative is bonded to the engine block (Kubota standard).
  3. **24 V train control bus [APPROVED by Grokky, E3].** Charged by a genset-fed 120 V→24 V **50 A class temperature-compensated** charger (**primary**; upsized E3 after Source Bot). A 12→24 V *isolated* DC-DC unit off the alternator is **backup only** (§5). The **24 V 100 Ah control battery is on the loco.** It supplies the PLUS+1, the safety controller, drive coils, lighting, horn/bell, radio, PA and the coach control boxes. 0 V is bonded to the loco frame at one point only.
  **[E3.7o-11: SUPERSEDED, see §0.13 E3.7o-11 ((1): E-stop chain vents; SDC loop does NOT vent)]** 4. **Safety loop.** Dual-channel and hardwired, through every car to an end-of-train (EOT) loop-back plug. When it de-energizes, it applies the emergency brake (EMV vents BP) and removes traction (pump EDC coils lose supply → neutral).
- **Control architecture:** a Danfoss PLUS+1 main controller and display in the loco cab, plus a PLUS+1 I/O module in the tender at the pump and engine. They talk over **CAN through jumper J-LT2**, and J1939 brings in the Kubota ECU. The PLUS+1 handles performance functions (anti-stall, governor, anti-slip, MS05 two-speed shift, MS05 brake release sequencing, sanding, alerter, RFID slow zones). **Safety functions do not depend on the PLUS+1 software:** e-stop, gates, deadman, 7 mph overspeed (Pilz PNOZ s30-class speed monitor) and EOT continuity are hardwired through a safety controller. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Hotel load management:** a staging/load-shed controller (small PLC + power meter) in the tender AC panel. It drives per-coach HVAC-EN lines and the train-wide DECO-EN (static) and DECO-ANIM-EN (animated) lines in jumper J-CC, plus the local tender deco, loco deco (J-LT3 L2 contactor + J-LT1 pin 11) and cab heater enables.

See `one_line.svg` (proposed E-702).

---
## 3. AC hotel power (120/240 V 1-ph, separately derived)
### 3.1 Load schedule (from `calc.py`; kW at the genset terminals) [rev E3]
> **[E3.6] ERV check: the G1-f basis already holds 4 ERVs (250 W aux + 0.27 kW delta); at 4 × 343 W it is 27.95 / 29.45 kW (§0.12.3).** **[E3.5] Governing hot case is now G1-f (ASHRAE 62.1 OA, one HE05IN per coach, 279 / 126 cfm): 27.85 kW running / 29.35 kW peak at the 1.5 kW decoration cap.** The G1-b table below (524 cfm plan OA, 31.23 / 32.73 at the cap) is kept as a **sensitivity**. Lights reconciliation: Stress's 0.8 kW LED load is already in the 1.26 kW decoration line, no change. Tender 120 V stays 1.05 kW (SENS worst 1.64 kW is handled by shed step 0.5, §3.3). See §0.11.6.

| Load | kW | Source |
|---|---|---|
| Coach HVAC + ERV + coach aux, hot-humid (G1-b 31.08 **− 2.4 kW brake-charger allowance**) | **28.68** | [L3] PE G1-b; Grokky E3 decision |
| ↳ coach aux now 1.888 kW (lighting 112 + fresh-air fan 250 + emergency charger 60 + controls 50 W per coach) | (inside) | L3 CL1/EL1 `lighting_budget` |
| ↳ coach **cove light** = interior lighting, inside the EL1 interior allowance (70 W LED per coach); never shed, outside the decoration cap | (inside) | Trim F5 |
| Decorations, Trim expected (~226 m BLAZE Wet 4.79 W/m ≈ 1.08 kW + ~50 W wreaths, ÷ 0.90 PSU) | **1.26** | Trim Bot update (supersedes F5's 1.37) |
| ↳ at the Trim F5 allocation (300 × 4 + 175 + 100 W) | 1.475 | Trim Bot F5 |
| ↳ at the 1.5 kW train-wide cap (check case) | 1.50 | Grokky F2 §4 |
| ~~Added sconce/cove lighting 0.3~~ | **0** | **Removed E3.** Sconces dropped (F5); cove already in EL1, so it was double-counted |
| Tender 120 V: 24 V control charger (kept at 1.05 kW as a conservative figure; E3.2 26.4 A × 26.8 V / 0.85 = 0.83 kW, was 25.9 A × 27.6 V / 0.85, incl. the E3.1 gate/stair sensors, PA/scene audio, the 24 V crew fan, the 24 V EDC coil and the BrightSign worst case), 12 V maintainer, tender lights | **1.05** | [ASSUMED]; E3.1 (was 1.00 in E3, 0.90 before the Source Bot flags |
| Cab heater 120 V, ≤ 1.5 kW (2-stage) | 0 hot / 1.5 cold | Grokky F2 Q5. PLC enables it only below 10 °C outdoor |
| **Running, hot-humid (expected decorations)** | **30.99** | util 0.885 of 35 kW; 2.01 kW under the 33.0 kW shed point |
| Running, hot-humid at the F5 allocation / at the cap | 31.21 / 31.23 | |
| + one inverter soft-start step (G1-c) | 1.5 | [L3, ASSUMED there] |
| **Peak (expected / allocation / cap)** | **32.49 / 32.70 / 32.73** | util 0.928 / 0.934 / 0.935; **0.51 / 0.30 / 0.27 kW under the shed point** |
| Hot dry evening at cap | 26.94 run / 28.44 peak | util 0.81 peak; no shed |
| 62.1 OA case at cap | 27.85 run / 29.35 peak | util 0.84 peak; no shed |

**Reconciliation:**

| | G1-b | Decorations | Added lighting | Tender 120 V | Total |
|---|---|---|---|---|---|
| Grokky F2 | 31.08 | 0.8 | 0.3 | — | 32.18 |
| Electro E2 | 31.08 | 0.8 | 0.3 | 0.9 | 33.08 |
| **Electro E3** | **28.68** (−2.4 brake charger) | **1.26** (Trim) | **0** (double count removed) | 1.05 | **30.99** |

**Readings (E3):**
- **The hot-humid design hour does NOT shed decorations.** Even at the 1.5 kW cap with a soft-start step, the peak is 32.73 kW, under the 33.0 kW shed point. Grokky said shedding decorations on the design hour would be acceptable if the peak were still over 33 kW. It is not, so there is no routine shed. The shed ladder (§3.3) is kept for defrost/soft-start coincidence and abnormal hours.
- The margin is small (0.27-0.51 kW at peak), so the PLC staging must stay in.
- **The procurement spec stays 35 kW COP at 43 °C** (Grokky E3). A "35 kW at 25 °C" set gives only 32.1 kW at 43 °C (Stress Bot), which is below the 32.49 kW peak.
- The 45 kW set is not selected. It is kept only as a reference row in `calc_out.json` (`trainline.45kW_reference_not_selected`).

### 3.2 Genset (35 kW COP at 43 °C, Grokky E3) and the 45 kW reference
| Item | **35 kW (selected)** | 45 kW (reference only, not selected) |
|---|---|---|
| Rated current at 240 V | 145.8 A | 187.5 A |
| Main OCPD (NEC 445.12, ≥ 115 %) | ≥ 167.7 → **175 A 2P** [L3] | ≥ 215.6 → 225 A 2P |
| First trainline cord | **2/0 type W 3C+G**, 179 A @125 % vs 195 A (0.92) | 4/0 type W 3C+G |
| VD over 65 m (lumped / distributed) | 2.56 % / 1.6 % | 2.11 % / 1.32 % |
| Jumper connector | ≥ 200 A switch-rated | ≥ 250 A class |
| Shed threshold | 33.0 kW | 42.5 kW |

Cord ampacities must be verified by the electrician against NEC Table 400.5(A) for the listed cord actually bought.

### 3.3 Load-shed scheme [PROPOSAL, rev E3]
The power meter measures CTs on genset L1/L2. A small PLC (AutomationDirect CLICK PLUS class) drives 24 V signals.
- In J-CC: **HVAC-EN-1…4**, **DECO-EN** (static; each coach box drives its own decoration contactor) and **DECO-ANIM-EN** (animated; **J-CC pin 14**, formerly spare).
- Locally in the tender panel: the tender decoration contactor and animated enable, the J-LT3 L2 loco-decoration contactor, **DECO-ANIM-EN-LOCO ([E3.6h] now over CAN: tender I30 → loco O21; was J-LT1 pin 11**, and **CAB-HTR-EN / CAB-HTR-LO**.

| Step | Trigger (35 kW set) | Action |
|---|---|---|
| **0.5** [E3.5, APPROVED] | > 32.5 kW for 5 s | **SENS 24 V charger current-limited or paused** (remote enable / current-limit input); battery carries the 24 V bus; **override: bus < 24.0 V → charger on**. Worst charger draw 1.64 kW (Stress) vs 1.05 kW allowance |
| **1a** | > 33.0 kW for 5 s | **ANIMATED decorations off** (DECO-ANIM-EN low): wreath twinkle ~19 W per coach, loco chase + smokebox wreath ~93 W; **~0.17 kW** |
| **1b** | still > 33.0 kW **10 s** after 1a | **STATIC decorations off** (DECO-EN low): all coach, loco (J-LT3 L2) and tender deco contactors drop; ~1.20 kW (up to 1,475 W allocated) |
| 2 | still > 33.0 kW 30 s after 1b | One coach's HVAC compressor (heating or cooling) to minimum/off, **rotating every 10 min** (L3 staging) |
| 3 | > 34.4 kW for 5 s | Second coach compressor to minimum/off. Cab heater to its low stage (750 W) |
| 4 | > 35.0 kW for 2 s, or genset < 58.5 Hz, or genset pre-alarm | All compressors off. Cab heater off. ERV fans stay on |
| Restore | < 31.0 kW for 120 s | One step at a time, last-shed first. **Static decorations come back before animated; animated is restored last** |
| **Restart stagger** [E3.5, APPROVED] | after any genset start/restart | HVAC contactors / HVAC-EN closed **one coach at a time, ≥ 30 s apart** (+ 3 min anti-short-cycle), unless Mitsubishi confirms a demand input |
| **Never shed** | — | Emergency-light charging, 24 V control/PA charger (**soft-limited only, step 0.5; never below the 24.0 V override**; it feeds the crew fan), ERV ventilation, **interior lights incl. the coach cove light**, PA/intercom |

**Interlock: animated never runs while static is shed.**
- PLC: DECO-ANIM-EN = DECO-EN AND (animated permitted).
- Hardware: each animated controller is powered from the static Class 2 supplies, behind the DECO-EN contactor. It is enabled through its 24 V enable input by a DECO-ANIM-EN relay in the coach box. When static drops, animated loses power regardless of the signal.

This uses Trim's option "a separate DECO-ANIM-EN enable". No extra 120 V contactor or PSU is needed.

**Notes:**
- The 85 % controller output cap is now **optional margin** (Trim update). The allocation (1,475 W) and the 1.5 kW cap still bound the input.
- Inverter mini-split units often have no external demand input. Coach Bot / Source Bot need to confirm a demand-limit or dry-contact input on the HVAC unit chosen. Cycling the outdoor unit contactor is the last resort, with a 3 min anti-short-cycle delay.
- Owner may reorder the ladder (it is a PLC setting).

### 3.4 Winter 20 °F heating case: HEAT PUMPS ONLY [rev E3]
**Decision (Grokky E3):**
- **Strip heat is banned.** Heat pumps only.
- **COP ≥ 1.44 at 20 °F, including defrost, is the spec floor.**

**Is the L3 HVAC already a heat pump? Yes.**
- **PE calc package §10** (`train/calcs/PE/PF-CT_PE_calc_package.md`, HVAC design statement): "one inverter heat-pump (mini-split class) per coach + one RenewAire HE05IN ERV per coach", with the 33 kW staging controller.
- §8 G1-c: "inverter heat pumps soft-start".
- **Coach-climate page** (`train/coach-climate.html`; text `train/txt/coach-climate.txt`): "Retain standard inverter heat-pump/mini-split investigation"; the 20 °F case assumes **COP 2**, with no heat-recovery credit.
- `assumptions_open_items` B10: "Mobile-rated heat pumps".
- E-701 labels each coach unit "Heat pump (inverter)".
- **Correction:** the brief cites PE §9. **§9 is coach structure and contains no HVAC statement.** The source is §10 (and §8 G1-c).
- The unit model is still **not selected** (CL4 rejected three units for the above-door pocket). So the spec must carry the heat-pump-only and COP-floor requirements.
- **[E3.1] Coach Bot has now picked 2 × Mitsubishi MSZ-FS12NA / MUZ-FS12NA per coach. It does NOT meet the cooling load and is marginal on heat; see §3.4A. The design basis in this section is unchanged.**

**Basis:** L3 CL1.1 `coach-climate-cl1/analysis.json.gz`, condition `winter20` (20 °F out, 68 °F in, envelope "retained", plan OA, door flow, people/equipment gains). `calc.py` reproduces CL1's 36.06 kW thermal exactly.

**Per-coach heat-pump table: heat OUTPUT is not electrical load.** Coach Bot read the 9.8 kW heat output as electrical load. Electrical input = heat output ÷ COP.

| Coach | Heat output needed at 20 °F, occupied (thermal) | Electrical input at COP 2.0 (CL1) | **Electrical input at COP floor 1.44** | Hot-humid cooling: electrical input already inside G1-b | Empty-car warm-up output (no pre-heat) |
|---|---|---|---|---|---|
| C1, C2, C3 regular (each) | **9.83 kW** (33.5 kBtu/h) | 4.92 kW | **6.83 kW** | **7.29 kW** (18.22 kW cooling after ERV, COP 2.5) | 12.73 kW |
| C4 accessible | **6.56 kW** (22.4 kBtu/h) | 3.28 kW | **4.56 kW** | **4.66 kW** (11.64 kW cooling) | 8.03 kW |
| **Train (4 coaches)** | **36.06 kW** | 18.03 kW | **25.04 kW** | **26.52 kW** (= G1-b HVAC part) | — |

**At the COP floor, each coach draws LESS electrical power in winter than it already draws for cooling in the hot-humid case.** The winter HVAC electrical load is therefore already covered by the 31.08 kW basis.
- The hot-case split is by CL1 `day110humid` shares. ERV ε 0.55 is credited on cooling, as in L3 G1-b.
- Winter has no ERV credit (conservative).

**Winter totals (decorations at the 1.5 kW cap, cab heater 1.5 kW on, tender 1.05 kW, coach aux 1.888 kW, ERV fan delta 0.27 kW, + one 1.5 kW step):**

| Case | Thermal kW | HVAC elec. kW | **Running kW** | **Peak kW** | vs 35 kW (shed 33.0) |
|---|---|---|---|---|---|
| W1 CL1 basis: no ERV credit, COP 2 | 36.06 | 18.03 | **24.24** | 25.74 | 0.73, no shed |
| W2 ERV sensible recovery ε 0.55 [ASSUMED for heating], COP 2 | 21.05 | 10.53 | 16.73 | 18.23 | 0.52, no shed |
| **W3 no ERV, COP floor 1.44** | 36.06 | 25.04 | **31.25** | **32.75** | 0.94, **no shed (0.25 kW margin)** |
| W4 pre-heat, empty cars, OA dampered to 20 %, COP 1.44 | 24.39 | 16.93 | 23.14 | 24.64 | 0.70, no shed |
| W5 higher glazing U (5.7), no ERV, COP 1.44 | 38.97 | 27.06 | 33.27 | 34.77 | 0.99, **decorations shed (1a/1b)**; stays under 35 kW |
| ~~Strip heat (COP 1)~~ **BANNED**, reference only | 36.06 | 36.06 | 42.27 | 43.77 | 1.25, over 35 kW |

**Winter readings:**
- At the COP floor the occupied 20 °F case is 31.25 / 32.75 kW, under the shed point.
- The minimum COP that keeps the peak under 33 kW is **1.43**, and under 35 kW is **1.32**. **The 1.44 floor works.**
- Only the higher-glazing-U sensitivity (W5) sheds the decorations, and it still holds under 35 kW. This is acceptable per Grokky's rule.
- **Heat-pump output at 20 °F** (not nominal) for Coach Bot:
  - regular coach ≥ **9.8 kW**
  - accessible coach ≥ **6.6 kW**
  - Or accept a pre-heat period with OA dampered (W4) instead of the 12.7 / 8.0 kW empty-car warm-up output.
- In winter, the ladder's stage 2 rotates a **heating** compressor to minimum.
- The air-dryer heater (12 V, 100 W) and the battery/engine heaters run only on shore power or the alternator.

### 3.4A Coach Bot HVAC pick check: 2 × Mitsubishi FS12 per coach [E3.1] — **UNDERSIZED, flag to Grokky**
**What Coach Bot proposes** (`/workspace/coach_package/hvac_heat_pump_selection.md`, `electrical_provisions_for_electro.md`, E-341/E-342): 2 × MSZ-FS12NA wall indoor units (HP-ID1/ID2, end-wall pockets) + 2 × MUZ-FS12NA underslung outdoor units (HP-OD1 Y+, HP-OD2 Y−) per coach, each on a 2P 15 A breaker; about 3.72 kW winter input and 2.30 kW at 95 °F per coach.

**Check: capacity at the design conditions, not nominal** (`calc.py` → `calc_out.json` `hvac_fs12_check`). Sources: Mitsubishi submittal MSZ-FS12NA/MUZ-FS12NA (maximum capacities and inputs) and the Mitsubishi FS service manual OBH873B §7-1 performance tables (shape of capacity vs outdoor temperature, rated speed, scaled to the maximum capacity: **ESTIMATE**; Mitsubishi to confirm with extended-temperature data).

| Per coach (2 × FS12) | Needed (L3 basis) | 2 × FS12 delivers | Coverage | Shortfall |
|---|---|---|---|---|
| **Cooling, regular coach, 43 °C (110 °F) hot-humid design hour** | **18.22 kW** thermal (after ERV) | **≈ 7.2 kW** (2 × 3.59; IWB 71 °F: 7.7 kW) | **39 %** | **≈ 11.0 kW** |
| Cooling, regular coach, at 95 °F (maximum capacity, submittal) | 18.22 kW | 7.97 kW (2 × 13,600 Btu/h) | 44 % | 10.3 kW |
| **Cooling, accessible coach C4, 43 °C** | **11.64 kW** | **≈ 7.2 kW** | **62 %** | **≈ 4.5 kW** |
| **Heating, regular coach, 20 °F occupied** | **9.83 kW** | **10.42 kW** steady-state maximum (2 × 17,770 Btu/h, interpolated 17 °F 17,410 / 47 °F 21,000); 10.20 kW at 17 °F | +6 % steady-state | Fails if the integrated **defrost penalty > 5.6 %**; at a typical ~10 % it is **≈ 9.4 kW (short 0.5 kW)**. Published data exclude defrost → **not demonstrated** |
| Heating, accessible coach C4, 20 °F | 6.56 kW | 10.42 kW | +59 % | OK |
| Heating COP at 20 °F (steady) | ≥ 1.44 floor | ≈ 2.78 (3.74 kW input per coach at max) | OK | — |

**Verdict:**
- **2 × FS12 is UNDERSIZED for cooling on every coach: about 39 % of the regular-coach design load and about 62 % of C4's at 43 °C.** Even at 95 °F it gives 8.0 kW vs 18.2 kW. Coach Bot's own selection note says it covers roughly 85 °F evening operation; the L3 hot-humid design hour needs about 18-19 kW thermal per regular coach.
- **Heating is MARGINAL for the regular coaches** (+6 % before defrost) and fine for C4.
- **The load did not drop.** The FS12's 2.30 kW at 95 °F is low because it moves less than half the heat, not because the coach needs less. Coach Bot's statement that the FS12 load is "below the CL1 18.0 kW" compares electrical input with a thermal load and should not be used.
- **Therefore the hot and winter cases are NOT re-run with the FS12 inputs.** The genset basis stays at the L3 PE value: **7.29 kW cooling input per regular coach, 26.52 kW train HVAC input in hot-humid; winter at the COP 1.44 floor**. Key numbers after the other E3.1 changes (24 V sensors, +0.05 kW tender charger): **hot-humid 30.99 / 32.49 kW**, **winter W3 31.25 / 32.75 kW**, no design-hour shed.
- For information only (not a design case): with the FS12 installed the winter 20 °F train load would be about 21.2 / 22.7 kW (4 × 3.74 kW HVAC input); a hot-case figure with the FS12 is meaningless because the coaches would be under-cooled.

**FLAG TO GROKKY (decision needed):**
1. **Upsize** to reach ≥ 18.2 kW (regular) / ≥ 11.6 kW (C4) at 43 °C and ≥ 9.8 / 6.6 kW at 20 °F including defrost: e.g. 2 larger mobile-suitable ducted/ceiling units per coach, or a packaged roof unit (needs a raised roof-height limit). Electrical provisions (feeder, 70 A JB breaker, 10 AWG HVAC branches, 30 A disconnects, 4 spaces) are already sized for this.
2. **Or accept a reduced cooling scope** (evening-only, ~85 °F, as Coach Bot states). This is an owner/PE decision on the design condition, not an electrical one. If accepted, the L3 G1-b basis would be re-derived by the PE, and only then would I re-run the hot case.
3. Coach Bot's **fallback Candidate B** (1 × PUZ-HA36NKA + PAC-SC36NA-E per coach, MOCP 40 A, about 5.34 kW / 3.09 kW input, 187 kg, deletes a B-end stair under SCP-06B) is about 10.5 kW nominal cooling: **also short of 18.22 kW at 43 °C**; same check needed before it is adopted.
4. Mitsubishi must also confirm: a demand-limit / on-off input on the MSZ-FS; mobile/vibration use; capacity at 43 °C ambient (the FS operates to 115 °F DB); the integrated defrost penalty at 20 °F.

### 3.5 Shore power / yard pedestal [rev E3: inlet position decided]
- **Site:** a 120/240 V 50 A RV-type pedestal (licensed electrician; NEC 551/525 as applicable; GFCI). Rail Bot's recommended site is **east of the siding, ch 0+190 to 0+203, 3.5 m east of the siding CL** (8.0 m from the main CL). It is about 16 m from the building cluster (utility source); the feed is bored or ducted under the main and the siding in a tie crib (about 25-30 m including the riser; **[E3.7j] ≤ 32 m with the 1.6 m shift; 6 AWG Cu min, VD 1.7 % at 40 A / 240 V; under-track crossing per §0.13 E3.7j-3**). Bollarded, clear of the K-401 corridor and the TO-N throw (ch 231-249).
- **Train stabled overnight on the siding, loco at the north end, facing the CCW running direction.** The east side is therefore the train's **RIGHT** side.
- **Inlet position (DECISION E3):**

| Item | Value |
|---|---|
| Car | **Tender** (transfer switch, AC panel and chargers are there) |
| Side | **RIGHT** (east when stabled on the siding, loco north) |
| Position on car | **[E3.2] Tender X2700** below deck between bearers X2500/X3100 (was X3100), about Z800 ATR, wet-location cover; body side at 1,300 mm from the track CL |
| **Distance from the train's front coupler (loco front coupler face)** | **14.7 m ± 0.3 m [E3.2]** (75 + 11,150 + 800 + 2,700) |
| Pedestal placement rule | **[E3.4] pedestal ch = head-end stop ch − 14.4 m (Rail Bot, all options)** (was 14.7 m [E3.2]) |
| Pedestal UTM [E3.6, Rail] | **[E3.7j, **RELEASED [E3.7k, Rail combined reply]**] F ch 179.8: ≈ E 723934.40 / N 4054978.41 (ESTIMATE, 1.6 m along 163.1°; Rail to issue).** ~~F ch 181.4: E 723933.93 / N 4054979.94.~~ A ch 143.3: E 723939.18 / N 4054927.66. D ch 189.9: E 723912.20 / N 4055053.91. E ch 197.1: E 723929.97 / N 4055000.28 | **[E3.7l-2] Rail rev 2.4: ch 173.2, E 723936.29 / N 4054972.11.**
| Recommended | **[E3.7j] Layout F, Rail Page rev 4.0 (FP at 3.8 m centres): SIDING STOP MARK ch 194.2 → pedestal ch 179.8 (**RELEASED [E3.7k, Rail combined reply]**).** ~~[E3.4] Layout F: SIDING STOP MARK ch 195.8 → pedestal ch 181.4.~~ (Alt D, superseded: pedestal ch 190.0 / stop ch 205.1; [E3.6] Rail: D pedestal ch 189.9) | **[E3.7l-2] SIDING STOP 187.6 → pedestal 173.2.**
| Cord | 50 A 125/250 V 4-wire, **25 ft (7.6 m) Ericson 63ASO 6/3 + 8/1 [E3.2]**, SS2-50-class connector. Lateral reach 3.5 − 1.3 = 2.2 m, so it covers about ±5 m of stopping error or a pedestal anywhere in ch 190-203 |

  - [Alt D, superseded by layout F in E3.4] Rail Bot must confirm that the TO-N clearance (fouling) point is beyond ch 205.1 on the siding (the parallel straight ends at ch 203.0). If the head end must stop at ≤ ch 203.0, keep the pedestal at ch 190; the 25 ft cord covers the 2 m offset.
  - The ±0.3 m tolerance is there because A-001's dimension chain does not close exactly on the 64,182 mm overall. Grokky to confirm the coupler-face datum.
- **Tender:** a 50 A inlet + a **manual transfer switch that switches the neutral**. The genset neutral is bonded to ground, so the neutral must switch to avoid a parallel N-G path on shore power. The switch is interlocked so the genset and shore supply can never be paralleled.
  - **[E3, Source Bot Q1] 3 poles is correct:** on 120/240 V 1-ph, L1 + L2 + N is 3 poles, so a 3P switch switches the neutral. (E2 said "4-pole", which only applies to 3-phase. The ground is never switched.)
  - **Rating correction (Electro E2 error):** the switch sits between the sources and the panel, so it carries the **full panel load: 145.8 A at 35 kW behind a 175 A main**. E2's 60 A was wrong, and Source Bot's **Socomec SIRCOVER 41503012 (UL 1008, 3P, 100 A) is too small**. Spec: **3P UL 1008 manual transfer switch, ≥ 200 A, I-0-II**, with an aux contact (Socomec 4159 0021 class) to the PLC; the same SIRCOVER UL family in the 200 A frame is acceptable if Source Bot confirms the PN. Place it in a NEMA 3R/4X enclosure.
  - **Genset leads (NEC 445.13):** the PTI-38 nameplate is 38 kW = **158 A**, so the leads to the first OCPD must carry 115 % = **182 A**. Use **3/0 Cu 90 °C** (225 A × 0.87 at 43 °C = 196 A); 2/0 gives only 170 A. The 175 A main protects the generator (≤ 115 %). Staging still caps the load at 35 kW.
- **Shore power feeds:**
  - the 24 V and 12 V battery chargers
  - the Kubota inline coolant heater (AIE line item; wattage AWAIT)
  - genset block heater
  - emergency-light charging
  - decoration test
  - coach lights for cleaning
- HVAC is **locked out on shore power** by a transfer-switch aux contact into the PLC, because 50 A cannot carry it.

---
## 4. Inter-car AC cords and connectors (NEC Art. 400 / 525)
- **J-AC (tender→C1, C1→C2, C2→C3, C3→C4):** 3P+G (L1, L2, N, EGC).
  - Connector: **switch-rated, dead-front, locking**, ≥ 200 A (35 kW), e.g. **Meltric DS200-class decontactor**. It cannot be made or broken under load and no live pins are exposed (E-701 note 2). The car side is a receptacle with the cord plug on the cord. The live side is always the female receptacle on the upstream (tender-ward) car.
  - Cord: type W 2/0 3C+G (or 4/0) on the tender→C1 jumper. Downstream jumpers carry less (C1→C2 about ¾ of the load). Keeping **2/0 everywhere** gives one spare cord type [ASSUMED for simplicity].
  - Cord length: drawbar DB-1473 gives a gap of about 1.27 m between underframes (pin ≈ 100 mm beyond each 10,160 frame, from C-301 pin c/c 10,360) [derived]. ~~Use 2.5 m cords with a supported drip loop~~ **[E3.6f] superseded: supported loop, saddles at Z720 210 outboard, free cord 1,000 ±50 (§0.12.9)** clear of the drawbar and safety chains. Check the R100 (and R50/R45, if adopted) outside-gap extension in CAD.
  - Strain relief: Kellems-type cord grips at both ends. Cord hangers keep the cord ≥ 300 mm above the rail head and away from the brake hoses.
- **Coach tap [E3.1, Coach Bot E-341/E-342 locations]:** the through-train run inside each coach is **fixed wiring RC-AC-A → JB-1 → RC-AC-B: 3 × 3/0 XHHW-2 Cu + #6 Cu EGC in LFMC** along Coach Bot's RW-AC raceway (Y+ side, Z 450-560). 2/0 XHHW-2 would give 195 A × 0.87 = 170 A at 43 °C, under the 175 A main, so **3/0** (225 × 0.87 = 196 A; 200 A at 75 °C terminals). The trainline **junction box JB-1** (NEMA 4X, 400 × 300 × 150, Cu bus or Polaris-type taps, **70 A 2P breaker inside**) is on the underframe strut at X 1,250-1,650, Y+ 960…1,260. JB-1 → coach panel: **3 × #4 XHHW-2 + #6 EGC in LFMC** (~9.5 m via RW-AC and riser RS-PNL; 95 A × 0.87 = 82.7 A; 85 A at 75 °C ≥ 70 A; VD 0.6 % at 70 A). **Not #4 SOOW as E3 said:** Coach Bot routes it as fixed wiring through the floor and NEC 400.12 does not allow flexible cord as a substitute for fixed wiring or through floors. Conduit size: Coach Bot shows 2 in LFMC for RW-AC; 3 × 3/0 + 3 × #4 + EGCs plus the HVAC branch in one raceway likely needs **2-1/2 to 3 in** (electrician to check NEC Ch. 9 fill and 310.15(C)(1) adjustment for > 3 current-carrying conductors; separate raceways for the through-run and the panel feeder avoid the derating). Tap rules (240.21) / feeder protection are for the electrician to confirm.
- **Coach panel [E3.1]:** **Square D QO112L125PGRB, 125 A main-lug, 12 spaces, 120/240 V, NEMA 3R** (Source Bot), at Coach Bot's **PNL-1, B-end vestibule, Y+ side** (§14). **Depth conflict:** the QO112L125PGRB is about 375 W × 481 H × 115 D mm vs Coach Bot's 360 × 100-deep envelope (Z 1,500-2,100). Fix proposed to Coach Bot: either **flush/partly recess** it, or keep it surface-mounted and **lower it so its bottom (leading) edge is ≤ 685 mm AFF** (ADA 307.2: objects with leading edges 685-2,030 mm AFF may protrude ≤ 100 mm into circulation), e.g. Z 1,480-1,961 (AFF 667-1,148), Y 450…825, which leaves 35 mm to DECO-1 at Y 860. NEC 110.26 working space (≥ 762 mm wide × 914 mm deep in front, ≥ 1.98 m high) must be kept clear in the vestibule; electrician/AHJ to confirm with the C-304 vestibule layout.

| Breaker | Circuit |
|---|---|
| **2P 15 A** [E3.1, PROVISIONAL] | **HVAC-1: Mitsubishi MUZ-FS12NA OD1** (MCA 10 A, MOCP 15 A) **[E3.6 Coach C4: A-end R2 hood, RW-HV1 10.83 m [E3.7b Y430] → DS-1 → OD1, VD 0.42 %, §0.12.1; FS12 do NOT order, G14]**. **Coach Bot's pick is UNDERSIZED for cooling (§3.4A)**, so wire the branch for the likely replacement: 10 AWG (2P 30 A class) to a 30 A NEMA 3R/4X non-fused disconnect within sight of the outdoor unit (NEC 440.14) |
| **2P 15 A** [E3.1, PROVISIONAL] | **HVAC-2: MUZ-FS12NA OD2** **[E3.6 Coach C4: B-end R2 hood, RW-HV2 3.07 m [E3.7b Y430] → DS-2 → OD2, VD 0.15 %, §0.12.1; the underfloor Y− location and the X5,400 cross-under are DELETED]**; same 30 A disconnect |
| (spaces as above) | If Coach Bot's fallback Candidate B (1 × PUZ-HA36NKA + PAC-SC36NA-E, MOCP 40 A) is chosen instead, the two 2P15 become **one 2P 40 A** on 8 AWG; the space count is unchanged. **The coach feeder and JB-1 70 A breaker stay sized for the PE basis (7.29 kW HVAC input per coach), not for the FS12.** |
| **1P 20 A** [E3.6] | **ERV HE05IN 120 V, 343 W (2.9 A), RW-ERV 12 AWG in 3/4 in LFMC to the roof pod GL-E (§0.12.2); lockable breaker = disconnecting means (PE)**. **[E3.6d] OFF in SHORE via ERV-OFF (J-CC 33)** |
| 1P 15 A × 2 | interior lights, odd/even fixtures |
| 1P 15 A, unswitched | emergency units |
| 1P 20 A GFCI | receptacles |
| **1P 20 A GFCI (Class A) → 25 A AC-1 contactor (24 V coil, DECO-EN)** | **DECORATION branch [E2]**. Feeds 4 × 96 W 24 V Class 2 LED supplies in a NEMA 4X box inside the body (300 W allocation per coach, 3.0 A at 120 V, branch util 0.19). Class 2 24 V leads go out to the exterior strings through wet-location connectors with in-use covers. **No 120 V on exterior strings** |
| 1P 15 A | coach 24 V PSU / intercom spare |

- **[E3.1] Space count:** 2 × 2P15 HVAC (4) + ERV (1) + lights (2) + emergency (1) + receptacles (1) + decoration (1) + 24 V/intercom (1) = **11 of 12 spaces** in the QO112L125PGRB. **[E3.6c] Space numbers: `panel_schedules.md` §B (coach 4 legs mirrored).**
- **[E3.1] Indoor/outdoor interconnect** (Mitsubishi S1-S2-S3, 230 V on S1-S2) is **power-limited wiring at line voltage, not Class 2**: run it in the AC raceway / Y+ EMT eave cove (RW-INT AC side), never with the Class 2 control, PA or decoration leads.
- **[E3.1] Demand limit:** the 4 HVAC-EN lines (J-CC 9-12) need a dry-contact input on each unit. **Mitsubishi has not confirmed a demand/on-off input on the MSZ-FS** (CN105/CN24-type adapter, Coach Bot OPEN item). Until confirmed, the shed ladder (§3.3) cannot rely on the FS12; the fallback is a contactor in the HVAC branch (hard off, not a modulated demand limit) or Candidate B's PAC-SC36NA-E with a demand input.

- **GFCI:** all 120 V 15/20 A receptacles, **every decoration branch, and the J-LT3 cab-heater/loco-deco jumper** (Class A, 5 mA) [NEC 525.23]. The interior lighting and HVAC that patrons can reach are fed from 15/20 A 120 V branches, so GFCI them too where they are "readily accessible to the public" (electrician/AHJ).
- **Separation:** no 120/240 V and Class 2 control in the same connector or raceway. J-AC and J-CC are separate connectors and cords.

---
## 5. DC systems
### 5.1 12 V engine bus (tender) [AIE / ASSUMED]
- **Cranking battery:** 12 V Group 31 AGM, ≥ 900 CCA, about 100 Ah (the quote has cables only). Confirm the CCA against the Kubota manual for −5 °C December mornings.
- **Genset (Source Bot pick PowerTech PTI-38):** needs its **own 12 V start battery, ≥ 500 CCA, not included with the set** → added to the buy list (D2a). It is charged by the genset's own 50 A engine alternator, with a shore-powered maintainer. It is separate from the V3307 cranking battery.
- **Alternator:** 90 A nameplate, about **63 A usable** hot (70 % ASSUMED).

| Case | Load | Alternator util |
|---|---|---|
| Engine loads only (ECU/CX panel, fuel pump, sensors incl. **oil-cooler temp switch + sender**, compressor/dryer solenoids, dryer heater, lights). The PLUS+1 tender module + EDC coil move to 24 V (recommended 24 V EDC coil) | **16.7 A** | 0.27 |
| Genset off, alternator **backup** charging through the 15 A DC-DC | 50.8 A | 0.81 |
| (For reference) if the alternator had to carry the whole 24 V bus | 75.7 A | 1.20, not allowed. This is why the alternator is backup only |

**Decision [APPROVED by Grokky, E3]:**
- The 24 V bus is charged **from the genset** by a 120 V→24 V charger, **upsized to a 50 A class [E3, Source Bot flag]**, UL-listed, **temperature-compensated with a remote battery temperature/voltage sense at the loco battery**. The Iota DLS-27-40 that Source Bot found is 40 A and has no temperature compensation of its own, so it does not meet this as-is. This is the **primary** source.
- The isolated 12/24-15 DC-DC (Victron Orion-Tr Smart 12/24-15 isolated) off the 90 A alternator is **backup only**. It is enabled automatically when the genset is off or the charger has faulted (charger-OK relay → DC-DC remote-on).
- **The hydraulic oil cooler's fan is hydraulically driven** on the charge/case circuit (Grokky E3), so it is **not an electrical load**. The cooler sits on the **tender left wall about X3455-4145** (Tender Bot). Electrically it only gets:
  - a **temperature switch** (high-oil-temperature alarm / traction derate), and
  - a **temperature sender** (4-20 mA or NTC) to the PLUS+1 tender module (I27/I28 in §6.2).

**Wiring:**
- Starter cable: 2/0 (per the AIE harness); fuse the main cable at the battery with an ANL/MRBF class fuse sized to the alternator.
- Battery disconnect: lockable master switch (Blue Sea / Cole Hersee class) at the tender walkway, reachable from the ground.

### 5.2 24 V train control bus
- **Load [E3 after Source Bot]:** **25.9 A average, 623 W** [E3.1: + 36 RSS 36 gate/stair sensors 1.8 A + Pilz EF 16DI 0.1 A]; **37.5 A worst case with the TOA A-2240 PA at full output (15 A)** (`calc_out.json` dc.loads24, dc.charger_check).

| Load | A |
|---|---|
| PLUS+1 + display (Danfoss MC050-155 + DM430E) | 1.5 |
| PLUS+1 tender pump controller + **H1P053 EDC 24 V coil** (0.92 A max, one of A/B) [moved from 12 V] | 1.5 |
| Drive valves (L4): MS05 two-speed selector + MS05 brake-release solenoids | 2.0 |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ Sanders | 0.8 |
| Safety relays + EMV | 1.2 |
| Headlight | 2.1 |
| Markers / number boards | 1.3 |
| Cab lights | 1.3 |
| Whistle / bell-ringer valves | 0.3 |
| Crew fan (allowance kept; the 16 W TruckLife fan is CE-only, US-listed fan still a gap) | 2.5 |
| Radio | 1.5 |
| 4 coach boxes | 1.6 |
| EOT markers | 0.3 |
| **PA amp TOA A-2240** (average; **15 A at full output**) | 3.5 |
| BrightSign HD225 via 24/12 V DC-DC (3 A connector rating, worst case until measured) | 1.65 |
| UHF RFID reader | 0.5 |
| Ethernet switch | 0.2 |
| Coach 24 V threshold strips (gate-open only) | 0.3 |
| **[E3.1] Schmersal RSS 36 gate/stair sensors, 36 × 0.05 A [ASSUMED, await datasheet]** | 1.8 |
| **[E3.1] Pilz PNOZ m EF 16DI expansion** | 0.1 |
| **Total average / worst (PA full)** | **25.9 / 37.5** |

- **Charger check [E3]:** average + C/10 recharge = 36.0 A; PA at full + recharge = **47.5 A > 40 A** (95 % of a 50 A charger, E3.1). So the 40 A charger is not enough; **specify 50 A class**. The loco battery buffers PA peaks, so the charger does not have to follow them. AC input at 50 A ≈ 1.6 kW maximum; the hot case carries the 0.84 kW average (E3.1).

- **Battery:** 24 V 100 Ah AGM (2 × 12 V, Group 31 class) in a ventilated, hold-down box on the **loco** [E3.4: BT-1 in the Y− pocket, §0.10.3; E3.2: in BT-1, the front ballast pocket, HOLD; see §0.2]. The 2 h stranded-train reserve at **14.8 A** (headlight, markers, radio, PA announcements, safety relays, display, **+ media player for recorded emergency messages**) **plus 15 min of PA at full output (3.75 Ah)** needs **66.5 Ah** at 50 % DoD. **100 Ah still passes (1.5 × margin).** Source Bot pick: **2 × Lifeline GPL-27T** (12 V 100 Ah AGM, 28.1 kg each) = **+56.2 kg on the loco**. K2-a is at 0.94, so Loco Bot / Stress Bot / Grokky must carry it.
- **Tender→loco feed:** 4 AWG + 4 AWG (VD 3.4 % at the 25.9 A average over 15 m; 6.6 % at a 50 A charger's full output). The Han 100 A module takes 10-25 mm², so the conductor can only go up to 25 mm² (5.4 % at 50 A). Because the battery is at the loco end, the charger **must sense battery voltage and temperature at the loco** (sense pair on J-LT1 pin 12 + a new pin 13, §9) so the drop doesn't undercharge it. 60 A fuse at the tender charger end and 60 A at the battery end (for the 50 A charger).
- **Loco 24 V panel:** blade-fuse/breaker distribution (Blue Sea / Bussmann RTMR class) on the cab rear wall. The safety circuits get their own fused feed (see §12).

### 5.3 Loco lighting and signals (24 V)
| Item | Proposal | Note |
|---|---|---|
| Headlight | 1 × 50 W LED (ASSUMED dual-intensity 24 V) in a **box headlamp** (Trim F5 "smokebox face"; L-109/L-114 place it on the can top, top Z3695: CONFLICT with F2 ≤ Z3650). **[E3.5] Lamp Teknoware TL-TVN95112 on the smokebox face, top Z3640 (§0.11.4); 4-core.** **[E3.4] Circuit HL per §0.10.4:** 5 A DC, 14 AWG 3-core, S-HL OFF/DIM/BRIGHT + PLC dim-force K-HLD in the station | Trim F5, L-114 HL-1 |
| Class / marker lamps | 2 front (white/green, period style) and 2 rear of loco, 5 W LED | |
| Number boards | 2 × 5 W LED backlit | Trim Bot |
| Cab lighting | **Dome 10 W red/white** (switchable for night vision) + **2 × 5 W gauge lamps on the control stand (L-112)**, dimmable | Trim F5 |
| Whistle | **3-chime air whistle on the boiler CL at X~6,150**, on MR via a 24 V NC solenoid valve. Cab pushbutton + PLUS+1 automatic crossing pattern at the crossing SLOW-BEGIN tags (§10.5) | Trim F5; air consumption to Stress Bot |
| Bell | **8 in bell on a yoke at X2800** (former F6). **Primary: mechanical cab pull cord on a crank**, routed from the **cab front sheet (high) → bell yoke**; it works with the air and power off. **In parallel:** a pneumatic ringer (Graham-White / Viking class) on a **24 V solenoid valve** for auto-ring only (start-off 5 s and in the station [ASSUMED], from the PLUS+1). **There is no cord switch to the solenoid**: the cord and the ringer act on the yoke independently | Trim F5 |
| Cab gauges | BP / MR duplex air gauge (mechanical, B-601) + PLUS+1 display pages: speed, engine rpm / coolant / oil (J1939), hydraulic A/B pressure, charge pressure, oil temp, fuel level, 24 V / 12 V volts, genset kW, safety-loop status by car, fault log | |
| Wipers | not required (open-front cab ASSUMED). Ask Loco Bot if the cab has front glazing | |

### 5.4 Tender DC
- Work lights at each side door (LED 12 V)
- Engine/genset bay lights on a timer switch
- Fuel-level sender → PLUS+1
- Fire-suppression panel (dry-chem, engine bay) **recommended** [PROPOSAL], with an alarm to the cab

### 5.5 Coach DC
Each coach control box runs off the trainline 24 V (~~0.4 A~~ **[E3.7f] 0.57 A: + 4 × PN7594 + 4 × 2966265 on a ~~0.5 A~~ **[E3.7h] 0.8 A** T fused branch**). It holds:
- e-stop and gate interface
- READY pushbutton + lamp
- intercom station
- HVAC-EN / DECO-EN interposing relays (DECO-EN drives the coach decoration contactor coil, 24 V)
- **[E3.6i] BRK-REL terminals:** at each position, switch A's NO is in series on J-CC 22 and switch B's NO is in series on J-CC 34 (C4 adds the EOT pair). The NCs go to a local test terminal. M12 4-pin cordsets run to the switches.
- **[E3.6i] KR-ERV** on the DIN rail of the 24 V trainline junction box (with J-CC 33).

Coach lighting is 120 V (§11). Emergency lighting has its own batteries.

### 5.6 Cab crew comfort: fan and heater [rev E2, Grokky F2 Q5]
The cab has no HVAC (E-701 covers the coaches only).
- **[E3.6f] Finish (Trim):** the cab fan guard, the heater guard and the heater J-box lid get **satin black powder coat RAL 9005, gloss 25-35, over zinc phosphate**.
- **Crew fan:** a 24 V DC heavy-duty cab fan (oscillating, guarded, about 60 W / 2.5 A). It is fed from the loco 24 V panel, 10 A branch, and is in the 24 V load (25.9 A, E3.1).
  - **[E3.2] Superseded: fan moves to CL-1 on the roof bows at X9300 (only 234 mm above the rear window).** Old text: **Location: high on the cab rear wall** (Trim F5), cab rear wall at about X10,650, bracket top at about Z3,450 (below the roof purlins), on the operator side and aimed at the operator.
- **Cab heater:** a **≤ 1.5 kW, 120 V, two-stage (750/1,500 W)** fan-forced heater.
  - Type: industrial/marine bulkhead type, tip-over/overheat cut-out, guarded element.
  - **Location: low on the cab rear wall** at about X10,650, unit bottom ≥ 150 mm above the cab floor (Z ≥ 1,755; floor Z1,605), on the side away from the crew door (≥ 300 mm clear of the door swing) and clear of the crew's legs. The bell cord now runs from the cab **front** sheet, so it is well away. The cab 120 V JB is beside it at the J-LT3 entry.
  - **Fed from the tender panel**: 2P 20 A GFCI multiwire branch, leg L1 → J-LT3 → loco cab junction box → heater. 12.5 A, 12 AWG, VD about 1.0 %.
  - The cab thermostat sets the stage. The staging PLC gives **CAB-HTR-EN** (enabled only below 10 °C outdoor, so it is never coincident with cooling) and **CAB-HTR-LO** (forces 750 W at shed stage 3; off at stage 4).
  - It is counted in the winter case (§3.4) and is zero in the hot cases.
- Loco Bot: confirm both positions against L-112 (cab X8000-10700 per LOCO_BASIS) and whether the cab front is glazed (heater sizing assumes an open-front cab with side curtains; at 1.5 kW the crew gets spot heat, not a warm cab).

---
## 6. Traction / hydraulic control (PLUS+1)
### 6.1 Hardware [rev L4; model codes AWAIT Danfoss / Poclain distributors]
- **Main:** Danfoss PLUS+1 MC050-series controller (cab)
- **Display:** DM430E-class display
- **Tender:** PLUS+1 I/O module (SC/IX-series)
- **Pump:** H1P053 with **EDC** (electric displacement control, PWM coils A/B). **[E3, Source Bot] Order the 24 V coil option** (14.2 Ω, 920 mA max, PWM 100 Hz, Deutsch DT; Danfoss TI BC152886483105) in the pump model code: it halves the coil current and runs from the 24 V traction-permit relay. The EDC needs **closed-loop PWM current outputs**, so the tender node must be a PLUS+1 controller with current-controlled outputs (MC024 class) unless Danfoss confirms an IOX module can do it. AC-2 is **dropped** (Grokky L4). EDC allows the independent safety cut: removing the coil supply puts the pump at neutral.
- **Motors:** 4 × **Poclain MS05 468/234 cc two-speed**, chain 15:45 ANSI 120-2 (3:1), no gearbox.
  - **Two-speed selector valve:** 24 V on/off; common or one per truck (Poclain to state).
  - **Built-in brake:** spring-applied, hydraulically released (multi-disc). Controlled by a **24 V brake-release solenoid valve** whose supply comes **through the traction-permit contact**, plus a **brake-release pressure switch**.
  - **Speed sensor on every motor** (Poclain optional sensor, or a toothed-wheel sensor on the motor/driver sprocket).
- **Independent overspeed [E3.2]:** 2 redundant inductive sensors on a tone ring on the **undriven pony axle** (L-114 PZ-2), into a Pilz PNOZ s30 in its own box in the control stand (not through PLUS+1).

### 6.2 I/O list [rev E3, L4 only]
| # | Signal | Type | Location |
|---|---|---|---|
| I1 | Master controller (throttle 0-100 %) | analog 0.5-4.5 V, dual-track | cab |
| I2 | Direction F / N / R | 3 × DI (mechanically interlocked switch) | cab |
| I3 | Key switch RUN / START | DI | cab |
| I4 | Deadman pedal (2 contacts: 1 to PLUS+1, 1 to the safety controller) | DI | cab |
| I5 | Vigilance / alerter acknowledge | DI | cab |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ I6 | Sand (manual) | DI | cab |
| I7 | Whistle, bell auto-ring request, headlight bright/dim | DI × 3 | cab |
| I8-I11 | **MS05 motor speed sensors 1-4 (per motor)** | frequency / quadrature | trucks |
| I12 | Pump pressure A, B | 4-20 mA, 0-600 bar | tender |
| I13 | Charge pressure | 4-20 mA / switch | tender |
| I14 | Hydraulic reservoir level, return-filter ΔP | DI | tender |
| I15 | BP pressure, MR pressure | 4-20 mA, 0-16 bar | loco |
| I16 | Loco air spring-brake released | pressure switch | loco |
| I17a | **[E3.6h] BRK-REL OK** (status from Pilz B0: Ch1 and Ch2 both closed, no fault). The dual-channel loop itself goes into B0 safe inputs (§0.12.10) | DI | cab |
| I17b | **[E3.6h] BRK-REL FAULT latched** (discrepancy or cross-short > 0.5 s, from B0) | DI | cab |
| I18 | Safety-loop status, by-car diagnostic (safety-controller aux / Banner SI-RF diag) | DI × 6 / serial | cab |
| I19 | READY loop (all coaches pressed) | DI | cab |
| I20 | Engine data (rpm, load, coolant, oil, faults); engine speed request (TSC1) | **J1939** | tender |
| I21 | Genset status / kW (Modbus or dry contacts via the PLC) | CAN / DI | tender |
| I22 | Fuel level | analog | tender |
| I23 | Axlebox temperature (driven) [L3 ASSUMED] | PT100 / switch | trucks |
| I24 | **MS05 two-speed selector position feedback** (if the valve has a position switch; otherwise inferred from the speed/pressure ratio) | DI | loco |
| I25 | **MS05 brake-release pressure switch** (brake released) | pressure switch | loco |
| I26 | RFID reader: tag ID (scenes, slow zones, station, siding; **[E3.7b] + 12 curve tags for SF9**) | serial / CAN | loco |
| **I27** | **Hydraulic oil-cooler temperature switch** (high temp, NC) on the cooler (tender left wall X3455-4145) | DI | tender |
| **I28** | **Hydraulic oil temperature sender** (cooler outlet / reservoir) | 4-20 mA / NTC | tender |
| I29 | Overspeed trip status from the PNOZ s30 (aux) | DI | cab |
| O1, O2 | Pump **EDC** coil A / B | PWM, supply **via the safety-controller traction-permit contact** | tender |
| O3 | **MS05 two-speed selector valve** (de-energized = 468 cc, fail-safe high torque / low speed) | on/off 24 V | loco |
| O4 | **MS05 brake-release valve** (energize to release; supply via the traction permit) | on/off 24 V | loco |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ O9-O12 | Sanders front/rear × direction | on/off | loco |
| O13 | Service-penalty brake valve (EP, vents the equalizing reservoir at service rate) | on/off | loco |
| O14 | Whistle valve, bell-ringer valve | on/off | loco |
| O15 | Alerter buzzer / lamp; fault lamps; oil-temperature warning | on/off | cab |
| O16 | Engine throttle / speed request | J1939 TSC1 | tender |
| O17 | Starter-enable relay (only in N, with the pump at neutral) | on/off | tender |
| **O19 / O20** | **[E3.6h] KT1 / KT2 daily-test relays** (force-guided; NC in the B0 T2 / T3 source leads for Ch1 / Ch2; de-energized in service) | on/off 24 V | cab |
| **O21** | **[E3.6h] DECO-ANIM-EN-LOCO relay** (moved from J-LT1 11 to CAN) | on/off 24 V | loco |
| **I30** | **[E3.6h] DECO-ANIM-EN-LOCO request** from the staging PLC | DI | tender module |
| O18 | Scene-trigger to the media player (position ID/odometer) | CAN / serial / GPIO | loco |
| **O22** | **[E3.7] FLOAT-CLOSE**: Y-BYP loop-bypass coil (energize = CLOSED; de-energized = OPEN = float). Fed **through the SF7 hardwired chain** (§0.13.2). **[E3.7b] Proportional valve, 3 s PLUS+1 ramp** | ~~on/off~~ **PWM current-controlled** 24 V, ~~~1.2 A ASSUMED~~ **0.60 A (Loco confirmed) on IOX024-020 C2-P3 [E3.7f]** | loco |
| **I35** | **[E3.7b] SEAT-2 second-crew seat switch** (closed = empty; open = occupied/broken → SF9 ceiling −1.5 fwd/−0.2 rev kN [E3.7d], always active) | DI | cab |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ **I36a-d** | **[E3.7b] SAND-LOW hopper level 1-4** (SF10 sand-working) | DI × 4 (PNP) | loco |
| **I31** | **[E3.7] BYP-OPEN proof switch** (2nd contact; 1st contact goes to B0) | DI | loco |
| **I32a / I32b** | **[E3.7] CPS-A / CPS-B charge-low status** (switch NC). PLUS+1 uses it for the 2 s start-up lockout and the display | DI × 2 | loco |
| **I33** | **[E3.7] WET-RAIL selector** (SF10). **[E3.7b] WET/DRY; power-up WET; DRY needs the I5 ACK rail-check confirm** | DI | cab |
| **I34** | **[E3.7] INCL-A / INCL-B dual-axis inclinometers** (J1939 on CAN1); KRPM status on CAN2 (read only) | CAN | loco frame |

**[E3.6d] Staging PLC (tender CLICK PLUS) points added for the shore interlocks.** SHORE-LIVE and ATS-ON-SHORE/GEN already exist (§0.1).

| # | Signal | Type | Location |
|---|---|---|---|
| S-O1 | **ERV-OFF (SHORE)**, train-wide, J-CC pin 33. Energize-to-stop: **KR-ERV** coil in each coach, whose NC contact opens the HE05IN EN-COM [E3.6g] | DO 24 V | tender → coaches |
| S-O2 | **HTR-BLK-EN** → contactor, space 16 PTI-38 block heater 400 W | DO 24 V | tender |
| S-O3 | **HTR-COOL-EN** → contactor, space 17 V3307 coolant heater (1,000 W ASSUMED, AWAIT AIE) | DO 24 V | tender |
| **S-O4** | **[E3.7i-5] SHORE-TRIP REQ** → MC024 C1-P12. ON when the CLICK shunt-trip logic latches (XC-THERM, BYPASS FAIL, resistor > 2 s, drive-away); held ON until manual reset | DO 24 V | tender |
| **S-O5** | **[E3.7j-5] CLICK-RUN** → MC024 C2-P1. Relay DO driven ON by the always-on system bit on the first ladder rung; OFF in STOP/program transfer, on a CPU fault/watchdog, or on power loss | DO 24 V | tender |
| S-I1 | **GENSET-RUN** (PTI-38 controller run contact) | DI | tender |
| S-I2 | **V3307-RUN** (engine running, from J1939 rpm via MC050, hardwired bit) | DI | tender |
| S-I3 | ~~BRAKE-REL placeholder~~ **[E3.6h] dual-channel loop into the loco Pilz B0; status on I17a/I17b; test relays O19/O20** (§0.12.10) | — | — |

**Deleted in E3:** the old O3-O6 (H1B110 L\* displacement coils), AC-2 CAN pump control, and the old electric oil-cooler fan output.

### 6.3 Control logic [ASSUMED setpoints, PE to confirm]
1. **Start interlock.** The engine cranks only with F/N/R in N, the throttle at 0 and the pump at neutral.
2. **Traction permit.** All of the following must hold:
   - safety loop healthy
   - BP ≥ 4.5 bar and MR ≥ 6.5 bar
   - air spring brakes released (I16 + I17)
   - **[E3.6h] BRK-REL dual-channel OK.** The B0 safe output is closed (Ch1 and Ch2 both made within 0.5 s, no latched fault), I17a is on and I17b is off, and the **daily BRK-REL traction-cut test passed in the last 24 h** (§0.12.10). This requires every PS-BR-A/B closed, C4 PS-BP-EOT closed (≥ ~~4.6~~ **4.2** bar rising, held to ~~4.2~~ **3.6** bar [E3.7f]) and the EOT plug present.
   - READY loop made (or the operator overrides inside the station only, with gates closed)
   - deadman pressed
   - direction selected
   - engine running at ≥ 1,800 rpm
3. **MS05 brake release sequence.**
   - On permit, O4 energizes. The PLUS+1 holds the EDC at zero until I25 shows the brake released (charge pressure ≥ release pressure), with a ~~2 s~~ **[E3.7k] 60 s (T_rel, adjustable) timeout → fault; traction inhibited until proven** (§0.13 E3.7k-E).
   - On permit loss, the O4 supply drops via the safety contact and the brake applies by spring.
   - **[E3.7] SF8:** **KCP-A / KCP-B** (charge ≥ 20.5 bar rising, drop at 18 bar falling) break the O4 + and 0 V leads in series with the permit. On charge loss the T04 applies whatever PLUS+1 does, and the check-valve trap is removed. **[E3.7h-7: superseded: T04 is parking/holding only; this event vents the BP + EDC neutral; the T04 drops only via the speed gate (≤ 1 mph) / T_max / BP-vent failure.]** At start-up O4 is only driven once I32a/b have been healthy for ≥ 2 s (§0.13.3).
   - **[E3.7] SF7:** float bypass O22 through the hardwired chain (§0.13.2). SF9-SF11 inclinometer logic: §0.13.4.
   - **Parking/holding use only.** Whether the MS05 brake may be applied while moving (emergency) is **AWAIT Poclain** (dynamic rating). Until then, the emergency stop is by the air brakes (EMV) + EDC neutral. ~~The MS05 brake applies after a 2 s delay or below 0.3 mph [ASSUMED].~~ **[E3.7h-7] Rated 10 in-motion applies (Grokky). It applies at ≤ 1 mph (s30 + s22), after T_max 15 s, or on BP-vent failure (T_vent 3 s); in-motion apply counter 5/8/10.**
4. **Anti-stall (35 kW).**
   - The PLUS+1 computes pump power = Δp × Q (Q from EDC command × engine rpm).
   - It limits the EDC command so P ≤ 35 kW, and so engine rpm ≥ 2,400 under load (J1939 droop check).
   - It uses the L3 128.5 N·m pump torque cap at 2,600 rpm as the hard limit.
5. **Governor, 6 mph.**
   - Closed-loop speed control on the average of the two slowest of the four motor sensors.
   - The throttle sets the target 0-6 mph. Ramp ≤ 0.3 m/s² accel and ≤ 0.5 m/s² hydrostatic decel [ASSUMED].
   - **Zone limits from RFID (§10.5):** 3 mph from each SLOW-BEGIN tag (placed 10 m ahead of the zone, which covers the 9.0 m needed for 6→3 mph at 0.3 m/s²). The limit holds until the REAR-CLEAR tag, which is the zone end + 64.2 m train length. Odometry is a cross-check.
   - Hydraulic backstop: at full pump flow (132.9 L/min) the 234 cc setting tops out at 7.6 mph, and 468 cc at 3.8 mph. The governor and the independent 7 mph trip cover the gap.
   - Motor speed at 6 mph = 106 rpm (axle 35.3 rpm × 3).
6. **Two-speed shift (MS05).**
   - Always start in **468 cc** (38.8 kN TE at 350 bar; Stress Bot owns the traction check).
   - Upshift to 234 cc only above **3.0 mph**, with ΔP < 200 bar for 2 s and not inside a 3 mph zone.
   - Downshift below **2.0 mph**, or ΔP > 300 bar, or on a SLOW-BEGIN tag.
   - During a shift, the EDC command is ramped to hold the flow-speed match. No shift within 5 s of a previous shift.
   - Shift valve de-energized = 468 cc (fail-safe low speed).
7. **Anti-slip.**
   - Any motor above 110 % of the slowest for 200 ms → reduce the EDC command 20 %/s, plus auto-sand on the leading truck for 3 s. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
   - Restore after 1 s of no slip.
   - If slip persists more than 5 s → alarm + traction to 50 %.
   - The slip check is suppressed below 0.3 mph.
   - **Auto-sand on start** when the throttle is applied and speed < 1 mph (wet starts need sand, Stress Bot). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
8. **Overspeed (independent of PLUS+1).**
   - 2 axle-end sensors on different trucks feed the **Pilz PNOZ s30**: trip at 7.0 mph, PLUS+1 warning at 6.5 mph.
   - The trip opens the safety loop → EMV vents BP (emergency), the EDC supply is removed (pump to neutral) ~~and the MS05 brake-release supply is removed~~ **[E3.7h-7] and the T04 is applied at ≤ 1 mph by the speed gate**.
   - Reset only at standstill, by key.
   - PLUS+1 cross-check against its own sensors: a disagreement over 0.5 mph is a fault → stop at the next station.
9. **Deadman / vigilance:** see §8.1 timing table (PE to confirm).
10. **Oil temperature.** I28 > 80 °C [ASSUMED] → warning. I27 trip (about 90 °C [ASSUMED], set by Tender/Stress Bot to the oil grade) → traction limited to 50 %, then return to the station.
11. **Station mode.** Below 0.5 mph with gates open → traction inhibited (safety controller). The air brake hold is applied by the driver's valve and the MS05 spring brake.
12. **Fault reactions** are in the hazard table (§8.3).

---
## 7. Brake and air electrical (B-601)
| Device | Function | Fail state |
|---|---|---|
| **EMV**: emergency magnet valve, 24 V, normally-open-to-vent (energized = closed) on the BP at the loco | Safety-controller output. Vents BP on e-stop, overspeed, deadman timeout, loop break, or loss of 24 V | Power loss → **emergency brake** (fail-safe) |
| Service-penalty EP valve (24 V) | Deadman/alerter penalty at service rate | NC, inactive |
| BP transducer + **BP low switch (< 3.5 bar) → traction cut-off (PCS)** | Into PLUS+1 and in series with the traction permit | — |
| MR transducer + MR low switch (< 6.5 bar) | No-start / alarm | — |
| Loco spring-brake released switch; BRK-REL loop | **[E3.6h] Dual-channel:** PS-BR-A/B on every coach + C4 PS-BP-EOT, **2 × SUCO 0134 [E3.6k; was 0194] SPDT per position [E3.6i]**, on J-CC 22/23 + 34/35 → Pilz B0 (§0.12.10). Detects a dragging car before departure | fail to NOT RELEASED |
| Compressor (engine PTO, AWAIT AIE) | Pneumatic governor/unloader. If the compressor has an **electromagnetic clutch, it is a 12 V load of about 4 A** (AIE to state). Dryer purge solenoid + 100 W dryer heater (12 V) | — |
| **MS05 built-in brake** (L4) | Spring-applied, hydraulically released. 24 V brake-release valve (O4 = 105-T04-SOL, normally vented) supplied ~~through the traction-permit contact **and [E3.7] KCP-A/KCP-B charge contacts (SF8)**~~ **[E3.7h-7] from O4 through KT04-A/KT04-B (B0 speed gate SF12/SF13)**; release-pressure switch (I25). Parking/holding; dynamic emergency use AWAIT Poclain | Power loss **or charge < 18 bar** → brake applies (fail-safe) |
| **[E3.7] Float loop bypass Y-BYP** | Normally-open 2/2 cross-port valve; O22 via the SF7 hardwired chain (§0.13.2); BYP-OPEN proof to B0 + I31 | De-energized → **OPEN (float)** |
| Guard / coach emergency valves | Pneumatic per B-601. **Add a pressure switch** on each guard valve outlet to log which car pulled it [PROPOSAL] | — |

---
## 8. Safety chain, e-stops, interlocks (ASTM F2291-23 / F1193 / F770, Ord. 5378)
### 8.1 Safety loop [PROPOSAL]
- **Controller:** a configurable safety controller in the loco cab panel, **Pilz PNOZmulti 2** class (or Banner XS26-2), with the PNOZ s30 speed monitor. It is dual-channel with cross-fault detection.
  - **[E3.1] Module count:** **PNOZ m B0 (772100) base (20 safe inputs, 4 safe outputs, 4 test-pulse outputs) + 1 × PNOZ m EF 16DI (772140, 16 safe inputs) = 36 safe inputs; 22 used, 14 spare** (`calc_out.json` safety_io). **[E3.6h] 24 used, 12 spare after BRK-REL Ch1/Ch2; test-pulse outputs T2/T3 assigned to BRK-REL.** E3 assumed the B0 alone; the 4 per-coach gate zones push the count to 22 > 20.

| Pilz input (E3.1) | Inputs |
|---|---|
| Cab e-stop (2 ch) | 2 |
| Deadman enabling pedal (2 ch) | 2 |
| Train e-stop loop return, J-CC 4/6 via J-LT1 2/4 (2 ch) | 2 |
| Gate/stair zones GATE-C1…C4 (4 × 2 ch, J-LT1 14-21) | 8 |
| PNOZ s30 overspeed (2 ch) | 2 |
| PNOZ s30 standstill (2 ch) | 2 |
| Reverser Neutral (2 ch) | 2 |
| Reset (cab) | 1 |
| K1/K2 EDM feedback | 1 |
| **[E3.6h] BRK-REL Ch1 / Ch2 (2 ch, T2/T3)** | 2 |
| **[E3.7] CHG-OK Ch1 / Ch2 (KCP-A/B force-guided NC, T0/T1)** | 2 |
| **[E3.7] BYP-OPEN proof (float bypass)** | 1 |
| **Total** | **27 of 36 (9 spare)** [E3.7; was 24 of 36] |

- **Proposed safety integrity level [PROPOSAL, PE TO CONFIRM]:**
  - **What ASTM F2291-23 requires.** Its safety-related control system (SRCS) clauses require: ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
    - a documented ride analysis
    - stop functions and start interlocks
    - mode indicators
    - e-stops to ISO 13850
    - fail-safe design so that single faults do not lead to an unsafe state

    It **does not fix a numeric PL/SIL**. It points to ISO 13849-1 / IEC 62061 as accepted methods. The level is therefore a design proposal for the PE and the Clark County QA agency.
  - **Risk graph (ISO 13849-1 Annex A):**
    - **S2:** serious, irreversible injury is possible (64 m, **~82 t [E3.7j: 81,777 kg, Stress r6 ≥ 81.8 t]** train vs a person at the crossings or platform; a patron falling from an open gate).
    - **F2:** frequent or continuous exposure (every trip, 15 trips per evening, crowds at the station).
    - **P1:** avoidance possible under some conditions (≤ 6 mph, 3 mph at the station and crossings, an operator watching ahead, a coach crew member in each car).
    - **→ PL r = d.**
  - **Proposal:** **PL d, Category 3** (dual channel, cross-monitored, DC ≥ 60 % medium, MTTFd high), **≈ SIL 2 per IEC 62061**, for these functions:
    - SF1 e-stop (all stations) → EMV emergency + EDC/MS05-release supply off (stop category 0/1 per ISO 13850; brakes do the stopping)
    - SF2 safety loop / gates / stairs / J-CC continuity → no start, and emergency stop if opened while moving
    - SF3 **7 mph overspeed** (PNOZ s30, 2 sensors, independent of PLUS+1)
    - SF4 **deadman** (enabling pedal with 3 s timer to emergency)
    - SF5 loss of 24 V / loss of BP → emergency (inherently fail-safe)
  - **PL c (Cat 2)** for the **alerter/vigilance** function. It is a diverse backup to the deadman (an operator incapacitated but holding the pedal), so a lower level is justified because SF4 covers most of the hazard.
  - **[E3.6h] SF6 brakes not released → no traction** (dual-channel BRK-REL into B0, PL d Cat 3, §0.12.10).
  - **[E3.7] SF7** float on stall/charge loss/engine-stop/emergency (hardwired, PL r d after an occurrence reduction from e, PE; Cat 3 + Cat 2 valve, PL d). **SF8** charge loss → ~~T04 solenoid cut~~ **[E3.7h-7] BP vent + EDC neutral** (PL r c, PL d achieved). **[E3.7h-7] SF12 T04 speed gate (PL d), SF13 T04 backup (PL c).** **SF9** grade TE cap (PL b, PLUS+1; **[E3.7b] + RFID curve map, SEAT-2 ~~−3 kN~~ [E3.7d] −1.5 fwd/−0.2 rev kN (33.3/30.0) always active, still PL b**). **SF10** reverse-start interlock (PL r c, Cat 2, PL c; **[E3.7b] default WET, 0.9 % measured, sand-out inhibit**). **SF11** no-motion (PL b; **[E3.7b] 85 mm both channels**). Table in §0.13.5. ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - **Not safety-rated:** READY loop, RFID slow-zone limits, anti-slip, governor. These are PLUS+1 performance functions, and the 7 mph trip is their safety backstop.
  - **Why not PL e / SIL 3:** the speed is low, every car carries crew with an e-stop, and the air brake is fail-safe. PL e would force Cat 4 throughout the train jumpers without a matching risk. **PE to confirm.**
- **Deadman / vigilance timings [PROPOSAL, PE TO CONFIRM]** (`calc_out.json` safety_timing):

| Function | Timing | Action | Reasoning |
|---|---|---|---|
| Deadman pedal released while moving | **0 s** | Traction permit off (EDC to neutral) + cab buzzer + service-penalty brake | Immediate removal of tractive effort; the hydrostat itself decelerates |
| Deadman not re-pressed | **3 s** | Safety controller drops the **EMV → emergency brake** | 3 s at 6 mph = **8.0 m** of travel; with the B1-b stop of 9.79 m the worst-case total is **≤ 17.8 m** (ignoring hydrostatic decel in the 3 s, so conservative). 3 s lets the operator shift a foot without a nuisance emergency, which is common railway practice (3-5 s) at the short end |
| Deadman held at standstill with the brake applied | no timer | — | Station dwell; the traction permit also needs READY |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ Alerter: no control activity (throttle change, brake valve, whistle, bell, sand, ack button) | **45 s** | Lamp, then buzzer | At 6 mph, 45 s = 121 m. The longest 6 mph stretch on Alt D is about 800 m (ch 554 → 1357), so an attentive operator sees at most a few prompts there; normal control activity at every zone resets it |
| Alerter: not acknowledged | **+10 s** | **Penalty service brake** (O13), traction off; reset at standstill | Total ≤ 55 s ≈ **148 m** of travel, inside the longest 6 mph stretch between 3 mph zones |
| Overspeed | **7.0 mph** trip (warning 6.5 mph) | Emergency, EDC off, MS05 release off; key reset at standstill | 17 % over the 6 mph governor setting; independent of PLUS+1 (Grokky L4) |

- **Inputs in series per channel**, going out along the train on ch1/ch2 "out" and coming back on ch1/ch2 "return" through the **EOT loop-back plug** on coach 4's rear J-CC:
  - cab e-stop (red mushroom, latching, NC dual contact, IEC 60947-5-5)
  - deadman pedal, as an enabling device (3 s timer, table above)
  - tender walkway e-stop (one, both sides reach)
  - per coach: **2 e-stops** (one at each end platform / crew station)
  - **[E3.1] side gates, stairs and the accessible-coach 42 in doors are NOT in this series loop any more; they are per-coach zones (below).**
- **[E3.1] Gate/stair zones (Coach Bot E-341/E-342 switch count, replaces E3's "about 6 per coach"):**
  - **Regular coach C1-C3: 8 coded switches** = 4 side-gate (PS-G, A/B end × Y±) + 4 S1 stair-stowed (PS-S).
  - **Accessible coach C4: 12** = the same 8 + 2 S2 stair-stowed (PS-S2) + 2 × 42 in side-door (PS-D; door-leaf mounting needs Coach Bot proposal EP-04 rivnuts, Grokky to accept).
  - **Train total 3 × 8 + 12 = 36** (+1 if the PE wants the C4 ramp-stowed switch). Buy 36 + 4 spare = 40.
  - Device: **Schmersal RSS 36** coded RFID safety sensor (series wiring with OSSD outputs; PL e / Cat 4 capable per Schmersal). Conventional series wiring has no device-count limit beyond fuse rating and line loss; the -SD serial-diagnostic version is limited to 31 devices per chain, so **one 36-sensor train chain could not use -SD**. With per-coach chains (8 / 12) -SD is possible later.
  - **One chain per coach** = one Pilz zone per coach (GATE-C1…C4 on J-CC 25-32 → J-LT1 14-21). The cab display shows which coach has an open gate/stair. PFH of the sensors in a chain adds; 12 × RSS 36 is still far inside PL d (PFH budget to be calculated in SISTEMA by the PE).
  - Fallback if the J-CC frame change is rejected: one through-train chain on 2 freed pins (drop the SCENE-SYNC option pin 21 and EOT sense pin 20); loses per-coach indication.
  - **Coach 4: manual EZ-ACCESS ramp, no lift and no lift load** (Grokky E3). Nothing is added to the load schedule. A **ramp-stowed coded switch** on the ramp's stowage bracket can be added to the cascade if the PE wants a no-start while the ramp is out; otherwise ramp stowage is a crew checklist item [PE decision]
  - J-CC continuity: an uncoupled jumper anywhere opens the loop (and drops every downstream GATE zone)
- **Outputs:**
  - K1/K2 force-guided relays → **EMV (BP hold)**
  - **EDC coil supply + MS05 brake-release valve supply (traction permit)**
  - status to PLUS+1
- **Reset:** manual reset in the cab, only after the cause is cleared. A coach e-stop is reset at the coach (latching mushroom twist), then confirmed in the cab.
- **The engine and genset are NOT stopped by the e-stop.** This keeps lights, HVAC and PA available. They have their own **engine-stop and genset-stop** mushrooms on the tender (both sides) and in the cab, wired to the Control Inc CX panel and the genset controller shutdown inputs. **[E3.7b] The engine-stop loop also drops the tender relay KECU, which cuts Kubota ECU power (EEC1 stops → KRPM float in 0.32 s); J-LT1 pin 6 re-used.**

### 8.2 Ready-to-depart and communications
- **READY loop:** each coach crew presses READY when gates are closed and patrons are seated. A cab lamp lights when all 4 have pressed (series loop in J-CC). Not safety-rated; it is an operational signal.
- **Intercom:** cab ↔ each coach (2-wire party line in J-CC). A coach **CALL** button sounds a cab buzzer.
- **PA override** is in §10.
- **Two-way radio** (handheld + cab mobile) as backup communication for evacuation (hazard register PK-17).

### 8.3 Failure modes (summary)
| Failure | Result | Design response |
|---|---|---|
| Loss of 24 V | EMV vents → emergency brake; EDC loses power → pump neutral | fail-safe |
| Jumper pulled / train parts | Loop open + BP hose parts → emergency on both portions | fail-safe; EOT sense |
| Genset trips | Coach HVAC / interior lights out; emergency lights on (UL 924); 24 V from battery; train can still move to the station | ≥ 2 h DC reserve |
| Traction engine stops | No hydraulic flow → no charge pressure → **[E3.7] CPS-A/B drop: bypass OPEN (float, SF7) and the T04 solenoid de-energized, so the T04 applies through the choke (SF8)** **[E3.7h-7: the solenoid now stays on until ≤ 1 mph, but the T04 still self-applies hydraulically on charge loss unless option H-a (check + accumulator) is fitted; FLAG Loco]**. The BP vents at 17 bar (105-T04-PS); alternator lost, 24 V still on the genset charger (primary). *[E3.7] Before SF8 the check valve trapped ~20 bar and kept the T04 released (Stress L42 §6): this row was false as drawn* | fail-safe (hardwired, independent of PLUS+1) |
| **[E3.7] One CPS stuck closed / KCP welded** | The other channel still opens both valves; B0 CHG-OK discrepancy at the next engine stop → latched fault, traction permit off | detected |
| **[E3.7f] PS-BR relay (2966265) NO welded** | That channel stays "released"; the other channel opens on application → B0 0.5 s discrepancy on the next release cycle → latched fault, permit off. Force-guided NOT required (Grokky ruling). PE item | detected |
| **[E3.7f] PN7594 output stuck ON / setting drift** | Same as a welded NO (discrepancy) for a stuck output; drift caught by the commissioning/annual falling-point test (≥ 5.2 bar) and the setting lock | detected / test |
| **[E3.7f] Coach 24 V branch loss (0.5 A fuse)** | All 4 relays in that coach drop → both channels open → "not released" → permit off | fail-safe |
| **[E3.7f] LR-3/LR-4 open or shorted** | Open: chain current falls to the B0 input only (EOT gold wetting marginal) → may read open → permit off. Short: input reads 0 → permit off | fail-safe |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ **[E3.7f] IX024-010 CAN loss** | Restrictive defaults (SEAT occupied, SAND low, WET, faults); traction limited, reverse inhibited; B0/hardwired chain unaffected | fail-safe |
| **[E3.7] Bypass valve stuck closed** | BYP-OPEN proof not made within 1 s of a float demand → BYPASS FAULT, traction permit off, stop on the friction brakes | detected at every float entry |
| **[E3.7] Inclinometer fault or A/B disagreement > 0.3 %** | Reverse start inhibited, TE at the level cap, alarm | fail to the restrictive side |
| Speed sensor fails (one of the 4 MS05 sensors) | Governor uses the remaining 3; anti-slip degraded → alarm, limit to 3 mph, 468 cc only | — |
| Two-speed valve stuck / coil open | De-energized = 468 cc → top speed about 3.8 mph (safe side) | fail-safe |
| MS05 brake fails to release (I25 not made) | EDC held at zero; fault on the display | no drive against the brake |
| Oil overheats (I27) | Traction 50 %, return to the station | — |
| RFID tag missed | Odometry from the last tag predicts the zone; if neither exists, 3 mph until the next tag | — |
| Overspeed sensor fails | PNOZ s30 detects the discrepancy → trip | — |
| **[E3.6h] BRK-REL: wire break, unplugged J-CC or missing EOT plug** | That channel (or both) opens → NOT RELEASED → traction permit off | fail-safe |
| **[E3.6h] BRK-REL: Ch1-Ch2 cross-short in a jumper or coach box** | B0 sees the T2/T3 pulse mismatch → latched BRK-REL FAULT → traction blocked; reset in the cab after repair | detected (cross-monitoring) |
| **[E3.6h] BRK-REL: short to +24 V or 0 V** | Pulse test fails → latched fault | detected |
| **[E3.6h/i] BRK-REL: one switch (A or B) contact welded, or its element stuck closed** | At the next brake application only the other channel opens → discrepancy > 0.5 s → latched fault | detected at the next demand |
| **[E3.6i] BRK-REL: both switches at one point stuck "released"** | Needs two independent faults: 2 × SUCO 0134 [E3.6k; was 0194] on separate elements per point; a single stuck element is caught as a discrepancy | **CLOSED** (no single-element fault exclusion needed); the BP-low switch and the driver's brake test remain |
| **[E3.6i] BRK-REL: double tee or its G1/4 port blocked** | Both switches see the same blocked port | Check at the daily brake test and the annual switch calibration |
| **[E3.6h] BRK-REL: KT1/KT2 welded or B0 output stuck** | The daily test fails (permit does not drop) → traction blocked, cab message | detected daily; K1/K2 EDM |
| Stuck-on EDC (welded output) | Safety relay removes the coil **supply**, independent of PLUS+1 outputs | — |
| Ground fault on 120 V deco | Class A GFCI trips that circuit only | — |

---
## 9. Jumper set and pinouts [PROPOSAL]
Car order: LOCO - J-LT* - TENDER - J-AC/J-CC - C1 - ... - C4 - EOT plug. Every jumper has a stowage dummy receptacle on each car end. Cords are keyed so J-AC cannot mate with J-CC.

**J-LT1: loco↔tender 24 V power + safety.** Harting Han-Modular (Han-Eco or HPR housing, lever locking, IP65), with Han 100A modules for power and Han DD for signals. Cord: Lapp ÖLFLEX ROBUST class or SOOW, **[E3.4] 2.5 m** (was about 2.0 m; need 2,080 mm, §0.10.3) (DB-800).

| Pin | Function | Wire |
|---|---|---|
| P1 | +24 V from the tender charger to the loco battery | 4 AWG |
| P2 | 0 V | 4 AWG |
| PE | Frame bond, loco↔tender | 6 AWG |
| 1 / 2 | Safety ch1 out / return | 18 AWG |
| 3 / 4 | Safety ch2 out / return | 18 AWG |
| 5 | Tender e-stop status | 18 AWG |
| 6 | Engine-stop (cab mushroom → CX panel) | 18 AWG |
| 7 | Genset-stop | 18 AWG |
| 8 | Starter enable | 18 AWG |
| 9 | Tender fire alarm | 18 AWG |
| 10 | J-LT1 continuity loop (mates last, breaks first) | 18 AWG |
| 11 | ~~DECO-ANIM-EN-LOCO~~ (moved to CAN, I30 → O21) **[E3.6h] BRK-REL Ch2 return → B0 input** | 18 AWG |
| 12 | **Charger battery voltage-sense +** (fused 1 A at the battery) [E3] | 18 AWG |
| 13 | **Charger battery temperature probe (SENS 209481)** [E3.2: no voltage sense] | 18 AWG |
| 14 / 15 | **[E3.1] GATE-C1 ch1 / ch2** (coach 1 gate/stair zone OSSD return → Pilz EF 16DI) | 18 AWG |
| 16 / 17 | **[E3.1] GATE-C2 ch1 / ch2** | 18 AWG |
| 18 / 19 | **[E3.1] GATE-C3 ch1 / ch2** | 18 AWG |
| 20 / 21 | **[E3.1] GATE-C4 ch1 / ch2** | 18 AWG |
| 22 / 23 | **[E3.6h] BRK-REL Ch1 out (B0 T2 via KT1) / Ch1 return → B0 input** | 18 AWG |
| 24 | **[E3.6h] BRK-REL Ch2 out (B0 T3 via KT2)**. J-LT1 signal pins are now all used (24 of 24) | 18 AWG |

**J-LT2: loco↔tender CAN.**
- M12 A-coded 5-pin, shielded DeviceNet/CAN cable, IP67, with a coupling-nut lock + safety-wire.
- Pins: 1 shield, 2 +V CAN (not used), 3 CAN GND, 4 CAN H, 5 CAN L.
- 120 Ω terminations at ~~the cab controller~~ **[E3.7g] the pad end module (IX024-010)** and the tender module.
- One segment for PLUS+1 and a second M12 (pins 1-5 same) for J1939, or a gateway in the tender module [choose at detail design].

**J-LT3: tender→loco 120/240 V auxiliary, now REQUIRED [rev E2].**
- **Connector:** NEMA **L14-20** locking, 4-wire (L1, L2, N, G), wet-location rated with a weather-protective boot. 12/4 SOOW cord, **[E3.4] 2.5 m** (was 2.0 m), with a drip loop.
- **Supply:** fed from a **2P 20 A GFCI** multiwire branch in the tender panel. The common trip satisfies NEC 210.4.
  - **L1** = cab heater, 12.5 A.
  - **L2** = loco decoration supplies (175 W allocation, 3 × 96 W Class 2, 1.7 A), through the loco-deco contactor in the tender panel (DECO-EN static, shed stage 1b). The animated loco chase + smokebox wreath (~93 W) is enabled separately by DECO-ANIM-EN-LOCO on J-LT1 pin 11 (stage 1a).
  - Neutral maximum 12.5 A.
- **Pins:** X L1, Y L2, W neutral, G EGC (first-make).
- **No load break:** de-energize before uncoupling. The procedure is in the coupling checklist; the GFCI breaker handle is next to J-LT3.

**J-AC: tender→C1→C2→C3→C4.** Switch-rated 3P+G ≥ 200 A (Meltric DS200 class). The EGC is first-make, last-break. **[E3.6h] The energized side is FEMALE** (tender rear 37-24076-4X receptacle, coach A inlet 37-28076, coach B receptacle; cords plug → connector; parking 37-24076-4X + cap 39-2A426, unwired, "PARKING – NOT LIVE"), §0.12.11.

| Pole | Function |
|---|---|
| 1 | L1 |
| 2 | L2 |
| 3 | N |
| G | EGC |

**J-CC: tender→C1→C2→C3→C4 → EOT plug.** Coach control and audio. **[E3.1] Changed from Han 24E to Harting Han-Modular, hinged frame size 24B with 3 × Han DD modules (3 × 12 = 36 contacts, 10 A, + PE on the frame)**, kept in the same 24B lever-locking hood/housing size, IP65 (Source Bot to confirm that the selected 24B hood/housing, e.g. 09 30 024 0581 class, takes the Han-Modular hinged frame). Reason: per-coach gate/stair zones need 8 more pins (Coach Bot's switch count, §8.1). Cord: **36-core** shielded flexible control cable (paired cores for audio and intercom; pairs for each GATE zone), 2.5 m. Pins 1-24 keep their E3 functions.

| Pin | Function | Pin | Function |
|---|---|---|---|
| 1 | +24 V control | 13 | DECO-EN static (all coaches) |
| 2 | 0 V | 14 | **DECO-ANIM-EN animated (all coaches) [E3]** |
| 3 | Safety ch1 out | 15 | PA 70 V line + |
| 4 | Safety ch1 return | 16 | PA 70 V line COM |
| 5 | Safety ch2 out | 17 | Intercom + (pair) |
| 6 | Safety ch2 return | 18 | Intercom − (pair) |
| 7 | READY loop out | 19 | CALL to cab (buzzer) |
| 8 | READY loop return | 20 | EOT present sense |
| 9 | HVAC-EN-1 | 21 | SCENE-SYNC (RS-485 A) for coach-local audio, option |
| 10 | HVAC-EN-2 | 22 | **[E3.6h] BRK-REL Ch1 out (switched NO1 chain)** |
| 11 | HVAC-EN-3 | 23 | **[E3.6h] BRK-REL Ch1 return** |
| 12 | HVAC-EN-4 | 24 | Shield drain |
| PE | Frame bond | | |

**[E3.1] Added pins (third Han DD module):**

| Pin | Function | Pin | Function |
|---|---|---|---|
| 25 | GATE-C1 ch1 (OSSD return to head) | 29 | GATE-C3 ch1 |
| 26 | GATE-C1 ch2 | 30 | GATE-C3 ch2 |
| 27 | GATE-C2 ch1 | 31 | GATE-C4 ch1 |
| 28 | GATE-C2 ch2 | 32 | GATE-C4 ch2 |
| 33 | **[E3.6d] ERV-OFF (SHORE)**, train-wide, energize-to-stop → **KR-ERV coil [E3.6g]** | 34 / 35 | **[E3.6h] BRK-REL Ch2 out / return** (switched NO2 chain; the optional ramp zone moves into the GATE-C4 cascade) |
| 36 | **[E3.6g] SCENE-SYNC B (RS-485 B)**, moved off pin 22 | | |
| 37, 38 | **[E3.7g] +24 V coach control, parallel with pin 1** (slot D, 4th Han DD) | 1.0 mm² | |
| 39, 40 | **[E3.7g] 0 V, parallel with pin 2** | 1.0 mm² | |
| 41–48 | **[E3.7g] spare** | | |

- **Gate/stair zones [E3.1]:** each coach's RSS 36 chain (8 sensors, 12 on C4) is powered locally: +24 V/0 V from pins 1/2 enters the far sensor; the first sensor's OSSD pair returns to the head on that coach's GATE-Cn pair. Pins 25-32 pass straight through every coach; a jumper link in each coach box (like HVAC-EN-n) selects which pair the coach drives. The pins are not switched in the coach, so an uncoupled J-CC drops every downstream zone (fail-safe) in addition to opening the e-stop loop on 3-6.
- **Pins 3-6 now carry the e-stop loop only** (cab, deadman via Pilz, tender, 2 per coach, J-CC continuity). Gates/stairs are no longer in that series loop; the Pilz shows which coach is open.
- **[E3.6h] BRK-REL pins 22 (Ch1) and 34 (Ch2) are switched in each coach.** Pin 22 passes through the switch-A NO contacts and pin 34 through the switch-B NO contacts at that coach's PS-BR-A and PS-BR-B positions [E3.6i]; C4 adds PS-BP-EOT. Pins 23 and 35 are straight-through returns. Each coach box has a test terminal for NC1/NC2 (not trainlined).
- **EOT plug:** a Han-Modular 24B hood (3 × Han DD) that links 3↔4, 5↔6, 7↔8, 22↔23 and **34↔35 [E3.6h]** (BRK-REL Ch1/Ch2 turnarounds; plug missing = traction blocked), and ties 20 to 0 V. Pins 25-32 are left open in the EOT plug (each zone is closed by its own coach). It is chained to coach 4 and carries the 2 red EOT markers (powered from pins 1/2).
- **Daisy chain:** a coach's own e-stops and gates sit in series between its "in" and "out" receptacles. HVAC-EN-n is used only by coach n (each coach box picks its line with a jumper link at installation).

---
## 10. PA and scene-triggered sound (10 scenes) - owner decision 28 Oct: IN SCOPE
### 10.1 Architecture
- **Head end (loco cab):**
  - **24 V DC mixer-amplifier, 240 W, 70 V line**, with priority mute (TOA BG-2240 class, which runs on 24 V DC or 120 V AC)
  - **Inputs:**
    1. cab push-to-talk paging mic (priority 1)
    2. pre-recorded emergency messages from the media player (priority 2: e.g. "please remain seated, the train has stopped")
    3. scene/media audio (lowest)
- **Distribution:** one 70 V line on J-CC pins 15/16 through all coaches. Per coach, **4 × 70 V ceiling or wall speakers** (6-10 W taps, 6.5 in, Atlas/TOA class), plus 1 × weatherproof exterior horn speaker per coach end platform (crew cues). About 40-48 W of taps per coach, about 190 W total, which suits a 240 W amp with ≥ 20 % headroom.
- **Per-coach volume:** a 70 V attenuator in each coach with a **priority relay bypass**, driven by the amp's priority-mute output. Paging plays at full volume even if a coach is turned down.
- **Media player:** a solid-state show-control player with GPIO/serial/Ethernet triggers and autoplay from SD, no PC (BrightSign HD/XD class, or an Alcorn McBride Binloop class for show-grade use). It holds the 10 scene tracks, a "between scenes" ambient loop, station announcements and the emergency messages. It runs from 24 V through a DC-DC converter.
- **Trackside zones (optional, Trim Bot / Rail Bot):** if a scene has its own site power for lighting, a small trackside player + speaker can be triggered from the same marker (see 10.2), using a passive trackside detector (photo-eye or magnet sensor). This needs no train-to-ground radio. On-train audio stays the primary system.

### 10.2 Scene and zone trigger method [PROPOSAL, rev E3]
1. **Primary: trackside passive RFID tags**, read by a reader under the loco. The same tags drive the scene audio, the PLUS+1 slow zones, the crossing whistle pattern, station announcements and the siding stop mark (§10.5).
   - **Reader height: 150-250 mm above the rail (Rail Bot)**, 200 mm nominal, on the loco **lead truck frame** on the CL. The lead axle clearance is about 265 mm new / 240 mm worst, so the reader must stay above the lowest lead-truck part.
   - **Tag envelope:** tag top ≥ 51.6 mm below TOR. **[E3.7j] 60 lb rail: TOR is 120.6 mm above the tie top (was 101.6), so tag top ≤ 69.0 mm above the tie top (was ≤ 50).** That leaves **≥ 163 mm to the worst-case coach/tender brake rotor (≈ 112 mm ARL, governing)** and about 400 mm to the loco reducer.
   - **Reader-to-tag gap = about 200-350 mm.** That is **beyond typical HF 13.56 MHz industrial read range (about 50-150 mm)**, so **E3 changes the reader to UHF (902-928 MHz, FCC Part 15) rugged reader/antenna, IP67**, with IP68 on-tie UHF tags (Turck Q300 / Balluff BIS U / Siemens RF600 class). Use low power and a narrow beam so a tag on the siding (4.5 m centres; **[E3.7j] 3.8 m at the fouling points**) is not read from the main.
   - **Mandatory:** a dynamic read test on a sample 6×8 wood tie at 6 mph before buying the lot.
   - Fallback if UHF is rejected: an LF/HF long-range loop antenna rated for the 300 mm gap.
2. **Backup: odometry** from the 4 MS05 motor speed sensors. Distance from the last tag predicts the next one. A missed tag is replaced by odometry within ±3 m (recalibrated at the CH0 datum and station tags).
3. **Not primary: GPS** (±3-5 m, fix loss). It can be kept as a logging aid.
- The slow-zone limits are PLUS+1 performance functions (not safety-rated). The 7 mph trip is the safety backstop.

### 10.3 Emergency override
- Any of the following **mutes scene audio within 0.5 s** and plays the emergency message (priority 2): safety loop open, EMV venting, an e-stop, overspeed trip, or genset trip. The cab mic (priority 1) overrides everything.
- The amp and player are on the 24 V battery bus, so they keep working with the genset off. Reserve: 2 A average included (§5.2).
- Scene audio resumes only after the driver acknowledges on the display.

### 10.4 Power (in the load schedule)
- 3.5 A average (15 A peak) amp + 1.2 A for player/RFID/switch at 24 V. That is about 110 W average, carried by the 24 V charger and inside the 1.05 kW tender AC line.
- Speaker wiring: 16 AWG, 70 V line (Class 2/3, kept apart from 120 V).

### 10.5 Rail Layout F interface: run time and RFID tag list [rev E3.5, replaces Alt D; PRELIMINARY]
**Source:** `/workspace/route_redline/electrical_interface_F.md` / `.csv` + Rail Bot's 19 fixed tags. **The 5 farm-lane crossings are PROVISIONAL** (csv). Numbers: `calc_out.json` `E35.rfid_layout_F`.

**Route and run time:**

| Item | Value |
|---|---|
| Loop | **1,678.4 m** |
| Crossings (provisional) | X1 323.4, X2 536.0, X3 1027.9, X4 1184.0, X5 1394.2; slow zone 30 m before to 15 m after each |
| Station zone | 1648.4 → 245.1, merged with X1 into zone 1 |
| 3 mph zone 1: station + turnouts + X1 (ch 323.4) | head ch 1648.4 → 338.4, held to rear clear: **432.6 m** |
| 3 mph X2 (ch 536.0) | head ch 506.0 → 551.0, held to rear clear: **109.2 m** |
| 3 mph X3 (ch 1027.9) | head ch 997.9 → 1042.9, held to rear clear: **109.2 m** |
| 3 mph X4 (ch 1184.0) | head ch 1154.0 → 1199.0, held to rear clear: **109.2 m** |
| 3 mph X5 (ch 1394.2) | head ch 1364.2 → 1409.2, held to rear clear: **109.2 m** |
| Curves | 6 mph, no restriction |
| Slow / fast distance | **869.4 m at 3 mph / 809.0 m at 6 mph** |
| **Run time** | **16.0 min** (6↔3 mph transitions at 0.3 m/s², one station stop) |
| Cycle (5 min dwell [ASSUMED]) | **21.0 min → 14 trips per 5 h evening** (Alt D: 14.6 / 19.6 / 15) |
| Check | SLOW-BEGIN 10.0 m ahead of every zone (braking 9.0 m); REAR-CLEAR = ZONE-END + 64.2 m on all 5 |

**RFID fixed tags (head-end chainage, 19):**

| Tag | ch m | Function |
|---|---|---|
| CH0 DATUM | 3.0 | Odometry reset |
| STATION APPROACH | 80.6 | PA station announcement, auto-bell |
| STATION STOP | 162.7 | Head-end stop mark |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ SIDING STOP (siding track) | ~~195.8~~ **194.2 [E3.7j, **RELEASED [E3.7k, Rail combined reply]**]** | Stabling stop on the siding; shore pedestal rule stop − 14.4 m = ch ~~181.4~~ **179.8** (§3.5) | **[E3.7l-2] → 187.6 (pedestal 173.2); siding SAND zone tags 177.6 / 197.6 added (§0.13 E3.7l-2 (i)).**
| Zone 1 (station + X1) ZONE-END | 338.4 | Head clear of the crossing; start the 64.2 m hold |
| Zone 1 REAR-CLEAR | 402.6 | Resume 6 mph |
| X2 SLOW-BEGIN + whistle | 496.0 | 3 mph by +10 m; crossing whistle |
| X2 ZONE-END | 551.0 | Head clear of the crossing; start the 64.2 m hold |
| X2 REAR-CLEAR | 615.2 | Resume 6 mph |
| X3 SLOW-BEGIN + whistle | 987.9 | 3 mph by +10 m; crossing whistle |
| X3 ZONE-END | 1042.9 | Head clear of the crossing; start the 64.2 m hold |
| X3 REAR-CLEAR | 1107.1 | Resume 6 mph |
| X4 SLOW-BEGIN + whistle | 1144.0 | 3 mph by +10 m; crossing whistle |
| X4 ZONE-END | 1199.0 | Head clear of the crossing; start the 64.2 m hold |
| X4 REAR-CLEAR | 1263.2 | Resume 6 mph |
| X5 SLOW-BEGIN + whistle | 1354.2 | 3 mph by +10 m; crossing whistle |
| X5 ZONE-END | 1409.2 | Head clear of the crossing; start the 64.2 m hold |
| X5 REAR-CLEAR | 1473.4 | Resume 6 mph |
| Zone 1 SLOW-BEGIN + whistle | 1638.4 | 3 mph by +10 m; crossing whistle |
| Scene 1-10 + finale | **TBD** | Owner + Trim to re-site: 104-560 m off Layout F per the csv |

**[E3.6 CLOSED: CSV fixed; pedestal F ch 181.4 = UTM E 723933.93 / N 4054979.94, §0.12.4]** ~~Discrepancy:~~ the csv pedestal row said "stop − 14.7 m", ch 181.1, inlet band 180.8-181.4; the agreed rule is **stop − 14.4 m = ch 181.4**. Rail Bot to align the csv.

**[E3.7j, **RELEASED [E3.7k, Rail combined reply]**; SUPERSEDES once released: 60 lb rail → spacer 54.0 mm, tag top 66.2 mm above the tie top (≤ 69.0), 54.4 mm below TOR, gap ~347 mm unchanged; tie fixings +19 mm long; §0.13 E3.7j-1]** ~~**[E3.5] Tag mounting:**~~ Confidex Ironside Classic M780 on a 38 mm StarBoard spacer milled to **35.0 mm**, M4 × 20 stainless button heads (recessed); **tag top 47.2 mm above the tie top** (≤ 50); reader face **290 mm above rail** (was 265) → nominal gap ~347 mm (inside the 315-415 mm field-test band). Buy **36 tags + 36 spacers**.

**Tag mounting rules (Rail Bot):**
- on wood 6×8 ties
- within ±300 mm of the track CL
- tag top ≤ 50 mm above the tie top
- stainless or nylon fixings, recessed
- not on joint ties, turnout ties (ch 9-27, 231-249) or anchor ties
- ≥ 1 tie from the bumpers
- **Steel ties:** use an on-metal tag on a ≥ 25-40 mm HDPE/UHMW/FRP spacer, or a wood/composite "tag tie"

---
## 11. Lighting
| Circuit | Design [ASSUMED unless noted] | Supply |
|---|---|---|
| Coach interior: **cove light** [Trim F5] | Cove light on **both walls at Z2,700-2,780, X~2,100-8,100** (about 2 × 6 m), warm white, dimmable, **odd/even segments on alternate circuits**, so one trip never blacks out a car. It is interior lighting: **never shed, outside the decoration cap**, inside the L3 EL1 interior allowance (70 W LED per coach ≈ 5.8 W/m over 12 m; if the chosen cove fixture is above that, add the delta to the aux). Lantern sconces are **dropped** (F5) | 120 V, 2 × 15 A |
| Emergency egress [L3 EL1] | **Listed UL 924 emergency units** with an integral battery, **90 min** (NFPA 101 §7.9: 10.8 lux average initial on the egress path, min 1.1 lux, 1.5 lux average at end of duration). **Exit signs and emergency units above each end door at Z2,300-2,500**, a **mid-car unit on the ceiling CL at X~5,080**, and **exit signs over the Coach 4 side doors (X1,348-2,418)** [Trim F5]. 16 W per coach incl. 4 step-light remote heads → 24 Wh, about 2.9 Ah at 12 V. Pick units with ≥ 2 × remote capacity. Fed **unswitched** from the lighting circuit's line side, so they come on when the genset drops | 120 V unswitched |
| Step / stair lighting | Each S1/S2 stair (C-304): **2 remote step-light heads 300-450 mm above the platform floor** on the emergency unit (always on at night), plus a **24 V LED threshold strip in the nosing** lit when the gate opens (gate-switch aux). **Same at the Coach 4 side doors** [Trim F5] | emergency unit + 24 V |
| Platform / end lights | 1 × 10 W LED vapour-tight per end platform, on the interior circuit | 120 V |
| Exterior markers | EOT 2 red (coach 4 rear). Tender rear marker covered when coupled | 24 V |
| Decoration (Trim Bot) [rev E3] | **One 20 A 120 V GFCI decoration branch per coach**, switched by the staging contactor (DECO-EN static, **shed stage 1b**), feeding **24 V Class 2 LED supplies inside the body**. Animated controllers (twinkle/chase) are fed from those supplies and enabled by **DECO-ANIM-EN (stage 1a)**. Strip: **UL-listed IP65 Diode LED BLAZE Wet, 4.79 W/m, 2700K, 24 V, in sealed lensed channels** (alternate WAC InvisiLED Outdoor); ~226 m lit + ~50 W wreaths ≈ **1.26 kW input**. Exterior runs are 24 V only (no 120 V outside), with wet-location connectors and in-use covers. **Cap 1.5 kW (decorations only; cove light excluded); allocation 300 W per coach × 4, loco 175 W (J-LT3 L2), tender 100 W = 1,475 W**. Garland/strings stay ≤ 1,457 half-width (≤ 1,397 at end-platform rails), nothing over louvres or ERV intakes, and nothing above 3,700 / the 4,300 ARL rule (F2 §5, §7, C16b). UL 588 / listed Class 2 parts | 120 V 20 A GFCI → 24 V Class 2 |
| Tender | Work and bay lights | 12 V |

---
## 12. Wire and OCPD schedule (copper, 90 °C insulation used at 75 °C; electrician to verify)
| Circuit | From → to | Conductor | OCPD |
|---|---|---|---|
| Genset → main [E3] | genset terminals → tender panel | **3/0 Cu 90 °C** (PTI-38 38 kW nameplate 158 A × 115 % = 182 A; 225 A × 0.87 at 43 °C = 196 A) | 175 A 2P |
| Trainline [E3] | tender → C1…C4 | **Southwire Type W 4/C 2/0** (L1/L2/N/G; 237 A at 90 °C × 0.87 = 206 A, limited to 208 A at 75 °C terminals; ≥ 175 A main); **~4.1 kg/m, ~10 kg per 2.5 m jumper** **[E3.6f] jumpers now ≈ 1.6 m plug-to-plug (free 1,000 between saddles, §0.12.9)** | upstream main |
| Coach through-run [E3.1] | RC-AC-A → JB-1 → RC-AC-B (fixed, in LFMC) | **3 × 3/0 XHHW-2 Cu + #6 Cu EGC** (196 A at 43 °C; 200 A at 75 °C) | upstream main 175 A |
| Coach tap [E3.1] | JB-1 → PNL-1 (~9.5 m, RW-AC + RS-PNL riser) | **3 × #4 XHHW-2 Cu + #6 Cu EGC in LFMC** (was #4 SOOW; NEC 400.12) | 70 A 2P in JB-1 |
| Coach HVAC [E3.1; E3.6 Coach C4: HVAC-1 → RW-HV1 10.83 m [E3.7b Y430] → DS-1 → OD1; HVAC-2 → RW-HV2 3.07 m [E3.7b Y430] → DS-2 → OD2; 1 in LFMC cove, 3/4 in hood drops; VD ≤ 0.42 %] | PNL-1 → 30 A NEMA 3R/4X disconnect at each outdoor unit → unit | 10 AWG THHN/XHHW-2 (sized for the likely replacement unit; FS12 needs only 14 AWG) | **2P 15 A per FS12 (PROVISIONAL)**; 2P per nameplate if replaced |
| HVAC interconnect [E3.1] | outdoor ↔ indoor S1-S2-S3 | 14/4 per Mitsubishi, in AC raceway | from outdoor unit |
| ERV [E3.6] | PNL-1 → RW-ERV 3/4 in LFMC **6.51 m [E3.6g]** → GL-E → HE05IN | **12 AWG** (VD 0.23 %) | **1P 20 A**, lockable |
| Lights ×2, emergency | panel | 14 AWG | 15 A |
| Receptacles | panel | 12 AWG | 20 A GFCI |
| Coach decoration [E2] | panel → 25 A AC-1 contactor → Class 2 PSU box (inside body) | 12 AWG THHN in raceway; 24 V Class 2 side 16/18 AWG outdoor-rated (CL2/CL3 or SJOOW) | 20 A 1P GFCI; Class 2 PSU inherent limit |
| Tender decoration [E2] | tender panel → contactor → 2 × 96 W Class 2 PSU | 12 AWG | 20 A 1P GFCI |
| J-LT3 cab heater + loco deco [E2] | tender panel → J-LT3 (L14-20) → loco cab JB → heater (L1) / loco Class 2 PSU box (L2, via tender-panel contactor) | 12 AWG; 12/4 SOOW jumper | **2P 20 A GFCI**, multiwire, common trip |
| Cab crew fan [E2] | loco 24 V panel → fan (CL-1 roof bows X9300 [E3.2]) | 16 AWG | 10 A |
| Shore primary [E3.4] | inlet → inrush box → transformer H1/H2 | 2 × 6 AWG THHN + 10 AWG EGC, 3/4 in LFMC | pedestal 50 A 2P (450.3(B)) |
| Shore secondary [E3.4] | transformer X1/X2/X0 → QO250 (QO2L70RB) → 185SE | 3 × 6 AWG THHN + **8 AWG SSBJ**, 3/4 in LFMC (1 in with a spare), ≤ 3.0 m | QO250 50 A 2P |
| Inrush signals [E3.4] | inrush box → tender PLC (BYPASS-AUX, XC-THERM, resistor-branch current) | 14 AWG THHN Class 1, own 1/2 in LFMC | 2 A TD coil fuse in the box |
| Shore shunt-trip breaker A9g [E3.4] | X2700 inlet → SU202M-K50 → inrush box | 2 × 6 + 10 EGC, 3/4 in LFMC | SU202M-K50 2P 50 A K, UL 489 |
| Shunt-trip coil [E3.5] | **UC10.241 DC-UPS** (cabinet lower bay) → 0287010.H 10 A fuse → VF4-65H11-S08 relay in the A9g box → S2C-A1U (**1.5KE36CA TVS** across the shunt coil; 1N5408 across the relay coil) | 2 × 14 AWG + MC024 DO pair, 1/2 in LFMC R5 | 10 A fuse; 200 ms PLC pulse |
| Genset start battery [E3] | PTI-38 alternator → own 12 V ≥ 500 CCA battery | per genset maker | per genset maker |
| 24 V charger (50 A class) [E3] | tender panel | 12 AWG | 20 A (≈ 13.5 A input at full output) |
| Starter | battery → starter | 2/0 (AIE harness) | none (short), MRBF on the alternator lead |
| Alternator | B+ → battery | 6 AWG | 125 A MRBF |
| 12→24 DC-DC | 12 V bus | 8 AWG | 40 A |
| 24 V tender → loco | charger → loco battery (J-LT1) | 4 AWG (Han 100 A module max 25 mm²); battery temperature probe on J-LT1 12/13 [E3.2] | **60 A each end** [E3] |
| 24 V loco panel | battery → panel | 4 AWG | 60 A main, then branches |
| Safety controller + EMV | panel → | 16 AWG | 5 A dedicated, no other loads |
| PLUS+1 main + display | | 16 AWG | 10 A |
| EDC coil (**24 V**, 0.92 A max) [E3]; MS05 selector + brake-release valves | via traction-permit relay (EDC, brake release); selector via PLUS+1 | 16 AWG twisted | 10 A |
| Headlight [E3.5] (§0.11.4) | loco 24 V panel → CN-1 → SS− → B1 → smokebox gland X420/Y−200/Z3396, DT04-4P / DT06-4S, ~13 m | **14 AWG 4-core** (+24 FULL, +24 DIM, 0 V, spare) | 5 A DC TD |
| Markers / cab lights | | 16 AWG | 5 / 5 A |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ Whistle / bell ringer / sanders | | 16 AWG | 5 A each group |
| PA amp TOA A-2240 (15 A full output) | | 10 AWG | 25 A |
| Media player / RFID | | 16 AWG | 5 A |
| Coach control feed (J-CC ~~pin 1~~ **[E3.7g] pins 1+37+38 / 0 V 2+39+40**) | | ~~18 AWG in jumper~~ **[E3.7g] 3 × 1.0 mm² per pole in jumper; 2 × 6 mm² coach through-run; 2.5 mm² JB stub; 4 mm² tender bus→J-CC** (4 boxes 2.27 A × 1.25 = 2.84 A; far coach 21.69 V hot at 23.6 V battery) | 5 A at the tender/loco |

Raceway:
- Liquid-tight flexible metal or non-metallic conduit on the trucks and under the frame. Rigid/EMT inside bodies.
- Grommets at every frame penetration. Drip loops at the truck pivots, with a **flexible cable loop sized for the truck swivel** on R100 (and R45/R50 if adopted).
- AC and DC in separate raceways.

---
## 13. Grounding and bonding
- **[E3.3 SUPERSEDED: single bond in the QO2L70RB at the transformer secondary, none at the genset; see §0.1b]** Old: **Separately derived system (NEC 250.30):** N-G bond at the genset **only**, with the GEC to the tender frame. Whether the vehicle frame can act as the electrode (NEC 250.34-type vehicle-mounted generator rules) is for the **electrician/AHJ** to confirm, because the genset feeds other vehicles by cord.
- **EGC** runs through every J-AC. Each coach frame is bonded to the EGC at its panel with ≥ 6 AWG Cu (size per 250.122 for 70 A: 8 AWG min; use 6). Panels and enclosures are bonded.
- **Car-to-car bond:** the EGC in J-AC plus the PE pin in J-CC and J-LT1. Do not rely on drawbars or chains. **Truck bonding braids** (2 per truck, tinned Cu flat braid ≥ 25 mm², with a flexible loop) from truck frame to body bolster, across the pivot and bearings [L3 E-701 note 1].
- **Shore power:** the 3P (L1/L2/N, switched-neutral) transfer switch opens the genset N-G path. On shore power the EGC comes from the pedestal. Bond the station track to the pedestal ground if the PE/AHJ asks.
- **DC:**
  - 12 V negative to the engine block / tender frame
  - 24 V 0 V to the loco frame at **one** point (the loco 24 V panel); 0 V is carried, insulated, in the jumpers
  - the isolated DC-DC keeps the 12 V and 24 V systems separate
  - CAN shields are grounded at one end only
- **Static / fuel:** a bonding lead and clip at the tender fuel fill. Fuel only with the engines off.

---
## 14. Component location table
| Item | Car | Location [ASSUMED unless noted] |
|---|---|---|
| Genset 35 kW (PTI-38 basis) | Tender | Right bay, 1,700×800×1,000 envelope, on 80 mounts [T-201] |
| Kubota V3307 + Control Inc CX panel + alternator | Tender | Left bay [T-201]. CX panel on the bay bulkhead, door-accessible |
| 12 V cranking battery + master switch | Tender | Battery box next to the engine, frame-mounted. Master switch at the side door, reachable from the ground |
| Tender AC panel, staging PLC + meter, transfer switch, 24 V charger, DC-DC | Tender | "Panel aft of X2800" [T-201], right side |
| **Shore / charging inlet (50 A) [DECISION E3]** | Tender | **RIGHT side, below deck, tender X2700, ~Z800, 14.7 m ± 0.3 m from the train's front coupler [E3.2].** [E3.4] Rail rule pedestal = stop − 14.4 m; layout F stop ch 195.8 / pedestal ch 181.4 (§3.5) |
| **Shore shunt-trip breaker A9g [E3.4]** (Fibox AR1086CHSCT 254 × 203 × 152, ~1.9 kg) | Tender | At the X2700 inlet, below deck between bearers X2500/X3100 |
| **Shore inrush box [E3.4]** (NEMA 4X ~305 × 305 × 203, 9 kg) | Tender | Transformer cradle box rails X2360-2665, Y340-543, Z380-685; LFMC + drip loops (§0.10.1) |
| PLUS+1 tender I/O module, pressure sensors | Tender | Near the pump/reservoir |
| **Hydraulic oil-cooler temp switch (I27) + temp sender (I28)** [E3] | Tender | **On the oil cooler, tender LEFT wall, about X3455-4145** (Tender Bot). The cooler fan is hydraulic: no electrical feed |
| Tender e-stop + engine-stop + genset-stop | Tender | Both walkway sides, near the doors |
| J-LT1 / J-LT2 / J-LT3 receptacles | Tender front + loco rear | Drawbar area, above the hydraulic dry-breaks |
| J-AC + J-CC receptacles | Tender rear; each coach both ends | End sill, either side of the drawbar, ≥ 300 mm above the rail |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ Cab control stand (master controller, F/N/R, brake valve, e-stop, key, horn/bell/sand/headlight switches, PTT mic, display) | Loco | Cab M8, operator side [Loco Bot L-112] |
| **Cab heater (1.5 kW, 120 V) + thermostat; cab 120 V JB** | Loco | **Low on the cab rear wall** (about X10,650; unit bottom ≥ Z1,755, i.e. ≥ 150 mm above the Z1,605 cab floor), on the side away from the crew door (≥ 300 mm clear of the door swing), clear of the crew's legs. Thermostat at the operator's seat height on the rear wall. JB beside the heater at the J-LT3 entry |
| **Crew fan 24 V** | Loco | **High on the cab rear wall** (about X10,650, bracket top ~Z3,450, below the roof purlins), operator side, guarded, aimed at the operator [Trim F5] |
| **Cab dome light 10 W red/white; 2 × 5 W gauge lamps** | Loco | Dome on the cab roof CL; gauge lamps on the control stand (L-112) [Trim F5] |
| Decoration Class 2 PSU box (4 × 96 W) + deco contactor [E2] | Each coach | Inside the body next to the coach panel (contactor in the panel). 24 V leads to the exterior through glands |
| Loco deco Class 2 PSU box (3 × 96 W) + animated (chase/smokebox wreath) controller | Loco | Inside the cab rear enclosure area, separate from the safety panel |
| **Bell pull cord** (primary, mechanical, on a crank) | Loco | **Cab front sheet (high) → bell yoke** [Trim F5] |
| **8 in bell on yoke + pneumatic ringer (24 V solenoid valve, auto-ring)** | Loco | **X2800** (former F6) on the boiler; ringer acts on the yoke in parallel with the cord; no cord switch |
| **3-chime air whistle + 24 V whistle solenoid valve** | Loco | **Boiler CL at X~6,150** [Trim F5] |
| Loco 24 V panel + PNOZ m B0/EF [E3.2] | Loco | Cab rear wall Y− zone, ~300 W × 500 H × 200 D NEMA 4 box. **[E3.7j-6] + 75 W thermostat heater (120 V, J-LT3); B0/EF rated 0 °C** |
| PNOZ s30 [E3.2] **+ s22 750132 [E3.7j-6]** | Loco | Own IP54 box in the control stand X8090-8290, Y700-1100, Z1700-2100. **[E3.7j-6] + 40 W thermostat heater (120 V, J-LT3)** |
| **[E3.7] KCP-A/B (+ KES-1/2 if needed) force-guided relays, KRPM J1939 relay module** | Loco | In the loco 24 V/Pilz box (cab rear wall Y−); KRPM on a ≤ 1 m CAN2 stub |
| **[E3.7] CPS-A/B charge switches, JB-HM1, Y-BYP float bypass + proof switch** | Loco | HM-1 carrier X5300-6050 Y− (JB-HM1 ~X5675, Y−760, Z900 ASSUMED). CPS on the charge-pilot line **upstream of the item-2 check**. Loco to place the bypass block **[E3.7c] CPS-A/B on the 4th loco–tender charge line at the loco; JB-HM1 X5350 Y−940 Z1325; INCL pad IP-1 X5220 Y−154 Z1302.** |
| **[E3.7] Inclinometers INCL-A/B** | Loco | Main frame, machined pad on a cross-member under the cab, ~X8300 CL (Loco to fix), X axis along the track |
| **[E3.7] WET-RAIL selector; cab ENGINE-STOP + 2 NC contact blocks** | Loco | Control stand |
| **[E3.7b] SEAT-2 seat switch** | Loco | Under the 2nd crew seat cushion, cab |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ **[E3.7b] SAND-LOW sensors 1-4** | Loco | Each sand hopper, low-level port (Loco to place) |
| **[E3.7b] KECU relay** | Tender | ~~Tender 12 V engine panel / CX panel, beside the ECU fuse~~ **[E3.7g] 150 × 120 × 100 IP66 DIN box, X2800 partition, V3307 bay, X2690–2790 Y−1000..−850 Z1500–1620** |
| **[E3.7b] RFID curve tags (12)** | Track | CURVE-BEGIN 10 m ahead of each TS + CURVE-END at the ST, on ties per §10.5 (Rail places) |
| PLUS+1 MC050 + DM430E [E3.2] | Loco | Control stand X8070-8670, Y650-1180 (engineer side) |
| 24 V 100 Ah control battery [E3.4] | Loco | BT-1 box 680 × 300 × 330 in the **Y− pocket X3715-4435, Y−720..−1060, Z1605-1970** |
| PA amp, media player, network switch, radio [E3.2] | Loco | Shelf box on the fireman's side wall behind the seat X9300-9900, Y−1197..−817, **shelf Z2400 [E3.4]** |
| **RFID reader/antenna (UHF)** | Loco | **Lead truck frame, on the CL, face 290 mm above rail new (E3.5, was ≥ 265 E3.2; ~347 mm gap to a Layout F tag)**, between the pilot and the lead axle; must stay above the lowest lead-truck part (~240 mm worst at the axle) |
| EMV, penalty EP valve, BP/MR transducers, horn/bell valves | Loco | Brake module per B-601 / LT26 systems duct |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ **MS05 motor speed sensors ×4**, overspeed axle sensors ×2, sanders ×4, **MS05 two-speed selector valve + brake-release valve + release-pressure switch** | Loco | Powered trucks / drive manifold. Overspeed sensors on axle ends, one per truck |
| Box headlamp, class lamps, backlit number boards | Loco | **[E3.4] L-114 HL-1/L-109: lamp on the smokebox can top X380-520, top Z3695 (F2 asks ≤ Z3650 or face mount: CONFLICT)**; DT 3-pin inside the smokebox; class lamps and number boards per Trim F5 |
| Overspeed tone ring (15 teeth, OD 200) + 2 × IG5594 M18 sensors [E3.4] | Loco | Rear pony axle X2050 (Ø110, unbraked), ring Y−185..−205; sensors on separate brackets ≥ 50 mm apart on the unsprung Y− axlebox, 2-3 mm gap |
| *[E3.1] Coach frame (Coach Bot E-341/E-342, L3)* | Each coach | **X from the A-end sill 0…10,160; Y+ = right looking aft; Z above top of rail; floor Z 813 (AFF = Z − 813).** All coach items below are **adopted from Coach Bot** unless marked; mounting is clamp-on unless a Coach Bot proposal (EP-01…04, SCP-06A) is noted, and those proposals are **not applied until Grokky accepts them** |
| J-AC receptacle RC-AC-A / RC-AC-B (Meltric DS200 class) | Each coach | X −90…0 / 10,160…10,250, **Y+ 480…640**, Z 480-640; strap-clamp bracket on the end-sill HSS (EP-01 only if through-bolted) |
| J-CC receptacle RC-CC-A / RC-CC-B (**Han-Modular 24B, 3 × Han DD [E3.1]**; C4 B-end = EOT plug) | Each coach | Same X, **Y− 640…480**, Z 500-620; same clamp bracket, Y− side of the drawbar |
| Dummy (parking) receptacles DUM-A / DUM-B | Each coach | X 1,180-1,260, Y 1,340…1,397, Z 1,300-1,400, clamp-on to the platform guard post |
| **Coach JB-1** (trainline tap, NEMA 4X, 70 A 2P, 400 × 300 × 150) | Each coach | **X 1,250-1,650, Y+ 960…1,260, Z 480-630**, bolted to a strut spanning the outriggers X 1,150-3,500 (beam clamps on the HSS6×2) |
| **Coach panel PNL-1** (QO112L125PGRB 125 A MLO, 12 sp., NEMA 3R) | Each coach | **[E3.4 Coach C2: X8877 face, Z1480-1961 = 667-1,148 AFF, adopted; NEC 110.26 depth 662.6 < 914 mm OPEN with Grokky]** B-end vestibule, Y+ wall: X 8,892-8,992, Y 450…810, strut frame clamped to the B-end wall posts (EP-02 if screwed). Coach Bot's Z 1,500-2,100 / 100-deep envelope **does not fit the 115 mm-deep panel**: [E3.1 PROPOSAL] **lower to about Z 1,480-1,961 (bottom edge AFF 667 ≤ 685 mm, so ADA 307.2 protrusion limit does not apply), Y 450…825**, or flush-recess. NEC 110.26 working space in front. Coach Bot to resolve |
| **Decoration PSU box DECO-1** (NEMA 4X, 4 × 96 W Class 2) | Each coach | X 8,892-8,992, **Y 860…1,260**, Z 1,600-2,000, on the PNL-1 strut frame (35 mm gap to the lowered PNL-1) |
| **Coach control box CB-1** (relays, READY, gate-zone jumper link, 400 × 300 × 100) | C1-C3 | **A-end crew station, X 1,168-1,268, Y− 850…450, Z 1,750-2,050** (CB size accepted; 100 deep OK) |
| **Coach control box CB-1A** | C4 | **A-end wall Y+ 450…850, Z 1,800-2,100**, above the stowed crew seat |
| **Intercom INT-1 + CALL button** | Each coach | On the CB-1/CB-1A frame, X 1,168-1,218, Y 880…1,030, Z 1,950-2,100 (accepted) |
| **Coach e-stops ES-A / ES-B** | Each coach | X 0-60 / 10,100-10,160, **Y− 1,397…1,337, Z 1,883-1,963 (AFF ≈ 1,100)**, clamp-on to the platform corner guard post |
| **Gate switches PS-G** (4: A/B end × Y±) [E3.1] | Each coach | X 1,060-1,100 (A) / 9,060-9,100 (B), Y ±(1,357…1,397), Z 1,800-1,860; sensor on the fixed post at the latch end, actuator on the gate bar |
| **S1 stair-stowed switches PS-S** (4) [E3.1] | Each coach | X 1,050-1,090 / 9,070-9,110, Y ±(1,310…1,345), Z 2,480-2,540; pipe clamp on the S1 pivot post |
| **S2 stair-stowed switches PS-S2** (2) [E3.1] | C4 | X 1,348-1,400, Y ±(1,297…1,337), Z 813-838, on the S2 slide track |
| **42 in side-door switches PS-DY±** (2) [E3.4 Coach C2] | C4 | **Inboard face of the A-end SCP-04 door post, X1305-1343, Z2180-2240 (1,367-1,427 AFF)**; latch side to confirm with the door supplier. (Was X2,380-2,418 on the header with EP-04) |
| **HVAC outdoor units HP-OD1 / HP-OD2** (2 × MUZ-FS12NA, WORKING BASIS ONLY, **do NOT order, G14**) | Each coach | **[E3.6 Coach C4]** R2 end hoods: OD1 X420-705, OD2 X9455-9740, \|Y\| ≤ 400, Z2722.8-3272.8. DS-1 X475-725 / DS-2 X9435-9685, Y+320..+420, Z2013-2313 (handle 1,200-1,500 AFF; **G23 740 mm walkway**). Power glands GL-P1 X965-968 / GL-P2 X9192-9195, Y+1232..+1268, Z2720-2755; line-set glands Y−932..−868. Feeds RW-HV1 / RW-HV2 (§0.12.1) |
| **HVAC indoor units HP-ID1 / HP-ID2** (MSZ-FS12NA, working basis) | Each coach | **[E3.6 Coach C4]** HP-ID1 X1168-1402 (A-end wall), HP-ID2 X8758-8992 (B-end wall), Y−1345..−420, Z2250-2555 (1,437-1,742 AFF) |
| **ERV pod** | Each coach | **[E3.6g Coach C4.1]** HE05IN **X4085-4965** (centre X4525), \|Y\| ≤ 478, Z3121-3428; RW-ERV 6.51 m. ~~KR-ERV enclosure X8902-8992~~ (zone released, E3.6i). PS-BR-A X2400-2480 / PS-BR-B X7680-7760 (Y−700..−600, Z560-660); C4 PS-BP-EOT X9960-10040, Y−420..−340, Z540-620; power gland GL-E X5085-5115, Y+285..+315, Z3060-3121; RW-ERV §0.12.2 |
| **AC raceway RW-AC** (Y+; **[E3.4 Coach C2] two raceways: RW-AC1 through-run 3 × 3/0 XHHW-2 + #6 in 2 in LFMC; RW-AC2 feeder 3 × #4 + #6 in 1-1/4 in LFMC at Y1015; HVAC branches 1 in LFMC**) | Each coach | (0,560,560) → (150,560,450) → (1,000,560,450) → (1,050,960,450) → (1,100,960,560) → (9,050,960,560) → (9,150,960,450) → (9,200,560,450) → (10,010,560,450) → (10,160,560,560). Through-run 3/0 XHHW-2 + JB-1→PNL-1 #4 XHHW-2 (not SOOW) |
| **DC/control raceway RW-DC** (Y−) | Each coach | Mirror of RW-AC on Y−: J-CC 36-core through-run, CB-1 / e-stop / gate-zone home runs. Never shared with AC |
| **Risers RS-PNL / RS-CB** | Each coach | RS-PNL: floor penetration at X 8,930, Y 960 → (8,930, 700, 1,500) into PNL-1 (re-aim to the lowered panel). RS-CB: X 1,200, Y −960 → (1,200, −650, 1,750) into CB-1 (C4: route to CB-1A on Y+ through the DC side only) |
| **Interior EMT RW-INT** (3/4 in each eave cove) | Each coach | (1,168, ±1,300, 2,620) → (8,992, ±1,300, 2,620); **AC Y+ (lights, receptacles, HVAC interconnect S1-S2-S3), DC Y− (PA, emergency/24 V, step-light strips)**; supports ≤ 900 mm; drops between bows |
| Cross-unders | Each coach | X 1,000-1,100 and 9,150-9,200 at Z 450 (Coach Bot). **[E3.5] The X 5,400 HP-OD2 cross-under is DELETED (R2 end hood)** |
| **Cove light** (odd/even segments on alternate circuits) | Each coach | **Both walls, Z2,700-2,780, X~2,100-8,100** [Trim F5]. **[E3.1] Conflict:** Coach Bot E-341 shows the cove LT at X 1,168-8,992, Y ±(1,240…1,330), **Z 2,600-2,650**. Trim and Coach Bot to agree one Z; the RW-INT EMT at Z 2,620 must sit behind whichever is chosen |
| **Emergency units + exit signs** | Each coach | **[E3.4 Coach C2 governs:] EU-A/EU-B ELM6L HO on a CL ceiling strut, bottom 2,049 AFF; EU-M X3734-4074, Z2862-2956; EX-A/EX-B beside the end door Y+430-735, 1,527-1,736 AFF, accepted on conditions (latch side, visible down the aisle, photoluminescent marker 150-450 AFF), PE/AHJ FLAG.** Older: above each end door at Z2,300-2,500**; **mid-car unit on the ceiling CL at X~5,080**; **exit signs over the Coach 4 side doors (X1,348-2,418)** [Trim F5]. **[E3.1] Coach Bot E-341:** EU-A/EU-B in the end-hood pockets beside HP-ID, Y 330…600, Z 2,250-2,400; EU-M at X 3,734-3,984 (moved off the ERV keep-out), Z 2,880-2,950. **Fit conflicts:** the Lithonia ELM6L HO is about 340 L × 94 D × 151 H mm and the LQM EXIT about 305 × 62 × 209 mm; both exceed the 270 mm slot (≈ 292 mm actually free, Y +317…+609). **Proposal to Coach Bot:** ELM6L on a ceiling strut near each end (bottom ≥ 2,032 mm AFF), EXIT back-mounted on the end wall above the door head. EU-M's Z band (70 mm) is less than the ELM6L's 94 mm depth: lower its band or use a slimmer listed unit |
| **Step lights** | Each coach | **[E3.1] Coach Bot E-341: 8 heads per coach (count accepted): STL-1…4 at the end-door thresholds (X 1,080-1,160 / 9,000-9,080, Y ±300…420, Z 830-860, with the 24 V threshold strips) and STL-5…8 at the S1 stair landings (X 1,040-1,120 / 9,040-9,120, Y ±1,300…1,340, Z 1,500-1,560)**, clamp-on to the guard posts. Aim STL-5…8 down onto the stair treads; heads on the emergency units' remote circuits [Trim F5 basis] |
| **70 V speakers ×4 (6.5 in)** | Each coach | **[E3.1] Coach Bot E-341: SPK-1…4 at X 2,424-2,664 / 3,414-3,654 / 6,386-6,626 / 7,376-7,616, Y ±120, Z 2,860-2,950** on strut cross-pieces between bows (surface back-can ≤ 90 deep). **Conflict:** Trim F5 had X~2,100 / 4,100 / 6,100 / 8,050. Electrically either works (70 V taps); Trim and Coach Bot to agree. Coach Bot's positions keep clear of KO-ERV |
| **Exterior horn speakers ×2** | Each coach | **One per end platform, on the end-wall post above the door head, Z2,400-2,600** [Trim F5] |
| *Mounting rule (all coach fixtures)* | Each coach | **Only on HSS posts or crossmembers (weld tabs or M8 rivnuts); nothing below 2,030 mm in the aisle** [Trim F5] |
| Coach 4 EZ-ACCESS manual ramp (no lift, no electrical load) | Coach 4 | Stowage per Coach Bot (C4 designed for a level station platform, no powered lift/ramp); optional ramp-stowed coded switch (PE decision, §8.1; one spare zone pin pair on J-CC 33-36) |
| EOT plug + markers | Coach 4 | Rear end sill |

---
## 15. BOM (no prices; ✱ = needs a quote, to TrainCoord)

**[E3] Source Bot picks** (`/workspace/sourcing/electrical_sourcing.md/.csv`) are folded into `buy_list.md` rev E3, with the corrections from §16A.
The full buy list, with voltage, current, IP rating and location for each line, is in **`buy_list.md`** (rev E3). Brand names are *suggestions of a class*. No quote exists for any item except the AIE powerunit (which has expired today).

| # | Item | Qty | Suggested product / spec | Quote |
|---|---|---|---|---|
| 1 | Hotel genset **35 kW continuous COP @ 43 °C** (Grokky E3), 120/240 V 1-ph, enclosed, ≤ 1,700×800×1,000, ≤ 900 kg, J1939/Modbus, remote stop | 1 | Kubota-powered set (spec E-701 note 3) | ✱ |
| 2 | AIE V3307 powerunit with Control Inc CX panel, 90 A alternator | 1 | AIE 74419 (**expired 10/28**). Ask for the alternator voltage, CX wiring/J1939, remote start/stop, TSC1, PTO compressor option, coolant-heater W | ✱ requote |
| 3 | PTO air compressor + electromagnetic clutch? + dryer | 1 | AIE / brake supplier | ✱ |
| 4 | Danfoss PLUS+1 main controller, display, tender I/O module, harness kit, GUIDE licence | 1 set | MC050-series, DM430E-class, IX/SC module | ✱ |
| 5 | H1P053 **EDC** control option (AC-2 and H1B110 dropped, L4) | 1 | Danfoss | ✱ |
| 6 | **Poclain MS05 468/234 cc (L4) electrical parts:** two-speed selector valve 24 V, brake-release valve 24 V + release-pressure switch, **speed sensor ×4 (one per motor)**. Motors and 15:45 ANSI 120-2 chain/sprockets are Grokky/Loco Bot scope | set | Poclain | ✱ |
| 7 | Safety controller + speed monitor + **[E3.1] input expansion** | 1 + 1 + 1 | Pilz PNOZ m B0 (772100) + PNOZ s30 + **PNOZ m EF 16DI (772140)** (22 of 36 safe inputs used) (or Banner XS26-2 + expansion) | ✱ |
| 8 | Overspeed axle sensors **[E3.4] ifm IG5594 M18 inductive PNP, IP67, 2-3 mm gap, separate brackets ≥ 50 mm apart**, + 15-tooth tone ring 21 × 10, root Ø180, OD 200 (Loco Bot) | 2 + 1 spare | Pilz/Turck class | ✱ |
| 9 | E-stop stations, latching mushroom, dual NC, IP66 | 1 cab + 2 tender + 8 coach (+2 spare) | IEC 60947-5-5 | ✱ |
| 10 | Coded non-contact gate/stair/door safety sensors, one series chain per coach [E3.1] | **8 per regular coach + 12 for C4 = 36, + 4 spare = 40** (+1 if the C4 ramp switch is wanted) | Schmersal RSS 36 (conventional series wiring; -SD max 31 per chain) + actuators | ✱ |
| 11 | Deadman foot pedal (2-channel) | 1 | industrial enabling foot switch | ✱ |
| 12 | Master controller (dual-track throttle + F/N/R) | 1 | Danfoss JS/PLUS+1-compatible or OEM controller | ✱ |
| 13 | EMV 24 V BP vent valve, penalty EP valve, BP/MR transducers 0-16 bar, pressure switches | set | brake supplier (B-601) | ✱ |
| ⟨E3.8 STALE: SAND DELETED – see §0.14⟩ 14 | Sander solenoids, **whistle and bell-ringer** solenoid valves (24 V) | 4 + 2 | | ✱ |
| 15 | **3-chime air whistle**; **8 in bell + yoke + crank pull cord**; pneumatic bell ringer | 1 + 1 + 1 | Trim F5 | ✱ |
| 16 | Headlight 50 W LED insert (ASSUMED dual-intensity 24 V) + **box headlamp** + [E3.4] K-HLD relay, DT04-3P/DT06-3S; class lamps ×4; backlit number boards ×2 | set | Trim F5 | ✱ |
| 17 | 12 V Group 31 AGM ≥ 900 CCA (traction engine); battery box; master switch | 1 | | ✱ |
| 18 | 24 V control battery: 2 × 12 V 100 Ah AGM + vented box | 1 set | | ✱ |
| 19 | 120 V→24 V 50 A temp-comp charger; isolated DC-DC 12/24 V 15 A | 1 + 1 | 50 A UL class (DLS-27-40 not acceptable) + Orion-Tr Smart 12/24-15 isolated | ✱ |
| 20 | Tender AC panel 225 A bus, 175 A 2P main, branch breakers | 1 | | ✱ |
| 21 | Staging PLC + 1-ph power meter + CTs | 1 | AutomationDirect CLICK PLUS + Accuenergy/Shark class | ✱ |
| 22 | Manual transfer switch 3P UL 1008 ≥ 200 A + SS2-50 shore inlet; site SS2-50R pedestal | 1 + 1 | | ✱ |
| 23 | J-AC switch-rated connector 200 A 2P+N+G **[E3.6h] energized side female**: tender receptacle 37-24076-4X, coach A inlet 37-28076-4X × 4, coach B receptacle 37-24076-4X × 3 (C4 B end: -843 padlock or delete, Coach); cords: plug 37-28076 + connector 37-24076-NC, each with handle 796P0GS2, 4 + 1 each [E3.6i]; parking 37-24076-4X + cap 39-2A426 | see buy list A11 | Meltric DS200 2P+N+G -4X | ✱ |
| 24 | Southwire Type W 4/C 2/0 cord (~7 kg per jumper) | **[E3.6f] 4 × ~1.6 m** (free 1,000 between saddles) + spare | | ✱ |
| 25 | Coach trainline JB-1 (NEMA 4X 400 × 300 × 150) + 70 A 2P + **[E3.1] fixed wiring: 3/0 XHHW-2 through-run (~10.5 m × 3 + EGC) and #4 XHHW-2 JB-1→PNL-1 (~9.5 m × 3 + #6 EGC) in LFMC**, strut + beam clamps | 4 | NEMA 4X; LFMC size per NEC Ch. 9 ([E3.4] 2 in RW-AC1 + 1-1/4 in RW-AC2, Coach C2) | ✱ |
| 26 | Coach panel **QO112L125PGRB 125 A MLO, 12 sp.** (115 mm deep: see §14 mounting) + breakers incl. **2 × 2P15 HVAC (PROVISIONAL)** + GFCI, incl. **1P 20 A GFCI deco branch + 25 A AC-1 contactor (24 V coil)** [E2] | 4 | | ✱ |
| 27 | J-CC **[E3.1] Han-Modular hinged frame 24B + ~~3~~ [E3.7g] 4 × Han DD modules (~~36~~ 48 contacts, 40 used)** per insert, 24B hoods/housings (lever), ~~**36-core**~~ **[E3.7g] ≥ 41-core 1.0 mm²** shielded cord; EOT plug (Han-Modular, links per §9) | 5 pairs + EOT | Harting + Lapp ÖLFLEX ROBUST class (Source Bot to confirm the 24B hood takes the hinged frame) | ✱ |
| 28 | J-LT1 Han-Modular (100 A + **2 × Han DD**, ~~21~~ **24 of 24 signal pins used [E3.6h]**) and cord; J-LT2 M12 CAN cordsets **2.5 m [E3.4]**; J-LT3 **L14-20** 4-wire locking + 12/4 SOOW **2.5 m [E3.4]** [E2]; J-LT1 cord **2.5 m [E3.4]** | 1 each | | ✱ |
| 29 | Coach HVAC units: **inverter heat pump, NO strip heat, COP ≥ 1.44 at 20 °F incl. defrost, heat output at 20 °F incl. defrost ≥ 9.8 kW (regular) / ≥ 6.6 kW (C4), cooling ≥ 18.2 kW (regular) / ≥ 11.6 kW (C4) at 43 °C**, mobile-rated, 240 V, demand input. **[E3.1] Coach Bot pick 2 × MSZ-FS12NA/MUZ-FS12NA per coach is UNDERSIZED for cooling (≈ 7.2 kW at 43 °C) and marginal for heat (§3.4A): do NOT order; Grokky decision** | 4 coach sets | AWAIT Grokky / Coach Bot reselection; Mitsubishi data | ✱ |
| 30 | RenewAire HE05IN ERV | 4 | [L3] | ✱ |
| 31 | UL 924 emergency units with remote heads; exit signs | about 3 + 2 per coach | | ✱ |
| 32 | Coach **cove** LED lighting (2 walls × ~6 m, odd/even), drivers, dimmers | 4 sets | Trim F5 | ✱ |
| 33 | Step-light heads, 24 V threshold strips | **8 per coach (Coach Bot STL-1…8)** + 4 threshold strips per coach | | ✱ |
| 34 | Decoration strip: **UL-listed IP65 Diode LED BLAZE Wet, 4.79 W/m, 2700K, 24 V**, in sealed lensed channels (alternate **WAC InvisiLED Outdoor**); ~226 m lit + wreaths; wet-location connectors with in-use covers; animated controllers with a 24 V enable input | ~226 m + spares (Trim) | Diode LED / WAC | ✱ |
| 34a | 24 V Class 2 LED supplies, 96 W, in NEMA 4X boxes inside the body [E2] | 4 per coach + 3 loco + 2 tender (21) | Mean Well LPV/PLN Class 2 class | ✱ |
| 34b | Tender: 2P 20 A GFCI (J-LT3 MWBC), 1P 20 A GFCI tender deco, 2 × 25 A AC-1 contactors (loco + tender deco) [E2] | 1 set | | ✱ |
| 35 | PA mixer-amp 240 W 70 V, 24 V DC capable, priority mute | 1 | TOA BG-2240 class | ✱ |
| 36 | Cab PTT paging mic | 1 + 1 spare | | ✱ |
| 37 | 70 V speakers (6-10 W taps) ×16; exterior horn speakers ×8; 70 V attenuators with priority relay ×4 | set | Atlas/TOA class | ✱ |
| 38 | Show-control media player + 24 V DC-DC + industrial switch | 1 | BrightSign HD/XD or Alcorn McBride Binloop class | ✱ |
| 39 | **UHF** RFID reader + antenna (IP67, 902-928 MHz) + **IP68 on-tie UHF tags**: 13 fixed (§10.5) + 11 scene/finale (TBD) + 4 spare = **28**; read test on a sample tie first | 1 + 28 | Turck Q300 / Balluff BIS U / Siemens RF600 class | ✱ |
| 40 | Intercom (cab master + 4 coach stations), 2-way radios (cab mobile + 6 handheld) | set | | ✱ |
| 41 | Truck bonding braids, 6 AWG bonding, ground lugs, fuel-fill bond reel | set | | ✱ |
| 42 | Raceway, glands, Kellems grips, cord hangers, labels | lot | | ✱ |
| 43 | Engine-bay fire suppression (optional, recommended) | 1 | | ✱ |
| 44 | Cab heater 120 V 1.5 kW two-stage (750/1,500 W), fan-forced, tip-over/overheat cut-out, guarded, wall-mount, + cab thermostat + 2 interposing relays (CAB-HTR-EN / LO) [E2] | 1 | industrial bulkhead heater class | ✱ |
| 45 | Cab crew fan 24 V DC, about 60 W, guarded, oscillating [E2] | 1 | heavy-duty vehicle fan class | ✱ |
| 46 | Loco cab JB (NEMA 4X) for the J-LT3 120 V circuits | 1 | | ✱ |
| 47 | **Hydraulic oil-cooler temp switch (NC, ~90 °C ASSUMED) + oil-temp sender (4-20 mA)** [E3] | 1 + 1 | Danfoss/Tender Bot to match the cooler port | ✱ |
| 48 | **Shore cord Ericson 63ASO, 25 ft 6/3 + 8/1, SS2-50** [E3.2] | 1 | | ✱ |
| 49 | DECO-ANIM-EN interposing relays (coach box ×4, tender, loco) [E3] | 6 | | ✱ |
| 50 | **[E3.1] HVAC disconnects, 30 A 2P non-fused, NEMA 3R/4X, pull-out or rotary, within sight of each outdoor unit (NEC 440.14)** | 8 (2 per coach) | | ✱ |
| 51 | **[E3.1] HVAC branch: 10 AWG THHN/XHHW-2 in LFMC, OD2 cross-under at X ~5,400; S1-S2-S3 interconnect 14/4 per Mitsubishi in AC raceway** | 4 coach sets | | ✱ |
| 52 | **[E3.1] Gate-zone jumper-link terminal blocks in each coach box (GATE-Cn select)** | 4 | | ✱ |

---
## 16. Open questions by bot
**[E3.7b] Loco / Coach / Tender (+ Grokky notes):**
- **Loco L-E37b-1:**
  - Select the PROPORTIONAL NO bypass valve: I_close, PWM/dither, response, proof switch.
  - ~~Decide with Stress whether the hardwired-cut case also needs the ~3 s ramp.~~ **[E3.7c] RULED: hydraulic ramp via a slow-venting pilot relief, coil on/off (E3.7c-7).**
  - **[E3.7c]** BYP-OPEN proof timing (at crack or at full open) to set the B0 window (3.5 s proposed). Hot low-idle rpm and charge (CPS/KRPM set at commissioning). 105-T04-PS switch type and connector. ~~Seat drop 1.5 vs 3 kN (to Grokky).~~ ~~[E3.7e] Seat drop resolved (−1.5 / −0.2 kN).~~ **[E3.7g] Seat ceilings 33.2/30.2 and 31.7/29.05 (Stress r5, Grokky).**
- **Loco L-E37b-2:** motor small-displacement fallback (Poclain/Danfoss). O3 de-energized is 468 cc today, so it must be a hydraulic charge-loss default.
- **Loco L-E37b-3:** sander type (air?), hopper count and location for SAND-LOW 1-4. Measured hot low idle (KRPM picks up at 800). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- **Loco L-E37b-4:** confirm the spare MC050 DI pins for I35a/b and I36a-d ~~(**[E3.7c] no PWM needed**), or add an I/O expansion module on CAN1.~~ **[E3.7f] CLOSED: IX024-010 + IOX024-020 firm; Loco to say where O3-O21 land (MC050-155 has 3 outputs).** **[E3.7g] Answered by Loco; IOX024-020 discontinued → E3.7g-C1 (IOX024-120 or MC088-015).**
- **Tender T-E37b-1:** present J-LT1 pin-6 engine-stop logic (NO or NC into the CX panel). Can KECU sit in the Kubota ECU POWER feed (main-relay output / B+ fuse)? Kubota acceptance of losing the after-run on an emergency stop. **[E3.7g] ANSWERED (E3.7g-D); open: AIE CX wiring, AIE ECU fuse size, CX stop-input polarity/current, spare MC024 AI + DO for the LV alarm.**
- **Coach C-E37b-1:**
  - The Y430 drops land 10 mm outboard of DS-1/DS-2 (Y+320..+420): an offset fitting, or move the DS envelope?
  - Verify the 7.5 m and 15 m Murrelektronik codes.
  - The HE05IN EN-COM current is still owed.
  - C4 PS-BR setpoint (6/8 P_fr).
- **Grokky notes:**
  - ~~PS-BR 5.5 bar is PROPOSED, pending your ruling~~ **[E3.7c] RULED: 5.7 bar rising (E3.7c-4).**
  - ~~SEAT-2 only sees a seated rider, so an operating rule is needed.~~ **[E3.7c] RULED: OP-CREW-2 + placards (E3.7c-5).**
  - ~~Auto-sand-on-start is excluded from the WET revert.~~ **[E3.7c] ACCEPTED.** ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
  - ~~The "ALWAYS active" seat switch is applied to the ceiling. On straight level track the 28.5 floor already sits below it. If you meant −3 kN off the floor too, the R70-level margin drops to ~1.03.~~ **[E3.7e] RESOLVED: ceiling only, ~~−1.5 kN fwd / −0.2 kN rev (Grokky accepted Loco, E3.7d)~~ [E3.7g] 31.7 / 29.05 kN with 2 crew.**

**[E3.7] Loco / Stress / Source / PE (float, T04 charge cut, inclinometer; §0.13):**
- **Loco L-E37-1:** how does charge reach the HM-1 T04 package with no 4th dry-break? Give a loco-side charge port UPSTREAM of the item-2 check for CPS-A/B (fallback: loop A/B switches ≥ 420 bar).
- **Loco L-E37-2:** float bypass valve: part, coil V/A, connector, proof-switch type, location (not in L-114/S-504). Also the T04 solenoid coil current.
- **Loco L-E37-3:** 105-T04-PS (17 bar BP-vent): what does it switch (EMV supply or its own vent valve)? Is it a B0 input?
- **Loco L-E37-4:** delete the item-2 check (Stress fix a) as well as SF8? Measured low-idle charge (≥ 21 bar?) and low-idle rpm (KRPM 700).
- **Loco L-E37-5:** inclinometer pad location on the frame.
- **Stress S-E37-1:** charge decay to 18 bar and the J1939 rpm drop after a stall or tender engine-stop. Re-run the run-in with detection delay + 0.2 s valve opening. Is a 1 s rundown with float at t ≈ 0.3 s still a PASS in 1st gear?
- **Stress S-E37-2:** TE schedule numbers (TE_level, TE_K2a) and loco-pitch vs train-average grade. N = 5 s OK? Is a wet-rail selector acceptable as the wet input?
- **Source SO-E37:** hydraulic charge switch (SPDT gold, M12, 10-40 bar range, proof ≥ 2 × charge relief); force-guided 2NO+1NC 24 V relay; J1939 CAN relay module; 2 dynamic J1939 inclinometers (TWK NBN-G/S3 / HYDAC HIT 1500); TVS suppressors. **[E3.7o gold sweep: SILVER contacts (10–48 V, 10 mA–4 A); gold 5–24 V is below the 28.8 V charge]**
- **PE P-E37-1:** SF7 PL r e → d by occurrence probability, and Cat 2 single bypass valve with proof switch (or 2 valves).
- **PE P-E37-2:** SF10 PL c on a standard MC050 (needs Danfoss MTTFd), or PL d with a safety PLUS+1 + CANopen Safety.
- **PE P-E37-3:** fault exclusion for the Ch1/Ch2 conductors in one sheath, and for the engine-stop direct-opening contacts. Run SISTEMA for SF7/SF8.

**Grokky (L3/L4 owner)**
- ~~G17~~ **[E3.5 CLOSED: TVN95112 on the smokebox face, top Z3640]** **G17 [E3.4] Headlight height:** L-114/L-109 lamp top Z3695 exceeds your F2 condition (≤ Z3650 or smokebox-face mount). Lower 45 mm, move it to the face, or accept.
- **G23 [E3.6] HVAC disconnect working space:** DS-1/DS-2 face a 740 mm walkway (840 between posts) vs NEC 110.26 914 mm. PE/AHJ ruling; fallback re-face the DS or a lockable breaker at PNL-1.
- ~~G20~~ **[E3.6a CLOSED: HIGH bow profile adopted (Grokky ruling via Coach), headroom 2,065 mm ≥ 2.0 m]** **G20 [E3.5] PNL-1 headroom:** C3 clears 914 × 762 × 1,067.6 deep, but the 2.0 m headroom fails on the low bow reading (1,868 mm; 2.0 m only to Y951). PE/AHJ ruling, a recessed ceiling pocket over the work space, or move PNL-1 toward the CL.
- **G21 [E3.5] HE05IN effectiveness:** confirm the AHRI-rated sensible/total effectiveness at ~280 cfm (0.55 assumed in G1-f).
- **G22 [E3.5] COP sensitivity:** plan-OA case reaches 33 kW at COP 2.45-2.47 (35 kW at 2.28-2.30). Confirm the replacement unit's COP at 43 °C; G1-f has margin to COP ~2.16 [ESTIMATE].
- ~~G18~~ **[E3.5 depth CLOSED by Coach C3 (1,067.6 mm); headroom → G20]** **G18 [E3.4] PNL-1 NEC 110.26:** 662.6 mm clear vs 914 mm (Coach C2). Options: drop/shift the last bench pair (−2 seats), move PNL-1 to the platform side of the end wall, or an AHJ ruling.
- **G19 [E3.4] G8 speaker choice:** SPCWK vs SoundTube CM31-EZ (owner, relayed by Grokky); SPCWK surface back box 147 mm exceeds the 90 mm SPK envelope → flush mount.
- **T-B4 [E3.4] Tender Bot:** (a) bonding jumper transformer → QO2L70RB 8 AWG minimum (not 10); (b) secondary length ≤ 3.0 m, measure; (c) secondary raceway 1 in if a spare is pulled; (d) tender-side J-LT receptacle X/Y/Z for the 2.5 m jumpers and the loop low point vs the drawbar/dry-breaks; (e) charger on the shed list; thermal cut-out PN; (f) **A9g shunt-trip box at the X2700 inlet (254 × 203 × 152) fit between the bearers**; (g) resistor-branch current switch PN; (h) ~~tender 24 V buffer for the shunt when uncoupled~~ **[E3.5 CLOSED: UC10.241 DC-UPS, §0.11.1]**; **(i) [E3.5] re-measure the 2.39 m secondary (HOLD POINT); (j) fit the jumper hanger; (k) ~~MC024 logic not fed from the UC10 alone~~ **[E3.6b CONFIRMED by Tender: MC024 on the bus via YR20.242, CP10 on QO115 space 15]**; (l) ~~FHAC fuse at the UC10 output~~ **[E3.6b CONFIRMED: rail position 1]**.**
- **L-B4 [E3.4] Loco Bot:** (a) tone ring per addendum option b (15 teeth, IG5594 M18, 2-3 mm gap, brackets ≥ 50 mm apart): accepted; (b) headlight lamp wattage (50 W assumed); (c) HL row for L-114 (§0.10.4); (d) worn limit Ø630 PE sign-off; (e) design basis "every axle braked" wording vs the unbraked pony axle (owner to correct, train/ is read-only).
- **PE/AHJ [E3.4]:** A9g shunt-trip assembly (UL 508A shop or PE acceptance); drive-away trip source (PLUS+1 DO vs PNOZ s30 standstill output); EXIT placement beside the door + photoluminescent marker; failed-bypass resistor heating and coil pickup under load.
- **G14 [E3.1] HVAC — DECISION NEEDED [E3.5: FS12 stays "do NOT order" until the owner's season answer; Coach rev B "APPROVED" (provisions line 128) is NOT adopted; outdoor units on the R2 end hood, final]: Coach Bot's 2 × Mitsubishi FS12 per coach is UNDERSIZED.** Cooling at 43 °C ≈ 7.2 kW per coach vs 18.22 kW needed (39 %; C4 62 % of 11.64 kW). Heating at 20 °F 10.42 kW steady-state vs 9.83 kW (+6 %, before defrost; fails above a 5.6 % defrost penalty). Options: upsize (electrical provisions already sized for it), or formally reduce the cooling design condition (PE re-derives G1-b). The genset basis is NOT reduced meanwhile (§3.4A).
- G15 [E3.1]: Accept per-coach gate/stair zones: J-CC to Han-Modular 24B + 3 × Han DD (36 pins), Pilz B0 + EF 16DI, J-LT1 pins 14-21. Fallback: single through-train chain on J-CC 20/21 (drops SCENE-SYNC option and EOT sense).
- G16 [E3.1]: Coach Bot proposals EP-01…04, SCP-06/06A are not applied in this plan; EP-04 (rivnuts) is needed for the C4 side-door switches.
- G1 [E3]: Please put the E3 winter case into G1. Heat pumps only, COP ≥ 1.44 at 20 °F: 31.25 / 32.75 kW. Strip heat banned.
- ~~G2~~ **RESOLVED E3:** L4 MS05 two-speed + chain, EDC pump.
- ~~G3~~ **RESOLVED E3:** 24 V bus from the genset charger (primary); alternator backup only.
- ~~G4~~ **RESOLVED E3:** the oil-cooler fan is hydraulic. Only the temp switch and sender are added.
- G5 [E3, PE]: Confirm **PL d / Cat 3 (≈ SIL 2)** for SF1-SF5, PL c for the alerter, deadman 3 s, alerter 45 s + 10 s, and the 7 mph trip (§8.1).
- ~~G6~~ **RESOLVED E3:** 35 kW COP @ 43 °C.
- G7: Shed order: decorations first (1a animated, 1b static). Owner to confirm.
- ~~G9~~ **RESOLVED E3:** brake-charger allowance removed. Hot-humid is now 30.99 / 32.49 kW with no design-hour shed.
- G10: Is an ERV heating-recovery credit acceptable at 20 °F? HE05IN frost control at −6.7 °C? (W2)
- G11 [E3]: Review `E-701_markup_proposal.svg` (cab heater, crew fan, J-LT3 L14-20 2P 20 A GFCI MWBC, coach/tender decoration branches, DECO-ANIM-EN) for E-701 rev L3/L4.
- G12 [E3]: Poclain data: MS05 brake release pressure; whether the brake may be applied dynamically (emergency); the selector and brake valve coil currents; sensor type.
- G13 [E3]: Confirm the coupler-face datum for the shore-inlet distance (A-001's chain does not close on 64,182 mm).
- G8: Update T-201 (H1P045 → H1P053) and add sheet E-702.

**Loco Bot**
- L1: Space and mass for the 24 V battery box (about 60 kg) under the cab floor vs K2-a 0.94. Rear-wall enclosure (about 600 × 800 × 250) for the safety, PLUS+1, PA and radio panel.
- L2: Control stand layout (L-112): master controller, brake valve, display, e-stop, PTT mic, bell pull-cord route.
- L3: Box headlamp/class-lamp brackets on the M3 smokebox. Does the cab have front glazing (wipers/defog)? [E3] Confirm the proposed positions: cab heater low on the cab rear wall (≥ Z1,755, away from the crew door); crew fan high on the rear wall (~Z3,450); J-LT3 cab JB beside the heater; bell cord from the cab front sheet to the X2800 yoke; whistle valve near X~6,150.
- L4: Mounting of the UHF RFID antenna on the lead truck frame at 150-250 mm ARL, MS05 speed sensors and overspeed sensors, and conduit paths in M10 / L-114.

**Coach Bot**
- ~~C1~~ **[E3.4: (a) closed by Coach C2 (667-1,148 AFF) except 110.26 depth → G18; (b) closed by C2 raceways]** **[E3.1] Adopted** from E-341/E-342 (§14). Remaining: (a) **PNL-1 depth**: QO112L125PGRB is 115 mm deep, not ≤ 100; lower it (bottom edge ≤ 685 AFF, e.g. Z 1,480-1,961, Y 450…825) or recess it; check NEC 110.26 working space; (b) **JB-1→PNL-1 is fixed wiring: #4 XHHW-2 in LFMC, not SOOW** (NEC 400.12); through-run 3/0 XHHW-2; RW-AC likely 2-1/2-3 in or two raceways; (c) **HP-OD2 needs its own AC cross-under (~X 5,400)**, not the Y− DC raceway; (d) 30 A disconnect within sight of each outdoor unit; (e) S1-S2-S3 interconnect in the AC raceway only; (f) bow position conflict: PE R1-f says 880 mm, the CAD 990.5 mm — which governs the SPK/EU-M strut positions?
- ~~C5~~ **[E3.4: closed by Coach C2, EXIT conditions in §0.10.6]** [E3.1]: Emergency/EXIT fit: ELM6L HO 340 × 94 × 151 and LQM 305 × 62 × 209 exceed the 270 (≈ 292 free) pocket slot; proposal: ELM6L on a ceiling strut near each end (bottom ≥ 2,032 AFF) and EXIT back-mounted above the door head; EU-M Z band 70 mm < 94 mm.
- C6 [E3.1]: Answers to Coach Bot's confirm list: PNL ≤ 100 deep **no** (see C1a); DECO-1 ≤ 100 deep **yes** if a 100-deep NEMA 4X box is used; CB-1 400 × 300 × 100 **yes**; HVAC breakers **2P15 each for FS12 (provisional)**; intercom on the CB frame **yes**; EU ≤ 270 wide **no** (C5); 8 step lights per coach **yes**.
- C2: HVAC unit selection (CL4 unresolved). It must have a 240 V nameplate and a **demand-limit / dry-contact input** for load shedding. **[E3] It must be a heat pump with NO electric strip heat, COP ≥ 1.44 at 20 °F including defrost (spec floor), the 9.8 kW is heat OUTPUT (electrical input 6.83 kW at the floor, see §3.4), and heating output at 20 °F ≥ 9.8 kW per regular coach (12.7 kW if there is no pre-heat) and ≥ 6.6 kW for the accessible coach.**
- ~~C3~~ **[E3.1] Adopted Coach Bot's count: 8 per regular coach, 12 on C4 (36 total)** and positions (§14). Open: the PE decision on a C4 ramp-stowed switch.
- C4: Ceiling space for the LED strips, 4 speakers, 3 emergency units and 2 exit signs per coach.

**Trim Bot**
- T1 [E3]: Adopted: allocations 300 × 4 / loco 175 / tender 100 W; ~1.26 kW expected (BLAZE Wet 4.79 W/m); sconces dropped; cove = interior lighting (outside the cap). Please give the animated vs static split per car for the BLAZE figures (F5 used ~0.17 kW animated) and confirm the animated controllers accept a 24 V enable input.
- T2: Fixture look and locations: interior strips, headlight housing, class lamps, number boards, bell, whistle/horn style, speaker grilles.
- T3: Confirm the bell pull-cord mechanism: mechanical yoke cord plus pneumatic ringer.
- T4 [E3.1]: Coach Bot E-341 conflicts with Trim F5: cove light Z 2,600-2,650 (Coach Bot) vs Z 2,700-2,780 (Trim); speakers X 2,424/3,414/6,386/7,376 (Coach Bot) vs X~2,100/4,100/6,100/8,050 (Trim). Please agree one set with Coach Bot; electrically both work.

**Source Bot**
- S1: Availability and lead time (no prices in shared files) for: genset 35 kW COP @ 43 °C (PTI-38 derate letter, UL 2200); Danfoss PLUS+1 package via a Nevada/West distributor; Poclain controls; Meltric DS200; Harting Han-Modular 24B + Han DD (E3.1); Pilz PNOZmulti 2 / s30; Banner SI-RF; TOA BG-2240; BrightSign/Binloop; Balluff/Turck RFID.

- **S2 [E3.1] parts needing quotes (to TrainCoord; no prices in shared files):** Pilz PNOZ m EF 16DI (772140); Harting Han-Modular hinged frame 24B + Han DD modules (15 per set: 3 per insert × 10 inserts + EOT) and confirmation the 24B hood (09 30 024 0581 class) takes the frame; 36-core shielded control cord; 40 × Schmersal RSS 36 + actuators; 8 × 30 A NEMA 3R/4X HVAC disconnects; XHHW-2 3/0 and #4 + LFMC; and from Mitsubishi: MSZ-FS demand/on-off input, mobile/vibration approval, 43 °C capacity and 20 °F defrost data (or the re-selected unit's data).

**Rail Bot**
- R1 [E3]: Tag chainages in §10.5 are from Alt D (PRELIMINARY). Re-issue them after the radius/survey. Which candidate crossings are real (307/475/1407/1652.8)?
- R2 [E3; E3.4: closed for layout F, stop ch 195.8 / pedestal ch 181.4, rule stop − 14.4 m]: **Inlet decided:** tender RIGHT side, 15.1 m ± 0.3 m from the train's front coupler. Pedestal ch 190 → siding head-end stop ch 205.1. Please confirm the TO-N fouling point is beyond ch 205.1 on the siding, or set the stop at ≤ ch 203.0 (the 25 ft cord covers the offset).
- R3: Re-sited scene chainages (with Trim Bot / Moapa) for the scene tags.

**Stress Bot**
- ST1: Air demand for the whistle, bell ringer and sanders vs compressor capacity (when AIE data arrives). ⟨E3.8 STALE: SAND DELETED – see §0.14⟩
- ST2 [E3]: Re-run the genset margin with the E3 schedule: hot-humid 30.99 kW running / 32.49 kW peak (31.23 / 32.73 at the 1.5 kW cap); winter at COP 1.44: 31.25 / 32.75 kW.
- ST3 [E3]: Traction check of the MS05 shift points (start in 468 cc; upshift above 3 mph).

**TrainCoord**
- TC1: The AIE quote 74419 **expires today (10/28/2026)**. Ask AIE for a requote and these electrical items (and Poclain for the G12 data): alternator voltage and hot output curve, Control Inc CX model/wiring diagram, J1939 availability, remote start/stop and TSC1 throttle input, coolant-heater wattage/voltage, PTO compressor option and clutch type.
- TC2: Send the ✱ list in §15 out for quotes.
- TC3: Ask the Clark County QA agency or the PE whether NEC 522 (permanent attraction control systems) or 525 (portable rides) governs this train, and the required safety performance level.

---
## 16A. Answers to Source Bot's open questions (`/workspace/sourcing/electrical_sourcing.md`, rev E3)
Source Bot's file lists 12 questions (the brief said 11); all 12 are answered here. No vendor was contacted. Every item still needs a quote through TrainCoord.

| # | Source Bot question | Electro answer (E3) |
|---|---|---|
| 1 | A8: is a 3P UL 1008 MTS (switching L1/L2/N) OK instead of "4-pole"? 100 A Socomec or Spike 60 A? | **3P is correct.** On 120/240 V 1-ph, L1 + L2 + N is 3 poles, so a 3P switch already switches the neutral. "4-pole" was my E2 error. **Neither 100 A nor 60 A is OK.** The switch carries the whole panel load (145.8 A at 35 kW, 175 A main), so it must be **≥ 200 A, 3P, UL 1008, I-0-II, with an aux contact to the PLC** (Socomec 4159 0021 class). The same Socomec SIRCOVER UL family is fine in the 200 A frame once Source Bot confirms the PN. My E2 "60 A" spec was wrong. |
| 2 | A9/A10: pick one shore family. | **California-style SS2-50 locking (50 A 125/250 V 3P4W) at both ends.** That means an SS2-50 flanged inlet with a weatherproof cover on the tender, an SS2-50 cord set (25 ft 6/4 SOOW), and an SS2-50R receptacle in a NEMA 3R pedestal with an in-use cover and an upstream 2P 50 A GFCI (electrician). Locking suits vibration, and SS2-50 is the industrial/portable-power standard. **Reject** the marine HBL504SS (non-NEMA) and the RV 14-50 pedestal (non-locking). |
| 3 | A1: who adds the genset start battery? Accept PTI-38 at 8 mm over 1,700 mm? Need the 43 °C derate? | **I add it** (buy list D2a): 12 V ≥ 500 CCA AGM, its own box and master switch, charged by the genset's 50 A alternator with a shore maintainer. **8 mm over:** electrically OK; the mechanical fit is **Tender Bot / Grokky's call** (envelope owner). **Yes, the written 43 °C (and site altitude) derate is required:** the design basis is 35 kW continuous at 43 °C. The PTI-38 is rated at 40 °C, and Tender's ~35.2 kW at 43 °C is an assumption. Order the **1-ph 120/240 V reconnection with a 2-pole main**. Genset leads are 3/0 Cu (NEC 445.13, §12). UL 2200 is not shown, so the PE/AHJ must accept that. **Drop the 45 kW alternate** (none at ≤ 900 kg; 35 kW was selected anyway). |
| 4 | A11: Meltric -4X suffix and mated IP vs IP66/67; DS200 cord-plug PN for car inlets. | **Specify the -4X option.** If the mated rating is only IP54 / Type 3R, it is acceptable **with** an inlet mounted face-down or angled under a drip hood and a mated-pair boot. The PE must accept the IP downgrade. Arrangement: **car-mounted inlet (37-28076 class) on each car end, cord plug at both ends of each 2.5 m jumper**. Source Bot to get the cord-plug PN and **confirm that the DS200 cord grip takes the 47.6 mm OD of 4/C 2/0 Type W** (via TrainCoord). |
| 5 | A12: confirm 4/C Type W and NEC 400.5 ampacity at 43 °C. | **Confirmed 4/C 2/0** (L1/L2/N/G). L1/L2 are the only current-carrying conductors (the neutral carries imbalance only), so there is no bundling derate. 237 A (90 °C) × 0.87 (41-45 °C) = **206 A**, limited to **208 A at the 75 °C terminals → 206 A ≥ 175 A main. OK.** **Mass flag:** ~4.1 kg/m, so ~10 kg per jumper and ~40 kg for four. That goes to Stress Bot / car masses; handle the jumpers with cord hangers. |
| 6 | E2/E3: IOX module or second MC0xx for the EDC PWM current? 12 V or 24 V coil? | **24 V EDC coil** (0.92 A max), fed through the traction-permit relay; that also simplifies the independent safety cut. The EDC needs **closed-loop current-controlled PWM**, so plan a **second PLUS+1 controller (MC024 class) at the pump** unless Danfoss confirms an IOX module has current-controlled outputs. The tender node moves to the 24 V bus (+1.5 A in §5.2). |
| 7 | E1: Danfoss NV sales authorization unconfirmed. | Not an electrical decision. **TrainCoord** should check the Danfoss partner locator and pick the channel. I made no contact. Technically, either partner works as long as they can supply PLUS+1 GUIDE licences and support. |
| 8 | E6: joystick (JS6000) or period lever? Safety-rated F/N/R selector? | **OWNER / TRIM BOT QUESTION.** **My recommendation:** a **period-style notched throttle lever and a separate reverser lever**, both built on **dual-channel Hall sensors** (a JS6000 single-axis module or a Danfoss single-axis lever inside a Trim-styled housing), not a visible joystick. **F/N/R:** use a separate reverser with a positive detent. Wire its **Neutral contact (2-channel) into the Pilz safety controller**, so the traction permit needs Neutral at start-up. PLUS+1 and the Pilz standstill check together allow a direction change only at zero speed. This keeps the period look and gives a PL c-d direction interlock. |
| 9 | D4: charger temperature compensation. | **Required.** The **Iota DLS-27-40 alone is not acceptable**: it has no temperature compensation and only 40 A. Spec: **50 A class, UL-listed, 24 V, temperature-compensated with a remote battery temperature + voltage sense at the loco battery** (J-LT1 pins 12/13). The Victron Skylla-TG 24/50 is acceptable if its UL listing is confirmed; otherwise use an equivalent UL-listed unit (Source Bot). |
| 10 | G6: UHF reader or magnet/Hall triggers? | **UHF** (EPC Gen2, 902-928 MHz). The Turck Q300 or Kathrein RRU 7700 class is fine: IP67, low power, narrow beam, with IP68 on-tie tags. The tags carry IDs that tell zones and scenes apart and cross-check odometry; magnets can't. **Magnets/Hall are rejected as primary.** They are acceptable only as a fallback trigger for scene audio. Nothing safety-related depends on RFID: overspeed is the independent axle-sensor/PNOZ s30. Tag count: 13 fixed + 11 scene/finale + 4 spare = 28 (§10.5). Do a sample-tie read test at 6 mph before buying all of them. |
| 11 | C1/C2: heater's built-in thermostat or a separate 2-stage stat with RIB relays? | **Use the Berko's built-in thermostat** for crew comfort, plus **one RIB2401B in series as CAB-HTR-EN** (PLC enable, and off on load-shed step 4). Keep a second RIB for **CAB-HTR-LO** only if the heater can be switched to 750 W in the field by relay. Most dual-wattage wall heaters set 750/1,500 W at installation. If this one can't be switched, shed step 3 turns the cab heater **off** instead of to low (−1.5 kW instead of −0.75 kW, which is safer for the genset). Source Bot to check that the heater has an IP/splash rating; the cab is open-sided, so a marine/washdown unit is preferred. |
| 12 | H2: UL 924 units on a moving vehicle need PE/AHJ acceptance. | **Agreed.** Use the **Lithonia ELM6L HO** (remote capacity) + **LQM** exits, on vibration-isolating mounts bolted to the HSS posts. Monthly 30 s / annual 90 min tests go in the operations log. The PE/AHJ must accept a building standard on a vehicle. **Step lights:** use **Lithonia remote heads powered from the ELM6L HO remote capacity** (2 per stair; one unit per car end covers its 4 heads), **not** the 24 V Lumitec Orbit. That keeps them on the emergency battery, as plan §11 requires. The 24 V threshold strips stay on the coach 24 V. |

**Other Source Bot flags folded into E3:**
- PA = **TOA A-2240** (24 V DC). The BG-2240D-AM is 120 V only, so it is rejected. It draws **15 A at full output** → 24 V bus is 25.9 A average / 37.5 A worst (E3.1); charger → 50 A class; battery 66.5 Ah needed, so 100 Ah still passes (§5.2).
- **BrightSign HD225:** budgeted at its 3 A × 12 V connector rating (1.65 A at 24 V) until measured. GPIO is 3.3 V, so it needs an opto/relay interface to 24 V I/O.
- **Batteries:** Odyssey 31M (V3307 cranking, tender) and 2 × Lifeline GPL-27T (24 V, loco, **+56.2 kg on the loco**). These go to Loco Bot / Stress Bot / Grokky (K2-a at 0.94).
- **Crew fan:** the TruckLife 16 W fan is CE-only, so it is not accepted. A US-listed 24 V fan (IP44, guarded) is still a gap; the budget stays at 2.5 A.
- **Speakers:** the Atlas FAP62T is IP-21 and the AP-15T horn has no IP rating. An IP44 ceiling speaker and an IP65 horn are still gaps.
- **Panel:** the Square D QO142M225PRB (42-space, 225 A, NEMA 3R) + QOM2175VH 175 A main is accepted in place of the 24-space panel that doesn't exist. At 965 × 375 mm it uses all of the tender's ~0.97 × 0.38 m wall space, so Tender Bot must confirm the space and working clearance.
- **Class lamps / number boards:** no off-the-shelf period parts. The plan is Trim Bot cosmetic housings around 24 V IP67 LED modules.
- **Genset:** no 43 °C rating or UL 2200 shown for either set (see Q3).

## 17. Commissioning tests (outline, F1193 / F770)
1. Insulation resistance and continuity of every AC cord and EGC. GFCI trip tests. N-G bond only at the genset (check on genset and on shore power).
2. Load-shed PLC: step tests with a load bank to 35 kW. Confirm stage 1b drops every DECO contactor (4 coaches + loco + tender) and the cab heater follows LO/off. Genset transient on a heat-pump start. Cold-night (≤ 30 °F) logged run with decorations on.
3. Safety loop:
   - every e-stop, gate and stair switch, opened one at a time in each car → EMV vents BP, EDC drops
   - **[E3.1] per-zone check: open each of the 36 gate/stair/door sensors (8 per C1-C3, 12 on C4) and confirm the cab display names the right coach (GATE-Cn), i.e. each coach box's jumper link selects the correct J-CC pair; swap two coaches in the consist and repeat once**
   - **[E3.1] uncouple J-CC between each pair of coaches → every downstream GATE zone and the e-stop loop open**
   - jumper pull at each joint
   - EOT plug removed
   - cross-fault test
3a-3g. **[E3.7/E3.7b] SF7 float (+ ramp 3g), SF8 T04 charge cut, SF9/SF10 inclinometer, curve tags, seat switch, WET/DRY, SF11 no-motion, 3f stall pressure build rate:** see §0.13.8.
4. Overspeed: inject **22.98 Hz** (7.0 mph at Ø650, N = 15) at the PNOZ s30 inputs → trip; 19.7 Hz (6 mph) → no trip; check both M18 channels and the discrepancy fault. Then a live test at a reduced trip setting. [E3.4]
4a. **[E3.4] Shore inrush box:** energise the transformer 10 × from the pedestal without a pedestal trip; confirm bypass closes at 0.2-0.5 s; force BYPASS-AUX open > 1 s → alarm + **A9g shunt trip**, latched until manual reset; hold the resistor branch > 2 s → trip; heat the snap-disc → trip; pony speed > 0 with shore live → trip; E-stop → **no** trip; confirm K-SH drops on every trip; shunt pulse current ~6.5 A, relay and diode OK; measure the secondary run length (≤ 3.0 m) and the 8 AWG bonding jumper.
4b. **[E3.4] Headlight:** S-HL OFF/DIM/BRIGHT; PLC HL-DIM forces LO only, cannot switch off; PLC powered down → cab switch still governs.
4c. **[E3.4] Jumpers:** couple on the tightest curve (R70) and straight; check loop slack and that the loop clears the drawbar and dry-breaks.
4d. **[E3.5] Shunt DC-UPS:** shore off → UC10 holds the MC024 logic and fires the shunt (200 ms) after 300 s; ≥ 10 consecutive pulses; PLC refuses shore enable with the UC10 output off; hot-soak with the cabinet closed at full shore load: log the UC10 NTC, alarm at 55 °C must not trip.
4e. **[E3.5] Load shed 0.5 + restart stagger:** load bank to > 32.5 kW → SENS charger limited/paused, resumes when the bus < 24.0 V; genset restart with 4 coaches calling → HVAC contactors close ≥ 30 s apart.
4f. **[E3.5] Jumper hanger:** couple on R50 and R70; loop bottom ≥ 290 mm above the drop box; Loco measures ≥ Z1080 at R70.
5. Anti-slip, governor, anti-stall and two-speed shift tuning on track. Deadman (3 s) and alerter (45 s + 10 s) timing. Slow-zone limits at every tag.
6. DC reserve: genset and engine off, 2 h on the 24 V battery with headlight, markers, radio, PA and the safety system (incl. the 36 gate sensors, 14.8 A reserve load).
6a. **[E3.1] HVAC acceptance (whatever unit is finally chosen):** measured cooling and heating output per coach against §3.4A (18.2 / 11.6 kW cooling at the design hour, scaled from a hot-day test; 9.8 / 6.6 kW heat incl. defrost), HVAC-EN demand/off response, disconnect within sight of each outdoor unit.
7. PA priority: emergency message and cab mic override scene audio in every coach at minimum volume setting. UHF RFID reads at 6 mph at every tag (sample-tie test first). Load-shed 1a/1b: animated drops first and is restored last; animated never runs with static off. MS05 shift and brake-release sequence; oil-temp switch trip.
8. Documentation: as-built one-line, I/O list, setpoint record and the F770 daily pre-opening checklist (e-stop test, gate test, horn/bell, lights, PA).

# PL sheet E3.8 STAGED: vent function with split channels (KES-3 restored). Numbers: e38_calc_out.json "PL". STAGED; Stress to confirm in SISTEMA.

Safety function SF-VENT: E-stop / deadman / overspeed / drawbar cord / parting (K-TLP) / B0 fatal → BP vented to ≤ 2.0 bar.

| Subsystem | Structure | Elements | MTTFd | DC | Notes |
|---|---|---|---|---|---|
| Input | Cat 3, 2-ch E-stop chain (11 stations, 13 series devices) | M22-K01, Lifeline 4 2NC, K-TLP NO-3/NO-4 | high | **low (0.60, TR 24119 cap)** | Stress r5 |
| Logic | PNOZ m B0 | – | – | – | PL e (Pilz, 2-ch SC outputs) |
| Output Ch1 | K1 NO + K2 NO in series → **EMV** | K1, K2 (B10d 4e5), EMV (B10d 2e7) | 541 y | relays 0.99 (EDM), EMV 0.60 (ASSUMED) | node = EMV + K-CF; **no KES-3 link** |
| Output Ch2 | **KES-3 NO-1 → F-BPR → PX-1 (8327G041) → 79HR relieving** | KES-3 (B10d 4e5), PX-1, 79HR (B10d 2e7) | 1051 y | KES-3 0.99 (NC in EDM), PX-1/79HR 0 (monthly proof test) | NO-2 → F-BSC → BSC-1 = feed cut, not counted as a vent |
| Output, combined | Cat 3, symmetrised | – | **100 y (cap), high** | **DCavg 0.975 → [E3.8b c574] 0.9745 (medium)** | ~~CCF 95~~ **CCF 80 (c574 conservative) ≥ 65**; exhausts separate (Loco E14) |

**Claim: overall SF-VENT Cat 3, PL d** (the input subsystem limits it; the output subsystem alone would support PL e). Versus E3.7o-14: the shared node is gone. Node-short and b1 back-feed now reach Ch1 only, so the ISO 13849-2 node-short fault exclusion is **no longer load-bearing** (Stress no_sand §1).
Remaining no-vent: two independent faults (EMV stuck + Ch2 failed), found by the **monthly blocked-EMV test that proves KES-3 → PX-1/79HR and BSC-1** (A-101). Common causes still open: low-temp coils (EMV and PX-1: the PX-1 heated box closes PX-1; P: EMV low-temp rating, Source); the Type 70/BP-REG shared element (monthly test).
Assumptions (ISO 13849-1 Annex C): nop 3660/y; relays B10d 4e5 max load; valves B10d 2e7. P: Loco K1/K2 P/N, Stress SISTEMA run.


**[E3.8b, c574] SF-VENT total PFHd 1.46e-7 → PL d** (2.04e-7 at relay DC 0.90). **EDM relay-feedback check at every start** (condition C2-1). **PLr d PROPOSED** (S2 F2 P1, basis results_E38b/c574_adoption_E38b.md §3; if P2 → PLr e and FAIL).

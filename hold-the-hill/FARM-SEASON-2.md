# 🌱 Farm Hill, Season 2 plan (approved, build after Fri Dec 25)

**Slip, Dec 21, 2026:** "We'll bring all the hill rules (with some nerfs if needed) to the farm hill for season 2. Discounted items and slightly juiced club buck payouts for games to help out newer players or allow vet hill players to farm money with their low star clubs (to a limit, but that's where to do it and trian up your new team)."
Then, on the plan below: "Build it out after Friday after reset but keep note prominent and remind me if I do something different."

**Status:** approved; **not built yet**. Build it after the Friday (Dec 25) reset so it's live when Season 2 opens (Jan 1, 2027). If a later Farm change goes against this plan, point Slip back to this page before building it.

All amounts are Club Bucks (₵), after the ×10 change (Hill 4.32). Everything should be a Config setting Slip can tune.

## Hill rules on the Farm, a bit softer
| Rule | Hold the Hill | Farm Hill, Season 2 |
|---|---|---|
| Reach | 3 spots | 3 spots (Ladder Jumps work) |
| Lost ladder charge | drop the spots you reached | **drop 1 spot** (nerf) |
| Rematch wait | 24 h | **12 h** |
| Lose at the Ace / Farm Dog | to #5, 42 min recovery | **to #4, 20 min recovery** |
| Open-mound clock, title margins, Brass Knuckles | on | on, same as the Hill |
| 🔔 The Bell | 3 a week, 60 min | **2 a week, 45 min** |
| 🔥 Ace's Revenge | 500 reign pts | **300 reign pts** |
| Reign points, defenses | on | on, same as the Hill |
| 🗡️ Ajax Assassins gang rule | on | **off** (ladder too small) |
| Call-up at 7★+, 🥇 Golden Knuckles | on | unchanged |

## Money
- 🛒 **Items 40% off** when bought on the Farm. **Farm-bought items can only be used on the Farm** (so nobody stocks up cheap for the main Hill).
- 💰 **Farm games pay 25% more** than Hill games (with today's defaults, ₵100 played / ₵250 win / ₵100 charge on the Hill becomes ₵125 / ₵315 / ₵125 on the Farm).
- 🧢 **Daily cap:** Farm game pay stops at a per-owner daily cap, all their Farm clubs together; games past it still count, they just don't pay. The plan said "1,000" in the old Brawl Bucks scale: **₵10,000 a day** after the ×10 change (Slip can set it lower).

## Code notes (for the build)
- Today `cfg_()` forces the Farm open (`CHALLENGE_REACH 999`, `COOLDOWN_HOURS 0`, no recovery, `BELL_PER_WEEK 0`). Season 2 swaps that for Farm Config keys (e.g. `FARM_REACH`, `FARM_COOLDOWN_HOURS`, `FARM_ACE_LOSS_RANK`, `FARM_REST_HOURS`, `FARM_BELL_PER_WEEK`, `FARM_BELL_MINUTES`, `FARM_REVENGE_THRESHOLD`, `FARM_ITEM_DISCOUNT`, `FARM_PAY_X`, `FARM_PAY_CAP`), only from Season 2 on (the Holiday Ladder keeps today's open Farm).
- `restUntil_` returns null on the Farm today; it needs to read a Farm rest list (`FARM_REST` already exists).
- Farm-only items: tag the Items row (e.g. Notes or a `Ladder` value) when bought on the Farm; `inventory_` and item use must respect it.
- Check every `isFarm_()` branch (about 60) for Hill-only rules that should now apply.

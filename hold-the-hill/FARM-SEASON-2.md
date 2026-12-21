# 🌱 Farm Hill, Season 2 plan (approved, build after Fri Dec 25)

**Slip, Dec 21, 2026:** "We'll bring all the hill rules (with some nerfs if needed) to the farm hill for season 2. Discounted items and slightly juiced club buck payouts for games to help out newer players or allow vet hill players to farm money with their low star clubs (to a limit, but that's where to do it and trian up your new team)."
Then, on the plan below: "Build it out after Friday after reset but keep note prominent and remind me if I do something different."

**Status:** **built in HoldTheHill.gs 4.35 (Dec 21)**, switched off until Season 2 opens (Jan 1, 2027): Config `FARM_RULES` (on/off) and `FARM_RULES_FROM` (2). Farm pay with today's defaults is ₵125 played / ₵313 win / ₵125 charge. Farm items are bought on the Master Form shop as "🌱 Farm …" choices (Items rows tagged `🌱 Farm item` in Notes). If a later Farm change goes against this plan, point Slip back to this page before building it.

All amounts are Club Bucks (₵), after the ×10 change (Hill 4.32). Everything should be a Config setting Slip can tune.

## Hill rules on the Farm, a bit softer
| Rule | Hold the Hill | Farm Hill, Season 2 |
|---|---|---|
| Reach | 3 spots | 3 spots (Ladder Jumps work) |
| Lost ladder charge | drop the spots you reached | **drop 1 spot** (nerf) |
| Rematch wait | 24 h | **12 h** |
| Lose at the Ace / Farm Dog | to #5, 42 min recovery | **to #4, 20 min recovery** |
| Open-mound clock, title margins, Brass Knuckles | on | on, same as the Hill |
| 🔔 The Bell | 3 a week, 60 min | **7 a week (about one a day), 45 min** (Slip, Dec 21: "More bells") |
| 🔥 Ace's Revenge | 500 reign pts | **300 reign pts** |
| Reign points, defenses | on | on, same as the Hill |
| 🗡️ Ajax Assassins gang rule | on | **off** (ladder too small) |
| Call-up to Hold the Hill | 7★+ | **over 7.77★ while holding the Farm mound** (Slip, Dec 21: "bump up the farm hill to when a team reaches over 7.77* and hold the hill they get promoted"); 🥇 Golden Knuckles stay |

Slip, Dec 21 (later): "Make draft announcement that farm will use items and become a more true mini hill. Owners can use second teams and third teams that are lower stars. efficient use of teams can “farm” club bucks with certain guardrails to prevent abuse and reserve right to change how it works as always." Owners can run 2nd and 3rd lower-star clubs on the Farm (already allowed; the daily cap is per owner across all of them). Announcement draft: /mnt/project-files/hill-finale/farm-season2-announcement.md (project files).

## Money
- 🛒 **Items cost 33% of full price on the Farm** (a third of the price; Slip, Dec 21: "Items work and are 33% of full price cheap on farm to encourage item use and understand them"; this replaced the first plan's 40% off). Farm-bought items are used on the Farm. **When a club is called up, it can bring up to 3 of each Farm-bought item** to Hold the Hill ("Can only bring 3 of each item with your team from the farm"); the rest stay Farm-only.
- 💰 **Farm games pay 25% more** than Hill games (with today's defaults, ₵100 played / ₵250 win / ₵100 charge on the Hill becomes ₵125 / ₵315 / ₵125 on the Farm).
- 🧢 **Daily cap:** Farm game pay stops at a per-owner daily cap, all their Farm clubs together; games past it still count, they just don't pay. The plan said "1,000" in the old Brawl Bucks scale: **₵10,000 a day** after the ×10 change (Slip can set it lower).

## Code notes (for the build)
- 7.77★ needs decimal stars. The Season snapshot `stars.json` only has whole stars; the SmallBall login read (`starsMap_`) may give tenths (values over 10 are divided by 10 elsewhere). Check what decimals are really available before the build; if only tenths, "over 7.77" means 7.8★ and up. `FARM_MAX_STARS` becomes 7.77.
- Today `cfg_()` forces the Farm open (`CHALLENGE_REACH 999`, `COOLDOWN_HOURS 0`, no recovery, `BELL_PER_WEEK 0`). Season 2 swaps that for Farm Config keys (e.g. `FARM_REACH`, `FARM_COOLDOWN_HOURS`, `FARM_ACE_LOSS_RANK`, `FARM_REST_HOURS`, `FARM_BELL_PER_WEEK`, `FARM_BELL_MINUTES`, `FARM_REVENGE_THRESHOLD`, `FARM_ITEM_DISCOUNT`, `FARM_PAY_X`, `FARM_PAY_CAP`), only from Season 2 on (the Holiday Ladder keeps today's open Farm).
- `restUntil_` returns null on the Farm today; it needs to read a Farm rest list (`FARM_REST` already exists).
- Farm-only items: tag the Items row (e.g. Notes or a `Ladder` value) when bought on the Farm; `inventory_` and item use must respect it.
- Check every `isFarm_()` branch (about 60) for Hill-only rules that should now apply.

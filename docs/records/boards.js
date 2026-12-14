// Leaderboards, champions, Temporary Pro League, Footy and forum-game stats, pulled from SB Game Stats (hogziller) on Dec 13, 2026.
// Each board: tab-separated rows. A column named "ID" links the row to a club.
window.RB = window.RB || {};
RB.boards = [
{g:'baseball', t:'All-time power rankings', n:'Points per finish, by league, seasons 21 to 484.', c:['#','ID','Club','Owner','Total'], r:String.raw`1	83934	DarkElf's Destroyers	DarkElf	106,129.5
2	106785	***Cosby**Eagles*** ~XsT~	Utvol1982	96,600
3	47994	Christmas Eve '01 (AcA)	Tim Etheredge (CE)	66,127
4	2283	Dominican Suns		56,904
5	171477	WRIGLEY FIELD BLEACHER BUMS	kurt j	54,102
6	122667	No Soup for You!	Gooser	51,979.5
7	122631	The Chicago Mob	Bob Hanley	49,662.5
8	586	Fiji Islanders	Duke	48,328
9	152048	1.6180339887498 *XsT*		48,272
10	19301	Neener Beaners (AcA)(SBD)		47,836`},
{g:'baseball', t:'Adjusted all-time power', n:'Same points, multiplied by how many clubs were active that season.', c:['#','ID','Club','Owner','Total'], r:String.raw`1	83934	DarkElf's Destroyers	DarkElf	255,343.4
2	2283	Dominican Suns		172,674.9
3	106785	***Cosby**Eagles*** ~XsT~	Utvol1982	159,509.8
4	47994	Christmas Eve '01 (AcA)	Tim Etheredge (CE)	156,031.5
5	122631	The Chicago Mob	Bob Hanley	155,673.4
6	19301	Neener Beaners (AcA)(SBD)		133,028.8
7	171477	WRIGLEY FIELD BLEACHER BUMS	kurt j	130,670.5
8	122667	No Soup for You!	Gooser	128,895.1
9	43498	THE BEATLES (DAS)		121,737.3
10	152048	1.6180339887498 *XsT*		114,245.5`},
{g:'baseball', t:'Power rankings, last 10 seasons', n:'Adjusted points, seasons 475 to 484.', c:['#','ID','Club','Owner','Total'], r:String.raw`1	586	Fiji Islanders	Duke	8,165
2	221216	Alabama Taters (SBD)	martin	6,415
3	643394	Ajax Assassins	N*S	5,844
4	643999	Bullet Club	N*S	5,799
5	55244	X-Men	N*S	5,173
6	34827	Universal Church of Truth	N*S	5,028
7	645405	UC Santa Cruz Banana Slugs	N*S	4,765
8	579786	Smexy Pepe	Radison	4,665
9	716077	Jamaica Speed P2	C Ret	4,569
10	12871	Brampton Bobcats (AcA)	quill	4,366`},
{g:'baseball', t:'Best single seasons', n:'Top adjusted rating in one season.', c:['ID','Club','Owner','Rating','Season','League'], r:String.raw`8645	Chaos PVT		3250	44	PL1
137111	England		2975	86	PL1
827	H.M.S. Surprise PVT F		2925	143	PL1
29125	Mayberry Bijou Sluggers ~PvT~	2cool	2800	111	PL1
122631	The Chicago Mob	Bob Hanley	2800	102	PL1
827	H.M.S. Surprise PVT F		2800	139	PL1
827	H.M.S. Surprise PVT F		2800	140	PL1
17020	The Regulators		2800	83	PL1
137111	England		2762.5	132	PL1
17020	The Regulators		2625	105	PL1`},
{g:'baseball', t:'Most Pro League 1 titles', n:'All time.', c:['#','ID','Club','Owner','Titles'], r:String.raw`1	106785	***Cosby**Eagles*** ~XsT~	Utvol1982	54
2	2283	Dominican Suns		23
3	586	Fiji Islanders	Duke	21
4	83934	DarkElf's Destroyers	DarkElf	18
5	122667	No Soup for You!	Gooser	11
6	14957	PHENOMENON	iSo	10
7	122631	The Chicago Mob	Bob Hanley	10
8	575023	Team Fuzzey	C Ret	10
9	616167	Jamaica Speed		10
10	643394	Ajax Assassins	N*S	10`},
{g:'baseball', t:'PL1 titles, last 20 seasons', n:'', c:['#','ID','Club','Owner','Titles'], r:String.raw`1	586	Fiji Islanders	Duke	7
2	643394	Ajax Assassins	N*S	3
3	1012	Loving Remembrance	C Ret	1
4	12871	Brampton Bobcats (AcA)	quill	1
5	34827	Universal Church of Truth	N*S	1
6	86821	Fatties	C Ret	1
7	221216	Alabama Taters (SBD)	martin	1
8	547846	Medikua Motelvania	C Ret	1
9	575023	Team Fuzzey	C Ret	1
10	645405	UC Santa Cruz Banana Slugs	N*S	1
11	716077	Jamaica Speed P2	C Ret	1`},
{g:'baseball', t:'Best average finish, all time', n:'Lower is better.', c:['#','ID','Club','Owner','Avg finish'], r:String.raw`1	5951	The Real Deal		25.53
2	586	Fiji Islanders	Duke	30.50
3	695	The Cupcakes		30.98
4	2521	Grand'Ole'Geezers		31.10
5	716077	Jamaica Speed P2	C Ret	32.24
6	128763	Mystery Men ~XsT~	Utvol1982	32.47
7	757	Oprah Winfrey 2020		33.60
8	106785	***Cosby**Eagles*** ~XsT~	Utvol1982	36.94
9	83934	DarkElf's Destroyers	DarkElf	37.59
10	593411	Tigers		37.82`},
{g:'baseball', t:'Best average finish, last 10 seasons', n:'', c:['#','ID','Club','Owner','Avg finish'], r:String.raw`1	586	Fiji Islanders	Duke	4.10
2	221216	Alabama Taters (SBD)	martin	7.20
3	579786	Smexy Pepe	Radison	11.40
4	1	New York 9	Commish	11.50
5	34827	Universal Church of Truth	N*S	13.00
6	643394	Ajax Assassins	N*S	13.00
7	716077	Jamaica Speed P2	C Ret	17.60
8	709129	House Stark - Winter is Coming	SnowBeast65	17.90
9	643999	Bullet Club	N*S	18.20
10	1417	Bertie Botts Beans	martin	19.60`},
{g:'baseball', t:'Best average finish by era', n:'Top 3 per 100 seasons.', c:['Era','ID','Club','Owner','Avg finish'], r:String.raw`1-100	5951	The Real Deal		25.53
1-100	8645	Chaos PVT		30.01
1-100	58162	Retry		39.62
101-200	137111	England		10.73
101-200	60254	The Dragons (DAS)		13.76
101-200	44876	London Astros		15.94
201-300	122631	The Chicago Mob	Bob Hanley	13.54
201-300	43498	THE BEATLES (DAS)		15.20
201-300	1391	Willys Allstars / Georgia (PvT)		17.35
301-400	106785	***Cosby**Eagles*** ~XsT~	Utvol1982	3.73
301-400	152048	1.6180339887498 *XsT*		9.24
301-400	622	Tampa Bay Bucs *OSU*		10.23
401-484	586	Fiji Islanders	Duke	5.92
401-484	77879	Perpetual Motion / Florida State		13.25
401-484	46200	Animal Stuff		13.46`},
{g:'baseball', t:'Team / final rank coefficient', n:'hogziller’s blend of points and finish.', c:['#','ID','Club','Owner','Coeff'], r:String.raw`1	83934	DarkElf's Destroyers	DarkElf	2,823.04
2	106785	***Cosby**Eagles*** ~XsT~	Utvol1982	2,615.23
3	586	Fiji Islanders	Duke	1,584.53
4	47994	Christmas Eve '01 (AcA)	Tim Etheredge (CE)	1,497.33
5	695	The Cupcakes		1,321.35
6	593411	Tigers		1,138.48
7	757	Oprah Winfrey 2020		1,049.79
8	122631	The Chicago Mob	Bob Hanley	942.61
9	403057	R.O.T.O.R.	jimmygfat	845.65
10	541240	Rock'n Roll Heaven		836.73`},
{g:'baseball', t:'Most wins, all time', n:'', c:['#','ID','Club','Owner','W','L','Win %','Games'], r:String.raw`1	83934	DarkElf's Destroyers	DarkElf	4526	3327	57.63%	7853
2	47994	Christmas Eve '01 (AcA)	Tim Etheredge (CE)	4374	3657	54.46%	8031
3	171477	WRIGLEY FIELD BLEACHER BUMS	kurt j	4201	3427	55.07%	7628
4	452709	Turf Terror (RIP)	Ripper	3800	3216	54.16%	7016
5	40950	. kiwi blues	royboy	3761	3071	55.05%	6832
6	72835	Lost at sea; H.M.S	royboy	3619	2991	54.75%	6610
7	403057	R.O.T.O.R.	jimmygfat	3282	2697	54.89%	5979
8	1	New York 9	Commish	3199	2762	53.67%	5961
9	405500	Eskimo SPies	jimmygfat	3176	2623	54.77%	5799
10	558716	Highway Star - BLB	alablues	3152	2735	53.54%	5887`},
{g:'baseball', t:'Most wins, last 10 seasons', n:'', c:['#','ID','Club','Owner','W','L','Win %','Games'], r:String.raw`1	643999	Bullet Club	N*S	131	65	66.84%	196
2	643394	Ajax Assassins	N*S	127	61	67.55%	188
3	856	1919 White Sox	quill	121	63	65.76%	184
4	645405	UC Santa Cruz Banana Slugs	N*S	120	57	67.80%	177
5	716421	Loaded Dice	quill	120	71	62.83%	191
6	18912	LEGO RACERS (AcA)	quill	119	69	63.30%	188
7	34827	Universal Church of Truth	N*S	118	72	62.11%	190
8	8704	River Boat Gamblers (AcA)	quill	116	70	62.37%	186
9	503856	THE SHAW CLAN	lil joe	115	51	69.28%	166
10	125390	Guitar Slingers	quill	115	47	70.99%	162`},
{g:'baseball', t:'Most PL1 wins, last 10 seasons', n:'', c:['#','ID','Club','Owner','W','L','Win %','Games'], r:String.raw`1	586	Fiji Islanders	Duke	97	56	63.40%	153
2	221216	Alabama Taters (SBD)	martin	75	67	52.82%	142
3	643999	Bullet Club	N*S	53	37	58.89%	90
4	643394	Ajax Assassins	N*S	48	24	66.67%	72
5	55244	X-Men	N*S	45	43	51.14%	88
6	579786	Smexy Pepe	Radison	44	46	48.89%	90
7	34827	Universal Church of Truth	N*S	42	30	58.33%	72
8	716077	Jamaica Speed P2	C Ret	42	30	58.33%	72
9	1	New York 9	Commish	37	70	34.58%	107
10	564566	Vanderbilt Commodores	N*S	33	37	47.14%	70`},
{g:'baseball', t:'Biggest climbs (vs 5 seasons ago)', n:'Places gained in the overall ranking.', c:['#','ID','Club','Owner','Places'], r:String.raw`1	531	Green Men From Mars	quill	+117
2	26426	Black Sox (AcA)	quill	+114
3	100454	Jax Sluggers	Todd Barrow	+96
4	14957	PHENOMENON	iSo	+87
5	626	Shameless	martin	+77
6	61653	The Krawlers	Bruce Cleveland	+73
7	523670	Braves96 Team 3	hogziller	+61
8	682	The Punch-Outs	Bruce Cleveland	+58
9	40950	. kiwi blues	royboy	+53
10	510358	Snake Bitten	Chris	+52`},
{g:'baseball', t:'Biggest drops (vs 5 seasons ago)', n:'', c:['#','ID','Club','Owner','Places'], r:String.raw`1	643883	Kids Room	N/A	-320
2	217932	Q. C. Dingos	Pete Walker	-231
3	507118	The Hamburglars	Bacon	-223
4	643204	The Ogar	Uncidos	-222
5	491279	Ruthless Riderz WNL	Ron	-216
6	558716	Highway Star - BLB	alablues	-214
7	680350	Amsterdam Condors	Niels	-199
8	716550	12 Rounds	quill	-185
9	547392	Tasty Burgers	Arki	-160
10	183787	Wolf River Shamrocks	Ben	-159`},
{g:'owners', t:'Owner power, last 10 seasons (total)', n:'', c:['#','Owner','PL1','PL2','PL3','Total'], r:String.raw`1	New_Standard	12200	8680	1580	22460
2	Martin	7900	6440	5820	20160
3	Duke	9700	3240	540	13480
4	Blackwell2010	8700	3840	620	13160
5	Jwizz	4400	2240	0	6640
6	jimmygfat	400	2520	2760	5680
7	Wileyone	1200	2520	1580	5300
8	Dean	400	2560	2080	5040
9	jerryscoins	0	1680	2900	4580
10	Billisbiz	1400	2520	320	4240`},
{g:'owners', t:'Owner power, last 10 seasons (average per club)', n:'', c:['#','Owner','PL1','PL2','PL3','Total'], r:String.raw`1	Duke	4850	1620	270	6740
2	Jwizz	4400	2240	0	6640
3	Blackwell2010	4350	1920	310	6580
4	New_Standard	3050	2170	395	5615
5	Billisbiz	1400	2520	320	4240
6	iSo	3100	680	340	4120
7	Money	1300	1880	380	3560
8	Bonz	0	2640	660	3300
9	Martin	1129	920	831	2880
10	MarketWizard	0	1840	900	2740`},
{g:'footy', t:'Footy all-time power', n:'', c:['#','ID','Club','Total'], r:String.raw`1	180619	Glasgow Rangers (SFA)	73,518
2	349861	Lost at sea	65,320
3	79248	Lisburn Distillery (IFA)	65,314
4	188755	Falkirk F.C. (SFA)	62,178.5
5	10103	Montreal Canadien Hall of Famers	58,133.5
6	342385	Milladore F.C.	53,794.5
7	133056	Timaru Rangers Parkside	51,693
8	113604	Falcon Soccer Club	50,749
9	199993	Glentoran (IFA)	45,694
10	34887	May Fold Under Pressure	42,758.5`},
{g:'footy', t:'Footy power, last 10 seasons', n:'', c:['#','ID','Club','Total'], r:String.raw`1	367103	Pink Panthers	5,605
2	367070	Georgia Bulldogs	5,350
3	133056	Timaru Rangers Parkside	4,908
4	2	Team USA	3,805
5	366771	New Zealand	3,452
6	353279	Les oies sont laches	3,308
7	349861	Lost at sea	2,980
8	353593	Captain Taco	2,689
9	55501	no name	2,648
10	342385	Milladore F.C.	2,548`},
{g:'footy', t:'Most Division 1 titles', n:'', c:['#','ID','Club','Titles'], r:String.raw`1	180619	Glasgow Rangers (SFA)	36
2	79248	Lisburn Distillery (IFA)	22
3	188755	Falkirk F.C. (SFA)	21
4	34887	May Fold Under Pressure	20
5	10103	Montreal Canadien Hall of Famers	17
6	211159	St. James Gate FC	15
7	349861	Lost at sea	12
8	342385	Milladore F.C.	12
9	262773	Federal City Statesmen	11
10	353353	Ridiculous Ice Cubes	11`},
{g:'footy', t:'Division 1 titles, last 20 seasons', n:'', c:['#','ID','Club','Titles'], r:String.raw`1	353279	Les oies sont laches	5
2	367103	Pink Panthers	4
3	55501	no name	3
4	367070	Georgia Bulldogs	2
5	342385	Milladore F.C.	1
6	366771	New Zealand	1
7	2	Team USA	1
8	349861	Lost at sea	1
9	133056	Timaru Rangers Parkside	1`},
{g:'footy', t:'Footy owner power, last 10 seasons', n:'', c:['#','Owner','Div 1','Div 2','Div 3','Total'], r:String.raw`1	Quill	26000	6030	1525	33555
2	ROYBOY	23025	4980	220	28225
3	hogziller	11200	6380	0	17580
4	dr_love	10950	1280	0	12230
5	Martin	1650	3260	0	4910
6	SuperBallz	0	1650	185	1835
7	RDrichM	325	660	0	985
8	Mike Lane Thompson	0	0	360	360
9	Con2tion	0	280	0	280`},
{g:'footy', t:'Footy best average finish', n:'Lower is better.', c:['#','ID','Club','Avg finish'], r:String.raw`1	367103	Pink Panthers	3.92
2	367070	Georgia Bulldogs	4.77
3	353590	Brazil	7.00
4	367048	The ReActive Intercepts	7.34
5	211159	St. James Gate FC	8.18
6	366739	Cameroon	8.20
7	2521	Grand'Ole'Geezers	8.68
8	366771	New Zealand	9.24
9	55501	no name	10.11
10	353623	Portugal	10.26`},
{g:'footy', t:'Footy most wins, all time', n:'', c:['#','ID','Club','W','L','D','Pct','Games'], r:String.raw`1	349861	Lost at sea	2180	1324	610	62.2%	4114
2	10103	Montreal Canadien Hall of Famers	2142	1559	737	57.9%	4438
3	180619	Glasgow Rangers (SFA)	2109	1304	663	61.8%	4076
4	79248	Lisburn Distillery (IFA)	2013	1316	711	60.5%	4040
5	189272	SierraVistaKickersTucsonPhoenix	1990	2091	735	48.8%	4816
6	182348	Aberdeen (SFA)	1911	1373	640	58.2%	3924
7	188755	Falkirk F.C. (SFA)	1895	1202	647	61.2%	3744
8	113604	Falcon Soccer Club	1871	1209	620	60.7%	3700
9	905	Dunfermline (SFA)	1845	1580	679	53.9%	4104
10	193276	Glenavon (IFA)	1786	1300	622	57.9%	3708`},
{g:'footy', t:'Footy most wins, last 10 seasons', n:'', c:['#','ID','Club','W','L','D','Pct','Games'], r:String.raw`1	367103	Pink Panthers	105	44	31	70.5%	180
2	133056	Timaru Rangers Parkside	105	51	24	67.3%	180
3	367070	Georgia Bulldogs	104	56	20	65.0%	180
4	366771	New Zealand	96	68	16	58.5%	180
5	2	Team USA	81	44	37	64.8%	162
6	342385	Milladore F.C.	80	46	18	63.5%	144
7	367048	The ReActive Intercepts	76	33	11	69.7%	120
8	353279	Les oies sont laches	74	38	14	66.1%	126
9	353593	Captain Taco	71	46	27	60.7%	144
10	349861	Lost at sea	69	65	28	51.5%	162`},
{g:'forum', t:'Word Association: most posts', n:'5,303 entries, 500 ruled invalid.', c:['#','Poster','Posts'], r:String.raw`1	dr_love	794
2	hogziller	789
3	Pizzarony	308
4	Jonathan	205
5	Findlay Rocks	149
6	stubs	137
7	Bailey	123
8	yungcurtis	119
9	larryluman	99
10	bobjones83	93`},
{g:'forum', t:'Word Association: most used words', n:'', c:['#','Word','Times'], r:String.raw`1	money	22
2	oaf	17
3	water	16
4	me	15
5	baseball	15
6	tuberculosis	15
7	smallball	14
8	golf	13
9	tree	12
10	big	12`},
{g:'forum', t:'Word Association: busiest days', n:'', c:['#','Date','Posts'], r:String.raw`1	Aug 4, 2019	42
2	Oct 1, 2007	33
3	Feb 23, 2008	32
4	Sep 27, 2007	32
5	Aug 31, 2007	30
6	Oct 27, 2007	29
7	Mar 23, 2019	27
8	Jan 10, 2008	27
9	Aug 26, 2017	26
10	Oct 2, 2007	25`},
{g:'forum', t:'Word Association: longest words on average', n:'', c:['#','Poster','Avg letters','Words'], r:String.raw`1	epiphanic	11.6	17
2	THE GAME	8.8	52
3	dr_love	8.0	794
4	LarryB	7.5	12
5	New_Standard	7.3	76
6	MaluBro07	7.2	26
7	Terps	6.9	17
8	maurice2211	6.7	11
9	redjar978	6.4	25
10	beefehboy	6.4	31`},
{g:'forum', t:'Last User to Post: most posts', n:'20,807 entries.', c:['#','Poster','Posts'], r:String.raw`1	dr_love	8389
2	hogziller	5012
3	THE GAME	3448
4	New_Standard	2951
5	Quill	634
6	amg111	42
7	Trigg	38
8	Vriezzer	32
9	dmatrix12	21
10	OldBen	21`},
{g:'forum', t:'Last User to Post: longest time on top', n:'', c:['#','Poster','Posts','Hours','Days'], r:String.raw`1	dr_love	8389	42052.47	1752.19
2	hogziller	5012	30193.02	1258.04
3	jwizz	9	25431.32	1059.64
4	Pizzarony	4	13417.18	559.05
5	joel400	5	9004.40	375.18
6	THE GAME	3448	4006.67	166.94
7	New_Standard	2951	3512.43	146.35
8	Smith	1	1451.87	60.49
9	dmatrix12	21	1014.87	42.29
10	willyj1587	10	997.65	41.57`},
{g:'forum', t:'First / Last Word: most posts', n:'1,366 entries.', c:['#','Poster','Posts'], r:String.raw`1	dr_love	572
2	hogziller	548
3	Stars	41
4	THE GAME	28
5	amg111	27
6	New_Standard	24
7	OldBen	19
8	dmatrix12	17
9	joel400	16
10	Vriezzer	11`},
{g:'forum', t:'First / Last Word: favorite words', n:'', c:['#','Word','Times'], r:String.raw`1	tacos	26
2	nacho	23
3	eating	23
4	taco	18
5	yellow	8
6	salsa	8
7	knowledge	7
8	lucky	7
9	ointment	7
10	running	6`}
];

RB.footy444 = String.raw`1	367070	Georgia Bulldogs	10	3	5	1.833	Div 1	1
2	367103	Pink Panthers	9	5	4	1.777	Div 1	2
3	133056	Timaru Rangers Parkside	9	3	6	1.666	Div 1	3
4	353279	Les oies sont laches	8	2	8	1.444	Div 1	4
5	349861	Lost at sea	7	4	7	1.388	Div 1	5
6	353593	Captain Taco	7	4	7	1.388	Div 1	6
7	110485	Wild_Thrashers	7	3	8	1.333	Div 1	7
8	2	Team USA	6	4	8	1.222	Div 1	8
9	1026	Dixie Tigers	6	2	10	1.111	Div 1	9
10	55501	no name	5	2	11	0.944	Div 1	10
1	339199	Texas Pride	15	2	1	2.611	Div 2	11
2	366771	New Zealand	14	3	1	2.500	Div 2	12
3	342385	Milladore F.C.	14	3	1	2.500	Div 2	13
4	367048	The ReActive Intercepts	14	2	2	2.444	Div 2	14
5	347990	Infernal Devils .:SBD:.	14	2	2	2.444	Div 2	15
6	39913	Running Reb's	13	4	1	2.388	Div 2	16
7	6588	Southern Kicking Boys	12	1	5	2.055	Div 2	17
8	211159	St. James Gate FC	12	1	5	2.055	Div 2	18
9	18912	Ridge Runners	12	0	6	2.000	Div 2	19
10	12871	Brampton Boomers	11	1	6	1.888	Div 2	20
11	353567	353567 (Con) ~SBD~ zZ	8	0	10	1.333	Div 2	21
12	351135	CROWS CRUSHERS zZ	8	0	10	1.333	Div 2	22
13	347281	Aruba zZ	8	0	10	1.333	Div 2	23
14	146209	To Give A Mouse A Taco zZ	7	1	10	1.222	Div 2	24
15	48728	Silvertips zZ	7	0	11	1.166	Div 2	25
16	113604	Falcon Soccer Club	7	0	11	1.166	Div 2	26
17	34887	May Fold Under Pressure zZ	7	0	11	1.166	Div 2	27
18	367085	Kickers Brecht zZ	7	0	11	1.166	Div 2	28
19	1382	(Con)tagious ~SBD~	7	0	11	1.166	Div 2	29
20	293385	SALT LIFE zZ	6	0	12	1.000	Div 2	30
21	367086	SV Meile zZ	5	0	13	0.833	Div 2	31
22	367077	Philosophers zZ	3	0	15	0.500	Div 2	32
23	2667	THE FILTHY FEW zZ	2	0	16	0.333	Div 2	33
24	350398	350398 (Con) ~SBD~ zZ	1	0	17	0.166	Div 2	34
25	350388	350388 (Con) ~SBD~ zZ	1	0	17	0.166	Div 2	35
1	1456	We are Legion / The Return	18	0	0	3.000	Div 3	36
2	57673	Con2tion's Footy Project (Con) zZ	9	0	9	1.500	Div 3	37
3	350386	Hellfire Football Club zZ	9	0	9	1.500	Div 3	38
4	353619	I hate losing to lostpatriot zZ	8	0	10	1.333	Div 3	39
5	353625	Carlisle United F.C. zZ	8	0	10	1.333	Div 3	40
6	350390	350390 (Con) ~SBD~ zZ	8	0	10	1.333	Div 3	41
7	348897	348897 (Con) ~SBD~ zZ	8	0	10	1.333	Div 3	42
8	350399	350399 (Con) ~SBD~ zZ	8	0	10	1.333	Div 3	43
9	950	(Con)2tion ~SBD~ zZ	8	0	10	1.333	Div 3	44
10	350389	350389 (Con) ~SBD~ zZ	8	0	10	1.333	Div 3	45
11	216962	HEAVY METAL 2-1 zZ	8	0	10	1.333	Div 3	46
12	351055	TRUMP TRAIN zZ	8	0	10	1.333	Div 3	47`;

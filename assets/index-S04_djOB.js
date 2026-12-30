(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var k=`2.0.0`,A=`rust_sky_save_v1`,j=[{id:`scrap_sparrow`,name:`Scrap Sparrow`,subtitle:`Welded Wasteland Fighter`,desc:`A rusted pre-collapse airframe bolted back together with highway steel and a salvaged radial turbo. Nimble, forgiving on dirt strips, and easy to patch.`,cost:0,stats:{maxSpeed:205,cruiseSpeed:120,stallSpeed:42,takeoffSpeed:48,accel:35,pitchRate:1.48,rollRate:2.35,yawRate:.72,maxHp:110,maxFuel:100,maxGunAmmo:600,maxMissiles:8,baseWeight:1,gunDamage:14,missileDamage:65},meshStyle:`sparrow`},{id:`iron_buzzard`,name:`Iron Buzzard`,subtitle:`Armored Salvage Gunship`,desc:`Twin-engine cargo fuselage clad in war-rig plating. Heavy on the runway and slower in a turn, but it carries massive fuel, ammo, and survives flak storms.`,cost:450,stats:{maxSpeed:185,cruiseSpeed:112,stallSpeed:46,takeoffSpeed:54,accel:30,pitchRate:1.15,rollRate:1.72,yawRate:.62,maxHp:190,maxFuel:155,maxGunAmmo:1e3,maxMissiles:14,baseWeight:1.32,gunDamage:19,missileDamage:75},meshStyle:`buzzard`},{id:`chrome_viper`,name:`Chrome Viper`,subtitle:`Twin-Jet Interceptor`,desc:`Stripped-down military interceptor wrapped in scorched chrome and twin nitro-jets. Blistering climb and dogfight agility, built for hunting rival aces.`,cost:900,stats:{maxSpeed:260,cruiseSpeed:150,stallSpeed:50,takeoffSpeed:58,accel:48,pitchRate:1.82,rollRate:2.95,yawRate:.85,maxHp:130,maxFuel:115,maxGunAmmo:750,maxMissiles:12,baseWeight:.94,gunDamage:17,missileDamage:85},meshStyle:`viper`},{id:`dune_hauler`,name:`Dune Hauler`,subtitle:`Twin-Engine Bomber-Hauler`,desc:`Wide-bellied twin-prop cargo bomber armored for wasteland supply runs. Needs a longer runway roll, but packs huge fuel tanks, heavy ordnance, and high cargo tolerance.`,cost:650,stats:{maxSpeed:178,cruiseSpeed:108,stallSpeed:44,takeoffSpeed:56,accel:28,pitchRate:1.08,rollRate:1.56,yawRate:.6,maxHp:215,maxFuel:195,maxGunAmmo:950,maxMissiles:16,baseWeight:1.42,gunDamage:18,missileDamage:80,cargoCapacity:3},meshStyle:`hauler`},{id:`dread_hornet`,name:`Dread Hornet`,subtitle:`Heavy Armored Gunship`,desc:`Spiked war-rig flying fortress bristling with nose cannons and reinforced wing spars. Slow to turn, brutal in a head-on pass, and tough enough to limp home on fire.`,cost:1150,stats:{maxSpeed:196,cruiseSpeed:118,stallSpeed:49,takeoffSpeed:60,accel:33,pitchRate:1.18,rollRate:1.78,yawRate:.66,maxHp:255,maxFuel:150,maxGunAmmo:1300,maxMissiles:16,baseWeight:1.48,gunDamage:25,missileDamage:88,cargoCapacity:2},meshStyle:`gunship`},{id:`ash_phantom`,name:`Ash Phantom`,subtitle:`Delta-Wing Jet Interceptor`,desc:`Razor-sleek salvaged stealth-delta interceptor. Blistering top speed and hair-trigger roll rate built to out-fly rival aces — light armor, zero room for mistakes.`,cost:1450,stats:{maxSpeed:286,cruiseSpeed:168,stallSpeed:54,takeoffSpeed:62,accel:55,pitchRate:1.98,rollRate:3.25,yawRate:.92,maxHp:120,maxFuel:125,maxGunAmmo:800,maxMissiles:14,baseWeight:.88,gunDamage:19,missileDamage:92,cargoCapacity:1},meshStyle:`phantom`}],ee=[{id:`scorched_ochre`,name:`Scorched Ochre`,primary:`#b55622`,secondary:`#3c2a1e`,accent:`#e8a238`,metalness:.35,roughness:.72},{id:`oxide_red`,name:`Oxide Red`,primary:`#8e2d20`,secondary:`#26211e`,accent:`#e07a32`,metalness:.3,roughness:.78},{id:`salt_bone`,name:`Salt Flat Bone`,primary:`#c7b89c`,secondary:`#4d3a2c`,accent:`#c95224`,metalness:.2,roughness:.8},{id:`toxic_teal`,name:`Toxic Storm Teal`,primary:`#2d6368`,secondary:`#1f2326`,accent:`#e8b647`,metalness:.42,roughness:.65},{id:`oil_charcoal`,name:`Oil-Slick Charcoal`,primary:`#2b2d30`,secondary:`#18181a`,accent:`#e04f24`,metalness:.55,roughness:.52},{id:`chrome_warlord`,name:`Chrome Warlord`,primary:`#b8c0c8`,secondary:`#34383d`,accent:`#f2a93b`,metalness:.82,roughness:.28}],i=[{id:`fuma`,name:`Fuma`,isImage:!0},{id:`skull`,name:`Iron Skull`,isImage:!1},{id:`bolt`,name:`Jagged Bolt`,isImage:!1},{id:`wrench`,name:`Crossed Wrenches`,isImage:!1},{id:`sunfang`,name:`Sun Fang`,isImage:!1},{id:`none`,name:`No Sigil`,isImage:!1}],a=[{id:1,code:`OP-01`,title:`Dust Devil Patrol`,subtitle:`Red Mesa Perimeter`,region:`Red Mesa Airfield`,weather:`clear`,rewardScrap:220,briefing:`Buzzard Gang scouts are probing our runway approaches. Take off from Red Mesa Airfield, shoot down the 3 scouts, and if you want extra fuel and parts, land beside a smoking wreck to strip it before heading home.`,objectivesText:`Shoot down 3 Buzzard Gang scouts. Optional: land beside a wreck and loot it.`,startOnRunway:!0,enemies:[{type:`raider`,callsign:`Buzzard-1`,x:650,y:260,z:-1550},{type:`raider`,callsign:`Buzzard-2`,x:-550,y:310,z:-1850},{type:`raider`,callsign:`Buzzard-3`,x:1150,y:280,z:-2100}],groundTargets:[],chatter:[{at:2,speaker:`MAGS (Crew Boss)`,text:`Runway is clear, pilot. Throttle up, pull back around 50 knots, and keep an eye on your fuel gauge.`},{at:14,speaker:`SPARKS (Wingman)`,text:`Three Buzzard scouts dead ahead. Remember: drop them, land near their wreck, and strip their tanks!`},{at:38,speaker:`VEX THE CHROME`,text:`Well, well... Red Mesa still has a bird that flies. Let us see how long you stay off the dirt.`}]},{id:2,code:`OP-02`,title:`Iron Road Convoy`,subtitle:`Low-Altitude Highway Strike`,region:`Rusted Highway Network`,weather:`haze`,rewardScrap:320,briefing:`A heavily plated War Rig fuel convoy is barreling north up the Rusted Interstate with flak buggies and top cover. Drop down over the asphalt, shred the convoy, and clear the escort fighters.`,objectivesText:`Destroy the War Rig, 3 Flak Buggies, and 2 Escort Raiders.`,startOnRunway:!1,spawnPos:{x:4200,y:215,z:-3200,heading:0},enemies:[{type:`raider`,callsign:`Road-Hawk 1`,x:4250,y:310,z:-5e3},{type:`raider`,callsign:`Road-Hawk 2`,x:4850,y:330,z:-5400}],groundTargets:[{type:`warrig`,callsign:`Guzzoline War Rig`,x:4500,z:-4750,vx:0,vz:-16},{type:`buggy`,callsign:`Flak Buggy Alpha`,x:4430,z:-4660,vx:0,vz:-16},{type:`buggy`,callsign:`Flak Buggy Bravo`,x:4570,z:-4680,vx:0,vz:-16},{type:`buggy`,callsign:`Flak Buggy Charlie`,x:4500,z:-4560,vx:0,vz:-16}],chatter:[{at:2,speaker:`MAGS (Crew Boss)`,text:`There is the Iron Road convoy on the Interstate! Stay low, watch the flak tracers, and crack that War Rig wide open.`},{at:20,speaker:`SPARKS (Wingman)`,text:`Buggies are firing spear rockets! Use flares if you hear lock tone.`}]},{id:3,code:`OP-03`,title:`Scavenger Escort`,subtitle:`Cinder Canyon Fuel Run`,region:`Cinder Mesas & Red Canyons`,weather:`clear`,rewardScrap:380,briefing:`Our crew hauler is threading through the towering Red Canyons with refined fuel. Four sky-raiders and two ambush buggies are closing in to hijack it. Keep the hauler alive until every attacker is scrap.`,objectivesText:`Destroy 4 Sky-Raiders and 2 Ambush Buggies before our Fuel Hauler is destroyed.`,startOnRunway:!1,spawnPos:{x:-14600,y:290,z:-2600,heading:.12},friendlyRig:{callsign:`Crew Fuel Hauler`,x:-14950,z:-3800,vx:3,vz:8,hp:320},enemies:[{type:`raider`,callsign:`Jackal-1`,x:-15500,y:340,z:-4600},{type:`raider`,callsign:`Jackal-2`,x:-14500,y:380,z:-4900},{type:`raider`,callsign:`Jackal-3`,x:-15250,y:320,z:-5300},{type:`raider`,callsign:`Jackal-4`,x:-14250,y:360,z:-5500}],groundTargets:[{type:`buggy`,callsign:`Ambush Buggy 1`,x:-15120,z:-4200,vx:3,vz:6},{type:`buggy`,callsign:`Ambush Buggy 2`,x:-14780,z:-4250,vx:-2,vz:6}],chatter:[{at:2,speaker:`HAULER DRIVER`,text:`Red Mesa, we have raiders diving through the canyon walls! Get them off us!`},{at:18,speaker:`MAGS (Crew Boss)`,text:`Hold the line! If we lose that tanker, every bird on the strip runs dry.`}]},{id:4,code:`OP-04`,title:`Chrome Ambush`,subtitle:`Showdown Over the Ruined City`,region:`Sunken Skyline`,weather:`haze`,rewardScrap:480,briefing:`Vex the Chrome himself has called you out over the skeletal skyscrapers of Sunken Skyline. His Chrome Hounds fly fast and break hard. Weave through the broken towers, down Vex, and claim his rare salvage.`,objectivesText:`Defeat Vex the Chrome and his 3 Chrome Hounds.`,startOnRunway:!1,spawnPos:{x:0,y:300,z:-12e3,heading:0},enemies:[{type:`ace`,callsign:`VEX THE CHROME`,x:0,y:370,z:-14e3},{type:`elite`,callsign:`Chrome Hound 1`,x:-550,y:330,z:-13850},{type:`elite`,callsign:`Chrome Hound 2`,x:550,y:340,z:-13850},{type:`elite`,callsign:`Chrome Hound 3`,x:200,y:410,z:-14350}],groundTargets:[],chatter:[{at:2,speaker:`VEX THE CHROME`,text:`Look at these dead towers, scavenger. Today your rusted wings join them in the ash.`},{at:16,speaker:`SPARKS (Wingman)`,text:`Vex pulls crazy high-G breaks! Wait for him to bleed speed, then lock missiles!`}]},{id:5,code:`OP-05`,title:`Stormfront Raiders`,subtitle:`Toxic Dust Storm Intercept`,region:`Blackcrude Oil Fields`,weather:`storm`,rewardScrap:560,briefing:`A toxic orange sandstorm is rolling across the Blackcrude Oil Fields, blinding long-range sight. A full raider wing and two flak war rigs are looting the derrick tanks. Rely on your radar and HUD locks.`,objectivesText:`Destroy 4 Storm Raiders and 2 Flak War Rigs in the dust storm.`,startOnRunway:!1,spawnPos:{x:-13800,y:260,z:17400,heading:0},enemies:[{type:`raider`,callsign:`Dust-Fang 1`,x:-14100,y:290,z:15600},{type:`elite`,callsign:`Dust-Fang 2`,x:-13500,y:340,z:15200},{type:`raider`,callsign:`Dust-Fang 3`,x:-14500,y:300,z:14800},{type:`elite`,callsign:`Dust-Fang 4`,x:-13200,y:370,z:14900}],groundTargets:[{type:`warrig`,callsign:`Storm Rig North`,x:-14150,z:15300,vx:6,vz:-4},{type:`warrig`,callsign:`Storm Rig South`,x:-13750,z:15800,vx:6,vz:-3}],chatter:[{at:2,speaker:`MAGS (Crew Boss)`,text:`Visibility is trash over the oil fields! Trust your HUD boxes and radar—watch the derrick towers.`},{at:24,speaker:`SPARKS (Wingman)`,text:`Two war rigs rolling past the refinery strip! Watch the crosswind if you touch down to loot.`}]},{id:6,code:`OP-06`,title:`The Dust Leviathan`,subtitle:`Boss: Sandstorm Mothership`,region:`Boneyard & Great Salt Flats`,weather:`storm`,rewardScrap:950,briefing:`The cult armada has launched THE DUST LEVIATHAN over the Airliner Boneyard—a colossal, sandstorm-cloaked flying carrier escorted by Vex the Chrome. Destroy all 4 of its engine/turret cores, bring down the mothership, and open the Free Skyway.`,objectivesText:`Destroy The Dust Leviathan (4 cores + hull) and its escort wing.`,startOnRunway:!1,spawnPos:{x:22200,y:350,z:-15200,heading:-.25},boss:{callsign:`THE DUST LEVIATHAN`,x:23600,y:440,z:-17500},enemies:[{type:`ace`,callsign:`VEX THE CHROME`,x:23200,y:470,z:-17300},{type:`elite`,callsign:`Leviathan Guard 1`,x:24e3,y:440,z:-17300},{type:`elite`,callsign:`Leviathan Guard 2`,x:23600,y:490,z:-17900}],groundTargets:[],chatter:[{at:2,speaker:`VEX THE CHROME`,text:`Behold the Dust Leviathan! No scrapyard bird can scratch its iron ribs!`},{at:15,speaker:`MAGS (Crew Boss)`,text:`Target its four glowing engine pods first! Once they blow, punch right into the core!`},{at:35,speaker:`SPARKS (Wingman)`,text:`Every airfield in the wasteland is listening on this channel. Bring that monster down!`}]},{id:7,code:`OP-07`,title:`Boneyard Scavengers`,subtitle:`Scrap Baron Ambush`,region:`Airliner Boneyard`,regionId:`airliner_boneyard`,weather:`haze`,timeOfDay:`dusk`,rewardScrap:540,briefing:`Ironjaw Brek and his Scrap Barons are stripping a pre-collapse heavy jet in the Airliner Boneyard. Clear their patrol and bring down Ironjaw to claim his Titan Cage armor.`,objectivesText:`Shoot down Ironjaw Brek and 3 Scrap Baron escorts.`,startOnRunway:!1,spawnPos:{x:24500,y:260,z:-14800,heading:0},enemies:[{type:`ace`,aceId:`ironjaw`,callsign:`Ironjaw Brek`,x:24600,y:340,z:-16800},{type:`raider`,callsign:`Scrap-Hound 1`,x:23900,y:300,z:-16500},{type:`raider`,callsign:`Scrap-Hound 2`,x:25200,y:310,z:-17100},{type:`elite`,callsign:`Baron-Guard`,x:24400,y:360,z:-17500}],groundTargets:[],chatter:[{at:2,speaker:`MAGS (Crew Boss)`,text:`Boneyard tarmac ahead. Ironjaw Brek is flying a heavily plated Buzzard — watch his nose cannons.`},{at:14,speaker:`IRONJAW BREK`,text:`Shoot all day, drifter! My Titan Cage shrugs off pea-shooters!`}]},{id:8,code:`OP-08`,title:`Blackcrude Night Raid`,subtitle:`Night Strike over the Oil Fields`,region:`Blackcrude Oil Fields`,regionId:`oil_fields`,weather:`clear`,timeOfDay:`night`,rewardScrap:600,briefing:`Under cover of night, the Oil Cult is loading tanker rigs with stolen guzzoline. Fly by instrument and muzzle flash, destroy their fuel convoy, and duel Mara "Sun-Scorch".`,objectivesText:`Destroy 2 Oil Cult War Rigs and defeat Mara "Sun-Scorch".`,startOnRunway:!1,spawnPos:{x:-14200,y:290,z:18200,heading:0},enemies:[{type:`ace`,aceId:`sunscorch`,callsign:`Mara "Sun-Scorch"`,x:-14500,y:360,z:15800},{type:`elite`,callsign:`Cult-Torch 1`,x:-13800,y:310,z:16200},{type:`raider`,callsign:`Cult-Torch 2`,x:-15100,y:320,z:16e3}],groundTargets:[{type:`warrig`,callsign:`Blackcrude Tanker 1`,x:-14400,z:16100,vx:6,vz:-10},{type:`warrig`,callsign:`Blackcrude Tanker 2`,x:-14900,z:15600,vx:6,vz:-10}],chatter:[{at:2,speaker:`SPARKS (Wingman)`,text:`Night ops over the oil fires. Watch your altimeter and follow the tracer streaks!`},{at:15,speaker:`MARA "SUN-SCORCH"`,text:`In the dark and the smoke, the Oil Cult sees everything!`}]},{id:9,code:`OP-09`,title:`Highway Dreadnought`,subtitle:`BOSS: War-Rig Convoy Chase`,region:`Rusted Interstate`,regionId:`rusted_interstate`,weather:`haze`,timeOfDay:`day`,rewardScrap:720,briefing:`A colossal multi-turret War-Rig Dreadnought is thundering north along the Rusted Interstate with flak escorts. Swoop low over the asphalt and knock out all 4 of its armored boiler cores!`,objectivesText:`Destroy all 4 cores on the War-Rig Dreadnought and clear its escort.`,startOnRunway:!1,spawnPos:{x:4500,y:210,z:-15200,heading:0},enemies:[{type:`raider`,callsign:`Asphalt-Viper 1`,x:4100,y:290,z:-17e3},{type:`elite`,callsign:`Asphalt-Viper 2`,x:4900,y:310,z:-17400}],groundTargets:[{type:`buggy`,callsign:`Outrider Flak 1`,x:4380,z:-17100,vx:0,vz:-22},{type:`buggy`,callsign:`Outrider Flak 2`,x:4620,z:-17100,vx:0,vz:-22}],boss:{type:`warrig_boss`,callsign:`WAR-RIG DREADNOUGHT`,x:4500,y:22,z:-17500},chatter:[{at:2,speaker:`MAGS (Crew Boss)`,text:`There it is — the Highway Dreadnought! Four glowing boiler cores along its spine. Rocket pods shine here!`},{at:18,speaker:`RIVET (Wingman)`,text:`Watch the overpass pillars! Stay low and hammer those cores!`}]},{id:10,code:`OP-10`,title:`Scrapyard Sandstorm`,subtitle:`Ironjaw Territory Push`,region:`Ironjaw Scrap Yards`,regionId:`scrap_yards`,weather:`sandstorm`,timeOfDay:`dawn`,rewardScrap:660,briefing:`A howling sandstorm is rolling across the Ironjaw Scrap Yards. Expect heavy turbulence and radar static while you smash the Baron flak batteries and interceptors.`,objectivesText:`Destroy 3 Flak Buggies and 3 Scrap Baron fighters in the sandstorm.`,startOnRunway:!1,spawnPos:{x:16200,y:320,z:16500,heading:0},enemies:[{type:`elite`,callsign:`Rust-Fang 1`,x:15800,y:360,z:14800},{type:`elite`,callsign:`Rust-Fang 2`,x:16800,y:380,z:14400},{type:`raider`,callsign:`Rust-Fang 3`,x:16100,y:340,z:14e3}],groundTargets:[{type:`buggy`,callsign:`Scrap Flak 1`,x:15900,z:14600,vx:4,vz:0},{type:`buggy`,callsign:`Scrap Flak 2`,x:16400,z:14400,vx:-4,vz:0},{type:`buggy`,callsign:`Scrap Flak 3`,x:16200,z:14100,vx:0,vz:4}],chatter:[{at:2,speaker:`SPARKS (Wingman)`,text:`Sandstorm is jamming our radar! Keep your wings level through the gusts!`}]},{id:11,code:`OP-11`,title:`Salt Flat Showdown`,subtitle:`High-Speed Ace Duel`,region:`Great Salt Flats`,regionId:`salt_flats`,weather:`clear`,timeOfDay:`day`,rewardScrap:700,briefing:`Riptide Mako has challenged the Fuma crew to a high-speed duel over the blinding white Great Salt Flats. Bring your fastest build and watch for his missile bursts.`,objectivesText:`Defeat Riptide Mako and his Salt Reaver wingmen.`,startOnRunway:!1,spawnPos:{x:-17500,y:310,z:2200,heading:0},enemies:[{type:`ace`,aceId:`riptide`,callsign:`Riptide Mako`,x:-17500,y:370,z:-400},{type:`elite`,callsign:`Mirage-1`,x:-18200,y:340,z:-700},{type:`elite`,callsign:`Mirage-2`,x:-16800,y:350,z:-700}],groundTargets:[],chatter:[{at:2,speaker:`RIPTIDE MAKO`,text:`Open sky, flat salt, nowhere to hide. Show me what that Fuma bird can do!`}]},{id:12,code:`OP-12`,title:`Buzzard Roost Reckoning`,subtitle:`Night Strike on the Roost`,region:`Buzzard Roost`,regionId:`buzzard_roost`,weather:`haze`,timeOfDay:`night`,rewardScrap:760,briefing:`Sable "Ashfang" Korr is rallying the Buzzard Gang at their cliffside roost. Hit them at night, break their air cover, and end Ashfang's raids on Red Mesa for good.`,objectivesText:`Defeat Sable "Ashfang" Korr and 3 Buzzard elites.`,startOnRunway:!1,spawnPos:{x:-19500,y:350,z:-15e3,heading:0},enemies:[{type:`ace`,aceId:`ashfang`,callsign:`Sable "Ashfang" Korr`,x:-19800,y:410,z:-17200},{type:`elite`,callsign:`Roost-Talon 1`,x:-20400,y:380,z:-16800},{type:`elite`,callsign:`Roost-Talon 2`,x:-19100,y:390,z:-16900},{type:`raider`,callsign:`Roost-Talon 3`,x:-19800,y:360,z:-17600}],groundTargets:[],chatter:[{at:2,speaker:`MAGS (Crew Boss)`,text:`End the Buzzard threat tonight and Red Mesa skies are free forever.`},{at:12,speaker:`SABLE "ASHFANG" KORR`,text:`You brought a fight to my own roost?! Tear them out of the sky!`}]},{id:13,code:`OP-13`,title:`The Iron Zephyr`,subtitle:`BOSS: Sky Fortress Carrier`,region:`Chrome Citadel`,regionId:`chrome_citadel`,weather:`storm`,timeOfDay:`dusk`,rewardScrap:920,briefing:`The Chrome Warlords have launched their airborne carrier — The Iron Zephyr — bristling with hangar decks and flak turrets. Break its 4 lift-turbine cores before it reaches the Free Skyways!`,objectivesText:`Destroy all 4 lift-turbine cores of The Iron Zephyr Sky Fortress.`,startOnRunway:!1,spawnPos:{x:20500,y:420,z:22200,heading:0},enemies:[{type:`elite`,callsign:`Zephyr-CAP 1`,x:2e4,y:460,z:19800},{type:`elite`,callsign:`Zephyr-CAP 2`,x:21100,y:470,z:19800}],groundTargets:[],boss:{type:`sky_fortress`,callsign:`THE IRON ZEPHYR`,x:20500,y:440,z:19200},chatter:[{at:2,speaker:`SPARKS (Wingman)`,text:`Visual on The Iron Zephyr! That flying carrier is huge — order us to ATTACK or COVER as needed!`},{at:16,speaker:`VEX THE CHROME`,text:`Admire the future of the wasteland, pilot! My Sky Fortress will crush every free airfield!`}]},{id:14,code:`OP-14`,title:`Reign of Rust`,subtitle:`FINAL BOSS: Vex & Dust Leviathan Omega`,region:`Chrome Citadel`,regionId:`chrome_citadel`,weather:`sandstorm`,timeOfDay:`night`,rewardScrap:1500,briefing:`Everything comes down to this night over Chrome Citadel. Vex the Chrome rides point ahead of Dust Leviathan Omega in a raging dust storm. Bring down Vex, shatter all 4 Leviathan cores, and claim the Rust Sky!`,objectivesText:`Defeat Vex the Chrome and destroy Dust Leviathan Omega (4 cores).`,startOnRunway:!1,spawnPos:{x:22e3,y:440,z:24200,heading:0},enemies:[{type:`ace`,aceId:`vex`,callsign:`Vex the Chrome`,x:22e3,y:480,z:21800},{type:`elite`,callsign:`Chrome-Guard 1`,x:21300,y:460,z:22100},{type:`elite`,callsign:`Chrome-Guard 2`,x:22700,y:460,z:22100}],groundTargets:[],boss:{type:`leviathan`,callsign:`DUST LEVIATHAN OMEGA`,x:22e3,y:470,z:21e3},chatter:[{at:2,speaker:`MAGS (Crew Boss)`,text:`Every town in the wasteland is listening on this frequency, pilot. Bring Vex down and free the skies!`},{at:12,speaker:`VEX THE CHROME`,text:`One last dance in the storm, Fuma! Let the wasteland remember who owned the Rust Sky!`}]}],o={engine:{id:`engine`,label:`Engine`,short:`ENG`,desc:`Thrust, top speed, and fuel burn`},guns:{id:`guns`,label:`Nose Guns`,short:`GUN`,desc:`Cannon damage, fire rate, and ammo`},hardpoints:{id:`hardpoints`,label:`Wing Hardpoints`,short:`HDP`,desc:`Ordnance capacity and lock speed`},armor:{id:`armor`,label:`Armor Plates`,short:`ARM`,desc:`Hull HP, weight, and turn agility`},special:{id:`special`,label:`Special Weapon`,short:`SPC`,desc:`Missiles, Rocket Pods, or Harpoon`},gear:{id:`gear`,label:`Landing Gear`,short:`GER`,desc:`Takeoff run and rough-strip landing`},fuelTank:{id:`fuelTank`,label:`Fuel Tank`,short:`FUL`,desc:`Max fuel range and leak resistance`}},s=[`engine`,`guns`,`hardpoints`,`armor`,`special`,`gear`,`fuelTank`],c={common:{id:`common`,label:`Common`,color:`#b8aa98`,scrapYield:45,alloyYield:1,upgradeScrap:[0,90,160,250],upgradeAlloy:[0,1,2,4]},rare:{id:`rare`,label:`Rare`,color:`#4ea8d6`,scrapYield:115,alloyYield:3,upgradeScrap:[0,140,240,380],upgradeAlloy:[0,2,4,6]},legendary:{id:`legendary`,label:`Legendary`,color:`#f2a93b`,scrapYield:240,alloyYield:6,upgradeScrap:[0,210,350,520],upgradeAlloy:[0,3,6,9]}},l=[{id:`eng_scrap_piston`,slot:`engine`,name:`Scrap Piston`,rarity:`common`,starter:!0,craftCost:{scrap:80,alloy:1},visual:`stock`,desc:`Rusted radial salvaged from a crop-duster. Reliable, modest thrust.`,stats:{speedBonus:0,accelBonus:0,fuelBurnMult:1,weightDelta:0}},{id:`eng_twin_turbo`,slot:`engine`,name:`Twin Turbo-Junk`,rarity:`common`,craftCost:{scrap:160,alloy:2},visual:`turbo`,desc:`Bolted dual truck turbochargers for punchier climb and cruise.`,stats:{speedBonus:20,accelBonus:8,fuelBurnMult:1.05,weightDelta:.04}},{id:`eng_afterburner_core`,slot:`engine`,name:`Afterburner Core`,rarity:`rare`,craftCost:{scrap:340,alloy:5},visual:`afterburner`,desc:`Salvaged military jet core with roaring orange exhaust cone.`,stats:{speedBonus:42,accelBonus:16,fuelBurnMult:1.12,weightDelta:.07}},{id:`eng_nitro_v8`,slot:`engine`,name:`Nitro-V8 Jet`,rarity:`rare`,craftCost:{scrap:560,alloy:8},visual:`afterburner`,desc:`Supercharged V8 feeding a raw jet nozzle. Violent acceleration.`,stats:{speedBonus:62,accelBonus:23,fuelBurnMult:1.18,weightDelta:.09}},{id:`eng_vex_chrome_v8`,slot:`engine`,name:`Chrome-V8 Afterburner`,rarity:`legendary`,aceSignature:`vex`,craftCost:null,visual:`chrome_jet`,desc:`Vex the Chrome's signature twin-stage afterburner. Blistering top speed with tuned fuel burn.`,stats:{speedBonus:82,accelBonus:30,fuelBurnMult:1.14,weightDelta:.06}},{id:`gun_rust_spitters`,slot:`guns`,name:`Twin 20mm Rust-Spitters`,rarity:`common`,starter:!0,craftCost:{scrap:80,alloy:1},visual:`stock`,desc:`Welded twin 20mm barrels. Gets the job done at close range.`,stats:{dmgBonus:0,fireRateMult:1,ammoBonus:0,weightDelta:0}},{id:`gun_rotary_ripper`,slot:`guns`,name:`Rotary 25mm Ripper`,rarity:`common`,craftCost:{scrap:150,alloy:2},visual:`rotary`,desc:`Belt-fed rotary cannon with higher rate of fire and extra drums.`,stats:{dmgBonus:6,fireRateMult:1.16,ammoBonus:160,weightDelta:.04}},{id:`gun_quad_flak`,slot:`guns`,name:`Quad 30mm Flak-Shredder`,rarity:`rare`,craftCost:{scrap:320,alloy:5},visual:`quad`,desc:`Four heavy flak barrels chewing through war-rig steel and wings alike.`,stats:{dmgBonus:12,fireRateMult:1.28,ammoBonus:320,weightDelta:.08}},{id:`gun_ashfang_35mm`,slot:`guns`,name:`Ashfang Rotary 35mm`,rarity:`legendary`,aceSignature:`ashfang`,craftCost:null,visual:`quad`,desc:`Sable "Ashfang" Korr's depleted-iron 35mm shredder. Tears planes apart in a single pass.`,stats:{dmgBonus:21,fireRateMult:1.42,ammoBonus:480,weightDelta:.07}},{id:`hdp_welded_pylons`,slot:`hardpoints`,name:`Welded Scrap Pylons`,rarity:`common`,starter:!0,craftCost:{scrap:70,alloy:1},visual:`stock`,desc:`Basic iron wing rails bolted through the spars.`,stats:{missileBonus:0,lockSpeedMult:1,weightDelta:0}},{id:`hdp_twin_racks`,slot:`hardpoints`,name:`Twin Ordnance Racks`,rarity:`common`,craftCost:{scrap:170,alloy:2},visual:`twin`,desc:`Doubled hardpoints carrying extra special ammo and cleaner seeker wiring.`,stats:{missileBonus:4,lockSpeedMult:1.2,weightDelta:.05}},{id:`hdp_heavy_cradle`,slot:`hardpoints`,name:`Heavy Salvage Cradles`,rarity:`rare`,craftCost:{scrap:340,alloy:5},visual:`heavy`,desc:`Reinforced wing racks with fast optical target trackers.`,stats:{missileBonus:7,lockSpeedMult:1.45,weightDelta:.08}},{id:`hdp_sunscorch_pods`,slot:`hardpoints`,name:`Sun-Scorch Twin-Pods`,rarity:`legendary`,aceSignature:`sunscorch`,craftCost:null,visual:`heavy`,desc:`Mara "Sun-Scorch"'s thermal-linked wing racks. Lightning target locks and deep magazines.`,stats:{missileBonus:10,lockSpeedMult:1.72,weightDelta:.06}},{id:`arm_sheet_tin`,slot:`armor`,name:`Sheet Tin`,rarity:`common`,starter:!0,craftCost:{scrap:70,alloy:1},visual:`stock`,desc:`Light corrugated skin. Agile in a turn, thin against flak.`,stats:{hpBonus:0,agilityMult:1,weightDelta:0}},{id:`arm_riveted_steel`,slot:`armor`,name:`Riveted Steel Plates`,rarity:`common`,craftCost:{scrap:140,alloy:2},visual:`riveted`,desc:`Highway guardrail strips riveted across the cockpit and wings.`,stats:{hpBonus:40,agilityMult:.96,weightDelta:.08}},{id:`arm_spiked_cage`,slot:`armor`,name:`Spiked Cage Plates`,rarity:`rare`,craftCost:{scrap:310,alloy:5},visual:`spiked`,desc:`Welded roll-bar cage and jagged armor slabs built to shrug off autocannons.`,stats:{hpBonus:85,agilityMult:.91,weightDelta:.16}},{id:`arm_ironjaw_titan`,slot:`armor`,name:`Ironjaw Titan Cage`,rarity:`legendary`,aceSignature:`ironjaw`,craftCost:null,visual:`spiked`,desc:`Ironjaw Brek's forged titanium-scrap war-rig armor. Huge durability at surprisingly low weight.`,stats:{hpBonus:155,agilityMult:.93,weightDelta:.14}},{id:`spc_scrap_seekers`,slot:`special`,name:`Scrap-Seeker Missiles`,rarity:`common`,starter:!0,craftCost:{scrap:90,alloy:1},visual:`missiles`,specialType:`missiles`,desc:`Heat-seeking dogfight missiles patched together from pre-collapse warheads.`,stats:{dmgBonus:0,missileBonus:0,lockSpeedMult:1,weightDelta:0}},{id:`spc_rocket_pods`,slot:`special`,name:`Sandstorm Rocket Pods`,rarity:`common`,craftCost:{scrap:180,alloy:2},visual:`rockets`,specialType:`rockets`,desc:`Under-wing multi-tube rocket pods. Fires 4-rocket salvos with heavy splash vs convoys & bosses.`,stats:{dmgBonus:18,missileBonus:6,lockSpeedMult:1,weightDelta:.06}},{id:`spc_sky_harpoon`,slot:`special`,name:`Wasteland Sky-Harpoon`,rarity:`rare`,craftCost:{scrap:260,alloy:4},visual:`harpoon`,specialType:`harpoon`,desc:`Steel-cable harpoon winch! Hook enemy planes to drag & tear them, or reel in cargo pods mid-air.`,stats:{dmgBonus:25,missileBonus:2,lockSpeedMult:1.15,weightDelta:.05}},{id:`spc_hellfire_swarm`,slot:`special`,name:`Hellfire Salvage Missiles`,rarity:`rare`,craftCost:{scrap:380,alloy:5},visual:`missiles`,specialType:`missiles`,desc:`High-explosive twin-lock homing missiles that track agile aces.`,stats:{dmgBonus:50,missileBonus:4,lockSpeedMult:1.35,weightDelta:.06}},{id:`spc_riptide_harpoon`,slot:`special`,name:`Riptide Harpoon Winch`,rarity:`legendary`,aceSignature:`riptide`,craftCost:null,visual:`harpoon`,specialType:`harpoon`,desc:`Riptide Mako's barbed titan-cable winch. Brutal drag damage and rapid hydraulic reel.`,stats:{dmgBonus:65,missileBonus:6,lockSpeedMult:1.5,weightDelta:.04}},{id:`ger_stock_skids`,slot:`gear`,name:`Welded Tube Struts`,rarity:`common`,starter:!0,craftCost:{scrap:60,alloy:1},visual:`stock`,desc:`Standard salvaged tricycle struts for packed dirt strips.`,stats:{takeoffMult:1,roughLandingMult:1,weightDelta:0}},{id:`ger_tundra_tires`,slot:`gear`,name:`Dune-Buster Tundra Tires`,rarity:`common`,craftCost:{scrap:140,alloy:2},visual:`tundra`,desc:`Oversized buggy tires that soak up hard desert landings and shorten takeoff rolls.`,stats:{takeoffMult:.88,roughLandingMult:1.45,weightDelta:.04}},{id:`ger_hydraulic_skids`,slot:`gear`,name:`War-Rig Hydraulic Skids`,rarity:`rare`,craftCost:{scrap:290,alloy:4},visual:`tundra`,desc:`Heavy shock-absorbing landing skids built for rough wreck-looting touchdowns anywhere.`,stats:{takeoffMult:.8,roughLandingMult:1.9,weightDelta:.05}},{id:`ful_patched_drum`,slot:`fuelTank`,name:`Patched Internal Drum`,rarity:`common`,starter:!0,craftCost:{scrap:60,alloy:1},visual:`stock`,desc:`Standard welded fuselage fuel cell.`,stats:{fuelBonus:0,leakResist:0,weightDelta:0}},{id:`ful_drop_tanks`,slot:`fuelTank`,name:`Twin Belly Drop-Tanks`,rarity:`common`,craftCost:{scrap:150,alloy:2},visual:`drop_tanks`,desc:`External auxiliary tanks bolted under the wings for long-range wasteland patrols.`,stats:{fuelBonus:45,leakResist:.25,weightDelta:.05}},{id:`ful_self_sealing`,slot:`fuelTank`,name:`Self-Sealing Armored Cell`,rarity:`rare`,craftCost:{scrap:310,alloy:4},visual:`drop_tanks`,desc:`Rubber-lined war-rig fuel bladders with huge capacity and heavy leak protection.`,stats:{fuelBonus:85,leakResist:.65,weightDelta:.07}}];function u(e){return l.find(t=>t.id===e)||null}function d(e){return l.find(t=>t.slot===e&&t.starter)||l.find(t=>t.slot===e)}function f(e,{uid:t=null,level:n=0,fromCallsign:r=null}={}){let i=u(e);return i?{uid:t||`part_${i.id}_${Math.random().toString(36).slice(2,8)}`,templateId:i.id,slot:i.slot,name:i.name,rarity:i.rarity,level:Math.max(0,Math.min(3,n)),fromCallsign:r||null}:null}function p(e){let t=u(e?.templateId)||d(e?.slot||`engine`),n=Math.max(0,Math.min(3,e?.level||0)),r=1+n*.14,i=t.stats||{};return{template:t,specialType:t.specialType||null,visual:t.visual||`stock`,speedBonus:Math.round((i.speedBonus||0)*r)+(n>0&&t.slot===`engine`&&!i.speedBonus?n*7:0),accelBonus:+((i.accelBonus||0)*r+(n>0&&t.slot===`engine`&&!i.accelBonus?n*2.5:0)).toFixed(1),fuelBurnMult:i.fuelBurnMult||1,dmgBonus:Math.round((i.dmgBonus||0)*r)+(n>0&&(t.slot===`guns`||t.slot===`special`)&&!i.dmgBonus?n*3:0),fireRateMult:i.fireRateMult?+(1+(i.fireRateMult-1)*r).toFixed(2):n>0&&t.slot===`guns`?+(1+n*.04).toFixed(2):1,ammoBonus:Math.round((i.ammoBonus||0)*r)+(n>0&&t.slot===`guns`&&!i.ammoBonus?n*45:0),missileBonus:Math.round((i.missileBonus||0)*r)+(n>0&&t.slot===`hardpoints`&&!i.missileBonus?n:0),lockSpeedMult:i.lockSpeedMult?+(1+(i.lockSpeedMult-1)*r).toFixed(2):1,hpBonus:Math.round((i.hpBonus||0)*r)+(n>0&&t.slot===`armor`&&!i.hpBonus?n*14:0),agilityMult:i.agilityMult||1,takeoffMult:i.takeoffMult?Math.max(.65,+(i.takeoffMult-n*.03).toFixed(2)):1,roughLandingMult:i.roughLandingMult?+(i.roughLandingMult+n*.12).toFixed(2):1,fuelBonus:Math.round((i.fuelBonus||0)*r)+(n>0&&t.slot===`fuelTank`&&!i.fuelBonus?n*12:0),leakResist:Math.min(.85,+((i.leakResist||0)+n*.06).toFixed(2)),weightDelta:i.weightDelta||0}}function m(e){let t=c[e?.rarity]||c.common,n=e?.level||0;return{scrap:Math.round(t.scrapYield*(1+n*.35)),alloy:t.alloyYield+n}}function h(e){let t=c[e?.rarity]||c.common,n=(e?.level||0)+1;return n>3?null:{scrap:t.upgradeScrap[n],alloy:t.upgradeAlloy[n],nextLevel:n}}function g(e=`raider`,t=null){if(t){let e=l.find(e=>e.aceSignature===t);if(e)return e}let n=l.filter(e=>!e.starter&&!e.aceSignature),r=n.filter(e=>e.rarity===`rare`),i=n.filter(e=>e.rarity===`common`);if(e===`ace`||e===`boss`){let e=l.filter(e=>e.rarity===`legendary`);return e[Math.floor(Math.random()*e.length)]||r[0]}if(e===`elite`){let e=Math.random()<.72?r:i;return e[Math.floor(Math.random()*e.length)]}let a=Math.random()<.35?r:i;return a[Math.floor(Math.random()*a.length)]}function _(){let e=[],t={};for(let n of s){let r=f(d(n).id,{uid:`starter_${n}`,level:0});e.push(r),t[n]=r.uid}return{partsInventory:e,equippedParts:t}}var v={engine:[`eng_scrap_piston`,`eng_twin_turbo`,`eng_afterburner_core`,`eng_nitro_v8`],armor:[`arm_sheet_tin`,`arm_riveted_steel`,`arm_spiked_cage`,`arm_spiked_cage`],guns:[`gun_rust_spitters`,`gun_rotary_ripper`,`gun_quad_flak`,`gun_quad_flak`],special:[`spc_scrap_seekers`,`spc_scrap_seekers`,`spc_hellfire_swarm`,`spc_hellfire_swarm`]};function y(e,t){let{partsInventory:n,equippedParts:r}=_(),i=e.upgrades||{};for(let e of[`engine`,`armor`,`guns`,`special`]){let t=Math.max(0,Math.min(3,Number(i[e])||0));if(t>0){let i=v[e][t],a=t===3&&(e===`armor`||e===`guns`||e===`special`)?2:0,o=f(i,{uid:`mig_${e}_t${t}`,level:a});o&&(n.push(o),r[e]=o.uid)}}if(Array.isArray(e.ownedParts))for(let t=0;t<e.ownedParts.length;t++){let r=e.ownedParts[t];if(!r||!r.slot)continue;let i=v[r.slot];if(!i)continue;let a=f(i[Math.max(1,Math.min(3,Number(r.tier)||1))],{uid:`mig_owned_${t}_${r.slot}`,level:0,fromCallsign:r.fromCallsign||`Wasteland Salvage`});a&&n.push(a)}return{...t,...e,version:k,saveSchemaVersion:2,alloy:typeof e.alloy==`number`?e.alloy:Math.max(3,Math.floor((e.scrap||0)/80)+2),partsInventory:n,equippedParts:r,migratedFromVersion:e.version||`1.x`}}function b(e){Array.isArray(e.partsInventory)||(e.partsInventory=[]),e.equippedParts&&typeof e.equippedParts==`object`||(e.equippedParts={});for(let t of s){let n=e.equippedParts[t],r=e.partsInventory.find(e=>e.uid===n&&e.slot===t);r||((r=e.partsInventory.find(e=>e.slot===t))||(r=f(d(t).id,{uid:`starter_${t}`,level:0}),e.partsInventory.push(r)),e.equippedParts[t]=r.uid)}return e}function x(e){try{localStorage.setItem(A,JSON.stringify(e))}catch{}}function S(e){return j.find(t=>t.id===e)||j[0]}function C(e,t){b(e);let n=e.equippedParts[t];return e.partsInventory.find(e=>e.uid===n)||e.partsInventory.find(e=>e.slot===t)}function w(e,t){b(e);let n=e.partsInventory.find(e=>e.uid===t);return n?(e.equippedParts[n.slot]=n.uid,!0):!1}function T(e,t,n=`Wreck`){b(e);let r=f(t,{level:0,fromCallsign:n});return r?(e.partsInventory.push(r),r):null}function E(e,t={}){b(e);let n=S(t.airframeId||e.selectedAirframe),r={};for(let n of s){let i=C(e,n);t.previewPart&&t.previewPart.slot===n&&(i=t.previewPart),r[n]=p(i)}let i=t.cargoWeight||(e.activeJob&&e.activeJob.type===`cargo`?e.activeJob.cargoWeight||.25:0),a=s.reduce((e,t)=>e+(r[t].weightDelta||0),0),o=+(n.stats.baseWeight+a+i).toFixed(2),c=Math.max(.68,1-(o-1)*.21),l=r.engine,u=r.guns,d=r.hardpoints,f=r.armor,m=r.special,h=r.gear,g=r.fuelTank;return{airframe:n,weight:o,cargoWeight:i,specialType:m.specialType||`missiles`,partVisuals:{engine:l.visual,guns:u.visual,hardpoints:d.visual,armor:f.visual,special:m.visual,gear:h.visual,fuelTank:g.visual},maxSpeed:Math.round((n.stats.maxSpeed+l.speedBonus)*(1-(o-1)*.06)),cruiseSpeed:Math.round(n.stats.cruiseSpeed+l.speedBonus*.45),stallSpeed:Math.round(n.stats.stallSpeed*(1+(o-1)*.16)),takeoffSpeed:Math.round(n.stats.takeoffSpeed*(1+(o-1)*.18)*h.takeoffMult),takeoffMult:h.takeoffMult,roughLandingMult:h.roughLandingMult,accel:+((n.stats.accel+l.accelBonus)*c).toFixed(1),pitchRate:+(n.stats.pitchRate*f.agilityMult*c).toFixed(2),rollRate:+(n.stats.rollRate*f.agilityMult*c).toFixed(2),yawRate:n.stats.yawRate,maxHp:n.stats.maxHp+f.hpBonus,maxFuel:n.stats.maxFuel+g.fuelBonus,leakResist:g.leakResist,fuelBurnMult:+(l.fuelBurnMult*(1+(o-1)*.15)).toFixed(2),maxGunAmmo:n.stats.maxGunAmmo+u.ammoBonus,maxMissiles:n.stats.maxMissiles+d.missileBonus+m.missileBonus,gunDamage:n.stats.gunDamage+u.dmgBonus,gunFireRateMult:u.fireRateMult,missileDamage:n.stats.missileDamage+m.dmgBonus,lockSpeedMult:+(d.lockSpeedMult*m.lockSpeedMult).toFixed(2)}}function D(e,t=.45,n=.08,r=2.05){let i=Math.abs(e);if(i<=n)return 0;let a=Math.min(1,(i-n)/(1-n))**+r,o=.42+Math.max(.2,Math.min(1,t))*.85;return Math.sign(e)*Math.min(1,a*o)}function O(e,t,n){let r=n.swapXY?t:e,i=n.swapXY?e:t,a=n.invertX?-r:r,o=n.invertY?i:-i;return{rollInput:Math.max(-1,Math.min(1,a)),pitchInput:Math.max(-1,Math.min(1,o))}}var e=class{constructor(){this.ctx=null,this.enabled=!0,this.engineOsc=null,this.engineGain=null,this.lockTimer=0}setEnabled(e){this.enabled=!!e,!this.enabled&&this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}unlock(){if(this.enabled)try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e}this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}catch{}}startEngineHum(){if(this.enabled&&(this.unlock(),this.ctx&&!this.engineOsc))try{let e=this.ctx.createOscillator(),t=this.ctx.createGain(),n=this.ctx.createBiquadFilter();e.type=`sawtooth`,e.frequency.value=55,n.type=`lowpass`,n.frequency.value=220,t.gain.value=0,e.connect(n),n.connect(t),t.connect(this.ctx.destination),e.start(),this.engineOsc=e,this.engineGain=t}catch{}}updateEngineHum(e,t,n){if(!this.ctx||!this.engineOsc||!this.engineGain)return;let r=this.ctx.currentTime;if(!this.enabled||!n){this.engineGain.gain.setTargetAtTime(0,r,.08);return}let i=48+e*65+t*42,a=.018+e*.032;this.engineOsc.frequency.setTargetAtTime(i,r,.08),this.engineGain.gain.setTargetAtTime(a,r,.08)}stopEngineHum(){if(this.engineOsc){try{this.engineOsc.stop()}catch{}this.engineOsc=null,this.engineGain=null}}beep(e=660,t=.08,n=`sine`,r=.06){if(this.enabled&&(this.unlock(),this.ctx))try{let i=this.ctx.currentTime,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=n,a.frequency.setValueAtTime(e,i),o.gain.setValueAtTime(r,i),o.gain.exponentialRampToValueAtTime(8e-4,i+t),a.connect(o),o.connect(this.ctx.destination),a.start(i),a.stop(i+t+.01)}catch{}}playGun(){this.beep(145+Math.random()*35,.045,`square`,.045)}playMissile(){if(this.enabled&&(this.unlock(),this.ctx))try{let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`sawtooth`,t.frequency.setValueAtTime(420,e),t.frequency.exponentialRampToValueAtTime(110,e+.35),n.gain.setValueAtTime(.07,e),n.gain.exponentialRampToValueAtTime(.001,e+.35),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.36)}catch{}}playExplosion(){if(this.enabled&&(this.unlock(),this.ctx))try{let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`triangle`,t.frequency.setValueAtTime(120,e),t.frequency.exponentialRampToValueAtTime(28,e+.5),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.52),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.54)}catch{}}playFlare(){this.beep(920,.09,`triangle`,.05)}playLoot(){this.beep(520,.08,`triangle`,.07),setTimeout(()=>this.beep(780,.12,`triangle`,.07),85)}playTouchdown(){this.beep(95,.16,`sine`,.1)}playLockTone(e,t){this.enabled&&(this.lockTimer-=e,this.lockTimer<=0&&(this.beep(t?1180:760,.05,`sine`,t?.045:.025),this.lockTimer=t?.14:.32))}},t,n,r,M,te,ne,N,re,ie,ae=1e3,oe=1001,P=1002,F=1003,se=1004,ce=1005,le=1006,ue=1007,de=1008,fe=1009,pe=1010,me=1011,he=1012,ge=1013,_e=1014,ve=1015,ye=1016,be=1017,xe=1018,Se=1020,Ce=35902,we=35899,Te=1021,Ee=1022,et=1023,tt=1026,nt=1027,rt=1028,it=1029,at=1030,ot=1031,st=1033,ct=33776,lt=33777,I=33778,ut=33779,dt=35840,ft=35841,L=35842,pt=35843,R=36196,mt=37492,ht=37496,gt=37488,_t=37489,vt=37490,yt=37491,bt=37808,xt=37809,St=37810,Ct=37811,wt=37812,Tt=37813,Et=37814,en=37815,tn=37816,nn=37817,rn=37818,an=37819,on=37820,sn=37821,cn=36492,ln=36494,un=36495,dn=36283,fn=36284,pn=36285,mn=36286,hn=2300,gn=2301,_n=2302,vn=2303,yn=2400,bn=2401,xn=2402,Sn=3200,Cn=`srgb`,wn=`srgb-linear`,Tn=`linear`,En=`srgb`,er=7680,tr=35044,nr=2e3;function rr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ir={};function ar(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function or(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=or(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=or(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function sr(...e){let t=e.join(` `);t in ir||(ir[t]=!0,z(...e))}var cr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},lr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ur=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dr=1234567,fr=Math.PI/180,pr=180/Math.PI;function mr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ur[e&255]+ur[e>>8&255]+ur[e>>16&255]+ur[e>>24&255]+`-`+ur[t&255]+ur[t>>8&255]+`-`+ur[t>>16&15|64]+ur[t>>24&255]+`-`+ur[n&63|128]+ur[n>>8&255]+`-`+ur[n>>16&255]+ur[n>>24&255]+ur[r&255]+ur[r>>8&255]+ur[r>>16&255]+ur[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function hr(e,t){return(e%t+t)%t}function gr(e,t,n){return(1-n)*e+n*t}function _r(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function vr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function yr(e,t){if(t.constructor===Float32Array)return e;let n=vr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function br(e,t){if(t.constructor===Float32Array)return e;let n=vr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var xr={DEG2RAD:fr,RAD2DEG:pr,generateUUID:mr,clamp:V,euclideanModulo:hr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:gr,damp:function(e,t,n,r){return gr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(hr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(dr=e);let t=dr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*fr},radToDeg:function(e){return e*pr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:_r,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:br,denormalize:yr};N=Symbol.iterator;var H=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[N](){yield this.x,yield this.y}};t=H,t.prototype.isVector2=!0;var Sr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};re=Symbol.iterator;var U=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cr.copy(this).projectOnVector(e),this.sub(Cr)}reflect(e){return this.sub(Cr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[re](){yield this.x,yield this.y,yield this.z}};n=U,n.prototype.isVector3=!0;var Cr=new U,wr=new Sr,W=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return sr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Tr.makeScale(e,t)),this}rotate(e){return sr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Tr.makeRotation(-e)),this}translate(e,t){return sr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Tr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};r=W,r.prototype.isMatrix3=!0;var Tr=new W,Er=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ei=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ti=function(){let e={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ni(e.r),e.g=ni(e.g),e.b=ni(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ri(e.r),e.g=ri(e.g),e.b=ri(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Tn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wn]:{primaries:t,whitePoint:r,transfer:Tn,toXYZ:Er,fromXYZ:ei,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:r,transfer:En,toXYZ:Er,fromXYZ:ei,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),e}();function ni(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ri(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ii,ai=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ii===void 0&&(ii=rr(`canvas`)),ii.width=e.width,ii.height=e.height;let t=ii.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ni(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ni(t[e]/255)*255):t[e]=ni(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},oi=0,si=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ci(r[t].image)):e.push(ci(r[t]))}else e=ci(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ci(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ai.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var li=0,ui=new U,di=class e extends lr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=oe,i=oe,a=le,o=de,s=et,c=fe,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:li++}),this.uuid=mr(),this.name=``,this.source=new si(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ui).x}get height(){return this.source.getSize(ui).y}get depth(){return this.source.getSize(ui).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ae:e.x-=Math.floor(e.x);break;case oe:e.x=e.x<0?0:1;break;case P:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ae:e.y-=Math.floor(e.y);break;case oe:e.y=e.y<0?0:1;break;case P:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null,di.DEFAULT_MAPPING=300,di.DEFAULT_ANISOTROPY=1,ie=Symbol.iterator;var fi=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[ie](){yield this.x,yield this.y,yield this.z,yield this.w}};M=fi,M.prototype.isVector4=!0;var pi=class extends lr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fi(0,0,e,t),this.scissorTest=!1,this.viewport=new fi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new di({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:le,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new si(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mi=class extends pi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hi=class extends di{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=F,this.minFilter=F,this.wrapR=oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gi=class extends di{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=F,this.minFilter=F,this.wrapR=oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_i=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vi.setFromMatrixColumn(e,0).length(),i=1/vi.setFromMatrixColumn(e,1).length(),a=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bi,e,xi)}lookAt(e,t,n){let r=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Si.crossVectors(n,wi),Si.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Si.crossVectors(n,wi)),Si.normalize(),Ci.crossVectors(wi,Si),r[0]=Si.x,r[4]=Ci.x,r[8]=wi.x,r[1]=Si.y,r[5]=Ci.y,r[9]=wi.y,r[2]=Si.z,r[6]=Ci.z,r[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vi.set(r[0],r[1],r[2]).length(),o=vi.set(r[4],r[5],r[6]).length(),s=vi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),yi.copy(this);let c=1/a,l=1/o,u=1/s;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=l,yi.elements[5]*=l,yi.elements[6]*=l,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=nr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=nr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};te=_i,te.prototype.isMatrix4=!0;var vi=new U,yi=new _i,bi=new U(0,0,0),xi=new U(1,1,1),Si=new U,Ci=new U,wi=new U,Ti=new _i,Ei=new Sr,ea=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ti.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ti,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ei.setFromEuler(this),this.setFromQuaternion(Ei,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ea.DEFAULT_ORDER=`XYZ`;var ta=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},na=0,ra=new U,ia=new Sr,aa=new _i,oa=new U,sa=new U,ca=new U,la=new Sr,ua=new U(1,0,0),da=new U(0,1,0),fa=new U(0,0,1),pa={type:`added`},ma={type:`removed`},ha={type:`childadded`,child:null},ga={type:`childremoved`,child:null},_a=class e extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:na++}),this.uuid=mr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new ea,r=new Sr,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _i},normalMatrix:{value:new W}}),this.matrix=new _i,this.matrixWorld=new _i,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.multiply(ia),this}rotateOnWorldAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.premultiply(ia),this}rotateX(e){return this.rotateOnAxis(ua,e)}rotateY(e){return this.rotateOnAxis(da,e)}rotateZ(e){return this.rotateOnAxis(fa,e)}translateOnAxis(e,t){return ra.copy(e).applyQuaternion(this.quaternion),this.position.add(ra.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ua,e)}translateY(e){return this.translateOnAxis(da,e)}translateZ(e){return this.translateOnAxis(fa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(aa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?aa.lookAt(sa,oa,this.up):aa.lookAt(oa,sa,this.up),this.quaternion.setFromRotationMatrix(aa),r&&(aa.extractRotation(r.matrixWorld),ia.setFromRotationMatrix(aa),this.quaternion.premultiply(ia.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pa),ha.child=e,this.dispatchEvent(ha),ha.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ma),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),aa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),aa.multiply(e.parent.matrixWorld)),e.applyMatrix4(aa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pa),ha.child=e,this.dispatchEvent(ha),ha.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,ca),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,la,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};_a.DEFAULT_UP=new U(0,1,0),_a.DEFAULT_MATRIX_AUTO_UPDATE=!0,_a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var va=class extends _a{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ya={type:`move`},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new va,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new va,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new va,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ya)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new va;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sa={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function wa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ti.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ti.workingColorSpace){return this.r=e,this.g=t,this.b=n,ti.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ti.workingColorSpace){if(e=hr(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wa(i,r,e+1/3),this.g=wa(i,r,e),this.b=wa(i,r,e-1/3)}return ti.colorSpaceToWorking(this,r),this}setStyle(e,t=Cn){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=xa[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return ti.workingToColorSpace(Ta.copy(this),e),Math.round(V(Ta.r*255,0,255))*65536+Math.round(V(Ta.g*255,0,255))*256+Math.round(V(Ta.b*255,0,255))}getHexString(e=Cn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ti.workingColorSpace){ti.workingToColorSpace(Ta.copy(this),t);let n=Ta.r,r=Ta.g,i=Ta.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ti.workingColorSpace){return ti.workingToColorSpace(Ta.copy(this),t),e.r=Ta.r,e.g=Ta.g,e.b=Ta.b,e}getStyle(e=Cn){ti.workingToColorSpace(Ta.copy(this),e);let t=Ta.r,n=Ta.g,r=Ta.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sa),this.setHSL(Sa.h+e,Sa.s+t,Sa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sa),e.getHSL(Ca);let n=gr(Sa.h,Ca.h,t),r=gr(Sa.s,Ca.s,t),i=gr(Sa.l,Ca.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ta=new G;G.NAMES=xa;var Ea=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},eo=class extends _a{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ea,this.environmentIntensity=1,this.environmentRotation=new ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},to=new U,no=new U,ro=new U,io=new U,ao=new U,oo=new U,so=new U,co=new U,lo=new U,uo=new U,fo=new fi,po=new fi,mo=new fi,ho=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),to.subVectors(e,t),r.cross(to);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){to.subVectors(r,t),no.subVectors(n,t),ro.subVectors(e,t);let a=to.dot(to),o=to.dot(no),s=to.dot(ro),c=no.dot(no),l=no.dot(ro),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,io)!==null&&io.x>=0&&io.y>=0&&io.x+io.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,io)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,io.x),s.addScaledVector(a,io.y),s.addScaledVector(o,io.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),mo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fo,i.x),a.addScaledVector(po,i.y),a.addScaledVector(mo,i.z),a}static isFrontFacing(e,t,n,r){return to.subVectors(n,t),no.subVectors(e,t),to.cross(no).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return to.subVectors(this.c,this.b),no.subVectors(this.a,this.b),to.cross(no).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ao.subVectors(r,n),oo.subVectors(i,n),co.subVectors(e,n);let s=ao.dot(co),c=oo.dot(co);if(s<=0&&c<=0)return t.copy(n);lo.subVectors(e,r);let l=ao.dot(lo),u=oo.dot(lo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ao,a);uo.subVectors(e,i);let f=ao.dot(uo),p=oo.dot(uo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return so.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(so,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ao,a).addScaledVector(oo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},go=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vo):vo.fromBufferAttribute(r,t),vo.applyMatrix4(e.matrixWorld),this.expandByPoint(vo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vo),vo.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),es.subVectors(this.max,Eo),bo.subVectors(e.a,Eo),xo.subVectors(e.b,Eo),So.subVectors(e.c,Eo),Co.subVectors(xo,bo),wo.subVectors(So,xo),To.subVectors(bo,So);let t=[0,-Co.z,Co.y,0,-wo.z,wo.y,0,-To.z,To.y,Co.z,0,-Co.x,wo.z,0,-wo.x,To.z,0,-To.x,-Co.y,Co.x,0,-wo.y,wo.x,0,-To.y,To.x,0];return!rs(t,bo,xo,So,es)||(t=[1,0,0,0,1,0,0,0,1],!rs(t,bo,xo,So,es))?!1:(ts.crossVectors(Co,wo),t=[ts.x,ts.y,ts.z],rs(t,bo,xo,So,es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_o[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_o[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_o[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_o[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_o[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_o[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_o[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_o[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_o)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_o=[new U,new U,new U,new U,new U,new U,new U,new U],vo=new U,yo=new go,bo=new U,xo=new U,So=new U,Co=new U,wo=new U,To=new U,Eo=new U,es=new U,ts=new U,ns=new U;function rs(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ns.fromArray(e,a);let o=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),s=t.dot(ns),c=n.dot(ns),l=r.dot(ns);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var is=new U,as=new H,os=0,ss=class extends lr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:os++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tr,this.updateRanges=[],this.gpuType=ve,this.version=0,this._normalizationScale=e===void 0?void 0:vr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyMatrix3(e),this.setXY(t,as.x,as.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyMatrix3(e),this.setXYZ(t,is.x,is.y,is.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyMatrix4(e),this.setXYZ(t,is.x,is.y,is.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyNormalMatrix(e),this.setXYZ(t,is.x,is.y,is.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.transformDirection(e),this.setXYZ(t,is.x,is.y,is.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?yr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?br(e,this.array):Math.round(e*t)}},cs=class extends ss{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ls=class extends ss{constructor(e,t,n){super(new Uint32Array(e),t,n)}},us=class extends ss{constructor(e,t,n){super(new Float32Array(e),t,n)}},ds=new go,fs=new U,ps=new U,ms=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ds.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ps.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(ps)),this.expandByPoint(fs.copy(e.center).sub(ps)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hs=0,gs=new _i,_s=new _a,vs=new U,ys=new go,bs=new go,xs=new U,Ss=class e extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hs++}),this.uuid=mr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ls:cs)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gs.makeRotationFromQuaternion(e),this.applyMatrix4(gs),this}rotateX(e){return gs.makeRotationX(e),this.applyMatrix4(gs),this}rotateY(e){return gs.makeRotationY(e),this.applyMatrix4(gs),this}rotateZ(e){return gs.makeRotationZ(e),this.applyMatrix4(gs),this}translate(e,t,n){return gs.makeTranslation(e,t,n),this.applyMatrix4(gs),this}scale(e,t,n){return gs.makeScale(e,t,n),this.applyMatrix4(gs),this}lookAt(e){return _s.lookAt(e),_s.updateMatrix(),this.applyMatrix4(_s.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new us(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ys.setFromBufferAttribute(n),this.morphTargetsRelative?(xs.addVectors(this.boundingBox.min,ys.min),this.boundingBox.expandByPoint(xs),xs.addVectors(this.boundingBox.max,ys.max),this.boundingBox.expandByPoint(xs)):(this.boundingBox.expandByPoint(ys.min),this.boundingBox.expandByPoint(ys.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(ys.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bs.setFromBufferAttribute(n),this.morphTargetsRelative?(xs.addVectors(ys.min,bs.min),ys.expandByPoint(xs),xs.addVectors(ys.max,bs.max),ys.expandByPoint(xs)):(ys.expandByPoint(bs.min),ys.expandByPoint(bs.max))}ys.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xs.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xs));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xs.fromBufferAttribute(a,t),o&&(vs.fromBufferAttribute(e,t),xs.add(vs)),r=Math.max(r,n.distanceToSquared(xs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ss(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ss(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xs.fromBufferAttribute(e,t),xs.normalize(),e.setXYZ(t,xs.x,xs.y,xs.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ss(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=tr,this.updateRanges=[],this.version=0,this.uuid=mr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ws(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ws(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ws(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=mr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ts=new U,Es=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:vr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ts.fromBufferAttribute(this,t),Ts.applyMatrix4(e),this.setXYZ(t,Ts.x,Ts.y,Ts.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ts.fromBufferAttribute(this,t),Ts.applyNormalMatrix(e),this.setXYZ(t,Ts.x,Ts.y,Ts.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ts.fromBufferAttribute(this,t),Ts.transformDirection(e),this.setXYZ(t,Ts.x,Ts.y,Ts.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ar(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ss(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ar(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?yr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?br(e,this.data.array):Math.round(e*t)}},ec=new U,tc=new U,nc=new W,rc=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ec.subVectors(n,t).cross(tc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ec),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nc.getNormalMatrix(e),r=this.coplanarPoint(ec).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ic=0,ac=class extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=mr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},oc=class extends ac{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sc,cc=new U,lc=new U,uc=new U,dc=new H,fc=new H,pc=new _i,mc=new U,hc=new U,gc=new U,_c=new H,vc=new H,yc=new H,bc=class extends _a{constructor(e=new oc){if(super(),this.isSprite=!0,this.type=`Sprite`,sc===void 0){sc=new Ss;let e=new Cs(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);sc.setIndex([0,1,2,0,2,3]),sc.setAttribute(`position`,new Es(e,3,0,!1)),sc.setAttribute(`uv`,new Es(e,2,3,!1))}this.geometry=sc,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),lc.setFromMatrixScale(this.matrixWorld),pc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),uc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lc.multiplyScalar(-uc.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;xc(mc.set(-.5,-.5,0),uc,a,lc,r,i),xc(hc.set(.5,-.5,0),uc,a,lc,r,i),xc(gc.set(.5,.5,0),uc,a,lc,r,i),_c.set(0,0),vc.set(1,0),yc.set(1,1);let o=e.ray.intersectTriangle(mc,hc,gc,!1,cc);if(o===null&&(xc(hc.set(-.5,.5,0),uc,a,lc,r,i),vc.set(0,1),(o=e.ray.intersectTriangle(mc,gc,hc,!1,cc))===null))return;let s=e.ray.origin.distanceTo(cc);s<e.near||s>e.far||t.push({distance:s,point:cc.clone(),uv:ho.getInterpolation(cc,mc,hc,gc,_c,vc,yc,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function xc(e,t,n,r,i,a){dc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?fc.copy(dc):(fc.x=a*dc.x-i*dc.y,fc.y=i*dc.x+a*dc.y),e.copy(t),e.x+=fc.x,e.y+=fc.y,e.applyMatrix4(pc)}var Sc=new U,Cc=new U,wc=new U,Tc=new U,Ec=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sc.copy(this.origin).addScaledVector(this.direction,t),Sc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cc.copy(e).add(t).multiplyScalar(.5),wc.copy(t).sub(e).normalize(),Tc.copy(this.origin).sub(Cc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wc),o=Tc.dot(this.direction),s=-Tc.dot(wc),c=Tc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cc).addScaledVector(wc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Sc.subVectors(e.center,this.origin);let n=Sc.dot(this.direction),r=Sc.dot(Sc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Sc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,N=1/w,re=T-te*D,ie=E-ne*D,ae=O-te*A,oe=k-ne*A,P=j-te*M,F=ee-ne*M,se=P*oe-F*ae,ce=re*F-ie*P,le=ae*ie-oe*re;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=N*(se*D+ce*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},el=class extends ac{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tl=new _i,nl=new Ec,rl=new ms,il=new U,al=new U,ol=new U,sl=new U,cl=new U,ll=new U,ul=new U,dl=new U,K=class extends _a{constructor(e=new Ss,t=new el){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ll.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(cl.fromBufferAttribute(s,e),a?ll.addScaledVector(cl,r):ll.addScaledVector(cl.sub(t),r))}t.add(ll)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(i),nl.copy(e.ray).recast(e.near),rl.containsPoint(nl.origin)===!1&&(nl.intersectSphere(rl,il)===null||nl.origin.distanceToSquared(il)>(e.far-e.near)**2)||(tl.copy(i).invert(),nl.copy(e.ray).applyMatrix4(tl),(n.boundingBox===null||nl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,nl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fl(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,al),e.getVertexPosition(c,ol),e.getVertexPosition(l,sl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;dl.copy(s),dl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(dl);return c<n.near||c>n.far?null:{distance:c,point:dl.clone(),object:e}}(e,t,n,r,al,ol,sl,ul);if(u){let e=new U;ho.getBarycoord(ul,al,ol,sl,e),i&&(u.uv=ho.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=ho.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=ho.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};ho.getNormal(al,ol,sl,t.normal),u.face=t,u.barycoord=e}return u}var pl=class extends di{constructor(e=null,t=1,n=1,r,i,a,o,s,c=F,l=F,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ml=class extends ss{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hl=new _i,gl=new _i,_l=[],vl=new go,yl=new _i,bl=new K,xl=new ms,Sl=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ml(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,yl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new go),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hl),vl.copy(e.boundingBox).applyMatrix4(hl),this.boundingBox.union(vl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hl),xl.copy(e.boundingSphere).applyMatrix4(hl),this.boundingSphere.union(xl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bl.geometry=this.geometry,bl.material=this.material,bl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(n),e.ray.intersectsSphere(xl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,hl),gl.multiplyMatrices(n,hl),bl.matrixWorld=gl,bl.raycast(e,_l);for(let e=0,n=_l.length;e<n;e++){let n=_l[e];n.instanceId=i,n.object=this,t.push(n)}_l.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ml(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pl(new Float32Array(r*this.count),r,this.count,rt,ve));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cl=new ms,wl=new H(.5,.5),Tl=new U,El=class{constructor(e=new rc,t=new rc,n=new rc,r=new rc,i=new rc,a=new rc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cl)}intersectsSprite(e){return Cl.center.set(0,0,0),Cl.radius=.7071067811865476+wl.distanceTo(e.center),Cl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Tl.x=r.normal.x>0?e.max.x:e.min.x,Tl.y=r.normal.y>0?e.max.y:e.min.y,Tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new _i,tu=class e{constructor(){this.coordinateSystem=nr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new El),n[e].setFromProjectionMatrix(eu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new El),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nu=class extends ac{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ru=new U,iu=new U,au=new _i,ou=new Ec,su=new ms,cu=new U,lu=new U,uu=class extends _a{constructor(e=new Ss,t=new nu){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ru.fromBufferAttribute(t,e-1),iu.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ru.distanceTo(iu);e.setAttribute(`lineDistance`,new us(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),su.copy(n.boundingSphere),su.applyMatrix4(r),su.radius+=i,e.ray.intersectsSphere(su)===!1)return;au.copy(r).invert(),ou.copy(e.ray).applyMatrix4(au);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=du(this,e,ou,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=du(this,e,ou,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=du(this,e,ou,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=du(this,e,ou,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function du(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ru.fromBufferAttribute(s,i),iu.fromBufferAttribute(s,a),n.distanceSqToSegment(ru,iu,cu,lu)>r)return;cu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(cu);if(!(c<t.near||c>t.far))return{distance:c,point:lu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var fu=class extends ac{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pu=new _i,mu=new Ec,hu=new ms,gu=new U,_u=class extends _a{constructor(e=new Ss,t=new fu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hu.copy(n.boundingSphere),hu.applyMatrix4(r),hu.radius+=i,e.ray.intersectsSphere(hu)===!1)return;pu.copy(r).invert(),mu.copy(e.ray).applyMatrix4(pu);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);gu.fromBufferAttribute(l,n),vu(gu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)gu.fromBufferAttribute(l,a),vu(gu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vu(e,t,n,r,i,a,o){let s=mu.distanceSqToPoint(e);if(s<n){let n=new U;mu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yu=class extends di{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bu=class extends di{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xu=class extends di{constructor(e,t,n=_e,r,i,a,o=F,s=F,c,l=tt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new si(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Su=class extends xu{constructor(e,t=_e,n=301,r,i,a=F,o=F,s,c=tt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cu=class extends di{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},q=class e extends Ss{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new us(c,3)),this.setAttribute(`normal`,new us(l,3)),this.setAttribute(`uv`,new us(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wu=class e extends Ss{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new us(a,3)),this.setAttribute(`normal`,new us(o,3)),this.setAttribute(`uv`,new us(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tu=class e extends Ss{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new us(u,3)),this.setAttribute(`normal`,new us(d,3)),this.setAttribute(`uv`,new us(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eu=class e extends Tu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ed=class e extends Ss{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new us(i,3)),this.setAttribute(`normal`,new us(i.slice(),3)),this.setAttribute(`uv`,new us(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},td=class e extends ed{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},nd=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new _i;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rd=class extends nd{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},id=class extends rd{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ad(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var od=new U,sd=new U,cd=new ad,ld=new ad,ud=new ad,dd=class extends nd{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(sd.subVectors(n[0],n[1]).add(n[0]),s=sd);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(od.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=od),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),cd.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),ld.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ud.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(cd.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),ld.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ud.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(cd.calc(o),ld.calc(o),ud.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function pd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function md(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var hd=class extends nd{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(md(e,n.x,r.x,i.x,a.x),md(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gd=class extends nd{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(md(e,n.x,r.x,i.x,a.x),md(e,n.y,r.y,i.y,a.y),md(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_d=class extends nd{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vd=class extends nd{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yd=class extends nd{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(pd(e,n.x,r.x,i.x),pd(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bd=class extends nd{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(pd(e,n.x,r.x,i.x),pd(e,n.y,r.y,i.y),pd(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xd=class extends nd{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(fd(a,o.x,s.x,c.x,l.x),fd(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},Sd=Object.freeze({__proto__:null,ArcCurve:id,CatmullRomCurve3:dd,CubicBezierCurve:hd,CubicBezierCurve3:gd,EllipseCurve:rd,LineCurve:_d,LineCurve3:vd,QuadraticBezierCurve:yd,QuadraticBezierCurve3:bd,SplineCurve:xd}),Cd=class extends nd{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Sd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Sd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},wd=class extends Cd{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _d(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new yd(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new hd(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new xd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new rd(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Td=class extends wd{constructor(e){super(e),this.uuid=mr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new wd().fromJSON(n))}return this}};function Ed(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ef(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ef(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ff(o))}i.sort(cf);for(let e=0;e<i.length;e++)n=lf(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return nf(a,o,n,s,c,l,0),o}function ef(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Cf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Cf(i/r|0,e[i],e[i+1],a);return a&&_f(a,a.next)&&(wf(a),a=a.next),a}function tf(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(_f(n,n.next)||gf(n.prev,n,n.next)===0)){if(wf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function nf(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=df(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?af(e,r,i,a):rf(e))t.push(c.i,e.i,l.i),wf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=of(tf(e),t),nf(e,t,n,r,i,a,2)):o===2&&sf(e,t,n,r,i,a):nf(tf(e),t,n,r,i,a,1);break}}}function rf(e){let t=e.prev,n=e.next;if(gf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&mf(r,o,i,s,a,c,p.x,p.y)&&gf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function af(e,t,n,r){let i=e.prev,a=e.next;if(gf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=df(f,p,t,n,r),_=df(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&mf(o,l,s,u,c,d,v.x,v.y)&&gf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&mf(o,l,s,u,c,d,y.x,y.y)&&gf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&mf(o,l,s,u,c,d,v.x,v.y)&&gf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&mf(o,l,s,u,c,d,y.x,y.y)&&gf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function of(e,t){let n=e;do{let r=n.prev,i=n.next.next;!_f(r,i)&&vf(r,n,n.next,i)&&xf(r,i)&&xf(i,r)&&(t.push(r.i,n.i,i.i),wf(n),wf(n.next),n=e=i),n=n.next}while(n!==e);return tf(n)}function sf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&hf(o,e)){let s=Sf(o,e);o=tf(o,o.next),s=tf(s,s.next),nf(o,t,n,r,i,a,0),nf(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function cf(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function lf(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(_f(e,n))return n;do{if(_f(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&pf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);xf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&uf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Sf(n,e);return tf(r,r.next),tf(n,n.next)}function uf(e,t){return gf(e.prev,e,t.prev)<0&&gf(t.next,e,e.next)<0}function df(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ff(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function pf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function mf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&pf(e,t,n,r,i,a,o,s)}function hf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&vf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(xf(e,t)&&xf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(gf(e.prev,e,t.prev)||gf(e,t.prev,t))||_f(e,t)&&gf(e.prev,e,e.next)>0&&gf(t.prev,t,t.next)>0)}function gf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function _f(e,t){return e.x===t.x&&e.y===t.y}function vf(e,t,n,r){let i=bf(gf(e,t,n)),a=bf(gf(e,t,r)),o=bf(gf(n,r,e)),s=bf(gf(n,r,t));return!!(i!==a&&o!==s||i===0&&yf(e,n,t)||a===0&&yf(e,r,t)||o===0&&yf(n,e,r)||s===0&&yf(n,t,r))}function yf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function bf(e){return e>0?1:e<0?-1:0}function xf(e,t){return gf(e.prev,e,e.next)<0?gf(e,t,e.next)>=0&&gf(e,e.prev,t)>=0:gf(e,t,e.prev)<0||gf(e,e.next,t)<0}function Sf(e,t){let n=Tf(e.i,e.x,e.y),r=Tf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Cf(e,t,n,r){let i=Tf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function wf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Tf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Ef=class{static triangulate(e,t,n=2){return Ed(e,t,n)}},ep=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];tp(e),np(n,e);let a=e.length;t.forEach(tp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,np(n,t[e]);let o=Ef.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function tp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function np(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var rp=class e extends Ss{constructor(e=new Td([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new us(r,3)),this.setAttribute(`uv`,new us(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ip:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!ep.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];ep.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=ep.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=ep.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);P(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function P(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Sd[i.type]().fromJSON(i)),new e(r,t.options)}},ip={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}},ap=class e extends Ss{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new us(a,3)),this.setAttribute(`uv`,new us(o,2)),this.setAttribute(`normal`,new us(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},op=class e extends Ss{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new us(p,3)),this.setAttribute(`normal`,new us(m,3)),this.setAttribute(`uv`,new us(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},sp=class e extends Ss{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new us(p,3)),this.setAttribute(`normal`,new us(m,3)),this.setAttribute(`uv`,new us(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function cp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(up(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(up(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function lp(e){let t={};for(let n=0;n<e.length;n++){let r=cp(e[n]);for(let e in r)t[e]=r[e]}return t}function up(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ti.workingColorSpace}var fp={clone:cp,merge:lp},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hp=class extends ac{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cp(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _i().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gp=class extends hp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},J=class extends ac{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_p=class extends ac{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Sn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vp=class extends ac{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sp=class extends xp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yn,endingEnd:yn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case bn:i=e,o=2*t-n;break;case xn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case bn:a=e,s=2*n-t;break;case xn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cp=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wp=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tp=class extends xp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tm(n,t,g,y,r);i[p]=Ep(x,o,_,b,m)}return i}};function Ep(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function em(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ep(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=em(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yp(t,this.TimeBufferType),this.values=yp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yp(e.times,Array),values:yp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bp(e.settings)&&(n.settings={inTangents:yp(e.settings.inTangents,Array),outTangents:yp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hn:t=this.InterpolantFactoryMethodDiscrete;break;case gn:t=this.InterpolantFactoryMethodLinear;break;case _n:t=this.InterpolantFactoryMethodSmooth;break;case vn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hn;case this.InterpolantFactoryMethodLinear:return gn;case this.InterpolantFactoryMethodSmooth:return _n;case this.InterpolantFactoryMethodBezier:return vn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bp(this.settings)&&(rm(this.settings.inTangents,e),rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bp(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_n,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function im(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nm.prototype.ValueTypeName=``,nm.prototype.TimeBufferType=Float32Array,nm.prototype.ValueBufferType=Float32Array,nm.prototype.DefaultInterpolation=gn;var am=class extends nm{constructor(e,t,n){super(e,t,n)}};am.prototype.ValueTypeName=`bool`,am.prototype.ValueBufferType=Array,am.prototype.DefaultInterpolation=hn,am.prototype.InterpolantFactoryMethodLinear=void 0,am.prototype.InterpolantFactoryMethodSmooth=void 0;var om=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};om.prototype.ValueTypeName=`color`;var sm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};sm.prototype.ValueTypeName=`number`;var cm=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Sr.slerpFlat(i,0,a,c-o,a,c,s);return i}},lm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cm(this.times,this.values,this.getValueSize(),e)}};lm.prototype.ValueTypeName=`quaternion`,lm.prototype.InterpolantFactoryMethodSmooth=void 0;var um=class extends nm{constructor(e,t,n){super(e,t,n)}};um.prototype.ValueTypeName=`string`,um.prototype.ValueBufferType=Array,um.prototype.DefaultInterpolation=hn,um.prototype.InterpolantFactoryMethodLinear=void 0,um.prototype.InterpolantFactoryMethodSmooth=void 0;var dm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};dm.prototype.ValueTypeName=`vector`;var fm=class extends _a{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pm=class extends fm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(_a.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mm=new _i,hm=new U,gm=new U,_m=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=fe,this.map=null,this.mapPass=null,this.matrix=new _i,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new El,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new fi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(hm),gm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vm=new U,ym=new Sr,bm=new U,xm=class extends _a{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _i,this.projectionMatrix=new _i,this.projectionMatrixInverse=new _i,this.coordinateSystem=nr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vm,ym,bm),bm.x===1&&bm.y===1&&bm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vm,ym,bm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vm,ym,bm),bm.x===1&&bm.y===1&&bm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vm,ym,bm.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sm=new U,Cm=new H,wm=new H,Tm=class extends xm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sm.x,Sm.y).multiplyScalar(-e/Sm.z),Sm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sm.x,Sm.y).multiplyScalar(-e/Sm.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,wm),t.subVectors(wm,Cm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Em=class extends xm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends _m{constructor(){super(new Em(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},th=class extends fm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_a.DEFAULT_UP),this.updateMatrix(),this.target=new _a,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},nh=-90,rh=1,ih=class extends _a{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tm(nh,rh,e,t);r.layers=this.layers,this.add(r);let i=new Tm(nh,rh,e,t);i.layers=this.layers,this.add(i);let a=new Tm(nh,rh,e,t);a.layers=this.layers,this.add(a);let o=new Tm(nh,rh,e,t);o.layers=this.layers,this.add(o);let s=new Tm(nh,rh,e,t);s.layers=this.layers,this.add(s);let c=new Tm(nh,rh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ah=class extends Tm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},oh=RegExp(`[\\[\\]\\.:\\/]`,`g`),sh=`[^\\[\\]\\.:\\/]`,ch=`((?:WC+[\\/:])*)`.replace(`WC`,sh),lh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sh),uh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sh),dh=RegExp(`^`+ch+`([^\\[\\]:\\/]+)?`+lh+uh+`$`),fh=[`material`,`materials`,`bones`,`map`],ph=class{constructor(e,t,n){let r=n||mh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(oh,``)}static parseTrackName(e){let t=dh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);fh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function hh(e,t,n,r){let i=function(e){switch(e){case fe:case pe:return{byteLength:1,components:1};case he:case me:case ye:return{byteLength:2,components:1};case be:case xe:return{byteLength:2,components:4};case _e:case ge:case ve:return{byteLength:4,components:1};case Ce:case we:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case Te:return e*t;case rt:case it:return e*t/i.components*i.byteLength;case at:case ot:return e*t*2/i.components*i.byteLength;case Ee:return e*t*3/i.components*i.byteLength;case et:case st:return e*t*4/i.components*i.byteLength;case ct:case lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case ut:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ft:case pt:return Math.max(e,16)*Math.max(t,8)/4;case dt:case L:return Math.max(e,8)*Math.max(t,8)/2;case R:case mt:case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ht:case vt:case yt:case bt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case St:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ct:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case wt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Tt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case en:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case an:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case on:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case sn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case cn:case ln:case un:return Math.ceil(e/4)*Math.ceil(t/4)*16;case dn:case fn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case pn:case mn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}mh.Composite=ph,mh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mh.prototype.GetterByBindingType=[mh.prototype._getValue_direct,mh.prototype._getValue_array,mh.prototype._getValue_arrayElement,mh.prototype._getValue_toArray],mh.prototype.SetterByBindingTypeAndVersioning=[[mh.prototype._setValue_direct,mh.prototype._setValue_direct_setNeedsUpdate,mh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mh.prototype._setValue_array,mh.prototype._setValue_array_setNeedsUpdate,mh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mh.prototype._setValue_arrayElement,mh.prototype._setValue_arrayElement_setNeedsUpdate,mh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mh.prototype._setValue_fromArray,mh.prototype._setValue_fromArray_setNeedsUpdate,mh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],ne=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},ne.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function gh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _h(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},vh={basic:{uniforms:lp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:lp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:lp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:lp([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:lp([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new G(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:lp([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:lp([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:lp([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:lp([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:lp([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:lp([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:lp([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:lp([X.lights,X.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};vh.physical={uniforms:lp([vh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var yh={r:0,b:0,g:0},bh=new _i,xh=new W;xh.set(-1,0,0,0,1,0,0,0,1);function Sh(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(yh,dp(e)),n.buffers.color.setClear(yh.r,yh.g,yh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new q(1,1,1),new hp({name:`BackgroundCubeMaterial`,uniforms:cp(vh.backgroundCube.uniforms),vertexShader:vh.backgroundCube.vertexShader,fragmentShader:vh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xh),l.material.toneMapped=ti.getTransfer(i.colorSpace)!==En,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new op(2,2),new hp({name:`BackgroundMaterial`,uniforms:cp(vh.background.uniforms),vertexShader:vh.background.vertexShader,fragmentShader:vh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ti.getTransfer(i.colorSpace)!==En,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Ch(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Th(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Eh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rc,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var eg=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new q(5,5,5),i=new hp({name:`CubemapFromEquirect`,uniforms:cp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=le),new ih(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tg=256,ng=3,rg=20,ig=256,ag=16,og=3,sg=new U,cg=new G,lg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ih(1,10,null),this._boxMesh=new K(new q(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=sg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(cg));let h=new ih(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tg,_r(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?tg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ug(e,!1,!1),n=Math.log2(e)-ng;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ug(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ig}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=dg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ag}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ag);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-og)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ig*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ug(e,t,n){return new eg(e,{minFilter:de,generateMipmaps:t,type:ye,colorSpace:wn,depthBuffer:n})}function dg(e,t,n){return new hp({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fg(){return dg(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pg(){return dg(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new lg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new lg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new eg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&sr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ls:cs)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _g(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function yg(e,t,n){let r=new WeakMap,i=new fi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new hi(h,p,m,u);g.type=ve,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function bg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var xg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sg(e,t,n,r,i,a){let o=new mi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ss;u.setAttribute(`position`,new us([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new us([0,2,0,0,2,0],2));let d=new gp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new Em(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new mi(t,n,{type:ye,depthBuffer:!1,stencilBuffer:!1}),c=new mi(t,n,{type:ye,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xu(t,n),a===!0&&(l.format=nt,l.type=Se)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ti.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Cg=new di,wg=new xu(1,1),Tg=new Su(1),Eg=new hi,e_=new gi,t_=new yu,n_=[],r_=[],i_=new Float32Array(16),a_=new Float32Array(9),o_=new Float32Array(4);function s_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=n_[i];if(a===void 0&&(a=new Float32Array(i),n_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function c_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function l_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function u_(e,t){let n=r_[t];n===void 0&&(n=new Int32Array(t),r_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function d_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2fv(this.addr,t),l_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(c_(n,t))return;e.uniform3fv(this.addr,t),l_(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4fv(this.addr,t),l_(n,t)}}function h_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;o_.set(r),e.uniformMatrix2fv(this.addr,!1,o_),l_(n,r)}}function g_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;a_.set(r),e.uniformMatrix3fv(this.addr,!1,a_),l_(n,r)}}function __(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;i_.set(r),e.uniformMatrix4fv(this.addr,!1,i_),l_(n,r)}}function v_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2iv(this.addr,t),l_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3iv(this.addr,t),l_(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4iv(this.addr,t),l_(n,t)}}function S_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2uiv(this.addr,t),l_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3uiv(this.addr,t),l_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4uiv(this.addr,t),l_(n,t)}}function E_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function e1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg,n.setTexture2D(t||a,i)}function t1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||e_,i)}function n1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_,n.setTextureCube(t||a,i)}function r1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Eg,i)}function i1(e,t){e.uniform1fv(this.addr,t)}function a1(e,t){let n=s_(t,this.size,2);e.uniform2fv(this.addr,n)}function o1(e,t){let n=s_(t,this.size,3);e.uniform3fv(this.addr,n)}function s1(e,t){let n=s_(t,this.size,4);e.uniform4fv(this.addr,n)}function c1(e,t){let n=s_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function l1(e,t){let n=s_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function u1(e,t){let n=s_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function d1(e,t){e.uniform1iv(this.addr,t)}function f1(e,t){e.uniform2iv(this.addr,t)}function p1(e,t){e.uniform3iv(this.addr,t)}function m1(e,t){e.uniform4iv(this.addr,t)}function h1(e,t){e.uniform1uiv(this.addr,t)}function g1(e,t){e.uniform2uiv(this.addr,t)}function _1(e,t){e.uniform3uiv(this.addr,t)}function v1(e,t){e.uniform4uiv(this.addr,t)}function y1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function b1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||e_,a[e])}function x1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function S1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Eg,a[e])}var C1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return h_;case 35675:return g_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return b_;case 35669:case 35673:return x_;case 5125:return S_;case 36294:return C_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return r1}}(t.type)}},w1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return i1;case 35664:return a1;case 35665:return o1;case 35666:return s1;case 35674:return c1;case 35675:return l1;case 35676:return u1;case 5124:case 35670:return d1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return h1;case 36294:return g1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return S1}}(t.type)}},T1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},E1=/(\w+)(\])?(\[|\.)?/g;function e0(e,t){e.seq.push(t),e.map[t.id]=t}function t0(e,t,n){let r=e.name,i=r.length;for(E1.lastIndex=0;;){let a=E1.exec(r),o=E1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e0(n,l===void 0?new C1(s,e,t):new w1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new T1(s),e0(n,e)),n=e}}}var n0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var i0=37297,a0=0,o0=new W;function s0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var c0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},l0=new U;function u0(e){return e!==``}function d0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p0=/^[ \t]*#include +<([\w\d./]+)>/gm;function m0(e){return e.replace(p0,h0)}function h0(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return m0(n)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(e){return e.replace(g0,v0)}function v0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function y0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var b0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},x0={302:`ENVMAP_MODE_REFRACTION`},S0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function C0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return b0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:x0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:S0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(u0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u0).join(`
`)).length>0&&(g+=`
`)):(h=[y0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(u0).join(`
`),g=[y0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=c0[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){ti._getMatrix(o0,ti.workingColorSpace,e);let t=`mat3( ${o0.elements.map(e=>e.toFixed(4))} )`;switch(ti.getTransfer(e)){case Tn:return[t,`LinearTransferOETF`];case En:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ti.getLuminanceCoefficients(l0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${l0.x.toFixed(4)}, ${l0.y.toFixed(4)}, ${l0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(u0).join(`
`)),o=m0(o),o=d0(o,n),o=f0(o,n),s=m0(s),s=d0(s,n),s=f0(s,n),o=_0(o),s=_0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=r0(i,i.VERTEX_SHADER,v),x=r0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=s0(i,b,`vertex`),n=s0(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new n0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,i0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var w0=0,T0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new E0(e),t.set(e,n)),n}},E0=class{constructor(e){this.id=w0++,this.code=e,this.usedTimes=0}};function ev(e,t,n,r,i,a){let o=new ta,s=new T0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,P=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,I=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ti.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?dt.length-1:null,envMapSize:ie?dt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:P,normalMap:F,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:P&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&ti.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&ti.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:I&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(I&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vh[t];n=fp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new C0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function tv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function nv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function iv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||nv),r.length>1&&r.sort(t||rv),i.length>1&&i.sort(t||rv)}}}function av(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new iv,e.set(t,[i])):n>=r.length?(i=new iv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ov(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var sv=0;function cv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function lv(e){let t=new ov,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new _i,o=new _i;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(cv);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=sv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function uv(e){let t=new lv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function dv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new uv(e),t.set(n,[a])):r>=i.length?(a=new uv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],hv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],gv=new _i,_v=new U,vv=new U;function yv(e,t,n){let r=new El,i=new H,a=new H,o=new fi,s=new _p,c=new vp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new hp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:fv,fragmentShader:pv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ss;m.setAttribute(`position`,new ss(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new mi(i.x,i.y,{format:at,type:ye,minFilter:le,magFilter:le,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new xu(i.x,i.y,ve),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=tt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F}else l.isPointLight?(d.map=new eg(i.x),d.map.depthTexture=new Su(i.x,_e)):(d.map=new mi(i.x,i.y),d.map.depthTexture=new xu(i.x,i.y,_e)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=tt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=le,d.map.depthTexture.magFilter=le):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_v.setFromMatrixPosition(l.matrixWorld),e.position.copy(_v),vv.copy(e.position),vv.add(mv[t]),e.up.copy(hv[t]),e.lookAt(vv),e.updateMatrixWorld(),n.makeTranslation(-_v.x,-_v.y,-_v.z),gv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(gv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new mi(i.x,i.y,{format:at,type:ye}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function bv(e,t){let n=new function(){let t=!1,n=new fi,r=null,i=new fi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=cr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new fi().fromArray(ne),ie=new fi().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),P(e.CULL_FACE),le(0);function P(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(P(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?F(e.CULL_FACE):(P(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(P(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:P,disable:F,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?P(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function xv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):rr(`canvas`)}function v(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Tn:ti.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ti.getPrimaries(ti.workingColorSpace),r=o.colorSpace===``?null:ti.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===nt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[ae]:e.REPEAT,[oe]:e.CLAMP_TO_EDGE,[P]:e.MIRRORED_REPEAT},N={[F]:e.NEAREST,[se]:e.NEAREST_MIPMAP_NEAREST,[ce]:e.NEAREST_MIPMAP_LINEAR,[le]:e.LINEAR,[ue]:e.LINEAR_MIPMAP_NEAREST,[de]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,N[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,N[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ti.getPrimaries(ti.workingColorSpace),r=o.colorSpace===``?null:ti.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Se(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===nt,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=hh(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=hh(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Ce(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ti.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Sv(e,t){return{convert:function(n,r=``){let i,a=ti.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Tv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hp({vertexShader:Cv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new op(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ev=class extends lr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Tv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new Tm;T.viewport=new fi;let E=new Tm;E.viewport=new fi;let D=[T,E],O=new ah,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?nt:tt,a=_.stencil?Se:_e);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new mi(d.textureWidth,d.textureHeight,{format:et,type:fe,depthTexture:new xu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new mi(f.framebufferWidth,f.framebufferHeight,{format:et,type:fe,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,N=new gh;N.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Tm,o.layers.enable(n),o.viewport=new fi,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Cu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},ey=new _i,ty=new W;ty.set(-1,0,0,0,1,0,0,0,1);function ny(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ty),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,dp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ry(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ay=null,oy=class{constructor(e={}){let{canvas:t=function(){let e=rr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fe}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([st,ot,it]),g=new Set([fe,_e,he,Se,be,xe]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Cn;let j=0,ee=0,M=null,te=-1,ne=null,N=new fi,re=new fi,ie=null,ae=new G(0),P=0,F=t.width,se=t.height,ce=1,ue=null,pe=null,me=new fi(0,0,F,se),ge=new fi(0,0,F,se),ve=!1,Ce=new El,we=new tu,Te=!1,Ee=!1,et=new _i,tt=new U,nt=new fi,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return M===null?ce:1}let I=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,L,pt,R,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),I===null){let t=`webgl2`;if((I=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),B(`WebGLRenderer: `+e.message),e}function on(){dt=new hg(I),dt.init(),nn=new Sv(I,dt),ft=new Th(I,dt,e,nn),L=new bv(I,dt),ft.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),pt=new vg(I),R=new tv,mt=new xv(I,dt,L,R,ft,nn,pt),ht=new mg(T),gt=new _h(I),rn=new Ch(I,gt),_t=new gg(I,gt,pt,rn),vt=new bg(I,_t,gt,rn,pt),Et=new yg(I,ft,mt),Ct=new Eh(R),yt=new ev(T,ht,dt,ft,rn,Ct),bt=new ny(T,R),xt=new av,St=new dv(dt),Tt=new Sh(T,ht,L,vt,p,s),wt=new yv(T,vt,ft),an=new ry(I,pt,ft,L),en=new wh(I,dt,pt),tn=new _g(I,dt,pt),pt.programs=yt.programs,T.capabilities=ft,T.extensions=dt,T.properties=R,T.renderLists=xt,T.shadowMap=wt,T.state=L,T.info=pt}m!==1009&&(w=new Sg(m,t.width,t.height,o,r,i));let sn=new Ev(T,I);function cn(e){e.preventDefault(),ar(`WebGLRenderer: Context Lost.`),E=!0}function ln(){ar(`WebGLRenderer: Context Restored.`),E=!1;let e=pt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),pt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function un(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial&&yt.releaseShaderCache(e))})(e),R.remove(e)}(t)}function fn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Te===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=sn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(F,se,!1))},this.getSize=function(e){return e.set(F,se)},this.setSize=function(e,n,r=!0){sn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),L.viewport(N.copy(me).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),L.scissor(re.copy(ge).multiplyScalar(lt()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){L.setScissorTest(ve=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),Tt.dispose(),xt.dispose(),St.dispose(),mt.dispose(),R.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),rn.dispose(),an.dispose(),yt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,mn),sn.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=rt),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ti.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(Te===!0&&(Ee===!0||e!==ne)){let t=e===ne&&r.id===te;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):wn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,tt.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,mt),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,mt),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,mt),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,mt)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,mt),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,mt),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,mt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Et.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(ay===null&&(ay=new pl(iy,16,16,at,ye),ay.name=`DFG_LUT`,ay.minFilter=le,ay.magFilter=le,ay.wrapS=oe,ay.wrapT=oe,ay.generateMipmaps=!1,ay.needsUpdate=!0),ay)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&bt.refreshFogUniforms(j,a),bt.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}n0.upload(I,Tn(v),j,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n0.upload(I,Tn(v),j,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=gt.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*lt()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=St.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Ee=this.localClippingEnabled,(Te=Ct.init(this.clippingPlanes,Ee))===!0&&Ct.setGlobalState(this.clippingPlanes,t),D!==null&&wt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new gh;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=vt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,nt.z,s,t)}}else a.visible&&b.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Te===!0&&Ct.setGlobalState(T.clippingPlanes,n),r&&L.viewport(N.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new mi(1,1,{generateMipmaps:!0,type:e?ye:fe,minFilter:de,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ti.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(P=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ct&&Tt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Te===!0&&Ct.setGlobalState(T.clippingPlanes,r),bn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,P),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=rt);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=yt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,sn.setAnimationLoop(e),e===null?gn.stop():gn.start()},sn.addEventListener(`sessionstart`,mn),sn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=St.get(e,C.length),x.init(t),x.state.textureUnits=mt.getTextureUnits(),C.push(x),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,nr,t.reversedDepth),Ee=this.localClippingEnabled,Te=Ct.init(this.clippingPlanes,Ee),b=xt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,T.sortObjects)}_n(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,pe),(ct=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Ct.beginShadows();let i=x.state.shadowsArray;if(wt.render(i,e,t),Te===!0&&Ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);ct&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(b,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),ct&&Tt.render(e),vn(b,e,t)}M!==null&&ee===0&&(mt.updateMultisampleRenderTarget(M),mt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rn.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],mt.setTextureUnits(x.state.textureUnits),Te===!0&&Ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,L.viewport(N),L.scissor(re),L.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else N.copy(me).multiplyScalar(ce).floor(),re.copy(ge).multiplyScalar(ce).floor(),ie=ve;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(N),L.scissor(re),L.setScissorTest(ie),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{let e=M===null?null:R.get(M).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=er(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,nn.convert(l),nn.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=M===null?null:R.get(M).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ti._getDrawingBufferColorSpace(e),t.unpackColorSpace=ti._getUnpackColorSpace()}},sy=new URL(`fuma-256-DAfnRia4.webp`,import.meta.url).href,cy=null,ly=null,uy=null,dy=null,fy=null,py=null,my=null,hy=null,gy=null,_y=new Map,vy=new Map;function yy(){return gy?Promise.resolve(gy):new Promise(e=>{let t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{gy=t,_y.has(`fuma`)&&(Cy(_y.get(`fuma`).image,`fuma`),_y.get(`fuma`).needsUpdate=!0),e(t)},t.onerror=()=>e(null),t.src=sy})}function by(){return sy}function xy(){if(cy)return cy;let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,2,64,64,62);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.28,`rgba(255,235,180,0.85)`),n.addColorStop(.6,`rgba(255,140,40,0.32)`),n.addColorStop(1,`rgba(255,80,10,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),cy=new bu(e),cy.needsUpdate=!0,cy}function Sy(){if(ly)return ly;let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);for(let[e,n,r,i]of[[64,64,56,.9],[48,56,36,.55],[80,58,34,.55],[62,78,36,.5]]){let a=t.createRadialGradient(e,n,4,e,n,r);a.addColorStop(0,`rgba(255,255,255,${i})`),a.addColorStop(.5,`rgba(230,225,220,${i*.55})`),a.addColorStop(1,`rgba(200,200,200,0)`),t.fillStyle=a,t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fill()}return ly=new bu(e),ly.needsUpdate=!0,ly}function Cy(e,t){let n=e.getContext(`2d`),r=e.width,i=e.height;if(n.clearRect(0,0,r,i),t!==`none`){if(t===`fuma`)gy?n.drawImage(gy,8,8,r-16,i-16):(n.strokeStyle=`#e8b948`,n.lineWidth=6,n.beginPath(),n.arc(r/2,i/2,r*.4,.3,Math.PI*2-.3),n.stroke(),n.fillStyle=`#f2c85b`,n.font=`bold 68px Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`F`,r/2,i/2+4));else{if(n.save(),n.translate(r/2,i/2),n.fillStyle=`#f2e4c9`,n.strokeStyle=`#1b130e`,n.lineWidth=4,t===`skull`)n.beginPath(),n.arc(0,-8,36,Math.PI*.85,Math.PI*2.15),n.lineTo(24,34),n.lineTo(-24,34),n.closePath(),n.fill(),n.stroke(),n.fillStyle=`#1a110b`,n.beginPath(),n.arc(-13,-6,9,0,Math.PI*2),n.arc(13,-6,9,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(0,6),n.lineTo(-6,17),n.lineTo(6,17),n.closePath(),n.fill();else if(t===`bolt`)n.fillStyle=`#f5b335`,n.beginPath(),n.moveTo(10,-48),n.lineTo(-28,6),n.lineTo(-2,6),n.lineTo(-14,48),n.lineTo(30,-8),n.lineTo(4,-8),n.closePath(),n.fill(),n.stroke();else if(t===`wrench`)n.strokeStyle=`#f0a23b`,n.lineWidth=12,n.lineCap=`round`,n.beginPath(),n.moveTo(-34,-34),n.lineTo(34,34),n.moveTo(34,-34),n.lineTo(-34,34),n.stroke(),n.fillStyle=`#f2e4c9`,n.beginPath(),n.arc(0,0,14,0,Math.PI*2),n.fill();else if(t===`sunfang`){n.fillStyle=`#e86a24`,n.beginPath();for(let e=0;e<12;e++){let t=e/12*Math.PI*2,r=e%2==0?48:24;e===0?n.moveTo(Math.cos(t)*r,Math.sin(t)*r):n.lineTo(Math.cos(t)*r,Math.sin(t)*r)}n.closePath(),n.fill(),n.stroke()}n.restore()}}}var wy={free_skyways:{id:`free_skyways`,name:`Free Skyways`,color:`#68d698`},buzzard_gang:{id:`buzzard_gang`,name:`Buzzard Gang`,color:`#e07a32`},salt_reavers:{id:`salt_reavers`,name:`Salt Reavers`,color:`#4ea8d6`},chrome_warlords:{id:`chrome_warlords`,name:`Chrome Warlords`,color:`#d4dce6`},scrap_barons:{id:`scrap_barons`,name:`Scrap Barons`,color:`#c95224`},oil_cult:{id:`oil_cult`,name:`Oil Cult`,color:`#d448ff`}},Ty={red_mesa:`buzzard_gang`,salt_flats:`salt_reavers`,sunken_skyline:`chrome_warlords`,cinder_canyons:`buzzard_gang`,dune_sea:`salt_reavers`,rusted_interstate:`scrap_barons`,airliner_boneyard:`scrap_barons`,oil_fields:`oil_cult`,scrap_yards:`scrap_barons`,chrome_citadel:`chrome_warlords`,buzzard_roost:`buzzard_gang`},Ey=[{id:`vex`,callsign:`Vex the Chrome`,title:`Warlord of the Chrome Citadel`,gangId:`chrome_warlords`,homeRegion:`chrome_citadel`,meshStyle:`viper`,signaturePartId:`eng_vex_chrome_v8`,hp:260,speed:192,tactics:`boom_and_zoom`,paint:{id:`ace_vex`,primary:`#d2dae2`,secondary:`#222529`,accent:`#ff3b24`,metalness:.9,roughness:.2},taunt:`You wear the Fuma laurel, scrap-pilot? Let us see if gold burns hotter than chrome!`,defeatLine:`No... my afterburners! Take the wreck if you dare — I will be back!`},{id:`ashfang`,callsign:`Sable "Ashfang" Korr`,title:`Buzzard Gang Pack Leader`,gangId:`buzzard_gang`,homeRegion:`buzzard_roost`,meshStyle:`gunship`,signaturePartId:`gun_ashfang_35mm`,hp:290,speed:158,tactics:`head_on`,paint:{id:`ace_ashfang`,primary:`#8e241b`,secondary:`#1c1816`,accent:`#e8d5b7`,metalness:.45,roughness:.62},taunt:`Head-on pass, scavenger! My 35mm shredders eat tin wings for breakfast!`,defeatLine:`Gah! Wings shredded... setting down in the dust...`},{id:`riptide`,callsign:`Riptide Mako`,title:`Salt Reaver Interceptor Ace`,gangId:`salt_reavers`,homeRegion:`salt_flats`,meshStyle:`phantom`,signaturePartId:`spc_riptide_harpoon`,hp:225,speed:205,tactics:`scissors`,paint:{id:`ace_riptide`,primary:`#1f6c75`,secondary:`#172026`,accent:`#f2b844`,metalness:.62,roughness:.36},taunt:`Too slow on the salt, drifter! Try keeping up with a Phantom!`,defeatLine:`Tch — hooked my own tail! Nice flying, outlaw...`},{id:`ironjaw`,callsign:`Ironjaw Brek`,title:`Scrap Baron Heavy Bruiser`,gangId:`scrap_barons`,homeRegion:`scrap_yards`,meshStyle:`buzzard`,signaturePartId:`arm_ironjaw_titan`,hp:340,speed:146,tactics:`bruiser`,paint:{id:`ace_ironjaw`,primary:`#33363b`,secondary:`#1a1817`,accent:`#e05824`,metalness:.68,roughness:.5},taunt:`Shoot all day! My Titan Cage shrugs off pea-shooters!`,defeatLine:`Impossible... you cracked the Titan Cage!`},{id:`sunscorch`,callsign:`Mara "Sun-Scorch"`,title:`Oil Cult Night Hunter`,gangId:`oil_cult`,homeRegion:`oil_fields`,meshStyle:`viper`,signaturePartId:`hdp_sunscorch_pods`,hp:245,speed:185,tactics:`stalker`,paint:{id:`ace_sunscorch`,primary:`#c26b1e`,secondary:`#261812`,accent:`#ffcf48`,metalness:.58,roughness:.44},taunt:`In the dark and the smoke, the Oil Cult sees everything!`,defeatLine:`My thermal pods... going dark...`}];function e2(e){return Ey.find(t=>t.id===e)||null}var t2=[{id:`red_mesa_outpost`,name:`Red Mesa Outpost`,stripName:`Red Mesa Airfield`,regionId:`red_mesa`,x:0,z:0,desc:`Your home crew airstrip. Fair prices on fuel, ammo, and repairs.`,prices:{fuel:.55,ammo:.08,repair:1,partBuy:1,partSell:1},stockTemplates:[`eng_twin_turbo`,`gun_rotary_ripper`,`spc_rocket_pods`,`ger_tundra_tires`]},{id:`salt_spire_depot`,name:`Salt Spire Depot`,stripName:`Salt Flat Strip`,regionId:`salt_flats`,x:-17500,z:500,desc:`Speed-freak trading post on the flats. Cheap ordnance and top pay for cargo runs.`,prices:{fuel:.65,ammo:.06,repair:.95,partBuy:.95,partSell:1.15},stockTemplates:[`hdp_twin_racks`,`spc_sky_harpoon`,`ful_drop_tanks`,`eng_afterburner_core`]},{id:`interstate_pitstop`,name:`Interstate Pitstop`,stripName:`Highway Overpass`,regionId:`rusted_interstate`,x:4500,z:-18e3,desc:`Fortified truck-stop welded onto a collapsed overpass. Cheap hull & subsystem repairs.`,prices:{fuel:.6,ammo:.08,repair:.65,partBuy:1.05,partSell:1.05},stockTemplates:[`arm_riveted_steel`,`arm_spiked_cage`,`ger_hydraulic_skids`,`spc_rocket_pods`]},{id:`boneyard_market`,name:`Boneyard Market`,stripName:`Boneyard Tarmac`,regionId:`airliner_boneyard`,x:24500,z:-16500,desc:`Wasteland parts bazaar inside a gutted 747 hull. Best deals on rare parts and salvage!`,prices:{fuel:.72,ammo:.09,repair:.9,partBuy:.82,partSell:1.25},stockTemplates:[`eng_nitro_v8`,`gun_quad_flak`,`hdp_heavy_cradle`,`spc_hellfire_swarm`]},{id:`oilfield_refinery`,name:`Blackcrude Refinery`,stripName:`Oilfield Pad`,regionId:`oil_fields`,x:-14500,z:16500,desc:`Smoky guzzoline refinery run by wildcat drillers. Half-price fuel and high-risk bounties.`,prices:{fuel:.3,ammo:.1,repair:1.1,partBuy:1,partSell:1.1},stockTemplates:[`ful_drop_tanks`,`ful_self_sealing`,`eng_afterburner_core`,`spc_sky_harpoon`]}];function n2(e,t,n=750){let r=null,i=n;for(let n of t2){let a=Math.hypot(e-n.x,t-n.z);a<i&&(i=a,r=n)}return r}function r2(e,t){let n=e?.gangControl?.[t]??50;return n<30?{gang:wy.free_skyways,control:n,isFree:!0}:{gang:wy[Ty[t]||`buzzard_gang`]||wy.buzzard_gang,control:n,isFree:!1}}function i2(e,t,n){e.gangControl||(e.gangControl={});let r=e.gangControl[t]??50,i=Math.max(0,Math.min(100,Math.round(r+n)));return e.gangControl[t]=i,{prev:r,next:i,liberated:r>=30&&i<30,owner:r2(e,t)}}var a2=12e4,o2=a2/2,s2=2e3,c2={near:{chunkRadius:4,fogNear:2200,fogFar:12500,cameraFar:14500,skyRadius:11500,haze:0},medium:{chunkRadius:6,fogNear:6e3,fogFar:32e3,cameraFar:6e4,skyRadius:52e3,haze:.55},far:{chunkRadius:9,fogNear:9e3,fogFar:54e3,cameraFar:17e4,skyRadius:15e4,haze:.72},extreme:{chunkRadius:12,fogNear:12e3,fogFar:82e3,cameraFar:23e4,skyRadius:205e3,haze:.8}},l2=[`near`,`medium`,`far`,`extreme`],u2={sandstorm:.34,storm:.42,haze:.68,clear:1},d2=11500,f2=70;function p2(e,t=`high`){return l2.includes(e)?e:t===`low`?`medium`:`far`}var m2=[{id:`red_mesa`,name:`Red Mesa Airfield`,x:0,z:0,radius:3200,color:`#d69648`,kind:`base`},{id:`salt_flats`,name:`Great Salt Flats`,x:14500,z:-3500,radius:13e3,color:`#dfd6be`,kind:`salt`},{id:`ruined_city`,name:`Sunken Skyline`,x:0,z:-14e3,radius:4600,color:`#786e65`,kind:`city`},{id:`cinder_canyons`,name:`Cinder Mesas & Canyons`,x:-16e3,z:-5e3,radius:14e3,color:`#a84724`,kind:`canyon`},{id:`dune_sea`,name:`Scorched Dune Sea`,x:2e3,z:18e3,radius:16e3,color:`#d88240`,kind:`dunes`},{id:`highway_net`,name:`Rusted Interstate`,x:4500,z:-8500,radius:3500,color:`#6b625b`,kind:`highway`},{id:`boneyard`,name:`Airliner Boneyard`,x:24e3,z:-18e3,radius:6200,color:`#c4ab86`,kind:`boneyard`},{id:`oil_fields`,name:`Blackcrude Oil Fields`,x:-14e3,z:16e3,radius:8e3,color:`#4b433b`,kind:`oil`},{id:`scrap_yards`,name:`Ironjaw Scrap Yards`,x:18e3,z:14e3,radius:6800,color:`#8c5a36`,kind:`scrap`},{id:`chrome_citadel`,name:`Chrome Citadel`,x:-24e3,z:-24e3,radius:5200,color:`#9c3624`,kind:`fortress`},{id:`buzzard_roost`,name:`Buzzard Roost`,x:28e3,z:2e3,radius:4600,color:`#b84c28`,kind:`fortress`}],h2=[{id:`red_mesa`,name:`Red Mesa Airfield`,x:0,z:0,halfW:40,halfLen:380,paved:!0},{id:`highway_north`,name:`Interstate Strip`,x:4500,z:-18e3,halfW:36,halfLen:360,paved:!0},{id:`canyon_strip`,name:`Cinder Canyon Strip`,x:-15e3,z:-4e3,halfW:34,halfLen:320,paved:!1},{id:`boneyard_strip`,name:`Boneyard Dirt Strip`,x:24e3,z:-16500,halfW:36,halfLen:340,paved:!1},{id:`refinery_strip`,name:`Blackcrude Strip`,x:-14e3,z:15e3,halfW:34,halfLen:320,paved:!1},{id:`scrapyard_strip`,name:`Ironjaw Strip`,x:18e3,z:13e3,halfW:34,halfLen:320,paved:!1}];function g2(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function _2(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=(n^n>>>13)*0x4bf19f61)^n>>>16)>>>0)/0xffffffff}function v2(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=_2(n,r),l=_2(n+1,r),u=_2(n,r+1),d=_2(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function y2(e,t){return v2(e,t)*.55+v2(e*2.07+13.4,t*2.03-7.1)*.28+v2(e*4.19-5.2,t*4.11+19.3)*.17}function b2(e,t){let n=1-Math.abs(v2(e,t)*2-1),r=1-Math.abs(v2(e*2.15+4.7,t*2.11-9.3)*2-1);return n*n*.68+r*r*.32}function x2(e,t){let n=m2[0],r=1/0;for(let i of m2){let a=Math.hypot(e-i.x,t-i.z);a<=i.radius&&a/i.radius<r&&(r=a/i.radius,n=i)}if(r<1/0)return n;let i=1/0;for(let r of m2){let a=Math.hypot(e-r.x,t-r.z);a<i&&(i=a,n=r)}return n}function Z(e,t){let n=y2(e*38e-5,t*38e-5),r=b2(e*55e-5+3.1,t*55e-5-1.7),i=Math.sin(e*.0014+t*6e-4+n*2.4)*14,a=14+n*34+r*22+i,o=1-g2(1e4,18e3,Math.hypot(e-2e3,t-18e3));if(o>.01){let r=(.5+.5*Math.sin(e*.0012+t*.0021+n*3))**1.6*44;a+=o*r}let s=1-g2(9500,16500,Math.hypot(e+16e3,t+5e3));if(s>.01){let n=y2(e*32e-5-4.2,t*32e-5+2.8),r=g2(.42,.5,n)*85,i=g2(.62,.7,n)*95,o=-15e3+Math.sin(t*45e-5)*900,c=1-g2(260,620,Math.abs(e-o));a+=s*(r+i)*(1-c*.92)}let c=b2(e*22e-5+11,t*22e-5-8);c>.58&&(a+=g2(.58,.72,c)*115);let l=Math.hypot(e,t);l>48e3&&(a+=g2(48e3,58500,l)*340);let u=1-g2(9e3,14500,Math.hypot((e-11e3)*.85,(t+4e3)*1.05));a*=1-u*.97;let d=Math.abs(t)<38e3?1-g2(70,190,Math.abs(e-4500)):0,f=Math.abs(e)<38e3?1-g2(70,190,Math.abs(t+5e3)):0;a*=1-Math.max(d,f)*.94;let p=1-g2(1800,3200,Math.hypot(e,t+14e3));a*=1-p*.93;let m=1-g2(2600,4800,Math.hypot(e-24e3,t+18e3));a*=1-m*.88;let h=1-g2(2800,5200,Math.hypot(e+14e3,t-16e3));a*=1-h*.82;let g=1-g2(2400,4600,Math.hypot(e-18e3,t-14e3));a*=1-g*.82;for(let n of h2){let r=Math.abs(e-n.x),i=Math.abs(t-n.z);if(r<n.halfW+320&&i<n.halfLen+360){let e=g2(n.halfW+100,n.halfW+300,r),t=g2(n.halfLen+80,n.halfLen+320,i);a*=Math.max(e,t)}}return Math.max(0,a)}function S2(e,t){let n=(Z(e+16,t)-Z(e-16,t))/32,r=(Z(e,t+16)-Z(e,t-16))/32;return Math.hypot(n,r)}function C2(e,t){for(let n of h2)if(Math.abs(e-n.x)<=n.halfW+8&&Math.abs(t-n.z)<=n.halfLen+10)return!0;return!1}function w2(e,t){return S2(e,t)<.24}function T2(e,t){let n=Math.max(-58e3,Math.min(58e3,e)),r=Math.max(-58e3,Math.min(58e3,t));if(w2(n,r))return{x:n,z:r,y:Z(n,r)};for(let e=80;e<=900;e+=100)for(let t=0;t<12;t++){let i=t/12*Math.PI*2,a=n+Math.cos(i)*e,o=r+Math.sin(i)*e;if(w2(a,o))return{x:a,z:o,y:Z(a,o)}}return{x:n,z:r,y:Z(n,r)}}function E2(e,t,n,r){let i=S2(e,n),a=Math.abs(n)<38e3&&Math.abs(e-4500)<62,o=Math.abs(e)<38e3&&Math.abs(n+5e3)<62;if(a||o){r.set(`#3d3834`);return}let s=1-g2(8200,13800,Math.hypot((e-11e3)*.85,(n+4e3)*1.05)),c=1-g2(1600,3400,Math.hypot(e,n+14e3)),l=1-g2(2800,6200,Math.hypot(e+14e3,n-16e3)),u=1-g2(9500,16500,Math.hypot(e+16e3,n+5e3)),d=.78,f=.45,p=.22;if(t>95?(d=.56,f=.24,p=.13):t>52?(d=.68,f=.33,p=.17):t<8&&(d=.76,f=.52,p=.3),i>.22){let e=Math.min(1,(i-.22)*2.2);d=d*(1-e)+.42*e,f=f*(1-e)+.19*e,p=p*(1-e)+.11*e}u>.01&&(d=d*(1-u*.45)+.62*u*.45,f=f*(1-u*.45)+.23*u*.45,p=p*(1-u*.45)+.12*u*.45),s>.01&&t<14&&(d=d*(1-s)+.86*s,f=f*(1-s)+.82*s,p=p*(1-s)+.72*s),c>.01&&(d=d*(1-c*.8)+.36*c*.8,f=f*(1-c*.8)+.32*c*.8,p=p*(1-c*.8)+.29*c*.8),l>.01&&(d=d*(1-l*.75)+.25*l*.75,f=f*(1-l*.75)+.21*l*.75,p=p*(1-l*.75)+.18*l*.75);let m=(_2(Math.floor(e*.01),Math.floor(n*.01))-.5)*.06;r.setRGB(Math.max(0,Math.min(1,d+m)),Math.max(0,Math.min(1,f+m*.8)),Math.max(0,Math.min(1,p+m*.6)))}function e4(e,t){let n=(Math.imul(e,73856093)^Math.imul(t,19349663)^0x5f3759df)>>>0;return n===0&&(n=1234567),()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296}function t4(e,t=`clear`,n={x:0,z:0},r=`auto`,i=`far`,a=`day`){let o=new va;e.add(o);let s=t||`clear`,c=a||`day`,l=s===`storm`||s===`sandstorm`,u=l?0xb55a28:t===`haze`?0xc8743c:0xd6884c;e.background=new G(u);let d=p2(i,r===`auto`?`high`:r),f=c2[d],p=u2[t]??1;e.fog=new Ea(u,f.fogNear*p,f.fogFar*p);let m=document.createElement(`canvas`);m.width=256,m.height=256;let h=m.getContext(`2d`),g=h.createLinearGradient(0,0,0,256);l?(g.addColorStop(0,`#162c34`),g.addColorStop(.3,`#4c4638`),g.addColorStop(.52,`#b85a26`),g.addColorStop(.75,`#98401a`),g.addColorStop(1,`#542410`)):(g.addColorStop(0,`#122f40`),g.addColorStop(.24,`#24586a`),g.addColorStop(.44,`#886c52`),g.addColorStop(.54,`#e08e4e`),g.addColorStop(.72,`#c8723a`),g.addColorStop(1,`#6c381a`)),h.fillStyle=g,h.fillRect(0,0,256,256);let _=8821,v=()=>((_=_*16807%0x7fffffff)-1)/0x7ffffffe;for(let e=0;e<42;e++){let e=v()*256,t=48+v()*78,n=26+v()*68,r=4+v()*10,i=h.createRadialGradient(e,t,1,e,t,n);i.addColorStop(0,l?`rgba(210,120,62,0.28)`:`rgba(255,218,175,0.22)`),i.addColorStop(1,`rgba(255,200,150,0)`),h.save(),h.translate(e,t),h.scale(1,r/n),h.fillStyle=i,h.beginPath(),h.arc(0,0,n,0,Math.PI*2),h.fill(),h.restore()}function y(e,t){let n=function(e,t){let n=e===`sandstorm`,r=e===`storm`;return t===`night`?{fog:n?3876376:r?1448744:922660,stops:n?[`#090d16`,`#1e1b22`,`#4a2e1a`,`#3a2212`,`#1a100a`]:[`#050812`,`#0a1226`,`#152038`,`#1b2438`,`#0c101a`],sunOpacity:.08,starsOpacity:n?.25:.92,hemi:3689848,hemiGround:1314840,hemiInt:.55,sunCol:9087208,sunInt:.55}:t===`dusk`||t===`dawn`?{fog:n?0xb55d28:0xa64e32,stops:[`#101830`,`#3d2a4a`,`#a84732`,`#d97638`,`#522214`],sunOpacity:.85,starsOpacity:.38,hemi:0xf09d6e,hemiGround:3480340,hemiInt:.78,sunCol:0xff9a52,sunInt:1.25}:{fog:n?0xc27132:r?0xb55a28:e===`haze`?0xc8743c:0xd6884c,stops:n?[`#4a3420`,`#8c5a2c`,`#c77a38`,`#b06128`,`#683616`]:r?[`#162c34`,`#4c4638`,`#b85a26`,`#98401a`,`#542410`]:[`#122f40`,`#24586a`,`#886c52`,`#e08e4e`,`#6c381a`],sunOpacity:n?.35:.95,starsOpacity:0,hemi:0xffd4a3,hemiGround:4860440,hemiInt:.95,sunCol:0xffe0b2,sunInt:1.65}}(e,t),r=h.createLinearGradient(0,0,0,256);r.addColorStop(0,n.stops[0]),r.addColorStop(.26,n.stops[1]),r.addColorStop(.5,n.stops[2]),r.addColorStop(.74,n.stops[3]),r.addColorStop(1,n.stops[4]),h.fillStyle=r,h.fillRect(0,0,256,256);let i=8821,a=()=>((i=i*16807%0x7fffffff)-1)/0x7ffffffe;for(let n=0;n<36;n++){let n=a()*256,r=48+a()*78,i=26+a()*64,o=4+a()*10,s=h.createRadialGradient(n,r,1,n,r,i);s.addColorStop(0,t===`night`?`rgba(90,110,160,0.16)`:e===`sandstorm`?`rgba(225,135,62,0.34)`:`rgba(255,218,175,0.22)`),s.addColorStop(1,`rgba(255,200,150,0)`),h.save(),h.translate(n,r),h.scale(1,o/i),h.fillStyle=s,h.beginPath(),h.arc(0,0,i,0,Math.PI*2),h.fill(),h.restore()}return n}let b=y(s,c===`cycle`?`day`:c),x=new bu(m),S=new K(new sp(d2,36,22),new el({map:x,side:1,fog:!1,depthWrite:!1}));o.add(S);let C=new bc(new oc({map:function(){if(dy)return dy;let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=t.createRadialGradient(128,128,8,128,128,126);return n.addColorStop(0,`rgba(255,252,235,1)`),n.addColorStop(.2,`rgba(255,235,175,0.92)`),n.addColorStop(.45,`rgba(255,172,78,0.42)`),n.addColorStop(.75,`rgba(235,115,45,0.12)`),n.addColorStop(1,`rgba(220,90,30,0)`),t.fillStyle=n,t.fillRect(0,0,256,256),dy=new bu(e),dy.needsUpdate=!0,dy}(),transparent:!0,fog:!1,depthWrite:!1,blending:2}));C.scale.set(2200,2200,1),o.add(C);let w=new Ss,T=new Float32Array(1260);for(let e=0;e<420;e++){let t=Math.random()*Math.PI*2,n=Math.random()*Math.PI*.44,r=d2*.92;T[e*3]=Math.cos(t)*Math.sin(n)*r,T[e*3+1]=Math.cos(n)*r,T[e*3+2]=Math.sin(t)*Math.sin(n)*r}w.setAttribute(`position`,new ss(T,3));let E=new fu({color:0xe8f0ff,size:46,sizeAttenuation:!0,transparent:!0,opacity:b.starsOpacity,fog:!1,depthWrite:!1}),D=new _u(w,E);o.add(D);let O=xy(),k=new va,A=new oc({map:O,color:0xffb848,transparent:!0,opacity:c===`night`?.95:.45,blending:2,depthWrite:!1});for(let e of h2){let t=Z(e.x,e.z)+3.2;for(let n=-3;n<=3;n++)for(let r of[-38,38]){let i=new bc(A);i.position.set(e.x+r,t,e.z+n*110),i.scale.set(16,16,1),k.add(i)}}o.add(k);let j=new va,ee=new oc({map:function(){if(hy)return hy;let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`);for(let[e,n,r,i,a]of[[128,64,96,42,.42],[88,68,62,30,.35],[168,66,66,32,.35],[126,52,54,28,.3]]){t.save(),t.translate(e,n),t.scale(1,i/r);let o=t.createRadialGradient(0,0,4,0,0,r);o.addColorStop(0,`rgba(255,222,185,${a})`),o.addColorStop(.6,`rgba(225,155,102,${a*.45})`),o.addColorStop(1,`rgba(200,120,70,0)`),t.fillStyle=o,t.beginPath(),t.arc(0,0,r,0,Math.PI*2),t.fill(),t.restore()}return hy=new bu(e),hy.needsUpdate=!0,hy}(),transparent:!0,opacity:l?.55:.34,depthWrite:!1});for(let e=0;e<18;e++){let t=e/18*Math.PI*2+v()*.3,n=2400+v()*4800,r=new bc(ee);r.position.set(Math.cos(t)*n,680+v()*450,Math.sin(t)*n);let i=900+v()*1100;r.scale.set(i,i*.42,1),j.add(r)}o.add(j);let M=new J({vertexColors:!0,map:function(){if(fy)return fy;let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#d4cab8`,t.fillRect(0,0,512,512);for(let e=0;e<512;e+=8){let n=204+Math.round(Math.sin(e*.14)*14);t.fillStyle=`rgba(${n}, ${n-8}, ${n-20}, 0.28)`,t.beginPath(),t.moveTo(0,e);for(let n=0;n<=512;n+=32)t.lineTo(n,e+Math.sin(n*.03+e*.05)*4);t.lineTo(512,e+8),t.lineTo(0,e+8),t.closePath(),t.fill()}let n=1337,r=()=>((n=n*16807%0x7fffffff)-1)/0x7ffffffe;for(let e=0;e<4800;e++){let e=r()*512,n=r()*512,i=.8+r()*2.8;t.fillStyle=r()>.45?`rgba(82,56,36,${.09+r()*.16})`:`rgba(255,244,224,${.08+r()*.14})`,t.fillRect(e,n,i,i)}t.strokeStyle=`rgba(72,48,30,0.22)`,t.lineWidth=1.2;for(let e=0;e<42;e++){let e=r()*512,n=r()*512;t.beginPath(),t.moveTo(e,n);for(let i=0;i<5;i++)e+=(r()-.5)*48,n+=(r()-.5)*48,t.lineTo(e,n);t.stroke()}let i=new bu(e);return i.wrapS=ae,i.wrapT=ae,i.repeat.set(6,6),i.needsUpdate=!0,fy=i}(),bumpMap:function(){if(py)return py;let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#808080`,t.fillRect(0,0,256,256);for(let e=0;e<256;e+=4){let n=128+Math.round(Math.sin(e*.28)*32);t.fillStyle=`rgb(${n},${n},${n})`,t.fillRect(0,e,256,3)}let n=4242,r=()=>((n=n*16807%0x7fffffff)-1)/0x7ffffffe;for(let e=0;e<2e3;e++){let e=r()>.5?180:76;t.fillStyle=`rgba(${e},${e},${e},0.45)`,t.fillRect(r()*256,r()*256,1+r()*3,1+r()*3)}let i=new bu(e);return i.wrapS=ae,i.wrapT=ae,i.repeat.set(6,6),i.needsUpdate=!0,py=i}(),bumpScale:1.8,roughness:.93,metalness:.04}),te={uHazeColor:{value:new G(u).lerp(new G(0xf3c79a),.28)},uHazeNear:{value:5e3},uHazeFar:{value:4e4},uHazeStrength:{value:f.haze}};M.onBeforeCompile=e=>{Object.assign(e.uniforms,te),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vHazeDist;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vHazeDist = length(mvPosition.xyz);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHazeDist;
uniform vec3 uHazeColor;
uniform float uHazeNear;
uniform float uHazeFar;
uniform float uHazeStrength;`).replace(`#include <fog_fragment>`,`
        float hazeT = smoothstep(uHazeNear, uHazeFar, vHazeDist) * uHazeStrength;
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uHazeColor, hazeT);
        #include <fog_fragment>`)},M.customProgramCacheKey=()=>`rs-terrain-haze-v120`;let ne=new J({vertexColors:!0,roughness:.95,metalness:.02});ne.onBeforeCompile=M.onBeforeCompile,ne.customProgramCacheKey=M.customProgramCacheKey;let N={rockGeo:new td(1,1),rockMat:new J({color:8079147,roughness:.95,metalness:.05}),treeGeo:new Eu(.45,5.5,5),treeMat:new J({color:3877922,roughness:.96}),carGeo:new q(2.4,1.35,5),carMat:new J({color:6962214,roughness:.86,metalness:.42}),shackGeo:new q(6.5,4.2,5.4),shackMat:new J({color:7296319,roughness:.9,metalness:.25}),pylonGeo:new Tu(.35,1.5,24,4),pylonMat:new J({color:4997691,roughness:.78,metalness:.55}),cityMat:new J({map:function(){if(my)return my;let e=document.createElement(`canvas`);e.width=256,e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#5f5348`,t.fillRect(0,0,256,512);let n=7711,r=()=>((n=n*16807%0x7fffffff)-1)/0x7ffffffe;for(let e=0;e<220;e++){let e=r()*256,n=r()*512;t.fillStyle=r()>.5?`rgba(40,32,26,${.1+r()*.22})`:`rgba(135,72,38,${.08+r()*.16})`,t.fillRect(e,n,4+r()*14,16+r()*50)}for(let e=0;e<512;e+=32){t.fillStyle=`#473e36`,t.fillRect(0,e,256,5),t.fillStyle=`rgba(210,185,155,0.12)`,t.fillRect(0,e+5,256,2);for(let n=12;n<244;n+=28){let i=r()>.3;t.fillStyle=i?`#171412`:`#2c3438`,t.fillRect(n,e+9,18,17),i?r()>.7&&(t.fillStyle=`rgba(18,14,12,0.45)`,t.fillRect(n-2,e+2,22,8)):(t.fillStyle=`rgba(180,150,115,0.22)`,t.fillRect(n+2,e+11,6,13))}}let i=new bu(e);return i.wrapS=ae,i.wrapT=ae,i.needsUpdate=!0,my=i}(),color:0xc8bba8,roughness:.88,metalness:.12}),rebarMat:new J({color:4994344,roughness:.82,metalness:.65}),concreteMat:new J({color:6050378,roughness:.92}),rustMetalMat:new J({color:7093542,roughness:.76,metalness:.52}),darkMetalMat:new J({color:2893604,roughness:.82,metalness:.48}),airlinerMat:new J({color:0xc7bea9,roughness:.72,metalness:.35}),stripeMat:new el({color:0xe8c47a}),asphaltMat:new J({color:2828326,roughness:.92}),dirtStripMat:new J({color:8872512,roughness:.96}),beaconTex:xy()},re=new va;o.add(re);for(let e of h2){let t=new va;t.position.set(e.x,0,e.z);let n=new K(new op(e.halfW*2,e.halfLen*2),e.paved?N.asphaltMat:N.dirtStripMat);n.rotation.x=-Math.PI/2,n.position.y=.28,n.receiveShadow=!0,t.add(n);for(let n=-e.halfLen+32;n<=e.halfLen-32;n+=44){let e=new K(new op(2.2,20),N.stripeMat);e.rotation.x=-Math.PI/2,e.position.set(0,.36,n),t.add(e)}for(let n of[-e.halfLen,0,e.halfLen])for(let r of[-e.halfW-4,e.halfW+4]){let i=new bc(new oc({map:N.beaconTex,color:n===-e.halfLen?5635976:0xffaa33,transparent:!0,opacity:.85,blending:2,depthWrite:!1}));i.position.set(r,3.2,n),i.scale.set(11,11,1),t.add(i)}let r=e.id===`red_mesa`?2:1;for(let n=0;n<r;n++){let r=n===0?-90:70,i=new K(new Tu(20,20,56,12,1,!1,0,Math.PI),N.rustMetalMat);i.rotation.z=Math.PI/2,i.rotation.y=Math.PI/2,i.position.set(-e.halfW-38,0,r),i.castShadow=!0,t.add(i)}for(let n=0;n<(e.id===`red_mesa`?3:2);n++){let r=new K(new Tu(9,9,18,12),N.concreteMat);r.position.set(e.halfW+32,9,-60+n*30),t.add(r)}if(e.id===`red_mesa`){let n=new K(new Tu(.8,3.2,46,6),N.darkMetalMat);n.position.set(-e.halfW-44,23,-170);let r=new bc(new oc({map:N.beaconTex,color:0xff3b22,transparent:!0,blending:2,depthWrite:!1}));r.position.set(-e.halfW-44,47,-170),r.scale.set(12,12,1),t.add(n,r)}re.add(t)}let ie=new va;o.add(ie);let oe=new Map,P=new _a,F=new G,se=r===`low`?.45:r===`med`?.72:1,ce=0,le=0,ue={cx:0,cz:0};function de(e,t,n){let r=new va,i=[],a=e*s2,o=t*s2,s=n===0?32:n===1?16:n===2?8:4,c=new op(s2,s2,s,s);c.rotateX(-Math.PI/2);let l=c.attributes.position,u=new Float32Array(l.count*3);for(let e=0;e<l.count;e++){let t=l.getX(e),n=l.getZ(e),r=a+t,i=o+n,s=Z(r,i);l.setY(e,s),E2(r,s,i,F),u[e*3]=F.r,u[e*3+1]=F.g,u[e*3+2]=F.b}c.setAttribute(`color`,new ss(u,3)),c.computeVertexNormals(),i.push(c);let d=new K(c,M);d.position.set(a,0,o),d.receiveShadow=n===0,r.add(d);{let e=s+1;s2/s;let t=[],n=[],c=[],d=r=>{let i=t.length/3;for(let i=0;i<e;i++){let e=r(i),a=l.getX(e),o=l.getY(e),s=l.getZ(e);t.push(a,o-.6,s,a,o-170,s),n.push(u[e*3],u[e*3+1],u[e*3+2]),n.push(u[e*3]*.8,u[e*3+1]*.8,u[e*3+2]*.8)}for(let t=0;t<e-1;t++){let e=i+t*2,n=e+1,r=e+2,a=e+3;c.push(e,n,r,r,n,a,e,r,n,r,a,n)}};d(e=>e),d(t=>(e-1)*e+t),d(t=>t*e),d(t=>t*e+(e-1));let f=new Ss;f.setAttribute(`position`,new us(t,3)),f.setAttribute(`color`,new us(n,3)),f.setIndex(c),f.computeVertexNormals(),i.push(f);let p=new K(f,ne);p.position.set(a,0,o),r.add(p)}let f=e4(e,t);if(n<=1){if(Math.hypot(a,o+14e3)<3400){let e=n===0?14:9;for(let t=0;t<e;t++){let e=a+(f()-.5)*1840,t=o+(f()-.5)*1840;if(Math.hypot(e,t+14e3)>2600||Math.abs(e)<120)continue;let s=Z(e,t),c=34+f()*44,l=34+f()*44,u=65+f()*210,d=new va;d.position.set(e,s,t),d.rotation.y=(f()-.5)*.25,f()>.78&&(d.rotation.z=(f()-.5)*.14);let p=new q(c,u,l);i.push(p);let m=new K(p,N.cityMat);if(m.position.y=u/2,m.castShadow=n===0,d.add(m),f()>.35){let e=c*(.55+f()*.25),t=18+f()*42,n=new q(e,t,l*.65);i.push(n);let r=new K(n,N.cityMat);r.position.set((f()-.5)*c*.22,u+t*.45,(f()-.5)*l*.2),r.rotation.z=(f()-.5)*.22,d.add(r)}let h=3+Math.floor(f()*3);for(let e=0;e<h;e++){let e=12+f()*26,t=new K(N.pylonGeo,N.rebarMat);t.scale.set(.35,e/24,.35),t.position.set((f()-.5)*c*.7,u+e*.4,(f()-.5)*l*.7),t.rotation.z=(f()-.5)*.35,d.add(t)}let g=new K(N.rockGeo,N.concreteMat);g.scale.set(c*.52,8+f()*10,l*.52),g.position.set((f()-.5)*12,3,(f()-.5)*12),d.add(g),r.add(d)}}if(Math.abs(a-4500)<=1200&&Math.abs(o)<36e3)for(let e=o-700;e<=o+700;e+=700){let t=Z(4500,e),n=new va;n.position.set(4500,t,e);let i=new K(N.shackGeo,N.concreteMat);i.scale.set(1.2,7,2),i.position.set(-54,14,0);let a=i.clone();a.position.set(54,14,0);let o=new K(N.shackGeo,N.concreteMat);o.scale.set(18.5,1.3,2.2),o.position.set(0,29,0),n.add(i,a,o),r.add(n)}if(Math.hypot(a+14e3,o-16e3)<6200)for(let e=0;e<6;e++){let e=a+(f()-.5)*1780,t=o+(f()-.5)*1780;if(C2(e,t))continue;let n=Z(e,t),i=new K(N.pylonGeo,N.darkMetalMat);if(i.scale.set(3.2,2.8+f()*1.4,3.2),i.position.set(e,n+34,t),r.add(i),f()>.45){let i=new bc(new oc({map:N.beaconTex,color:0xff6a1a,transparent:!0,opacity:.85,blending:2,depthWrite:!1}));i.position.set(e,n+70,t),i.scale.set(28,28,1),r.add(i)}}if(Math.hypot(a-24e3,o+18e3)<5200)for(let e=0;e<4;e++){let e=a+(f()-.5)*1740,t=o+(f()-.5)*1740;if(C2(e,t))continue;let n=Z(e,t),s=new va;s.position.set(e,n+4,t),s.rotation.set((f()-.5)*.14,f()*Math.PI*2,(f()-.5)*.2);let c=new Tu(5.5,5.2,68,10);c.rotateX(Math.PI/2),i.push(c);let l=new K(c,N.airlinerMat),u=new q(58,1.8,12);i.push(u);let d=new K(u,N.rustMetalMat);d.position.set(4,-1,-4);let p=new q(1.6,18,12);i.push(p);let m=new K(p,N.rustMetalMat);m.position.set(0,10,26),s.add(l,d,m),r.add(s)}for(let e of[[-24e3,-24e3],[28e3,2e3],[18e3,14e3]])if(Math.hypot(a-e[0],o-e[1])<2600)for(let e=0;e<6;e++){let e=a+(f()-.5)*1760,t=o+(f()-.5)*1760;if(C2(e,t))continue;let n=Z(e,t),i=new K(N.shackGeo,N.rustMetalMat);i.scale.set(2.4+f()*2,4.5+f()*5,2.4+f()*2),i.position.set(e,n+10,t),i.rotation.y=f()*Math.PI,r.add(i)}}if(n===0&&se>0){let e=Math.round(34*se),t=Math.round(14*se),n=Math.round(10*se),i=Math.round(6*se),s=Math.round(6*se),c=(e,t,n,i)=>{if(n<=0)return;let s=new Sl(e,t,n),c=0;for(let e=0;e<n;e++){let e=a+(f()-.5)*1940,t=o+(f()-.5)*1940;if(C2(e,t))continue;let n=Z(e,t);i(P,e,n,t,f),P.updateMatrix(),s.setMatrixAt(c++,P.matrix)}s.count=c,s.instanceMatrix.needsUpdate=!0,c>0&&r.add(s)};c(N.rockGeo,N.rockMat,e,(e,t,n,r,i)=>{let a=2.5+i()*9.5;e.position.set(t,n+a*.35,r),e.rotation.set(i()*3,i()*6,i()*3),e.scale.set(a*(.8+i()*.6),a*(.5+i()*.5),a*(.8+i()*.6))}),c(N.treeGeo,N.treeMat,t,(e,t,n,r,i)=>{let a=1.2+i()*2.2;e.position.set(t,n+a*2.2,r),e.rotation.set((i()-.5)*.35,i()*6.28,(i()-.5)*.35),e.scale.set(a,a,a)}),c(N.carGeo,N.carMat,n,(e,t,n,r,i)=>{let a=1+i()*.7;e.position.set(t,n+.65*a,r),e.rotation.set((i()-.5)*.2,i()*6.28,(i()-.5)*.25),e.scale.set(a,a,a)}),c(N.shackGeo,N.shackMat,i,(e,t,n,r,i)=>{let a=i()>.55;e.position.set(t,n+(a?6:2.2),r),e.rotation.set(0,i()*6.28,(i()-.5)*.12),e.scale.set(a?1.8:1+i()*.6,a?2.4:1+i()*.5,a?.18:1+i()*.6)}),c(N.pylonGeo,N.pylonMat,s,(e,t,n,r,i)=>{e.position.set(t,n+12,r),e.rotation.set((i()-.5)*.15,i()*3.14,(i()-.5)*.15),e.scale.set(1.2,1.2+i()*.5,1.2)})}return ie.add(r),ce++,{cx:e,cz:t,lod:n,group:r,disposableGeos:i}}function fe(e){let t=oe.get(e);if(t){ie.remove(t.group);for(let e of t.disposableGeos)e.dispose();oe.delete(e),le++}}let pe=null,me=new va;o.add(me);let he=[],ge=n.x||0,_e=n.z||0,ve=f.cameraFar;function ye(){let t=p;e.fog.near=f.fogNear*t,e.fog.far=f.fogFar*t,te.uHazeNear.value=f.fogNear*t*.55,te.uHazeFar.value=f.fogFar*t*.8,te.uHazeStrength.value=f.haze;let n=f.skyRadius/d2;S.scale.setScalar(n),ve=f.cameraFar,be(ge,_e,1e3)}function be(e,t,n=4){let r=Math.round(e/s2),i=Math.round(t/s2);ue={cx:r,cz:i},ge=e,_e=t;let a=f.chunkRadius;for(let[e,t]of oe)Math.max(Math.abs(t.cx-r),Math.abs(t.cz-i))>a+1&&fe(e);let o=[];for(let e=-a;e<=a;e++)for(let t=-a;t<=a;t++){let n=r+t,a=i+e;if(Math.abs(n*2e3)>6e4||Math.abs(a*2e3)>6e4)continue;let s=Math.max(Math.abs(t),Math.abs(e)),c=s<=1?0:s===2?1:s<=4?2:3,l=`${n},${a}`,u=oe.get(l);u&&u.lod===c||o.push({cx:n,cz:a,key:l,desiredLod:c,dist:s})}o.sort((e,t)=>e.dist-t.dist);let s=0,c=typeof performance<`u`?performance.now():0;for(let e of o){if(s>=n||n<1e3&&s>=1&&performance.now()-c>5)break;oe.has(e.key)&&fe(e.key),oe.set(e.key,de(e.cx,e.cz,e.desiredLod)),s++}}(function(){let e=new op(126e3,126e3,220,220);e.rotateX(-Math.PI/2);let t=e.attributes.position,n=new Float32Array(t.count*3),r=e.attributes.uv;for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getZ(e),a=Z(r,i);t.setY(e,a-f2),E2(r,a,i,F),n[e*3]=F.r,n[e*3+1]=F.g,n[e*3+2]=F.b}let i=126e3/s2;for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)*i,r.getY(e)*i);e.setAttribute(`color`,new ss(n,3)),e.computeVertexNormals(),pe=new K(e,M),pe.position.y=0,pe.matrixAutoUpdate=!1,pe.updateMatrix(),o.add(pe)})(),function(){let e=new q(1,1,1),t=new J({color:9273718,roughness:.95,metalness:.05,flatShading:!0}),n=new J({color:6961704,roughness:.9,metalness:.2,flatShading:!0}),r=(e,t,n)=>{let r=new va;n(r),me.add(r),he.push({x:e,z:t,obj:r})};r(0,-14e3,n=>{let r=e4(7,-7),i=new Sl(e,t,70),a=0;for(let e=0;e<70;e++){let e=(r()-.5)*5e3,t=-14e3+(r()-.5)*5e3;if(Math.hypot(e,t+14e3)>2600||Math.abs(e)<120)continue;let n=70+r()*220,o=36+r()*44;P.position.set(e,Z(e,t)+n/2-4,t),P.rotation.set(0,(r()-.5)*.25,0),P.scale.set(o,n,o),P.updateMatrix(),i.setMatrixAt(a++,P.matrix)}i.count=a,P.rotation.set(0,0,0),P.scale.set(1,1,1),n.add(i)});for(let[i,a,o,s]of[[-24e3,-24e3,26,n],[28e3,2e3,22,n],[18e3,14e3,20,t]])r(i,a,t=>{let n=e4(Math.round(i/1e3),Math.round(a/1e3)),r=new Sl(e,s,o);for(let e=0;e<o;e++){let t=i+(n()-.5)*2600,o=a+(n()-.5)*2600,s=22+n()*48,c=18+n()*26;P.position.set(t,Z(t,o)+s/2-3,o),P.rotation.set(0,n()*Math.PI,0),P.scale.set(c,s,c),P.updateMatrix(),r.setMatrixAt(e,P.matrix)}P.rotation.set(0,0,0),P.scale.set(1,1,1),t.add(r)});r(-14e3,16e3,e=>{let t=e4(-14,16),r=new Sl(N.pylonGeo,n,24);for(let e=0;e<24;e++){let n=-14e3+(t()-.5)*7e3,i=16e3+(t()-.5)*7e3;P.position.set(n,Z(n,i)+34,i),P.rotation.set(0,0,0),P.scale.set(3.2,3.2,3.2),P.updateMatrix(),r.setMatrixAt(e,P.matrix)}P.scale.set(1,1,1),e.add(r)})}(),be(n.x||0,n.z||0,49),ye();let xe=null;{let e=new Ss,t=new Float32Array(780);for(let e=0;e<260;e++)t[e*3]=(Math.random()-.5)*520,t[e*3+1]=Math.random()*190,t[e*3+2]=(Math.random()-.5)*520;e.setAttribute(`position`,new ss(t,3)),xe=new _u(e,new fu({size:7,map:xy(),color:0xe38a46,transparent:!0,opacity:.45,depthWrite:!1})),xe.visible=l,o.add(xe)}return{group:o,skyMesh:S,sunSprite:C,stormParticles:xe,get weather(){return s},get timeOfDay(){return c},get turbulence(){return s===`sandstorm`?.78:s===`storm`?.35:0},get instrumentJam(){return s===`sandstorm`?.65:s===`storm`?.22:0},setEnvironment({weather:t,timeOfDay:n,sunLight:r,hemiLight:i}={}){t&&(s=t),n&&(c=n);let a=c===`cycle`?`dusk`:c,o=y(s,a);x.needsUpdate=!0,e.background=new G(o.fog);let l=u2[s]??1;return e.fog.color.setHex(o.fog),e.fog.near=f.fogNear*l,e.fog.far=f.fogFar*l,C.material.opacity=o.sunOpacity,E.opacity=o.starsOpacity,A.opacity=a===`night`?.95:a===`dusk`||a===`dawn`?.72:.4,xe&&(xe.visible=s===`sandstorm`||s===`storm`,xe.material.color.setHex(s===`sandstorm`?0xe89448:0xc87a42)),r&&(r.color.setHex(o.sunCol),r.intensity=o.sunInt),i&&(i.color.setHex(o.hemi),i.groundColor.setHex(o.hemiGround),i.intensity=o.hemiInt),{weather:s,timeOfDay:c}},setQuality(e){se=e===`low`?.45:e===`med`?.72:1},getStreamingStats(){return{activeChunks:oe.size,currentChunk:{...ue},totalChunksBuilt:ce,totalChunksEvicted:le,worldSize:a2,regionCount:m2.length,stripCount:h2.length,renderDistance:d,chunkRadius:f.chunkRadius,loadedExtentM:(f.chunkRadius+.5)*s2,pendingChunks:function(){let e=ue.cx,t=ue.cz,n=f.chunkRadius,r=0;for(let i=-n;i<=n;i++)for(let a=-n;a<=n;a++){let n=e+a,o=t+i;if(Math.abs(n*2e3)>6e4||Math.abs(o*2e3)>6e4)continue;let s=Math.max(Math.abs(a),Math.abs(i)),c=s<=1?0:s===2?1:s<=4?2:3,l=oe.get(`${n},${o}`);l&&l.lod===c||r++}return r}(),lodHistogram:function(){let e=[0,0,0,0];for(let t of oe.values())e[t.lod]=(e[t.lod]||0)+1;return e}(),baseTerrain:!!pe,silhouetteSites:he.length}},getRenderDistanceInfo(){return{renderDistance:d,chunkRadius:f.chunkRadius,loadedExtentM:(f.chunkRadius+.5)*s2,fogNear:e.fog.near,fogFar:e.fog.far,fogType:e.fog.isFogExp2?`exp2`:`linear`,cameraFar:ve,skyRadius:f.skyRadius,visibleRadiusM:e.fog.far}},setRenderDistance(e,t=`high`){let n=p2(e,t);return d=n,f=c2[n],ye(),n},update(e,t){S.position.copy(e),D.position.copy(e),C.position.set(e.x+3600,e.y+1900,e.z-5400),j.position.set(e.x,0,e.z),j.rotation.y+=t*.004,xe&&(xe.position.set(e.x,Math.max(0,e.y-60),e.z),xe.rotation.y+=t*.12),be(e.x,e.z,4),function(){for(let e of he){let t=Math.hypot(e.x-ge,e.z-_e);e.obj.visible=t>5200}}()}}}function n4(e,t,n,r,i){let a=new Td;a.moveTo(0,-t*.45),a.lineTo(e,-n*.45+r),a.lineTo(e,n*.55+r),a.lineTo(0,t*.55),a.closePath();let o=new rp(a,{depth:i,bevelEnabled:!0,bevelThickness:i*.35,bevelSize:.08,bevelSegments:2});return o.rotateX(Math.PI/2),o.translate(0,i*.5,0),o}function r4(e,t,n,r,i){let a=new Td;a.moveTo(0,0),a.lineTo(t,0),a.lineTo(n+r,e),a.lineTo(r,e),a.closePath();let o=new rp(a,{depth:i,bevelEnabled:!0,bevelThickness:i*.3,bevelSize:.05,bevelSegments:1});return o.rotateY(-Math.PI/2),o.translate(i*.5,0,-t*.5),o}function i4(e,t=12){let n=new ap(e.map(([e,t])=>new H(Math.max(.01,t),e)),t);return n.rotateX(Math.PI/2),n}function a4(e,t,n,r,i,a,o,s){let c=new va;c.position.set(t,n,r);let l=new K(new Eu(i*.22,i*.45,10),s);l.rotation.x=-Math.PI/2,c.add(l);for(let e=0;e<3;e++){let t=new K(new q(i*.14,i,.06),o);t.position.y=i*.48;let n=new va;n.rotation.z=e/3*Math.PI*2,n.add(t),c.add(n)}e.add(c),a.push(c)}function o4(e,t,n,r,i,a){let o=new va;o.position.set(t,n,r);let s=new K(new Tu(.11,.11,2.3,8),i);s.rotation.x=Math.PI/2;let c=new K(new Eu(.11,.42,8),a);c.rotation.x=-Math.PI/2,c.position.z=-1.35;let l=new K(new q(.42,.04,.4),a);l.position.z=.85;let u=new K(new q(.04,.42,.4),a);u.position.z=.85,o.add(s,c,l,u),e.add(o)}function s4({style:e=null,meshStyle:t=`sparrow`,paintId:n=`scorched_ochre`,sigilId:r=`fuma`,isEnemy:i=!1,enemyTier:a=`raider`,armorTier:o=0,partVisuals:s=null,customPaint:c=null}={}){t=e||t;let l=new va,u=c||function(e){return ee.find(t=>t.id===e)||ee[0]}(n);i&&!c&&(u=a===`ace`?{id:`enemy_ace`,primary:`#c8d0d8`,secondary:`#26282c`,accent:`#ff3b24`,metalness:.85,roughness:.24}:a===`elite`?{id:`enemy_elite`,primary:`#442620`,secondary:`#1c1816`,accent:`#f05a28`,metalness:.5,roughness:.58}:{id:`enemy_raider`,primary:`#783420`,secondary:`#29201a`,accent:`#d97828`,metalness:.35,roughness:.78});let d=new J({map:function(e){let t=`${e.id}_${e.primary}_${e.accent}`;if(vy.has(t))return vy.get(t);let n=document.createElement(`canvas`);n.width=256,n.height=256;let r=n.getContext(`2d`);r.fillStyle=e.primary,r.fillRect(0,0,256,256);let i=t.split(``).reduce((e,t)=>e+t.charCodeAt(0)*31,99),a=()=>((i=i*16807%0x7fffffff)-1)/0x7ffffffe;for(let e=0;e<420;e++)r.fillStyle=a()>.5?`rgba(255,235,205,${.03+a()*.06})`:`rgba(25,18,12,${.04+a()*.1})`,r.fillRect(a()*256,a()*256,8+a()*34,3+a()*10);for(let e=0;e<48;e++)r.fillStyle=a()>.4?`rgba(130,52,18,0.22)`:`rgba(22,18,15,0.25)`,r.fillRect(a()*256,a()*256,2+a()*5,16+a()*44);r.strokeStyle=`rgba(20,15,12,0.42)`,r.lineWidth=1.5;for(let e=32;e<256;e+=64)r.beginPath(),r.moveTo(0,e),r.lineTo(256,e),r.stroke(),r.beginPath(),r.moveTo(e,0),r.lineTo(e,256),r.stroke();r.strokeStyle=`rgba(255,230,200,0.16)`,r.lineWidth=1;for(let e=33.5;e<256;e+=64)r.beginPath(),r.moveTo(0,e),r.lineTo(256,e),r.stroke();r.fillStyle=`rgba(28,22,18,0.5)`;for(let e=32;e<256;e+=64)for(let t=8;t<256;t+=12)r.fillRect(t,e-4,2,2),r.fillRect(t,e+3,2,2);r.fillStyle=e.accent,r.globalAlpha=.72,r.fillRect(0,114,256,16),r.globalAlpha=1;let o=new bu(n);return o.wrapS=ae,o.wrapT=ae,o.needsUpdate=!0,vy.set(t,o),o}(u),metalness:u.metalness,roughness:u.roughness}),f=new J({color:u.secondary,metalness:.45,roughness:.65}),p=new J({color:u.accent,metalness:.4,roughness:.52}),m=new J({color:5130306,metalness:.65,roughness:.48}),h=new J({color:i?3872786:2508882,emissive:i?2230276:728870,metalness:.92,roughness:.1}),g=new J({color:1578774,roughness:.92}),_=xy(),v=[],y=[];if(t===`buzzard`){let e=new K(i4([[-6.8,.25],[-5.9,1.05],[-3.8,1.38],[1.2,1.32],[4.5,.92],[6.6,.45],[7,.15]],12),d);e.scale.set(1.08,.92,1),e.castShadow=!0,l.add(e);let t=new K(new sp(1.05,12,8,0,Math.PI*2,0,Math.PI*.55),h);t.scale.set(.95,.72,1.9),t.position.set(0,.85,-2.5),l.add(t);let n=new K(n4(7.6,3.2,1.8,1.1,.34),d);n.position.set(.8,.1,-.4),n.castShadow=!0;let r=n.clone();r.scale.x=-1,l.add(n,r);for(let e of[-3.4,3.4]){let t=new K(i4([[-2.4,.45],[-1.8,.72],[.8,.68],[2.1,.42]],10),f);t.position.set(e,-.15,-.9),l.add(t),a4(l,e,-.15,-3.35,1.45,v,f,p);let n=new bc(new oc({map:_,color:0xff8c2b,transparent:!0,opacity:.75,blending:2,depthWrite:!1}));n.position.set(e,-.15,1.6),n.scale.set(1.7,1.7,1),l.add(n),y.push(n),o4(l,e*1.48,-.45,.1,m,p)}let i=new K(n4(3.6,1.6,1,.5,.18),f);i.position.set(.2,.35,5.4);let a=i.clone();a.scale.x=-1,l.add(i,a);let o=r4(2.5,1.9,1,.75,.18);for(let e of[-3.1,3.1]){let t=new K(o,p);t.position.set(e,.35,5.8),l.add(t)}for(let e of[-.65,.65]){let t=new K(new Tu(.09,.11,2.8,8),m);t.rotation.x=Math.PI/2,t.position.set(e,-.75,-5.8),l.add(t)}}else if(t===`viper`){let e=new K(i4([[-8.2,.06],[-6.8,.45],[-4.4,.86],[-1.5,1.05],[2.2,1.02],[5.4,.88],[6.4,.72]],14),d);e.scale.set(1.15,.72,1),e.castShadow=!0,l.add(e);let t=new K(new sp(.76,14,10,0,Math.PI*2,0,Math.PI*.55),h);t.scale.set(.88,.68,2.45),t.position.set(0,.55,-2.5),l.add(t);for(let e of[-1.2,1.2]){let t=new K(new q(.72,.68,3.4),f);t.position.set(e,-.05,-1.1),l.add(t)}let n=new K(n4(6.4,4.1,1.15,2.85,.2),d);n.position.set(.9,-.08,-.8),n.castShadow=!0;let r=n.clone();r.scale.x=-1,l.add(n,r);for(let e of[-7.3,7.3]){let t=new K(new Tu(.08,.08,2.1,6),p);t.rotation.x=Math.PI/2,t.position.set(e,-.04,2),l.add(t)}for(let e of[-3.6,3.6])o4(l,e,-.4,.8,m,p);let i=new K(n4(2.8,1.7,.6,1.2,.14),f);i.position.set(.75,.02,4.5);let a=i.clone();a.scale.x=-1,l.add(i,a);let o=r4(2.3,2.1,.7,1.35,.14);for(let e of[-.95,.95]){let t=new K(o,p);t.position.set(e,.3,4.7),t.rotation.z=e>0?-.24:.24,l.add(t)}for(let e of[-.58,.58]){let t=new K(new Tu(.38,.48,1.1,10),m);t.rotation.x=Math.PI/2,t.position.set(e,-.04,6.4),l.add(t);let n=new bc(new oc({map:_,color:0xffaa38,transparent:!0,opacity:.92,blending:2,depthWrite:!1}));n.position.set(e,-.04,7.35),n.scale.set(2.1,2.1,1),l.add(n),y.push(n)}}else if(t===`hauler`){let e=new K(i4([[-7.4,.35],[-6.2,1.35],[-3.2,1.68],[2.4,1.62],[5.4,1.1],[7.4,.52],[7.9,.18]],12),d);e.scale.set(1.22,1.02,1),e.castShadow=!0,l.add(e);let t=new K(new q(2.1,.95,2.5),h);t.position.set(0,1.25,-3.5),l.add(t);let n=new K(new q(2.4,.9,6.2),f);n.position.set(0,-1.15,-.3),l.add(n);let r=new K(n4(9.2,3.6,2.2,.9,.38),d);r.position.set(1.1,.45,-.6),r.castShadow=!0;let i=r.clone();i.scale.x=-1,l.add(r,i);for(let e of[-4.2,4.2]){let t=new K(i4([[-2.6,.52],[-1.9,.85],[1,.78],[2.3,.48]],10),f);t.position.set(e,.1,-1.2),l.add(t),a4(l,e,.1,-3.85,1.65,v,f,p);let n=new bc(new oc({map:_,color:0xff8c2b,transparent:!0,opacity:.72,blending:2,depthWrite:!1}));n.position.set(e,.1,1.4),n.scale.set(1.8,1.8,1),l.add(n),y.push(n)}let a=new K(n4(4.4,1.7,1.1,.4,.2),f);a.position.set(.2,.65,6.2);let o=a.clone();o.scale.x=-1,l.add(a,o);let s=r4(2.8,2.2,1.1,.8,.2);for(let e of[-3.9,3.9]){let t=new K(s,p);t.position.set(e,.65,6.4),l.add(t)}}else if(t===`gunship`){let e=new K(i4([[-7.2,.35],[-5.8,1.25],[-2.5,1.52],[2,1.45],[5.2,1],[7.2,.42]],12),d);e.scale.set(1.18,.96,1),e.castShadow=!0,l.add(e);let t=new K(new q(1.75,.85,2.8),h);t.position.set(0,1.1,-2.4),l.add(t);let n=new K(new q(1.9,.16,3),m);n.position.set(0,1.56,-2.4),l.add(n);let r=new K(n4(8.2,3.5,1.9,1.3,.4),d);r.position.set(.95,.05,-.5),r.castShadow=!0;let i=r.clone();i.scale.x=-1,l.add(r,i);for(let[e,t]of[[-.9,-.5],[.9,-.5],[-.5,-.85],[.5,-.85]]){let n=new K(new Tu(.11,.13,3.5,8),m);n.rotation.x=Math.PI/2,n.position.set(e,t,-6.4),l.add(n)}for(let e of[-3.6,3.6]){let t=new K(new Tu(.75,.88,4.6,10),f);t.rotation.x=Math.PI/2,t.position.set(e,-.2,0),l.add(t);let n=new bc(new oc({map:_,color:0xff6218,transparent:!0,opacity:.85,blending:2,depthWrite:!1}));n.position.set(e,-.2,2.8),n.scale.set(2.1,2.1,1),l.add(n),y.push(n)}let a=new K(n4(3.9,1.65,1,.65,.22),f);a.position.set(.2,.45,5.8);let o=a.clone();o.scale.x=-1,l.add(a,o);let s=new K(r4(3.1,2.5,1.1,1.2,.24),p);s.position.set(0,.85,5.6),l.add(s)}else if(t===`phantom`){let e=new K(i4([[-9,.05],[-7.2,.42],[-4.5,.82],[-1.2,.98],[2.8,.94],[6.2,.78],[7,.62]],14),d);e.scale.set(1.25,.64,1),e.castShadow=!0,l.add(e);let t=new K(new sp(.72,14,10,0,Math.PI*2,0,Math.PI*.55),h);t.scale.set(.84,.58,2.7),t.position.set(0,.48,-2.9),l.add(t);let n=new K(n4(7.2,5.4,.95,4.1,.16),d);n.position.set(.85,-.06,-1.2),n.castShadow=!0;let r=n.clone();r.scale.x=-1,l.add(n,r);let i=new K(n4(2.3,1.2,.45,.8,.1),p);i.position.set(.65,.05,-4.6);let a=i.clone();a.scale.x=-1,l.add(i,a);let o=r4(2.4,2.1,.7,1.3,.12);for(let e of[-1.25,1.25]){let t=new K(o,f);t.position.set(e,.45,4.8),t.rotation.z=e<0?.35:-.35,l.add(t);let n=new K(new Tu(.42,.52,1.2,10),m);n.rotation.x=Math.PI/2,n.position.set(e*.55,-.05,6.8),l.add(n);let r=new bc(new oc({map:_,color:5622015,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));r.position.set(e*.55,-.05,7.9),r.scale.set(2,2,1),l.add(r),y.push(r)}}else{let e=new K(i4([[-6.5,.36],[-5.8,.88],[-3.5,1.04],[-.5,1.02],[2.8,.76],[5.8,.42],[6.4,.16]],12),d);e.scale.set(.95,.92,1),e.castShadow=!0,l.add(e);let t=new K(new Tu(.86,.92,.95,12),f);t.rotation.x=Math.PI/2,t.position.z=-5.65,l.add(t),a4(l,0,0,-6.55,1.65,v,f,p);let n=new K(new sp(.76,12,8,0,Math.PI*2,0,Math.PI*.55),h);n.scale.set(.86,.76,1.9),n.position.set(0,.72,-1.2),l.add(n);let r=new K(n4(6.2,2.6,1.35,.85,.24),d);r.position.set(.65,-.1,-.8),r.castShadow=!0;let i=r.clone();i.scale.x=-1,l.add(r,i);for(let e of[-2.4,2.4]){let t=new K(new Tu(.08,.1,2.1,8),m);t.rotation.x=Math.PI/2,t.position.set(e,-.35,-1.6),l.add(t)}for(let e of[-4.2,4.2])o4(l,e,-.38,.1,m,p);let a=new K(n4(2.5,1.25,.7,.4,.14),f);a.position.set(.25,.18,4.9);let o=a.clone();o.scale.x=-1,l.add(a,o);let s=new K(r4(2.1,1.7,.8,.7,.16),p);s.position.set(0,.35,5.1),l.add(s);let c=new K(new Tu(.32,.42,.9,10),m);c.rotation.x=Math.PI/2,c.position.set(0,-.05,6.2),l.add(c);let u=new bc(new oc({map:_,color:0xff8f28,transparent:!0,opacity:.82,blending:2,depthWrite:!1}));u.position.set(0,-.05,7),u.scale.set(1.9,1.9,1),l.add(u),y.push(u)}if(!i&&o>=1){for(let e of[-1.05,1.05]){let t=new K(new q(.16,.65,3),m);t.position.set(e,.05,-.8),l.add(t)}if(o>=2)for(let e=0;e<4;e++){let t=new K(new Eu(.12,.55,6),p);t.position.set(e%2==0?-1.15:1.15,.52,-1.8+e*.9),t.rotation.z=e%2==0?.55:-.55,l.add(t)}}if(!i&&r&&r!==`none`){let e=new el({map:function(e){if(_y.has(e))return _y.get(e);let t=document.createElement(`canvas`);t.width=128,t.height=128,Cy(t,e);let n=new bu(t);return n.needsUpdate=!0,_y.set(e,n),e===`fuma`&&!gy&&yy(),n}(r),transparent:!0,depthWrite:!1,side:2}),n=t===`buzzard`?2.1:1.7;for(let r of[-3.4,3.4]){let i=new K(new op(n,n),e);i.rotation.x=-Math.PI/2,i.position.set(r,.34,t===`viper`?1.1:.15),l.add(i)}if(t===`sparrow`){let t=new K(new op(1.15,1.15),e);t.rotation.y=Math.PI/2,t.position.set(.14,1.35,5.2),l.add(t)}}let b=s||{},x=b.armor===`spiked`?2:b.armor===`riveted`?1:o;if(x>=1)for(let e of[-1.15,1.15]){let t=new K(new q(.22,.72,3.6),m);t.position.set(e,.08,-.3),l.add(t)}if(x>=2)for(let e=0;e<6;e++){let t=new K(new Eu(.13,.62,6),p);t.position.set(e%2==0?-1.25:1.25,.55,-2+Math.floor(e/2)*1.15),t.rotation.z=e%2==0?.58:-.58,l.add(t)}if(b.engine===`turbo`||b.engine===`afterburner`||b.engine===`chrome_jet`){let e=new J({color:b.engine===`chrome_jet`?0xd8e2ec:5655878,metalness:b.engine===`chrome_jet`?.92:.68,roughness:b.engine===`chrome_jet`?.18:.42});for(let t of[-1.45,1.45]){let n=new K(new Tu(.32,.44,2.6,10),e);if(n.rotation.x=Math.PI/2,n.position.set(t,.22,2.4),l.add(n),b.engine===`afterburner`||b.engine===`chrome_jet`){let e=new bc(new oc({map:_,color:b.engine===`chrome_jet`?6476543:0xff7b22,transparent:!0,opacity:.85,blending:2,depthWrite:!1}));e.position.set(t,.22,4.1),e.scale.set(1.6,1.6,1),l.add(e),y.push(e)}}}if(b.guns===`rotary`||b.guns===`quad`){let e=(b.guns===`quad`?4:2)==4?[[-1.05,-.35],[1.05,-.35],[-.55,-.65],[.55,-.65]]:[[-.85,-.45],[.85,-.45]];for(let[t,n]of e){let e=new K(new Tu(.08,.1,2.9,8),m);e.rotation.x=Math.PI/2,e.position.set(t,n,-5.6),l.add(e)}}if(b.hardpoints===`twin`||b.hardpoints===`heavy`){let e=b.hardpoints===`heavy`?[-5.2,-3.2,3.2,5.2]:[-4.5,4.5];for(let t of e)o4(l,t,-.58,.35,m,p)}if(b.special===`rockets`)for(let e of[-3.6,3.6]){let t=new K(new Tu(.36,.36,2.2,10),f);t.rotation.x=Math.PI/2,t.position.set(e,-.58,-.2);let n=new K(new Tu(.33,.33,.12,10),p);n.rotation.x=Math.PI/2,n.position.set(e,-.58,-1.32),l.add(t,n)}else if(b.special===`harpoon`){let e=new K(new Tu(.38,.38,.85,10),m);e.rotation.z=Math.PI/2,e.position.set(0,-1.05,-1.2);let t=new K(new Tu(.07,.09,3.6,6),p);t.rotation.x=Math.PI/2,t.position.set(0,-1.05,-3.2);let n=new K(new Eu(.24,.65,4),p);n.rotation.x=-Math.PI/2,n.position.set(0,-1.05,-5.1),l.add(e,t,n)}if(b.fuelTank===`drop_tanks`){let e=i4([[-1.8,.08],[-1.3,.32],[1.2,.32],[1.7,.08]],10);for(let t of[-2.4,2.4]){let n=new K(e,p);n.position.set(t,-.62,.25),l.add(n)}}let S=t===`hauler`?9.4:t===`gunship`?8.3:t===`buzzard`?7.8:6.8,C=new q(1.7,.22,1.5),w=new K(C,p);w.position.set(S,.05,.6);let T=new K(C,p);T.position.set(-S,.05,.6),l.add(w,T);let E=new bc(new oc({map:_,color:0xff4510,transparent:!0,opacity:0,blending:2,depthWrite:!1}));E.position.set(0,.25,2.2),E.scale.set(3.4,3.4,1),E.visible=!1,l.add(E);let D=new va;for(let[e,t]of[[0,-3.5],[-2.1,.4],[2.1,.4]]){let n=new K(new Tu(.08,.08,1.45,6),m);n.position.set(e,-1,t);let r=b.gear===`tundra`?.64:.42,i=new K(new Tu(r,r,b.gear===`tundra`?.46:.28,10),g);i.rotation.z=Math.PI/2,i.position.set(e,-1.75,t),D.add(n,i)}return l.add(D),l.userData.gearGroup=D,l.userData.afterburners=y,l.userData.propellers=v,{root:l,gearGroup:D,afterburners:y,propellers:v,wingTipL:T,wingTipR:w,engineFireSprite:E,applyDamageVisuals(e){if(!e)return;w.visible=e.wings>=60,T.visible=e.wings>=30;let t=e.engine<40;if(E.visible=t,t){let e=.8+Math.random()*.45;E.scale.set(3.6*e,3.6*e,1),E.material.opacity=.82}},updateVisuals(e,t=.5,n=!1,r=!1){D.visible=!!n;let i=(10+t*32+(r?14:0))*e;for(let e of v)e.rotation.z+=i;let a=(.7+t*1.4+(r?.9:0))*(.9+Math.random()*.2);for(let e of y)e.visible=t>.08,e.scale.set(1.3*a,1.3*a,1),e.material.opacity=Math.min(1,.35+t*.6+(r?.2:0))}}}function c4(e=`buggy`,t=!1){let n=new va,r=new J({color:t?3897943:e===`warrig`?6040861:7356968,roughness:.76,metalness:.42}),i=new J({color:2235674,roughness:.88,metalness:.35}),a=new J({color:6445650,roughness:.55,metalness:.65}),o=new J({color:t?5625482:0xe84c22,emissive:t?1061662:3805190,side:2});if(e===`warrig`){let e=new K(new q(7.2,5.4,8.2),r);e.position.set(0,4.1,-9.2),e.castShadow=!0;let t=new K(new q(6,3.6,5.2),i);t.position.set(0,3.2,-15.2);let s=new K(new Eu(4.4,3.4,4),a);s.rotation.set(Math.PI/2,Math.PI/4,0),s.position.set(0,2.2,-18.8);let c=new K(new Tu(3.4,3.4,17.5,12),r);c.rotation.x=Math.PI/2,c.position.set(0,5,4.8),c.castShadow=!0;let l=new K(new q(6.8,1.8,28),i);l.position.set(0,2.2,-1.2);let u=new K(new Tu(1.5,1.8,1.8,8),i);u.position.set(0,8.8,6.2);let d=new K(new Tu(.24,.28,6.5,6),a);d.position.set(0,10.6,4.2),d.rotation.x=-.55;let f=new K(new Tu(.15,.15,10,6),a);f.position.set(3.2,10.5,12.2);let p=new K(new op(5.5,3.4),o);p.position.set(3.2,13.8,15),p.rotation.y=Math.PI/2;for(let e of[-14.5,-7.5,2,10.5])for(let t of[-4,4]){let r=new K(new Tu(1.9,1.9,1.4,10),i);r.rotation.z=Math.PI/2,r.position.set(t,1.9,e),n.add(r)}n.add(e,t,s,c,l,u,d,f,p)}else{let e=new K(new q(4.4,1.8,7.6),r);e.position.y=2;let t=new K(new q(3.8,2,3.8),i);t.position.set(0,3.6,.4);let o=new K(new Tu(.18,.22,4.4,6),a);o.position.set(0,5.2,-.8),o.rotation.x=-.5;for(let e of[-2.8,2.8])for(let t of[-2.6,2.6]){let r=new K(new Tu(1.4,1.4,1,10),i);r.rotation.z=Math.PI/2,r.position.set(t,1.4,e),n.add(r)}n.add(e,t,o)}return n}var l4=new U,u4=new U,d4=new U,f4=new Sr,p4=new Sr,m4=new Sr,h4=new ea(0,0,0,`YXZ`);function g4(e,t=!0,n=null){let r=new U,i=new Sr,a=0,o=0,s=!1,c=!1;if(t)r.set(0,Z(0,260)+2.1,260),o=a=0,c=s=!0;else if(n){let t=Z(n.x,n.z);r.set(n.x,Math.max(n.y,t+90),n.z),i.setFromEuler(new ea(0,n.heading||0,0,`YXZ`)),a=e.cruiseSpeed,o=.68,c=s=!1}else r.set(0,220,400),a=e.cruiseSpeed,o=.68;return{pos:r,quat:i,vel:new U(0,0,-a),speed:a,throttle:o,targetThrottle:o,boosting:!1,onGround:s,gearDown:c,airbrake:!1,smoothPitchCmd:0,smoothRollCmd:0,smoothYawCmd:0,pitchVel:0,rollVel:0,yawVel:0,gForce:1,blackout:0,redout:0,stalling:!1,altitudeAGL:Math.max(0,r.y-Z(r.x,r.z)),verticalSpeed:0,headingDeg:0,pitchDeg:0,rollDeg:0,crashed:!1,crashReason:``,justLanded:!1,hardLandingDmg:0}}function _4(e,t,n,r,i,a=!0,o={}){if(e.justLanded=!1,e.hardLandingDmg=0,e.crashed)return;let s=n.flightMode===`sim`,c=Math.min(i,.05),l=Math.max(0,Math.min(1,r.throttle));e.targetThrottle=l;let u=1-Math.exp(-5*c);e.throttle+=(l-e.throttle)*u,e.airbrake=!!r.airbrake,e.boosting=!!r.boost&&a&&!e.onGround&&e.throttle>.5;let d=o.damage||null,f=d?Math.max(0,Math.min(100,d.engine))/100:1,p=d?Math.max(0,Math.min(100,d.wings))/100:1,m=d?Math.max(0,Math.min(100,d.tail))/100:1,h=f<.65?.55+f/.65*.45:1;p<.65&&.52+p/.65*.48,p<.65&&1+(1-p/.65)*.18,m<.65&&.58+m/.65*.42,o.turbulence;let g=a?e.throttle*h:0,_=1-Math.exp(-(s?6.5:5.2)*c);e.smoothPitchCmd+=((r.pitchInput||0)-e.smoothPitchCmd)*_,e.smoothRollCmd+=((r.rollInput||0)-e.smoothRollCmd)*_,e.smoothYawCmd+=((r.yawInput||0)-e.smoothYawCmd)*_;let v=e.smoothPitchCmd,y=e.smoothRollCmd,b=e.smoothYawCmd;l4.set(0,0,-1).applyQuaternion(e.quat).normalize(),u4.set(0,1,0).applyQuaternion(e.quat).normalize(),d4.set(1,0,0).applyQuaternion(e.quat).normalize(),Z(e.pos.x,e.pos.z);let x=e.gearDown?2.1:1.1;if(e.onGround){e.stalling=!1,e.gForce=1,e.blackout=Math.max(0,e.blackout-c*1.4),e.redout=Math.max(0,e.redout-c*1.4);let n=g*t.accel*1.3,r=e.speed*.14+(e.airbrake?28:0)+(g<.05?12:0);e.speed=Math.max(0,Math.min(t.maxSpeed*.85,e.speed+(n-r)*c));let i=-(y*.85+b*.7),a=Math.min(1,e.speed/12);h4.setFromQuaternion(e.quat,`YXZ`),h4.y+=i*1.25*a*c,h4.z=xr.lerp(h4.z,0,1-Math.exp(-8*c)),h4.x=e.speed>=t.takeoffSpeed*(s?.95:.78)&&v>.08?Math.min(.32,h4.x+v*1.05*c):xr.lerp(h4.x,0,1-Math.exp(-6*c)),e.quat.setFromEuler(h4),l4.set(0,0,-1).applyQuaternion(e.quat).normalize(),e.pos.x+=l4.x*e.speed*c,e.pos.z+=l4.z*e.speed*c;let o=Z(e.pos.x,e.pos.z);e.speed>=t.takeoffSpeed&&h4.x>.06?(e.onGround=!1,e.pos.y=o+x+.6,e.vel.copy(l4).multiplyScalar(e.speed)):(e.pos.y=o+x,e.vel.set(l4.x*e.speed,0,l4.z*e.speed))}else{let i=t.stallSpeed*(s?1.05:.72),a=e.speed<i;e.stalling=a;let o=Math.max(.28,Math.min(1.12,e.speed/(t.cruiseSpeed*.85))),l=s?1:.76,u=s?1:.7,d=v*t.pitchRate*l*o,f=-y*t.rollRate*u*o,p=-b*t.yawRate*o;h4.setFromQuaternion(e.quat,`YXZ`),!s&&n.autoLevel&&Math.abs(r.rollInput||0)<.06&&(f=xr.clamp(-h4.z*1.65,-1.25,1.25)),!s&&n.autoLevel&&Math.abs(r.pitchInput||0)<.06&&Math.abs(h4.x)<.35&&(d+=xr.clamp(-h4.x*.45,-.25,.25));let m=Math.sin(h4.z)*(s?.34:.56);p+=m,s&&a&&(d-=.72*(1-e.speed/i),f+=Math.sin(performance.now()*.004)*.58);let h=1-Math.exp(-(s?4.8:6)*c);e.pitchVel+=(d-e.pitchVel)*h,e.rollVel+=(f-e.rollVel)*h,e.yawVel+=(p-e.yawVel)*h,f4.setFromAxisAngle(new U(1,0,0),e.pitchVel*c),p4.setFromAxisAngle(new U(0,0,1),e.rollVel*c),m4.setFromAxisAngle(new U(0,1,0),e.yawVel*c),e.quat.multiply(m4).multiply(f4).multiply(p4).normalize(),l4.set(0,0,-1).applyQuaternion(e.quat).normalize();let _=e.boosting?1.55:1,S=t.maxSpeed*(e.boosting?1.38:1),C=g*t.accel*_,w=-l4.y*(s?17.5:10.2),T=Math.abs(e.pitchVel)*(s?10.5:3.8),E=e.gearDown?7.5:0,D=e.airbrake?24:0,O=e.speed/S*t.accel*.92;e.speed=Math.max(s?24:34,Math.min(S,e.speed+(C+w-O-T-E-D)*c));let k=a?(s?16:6)*(1-e.speed/i):0,A=e.gearDown&&g<.25?3.5+(e.airbrake?2.5:0):0;e.vel.copy(l4).multiplyScalar(e.speed),e.vel.y-=k+A,e.pos.addScaledVector(e.vel,c);let j=o2-2200;Math.abs(e.pos.x)>j&&(e.pos.x=Math.sign(e.pos.x)*j),Math.abs(e.pos.z)>j&&(e.pos.z=Math.sign(e.pos.z)*j),e.pos.y>2600&&(e.pos.y=2600);let ee=1+e.pitchVel*e.speed/42;e.gForce=xr.lerp(e.gForce,xr.clamp(ee,-4.5,9.5),1-Math.exp(-5.5*c)),s?(e.blackout=e.gForce>6?Math.min(1,e.blackout+(e.gForce-6)*.24*c):Math.max(0,e.blackout-.65*c),e.redout=e.gForce<-2.2?Math.min(1,e.redout+(-2.2-e.gForce)*.3*c):Math.max(0,e.redout-.75*c)):(e.blackout=Math.max(0,e.blackout-c*2),e.redout=Math.max(0,e.redout-c*2));let M=Z(e.pos.x,e.pos.z);if(e.pos.y<=M+x){h4.setFromQuaternion(e.quat,`YXZ`);let t=Math.abs(xr.radToDeg(h4.z)),n=xr.radToDeg(h4.x),r=-e.vel.y,i=w2(e.pos.x,e.pos.z),a=e.speed<=(s?105:135),o=t<(s?24:38)&&n>-22&&n<28,c=r<(s?18:28);e.gearDown&&i&&a&&o&&c?(e.onGround=!0,e.justLanded=!0,e.pos.y=M+x,h4.x=0,h4.z=0,e.quat.setFromEuler(h4),e.pitchVel=0,e.rollVel=0,r>12&&(e.hardLandingDmg=Math.round((r-12)*1.4))):(e.pos.y=M+1,e.crashed=!0,e.crashReason=e.gearDown?i?a?`Hard ground impact`:`Touchdown airspeed too high`:`Terrain too steep for landing (look for flats or strips)`:`Belly impact (deploy Landing Gear [G] before touchdown)`)}}h4.setFromQuaternion(e.quat,`YXZ`),e.altitudeAGL=Math.max(0,e.pos.y-Z(e.pos.x,e.pos.z)),e.verticalSpeed=e.vel.y,e.pitchDeg=xr.radToDeg(h4.x),e.rollDeg=xr.radToDeg(h4.z),e.headingDeg=(xr.radToDeg(-h4.y)%360+360)%360}var v4=!1,y4=!1,b4=!1,x4=new Set;function S4(){return{viewportWidth:window.innerWidth,viewportHeight:window.innerHeight,isPortraitViewport:window.innerHeight>window.innerWidth,forceLandscape:v4,effectiveWidth:v4?window.innerHeight:window.innerWidth,effectiveHeight:v4?window.innerWidth:window.innerHeight,lockAttempted:y4,lockSucceeded:b4}}function C4(e){return x4.add(e),()=>x4.delete(e)}function w4(){let e=window.innerWidth,t=window.innerHeight,n=t>e,r=n!==v4;v4=n,document.body.classList.toggle(`rs-force-landscape`,n);let i=document.documentElement;n?(i.style.setProperty(`--rs-app-w`,`${t}px`),i.style.setProperty(`--rs-app-h`,`${e}px`)):(i.style.setProperty(`--rs-app-w`,`${e}px`),i.style.setProperty(`--rs-app-h`,`${t}px`));for(let e of x4)try{e(S4(),r)}catch{}}async function T4(){if(y4&&b4)return!0;y4=!0;try{let e=document.documentElement;!document.fullscreenElement&&e.requestFullscreen&&await e.requestFullscreen({navigationUI:`hide`}).catch(()=>{})}catch{}try{if(screen.orientation&&typeof screen.orientation.lock==`function`)return await screen.orientation.lock(`landscape`),b4=!0,w4(),!0}catch{}return w4(),!1}var E4=new U,e3=new U,t3=new U,n3=new U,r3=new U,i3=new U,a3=1,o3=()=>a3++,s3=class{constructor(e,t,n,r){this.container=e,this.save=t,this.sound=n,this.cb=r||{},this.stats=E(t),this.mode=`freeflight`,this.mission=null,this.paused=!1,this.ended=!1,this.disposed=!1,this.missionComplete=!1,this.completion=null,this.postCompletion=null,this.patrolTimer=0,this.patrolCount=0,this.cameraMode=`chase`,this.elapsed=0,this.hudAccum=0,this.fpsAccum=0,this.fpsFrames=0,this.currentFps=60,this.hp=this.stats.maxHp,this.fuel=Math.max(15,Math.min(this.stats.maxFuel,t.fuel)),this.gunAmmo=Math.min(this.stats.maxGunAmmo,t.gunAmmo),this.missileAmmo=Math.min(this.stats.maxMissiles,t.missileAmmo),this.flares=8,this.flareCooldown=0,this.gunCooldown=0,this.missileCooldown=0,this.sessionScrap=0,this.sessionKills=0,this.sessionGroundKills=0,this.sessionWrecksLooted=0,this.sessionLootedParts=[],this.enemies=[],this.groundUnits=[],this.friendlyRig=null,this.boss=null,this.wrecks=[],this.projectiles=[],this.missiles=[],this.particles=[],this.flareEntities=[],this.rockets=[],this.debris=[],this.wingmen=[],this.cargoPods=[],this.wingmanOrder=`hunt`,this.harpoon=null,this.damage={wings:100,engine:100,tail:100,fuelTank:100},this.cameraShake=0,this.hitMarkerTimer=0,this.hitMarkerKill=!1,this._dmgSmokeAccum=0,this.cockpitFrame=null,this.selectedTargetId=null,this.lockProgress=0,this.incomingMissileWarning=!1,this.nearbyWreck=null,this.nearbyTown=null,this._hemiLight=null,this._aceHuntSpawned=!1,this._jobEntityIds=new Set,this.groundExposureTimer=0,this.groundRaidSpawned=!1,this.runwayRefuelNotified=!1,this.chatterTriggered=new Set,this.keys=new Set,this.touchInput={rawX:0,rawY:0,throttle:null,firingGun:!1,airbrake:!1,boost:!1},this.tiltInput={rawX:0,rawY:0,active:!1},this.qaOverrideInput=null,this.radarRanges=[2800,9e3,24e3],this.radarRangeIdx=0,this._camLookAt=new U,this._camInited=!1,this._dustAccum=0,this._adaptiveQualityTier=`high`,this._adaptiveAccum=0,this._adaptiveFrames=0,this._sunLight=null,this._initRenderer(),this._bindInputs()}_initRenderer(){this.scene=new eo;let e=this.container.clientWidth||window.innerWidth||1280,t=this.container.clientHeight||window.innerHeight||720;this.camera=new Tm(64,e/t,.5,14500),this.renderer=new oy({antialias:this.save.settings.quality!==`low`,powerPreference:`high-performance`,logarithmicDepthBuffer:!0}),this.renderer.setSize(e,t),this.renderer.shadowMap.enabled=this.save.settings.quality!==`low`,this.renderer.shadowMap.type=2,this._applyQuality(),this.renderer.domElement.className=`rs-canvas`,this.container.innerHTML=``,this.container.appendChild(this.renderer.domElement),this.hudCanvas=document.createElement(`canvas`),this.hudCanvas.className=`rs-hud-canvas`,this.hudCanvas.width=e,this.hudCanvas.height=t,this.container.appendChild(this.hudCanvas),this.hudCtx=this.hudCanvas.getContext(`2d`),this._onResize=()=>{if(this.disposed)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.hudCanvas.width=e,this.hudCanvas.height=t},window.addEventListener(`resize`,this._onResize),this._unsubOrient=C4(()=>this._onResize())}_getEffectiveQuality(){let e=this.save.settings.quality;return e===`low`||e===`med`||e===`high`?e:this._adaptiveQualityTier}_applyQuality(){let e=this._getEffectiveQuality(),t=window.devicePixelRatio||1;e===`low`?(this.renderer.setPixelRatio(Math.min(t,1)),this.renderer.shadowMap.enabled=!1):(e===`med`?this.renderer.setPixelRatio(Math.min(t,1.35)):this.renderer.setPixelRatio(Math.min(t,1.75)),this.renderer.shadowMap.enabled=!0),this.world&&this.world.setQuality&&this.world.setQuality(e),this._applyRenderDistance()}_applyRenderDistance(){if(!this.world||!this.world.setRenderDistance)return;this.world.setRenderDistance(this.save.settings.renderDistance??`far`,this._getEffectiveQuality());let e=this.world.getRenderDistanceInfo();e&&e.cameraFar&&this.camera.far!==e.cameraFar&&(this.camera.far=e.cameraFar,this.camera.updateProjectionMatrix())}cycleRadarRange(){return this.radarRangeIdx=(this.radarRangeIdx+1)%this.radarRanges.length,this.radarRanges[this.radarRangeIdx]}_bindInputs(){this._onKeyDown=e=>{this.disposed||(this.keys.add(e.code),e.code===`KeyG`&&!this.paused&&this.toggleGear(),e.code===`KeyC`&&!this.paused&&this.toggleCamera(),e.code===`KeyT`&&!this.paused&&this.cycleTarget(),e.code===`KeyF`&&!this.paused&&this.fireMissile(),e.code===`KeyX`&&!this.paused&&this.deployFlare(),e.code===`KeyL`&&!this.paused&&this.nearbyWreck&&this.cb.onOpenLoot&&this.cb.onOpenLoot(this.nearbyWreck),e.code===`Escape`&&this.cb.onTogglePause&&this.cb.onTogglePause())},this._onKeyUp=e=>{this.keys.delete(e.code)},this._onDeviceOrientation=e=>{if(!this.save.settings.tiltSteering||typeof e.beta!=`number`||typeof e.gamma!=`number`)return;let t=window.screen&&window.screen.orientation&&window.screen.orientation.angle||0,n=0,r=0;t===90||t===-270?(n=xr.clamp(e.beta/32,-1,1),r=xr.clamp((e.gamma+42)/28,-1,1)):t===-90||t===270?(n=xr.clamp(-e.beta/32,-1,1),r=xr.clamp((-e.gamma+42)/28,-1,1)):(n=xr.clamp(e.gamma/32,-1,1),r=xr.clamp((e.beta-35)/28,-1,1)),this.tiltInput.rawX=Math.abs(n)<.08?0:n,this.tiltInput.rawY=Math.abs(r)<.08?0:r,this.tiltInput.active=!0},window.addEventListener(`keydown`,this._onKeyDown),window.addEventListener(`keyup`,this._onKeyUp),window.addEventListener(`deviceorientation`,this._onDeviceOrientation)}start({mode:e=`freeflight`,missionId:t=1}={}){this.mode=e,this.mission=e===`campaign`?a.find(e=>e.id===t)||a[0]:null,this.stats=E(this.save),this.hp=this.stats.maxHp,this.fuel=Math.max(20,Math.min(this.stats.maxFuel,this.save.fuel)),this.gunAmmo=Math.max(120,Math.min(this.stats.maxGunAmmo,this.save.gunAmmo)),this.missileAmmo=Math.max(2,Math.min(this.stats.maxMissiles,this.save.missileAmmo)),this.flares=8,this.save.hasStarted=!0,this.save.stats.sorties=(this.save.stats.sorties||0)+1,this.mission&&(this.save.lastMissionId=this.mission.id),x(this.save);let n=!this.mission||!!this.mission.startOnRunway,r=this.mission?this.mission.spawnPos:null;this.flight=g4(this.stats,n,r),this.touchInput.throttle=this.flight.throttle;let i=new pm(0xffd4a3,4860440,.95);this.scene.add(i),this._hemiLight=i;let o=new th(0xffe0b2,1.65);o.position.set(this.flight.pos.x+180,this.flight.pos.y+220,this.flight.pos.z-260),o.castShadow=!0,o.shadow.mapSize.width=1024,o.shadow.mapSize.height=1024,o.shadow.camera.near=20,o.shadow.camera.far=900,o.shadow.camera.left=-160,o.shadow.camera.right=160,o.shadow.camera.top=160,o.shadow.camera.bottom=-160,o.shadow.bias=-5e-4,this.scene.add(o),this.scene.add(o.target),this._sunLight=o;let s=(this.save.settings.weatherPref&&this.save.settings.weatherPref!==`auto`?this.save.settings.weatherPref:null)||(this.mission?this.mission.weather:`clear`),c=this.mission&&this.mission.timeOfDay?this.mission.timeOfDay:this.save.settings.timeOfDay||`day`;this.world=t4(this.scene,s,this.flight.pos,this._getEffectiveQuality(),this.save.settings.renderDistance??`far`,c),this.world.setEnvironment({weather:s,timeOfDay:c,sunLight:this._sunLight,hemiLight:this._hemiLight}),this._applyRenderDistance(),this.damage={wings:100,engine:100,tail:100,fuelTank:100},this.cameraShake=0,this.hitMarkerTimer=0,this.playerMesh=s4({style:this.stats.airframe.meshStyle,paintId:this.save.paintId,sigilId:this.save.sigilId,isEnemy:!1,armorTier:this.save.upgrades.armor||0,partVisuals:this.stats.partVisuals}),this.scene.add(this.playerMesh.root),this.cockpitFrame=function(){let e=new va,t=new J({color:2497816,roughness:.82,metalness:.58}),n=new J({color:6370077,roughness:.86,metalness:.42}),r=new el({color:3894904,transparent:!0,opacity:.08,side:2,depthWrite:!1}),i=new K(new q(2.6,.55,.9),t);i.position.set(0,-.78,-1.15),i.rotation.x=.14,e.add(i);let a=new K(new q(2.5,.08,.16),n);a.position.set(0,-.49,-.82),e.add(a);for(let r of[-1,1]){let i=new K(new Tu(.036,.044,1.55,6),t);i.position.set(r*.96,.05,-.92),i.rotation.z=r*.24,i.rotation.x=.18,e.add(i);let a=new K(new q(.08,.08,1.2),n);a.position.set(r*1.12,-.46,-.55),e.add(a)}let o=new K(new q(1.65,.065,.07),t);o.position.set(0,.74,-.88),e.add(o);let s=new K(new op(1.85,1.15),r);return s.position.set(0,.12,-.96),e.add(s),e}(),this.cockpitFrame.visible=!1,this.scene.add(this.cockpitFrame),this._syncPlayerMesh();let l=new U(0,0,-1).applyQuaternion(this.flight.quat),u=new U(0,1,0).applyQuaternion(this.flight.quat);if(this.camera.position.copy(this.flight.pos).addScaledVector(l,-26).addScaledVector(u,7.5),this._camLookAt.copy(this.flight.pos).addScaledVector(l,30),this._camInited=!0,this.camera.lookAt(this._camLookAt),this.mission){for(let e of this.mission.enemies||[])this._spawnEnemy(e.type,e.callsign,e.x,e.y,e.z,e.aceId||null);for(let e of this.mission.groundTargets||[])this._spawnGroundUnit(e.type,e.callsign,e.x,e.z,e.vx||0,e.vz||0,!1);if(this.mission.friendlyRig){let e=this.mission.friendlyRig;this.friendlyRig=this._spawnGroundUnit(`warrig`,e.callsign,e.x,e.z,e.vx,e.vz,!0,e.hp)}this.mission.boss&&this._spawnBoss(this.mission.boss)}else this._spawnEnemy(`raider`,`Salt-Scavenger 1`,1200,260,-1100),this._spawnEnemy(`raider`,`Salt-Scavenger 2`,-800,310,-1350),this._spawnEnemy(`elite`,`Dune-Reaver 3`,1800,340,-400),this._spawnEnemy(`raider`,`Skyline Stalker`,250,350,-13600),this._spawnEnemy(`elite`,`Canyon Fang`,-14800,360,-4200),this._spawnEnemy(`ace`,`Boneyard Ghost`,23600,380,-17200),this._spawnGroundUnit(`buggy`,`Patrol Buggy 1`,1100,-900,0,-12,!1),this._spawnGroundUnit(`warrig`,`Wasteland Tanker`,4500,-4200,0,-14,!1),this._spawnGroundUnit(`warrig`,`Oilfield Rig`,-13800,15200,5,-5,!1),this._spawnWreck(1350,-650,`Downed Raider`,`raider`),this._spawnWreck(420,-480,`Salvage Falcon`,`elite`),this._spawnWreck(4680,-17500,`Highway Viper`,`elite`),this._spawnWreck(24200,-16200,`Boneyard Ace`,`ace`),this._emitRadio(`MAGS (Crew Boss)`,`Free Flight open across all 120 km of the wasteland. Open the Tactical Map [M] to plot courses to 11 regions and 6 landing strips.`);this._spawnWingmen(),this._spawnCargoPods(),this.syncActiveJob(),this.cycleTarget(),this.sound.setEnabled(this.save.settings.soundEnabled),this.sound.startEngineHum(),this.lastTime=performance.now(),this._loop()}_spawnEnemy(e,t,n,r,i,a=null,o=null){let s=a?e2(a):null,c=s4({style:s?s.meshStyle:e===`raider`?`sparrow`:`viper`,isEnemy:!0,enemyTier:s?`ace`:e,customPaint:s?s.paint:null});c.root.position.set(n,r,i),this.scene.add(c.root);let l=e===`ace`?145:e===`elite`?95:65,u=e===`ace`?138:e===`elite`?115:96,d={id:o3(),kind:`air`,type:s?`ace`:e,aceId:s?s.id:null,aceDef:s||null,jobTag:o||null,callsign:s?s.callsign:t,meshObj:c,pos:new U(n,r,i),quat:new Sr,vel:new U(0,0,u),speed:u,hp:l,maxHp:l,alive:!0,crashing:!1,aiState:`pursue`,aiTimer:2+Math.random()*3,fireCooldown:1.5+Math.random()*2,missileCooldown:8+Math.random()*6,smokeAccum:0,turnDir:Math.random()>.5?1:-1};return this.enemies.push(d),d}_spawnGroundUnit(e,t,n,r,i=0,a=0,o=!1,s=null){let c=c4(e,o),l=Z(n,r);c.position.set(n,l,r),this.scene.add(c);let u=s||(e===`warrig`?150:55),d={id:o3(),kind:`ground`,type:e,callsign:t,isFriendly:o,mesh:c,pos:new U(n,l,r),vel:new U(i,0,a),hp:u,maxHp:u,alive:!0,fireCooldown:2+Math.random()*2,chasePlayer:!1};return o||this.groundUnits.push(d),d}_spawnBoss(e){let t=e.type||`leviathan`,n=t===`sky_fortress`?function(){let e=new va,t=new J({color:3422272,roughness:.58,metalness:.68}),n=new J({color:2369067,roughness:.8,metalness:.42}),r=new J({color:0xd96828,roughness:.55,metalness:.48}),i=new J({color:5428479,emissive:1743080,emissiveIntensity:1.7,roughness:.22});for(let i of[-26,26]){let a=new K(new q(22,12,92),t);a.position.set(i,0,0);let o=new K(new q(20,1.4,88),n);o.position.set(i,6.6,0);let s=new K(new q(1.6,.3,82),r);s.position.set(i,7.4,0),e.add(a,o,s)}let a=new K(new q(58,10,32),t),o=new K(new q(16,18,22),n);o.position.set(0,13,-6),e.add(a,o);let s=[[-40,-2,-22],[40,-2,-22],[-40,-2,24],[40,-2,24]],c=[];for(let n=0;n<s.length;n++){let[r,a,o]=s[n],l=new va;l.position.set(r,a,o);let u=new K(new Tu(8.5,8.5,5.5,14),t),d=new K(new sp(5.8,12,10),i.clone()),f=new bc(new oc({map:xy(),color:4770047,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));f.scale.set(24,24,1),l.add(u,d,f),e.add(l),c.push({id:n,group:l,coreMesh:d,glow:f,localPos:new U(r,a,o),alive:!0,hp:175,maxHp:175})}return e.userData.cores=c,{root:e,cores:c}}():t===`warrig_boss`?function(){let e=new va,t=new J({color:4991772,roughness:.78,metalness:.48}),n=new J({color:2828326,roughness:.62,metalness:.66}),r=new J({color:0xff8a24,emissive:0xff440a,emissiveIntensity:1.8,roughness:.25}),i=new K(new q(16,12,26),n);i.position.set(0,7,-34);let a=new K(new Eu(12,10,4),t);a.rotation.x=-Math.PI/2,a.rotation.y=Math.PI/4,a.position.set(0,5,-51);let o=new K(new q(18,11,34),t);o.position.set(0,7.5,-2);let s=new K(new q(18,12,34),n);s.position.set(0,8,36),e.add(i,a,o,s);for(let t of[-40,-26,-12,6,26,44])for(let r of[-9.5,9.5]){let i=new K(new Tu(3.4,3.4,2.2,12),n);i.rotation.z=Math.PI/2,i.position.set(r,3.4,t),e.add(i)}let c=[[0,14.5,-26],[0,14.5,-4],[0,14.5,22],[0,14.5,42]],l=[];for(let t=0;t<c.length;t++){let[n,i,a]=c[t],o=new va;o.position.set(n,i,a);let s=new K(new sp(5.2,12,10),r.clone()),u=new bc(new oc({map:xy(),color:0xff6e18,transparent:!0,opacity:.92,blending:2,depthWrite:!1}));u.scale.set(20,20,1),o.add(s,u),e.add(o),l.push({id:t,group:o,coreMesh:s,glow:u,localPos:new U(n,i,a),alive:!0,hp:155,maxHp:155})}return e.userData.cores=l,{root:e,cores:l}}():function(){let e=new va,t=new J({color:3877925,roughness:.72,metalness:.52}),n=new J({color:7551778,roughness:.65,metalness:.45}),r=new J({color:2498846,roughness:.58,metalness:.6}),i=new J({color:0xff8828,emissive:0xff4c12,emissiveIntensity:1.6,roughness:.28}),a=new K(i4([[-44,3.2],[-34,10.5],[-10,13.5],[18,12.2],[38,8.2],[44,3.5]],12),t);a.scale.set(1.5,.72,1),e.add(a);let o=new K(n4(74,34,12,22,4.8),n);o.position.set(8,-1.5,-14);let s=o.clone();s.scale.x=-1,e.add(o,s);let c=new K(new q(16,10,22),r);c.position.set(0,12,-8),e.add(c);let l=r4(16,18,7,10,1.8);for(let n of[-24,24]){let r=new K(l,t);r.position.set(n,2,26),e.add(r)}let u=[[-46,-2,8],[-24,-2,-4],[24,-2,-4],[46,-2,8]],d=[];for(let t=0;t<u.length;t++){let[n,a,o]=u[t],s=new va;s.position.set(n,a,o);let c=new K(new Tu(5.5,6.2,14,10),r);c.rotation.x=Math.PI/2;let l=new K(new sp(5.4,12,10),i.clone()),f=new bc(new oc({map:xy(),color:0xff6e20,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));f.scale.set(22,22,1),s.add(c,l,f),e.add(s),d.push({id:t,group:s,coreMesh:l,glow:f,localPos:new U(n,a,o),alive:!0,hp:160,maxHp:160})}return e.userData.cores=d,{root:e,cores:d}}();n.root.position.set(e.x,e.y,e.z),this.scene.add(n.root),this.boss={id:o3(),kind:`boss`,bossType:t,callsign:e.callsign,root:n.root,cores:n.cores,pos:new U(e.x,e.y,e.z),angle:0,centerX:e.x,centerZ:e.z,hp:420,maxHp:420,alive:!0,fireCooldown:1.6}}_rollWreckLoot(e,t,n=null){let r=n||e===`ace`?1.85:e===`elite`?1.35:1,i=Math.round((75+Math.random()*55)*r),a=n||e===`ace`?4:e===`elite`?2:1,s=Math.round((28+Math.random()*22)*r),c=Math.round((140+Math.random()*110)*r),l=Math.max(1,Math.round((1+Math.random()*2)*r)),u=null;if(Math.random()<=(n||e===`ace`?1:e===`elite`?.78:.55)){let r=g(e,n);r&&(u={id:`part_${Date.now()}_${o3()}`,templateId:r.id,slot:r.slot,rarity:r.rarity,tier:r.rarity===`legendary`?3:r.rarity===`rare`?2:1,name:r.name,slotLabel:o[r.slot]?.label||r.slot,fromCallsign:t})}return{scrap:i,alloy:a,fuel:s,gunAmmo:c,missiles:l,rarePart:u}}_spawnWreck(e,t,n,r=`raider`,i=null,a=null){let o=T2(e,t),s=function(){let e=new va,t=new J({color:1774866,roughness:.98}),n=new J({color:6041628,roughness:.88,metalness:.38}),r=new J({color:2498588,roughness:.92,metalness:.42}),i=new K(new wu(10.5,16),t);i.rotation.x=-Math.PI/2,i.position.y=.08,e.add(i);let a=new K(i4([[-5.2,.35],[-3.8,.92],[1.2,.85],[4.5,.42]],10),n);a.position.set(0,.85,0),a.rotation.set(.18,.55,.35),e.add(a);let o=n4(5.2,2.3,1.2,.7,.22),s=new K(o,r);s.position.set(.4,.75,.2),s.rotation.set(.22,.55,-.3),e.add(s);let c=new K(o,n);c.scale.x=-.85,c.position.set(-4.6,.25,2.8),c.rotation.set(.06,-.7,.08),e.add(c);let l=new K(r4(2,1.6,.7,.6,.16),r);l.position.set(3.2,.5,-2.5),l.rotation.set(.15,.4,-.38),e.add(l);let u=new bc(new oc({map:xy(),color:0xff621a,transparent:!0,opacity:.92,blending:2,depthWrite:!1}));u.position.set(.2,2.2,-.8),u.scale.set(6.8,6.8,1),e.add(u);let d=new bc(new oc({map:xy(),color:0xf5b842,transparent:!0,opacity:.85,blending:2,depthWrite:!1}));return d.position.set(0,14,0),d.scale.set(14,14,1),e.add(d),{root:e,fireGlow:u,beacon:d}}();s.root.position.set(o.x,o.y,o.z),s.root.rotation.y=Math.random()*Math.PI*2,this.scene.add(s.root);let c={id:o3(),callsign:n,enemyTier:r,aceId:i,jobTag:a,pos:new U(o.x,o.y,o.z),built:s,looted:!1,loot:this._rollWreckLoot(r,n,i),smokeAccum:0};return this.wrecks.push(c),c}lootWreck(e){if(this.ended)return null;let t=this.wrecks.find(t=>t.id===e&&!t.looted);if(!t)return null;t.looted=!0,t.jobTag===`salvage`&&this.save.activeJob&&this.save.activeJob.type===`salvage`&&this._completeActiveJob(`Black-box wreck salvaged!`),t.built.beacon.visible=!1,t.built.fireGlow.scale.set(3.5,3.5,1);let n=t.loot;if(this.sessionScrap+=n.scrap,this.save.scrap+=n.scrap,this.save.alloy=(this.save.alloy||0)+(n.alloy||1),this.fuel=Math.min(this.stats.maxFuel,this.fuel+n.fuel),this.gunAmmo=Math.min(this.stats.maxGunAmmo,this.gunAmmo+n.gunAmmo),this.missileAmmo=Math.min(this.stats.maxMissiles,this.missileAmmo+n.missiles),this.sessionWrecksLooted+=1,this.save.stats.wrecksLooted=(this.save.stats.wrecksLooted||0)+1,n.rarePart&&(n.rarePart.templateId&&T(this.save,n.rarePart.templateId,n.rarePart.fromCallsign||t.callsign),this.save.ownedParts.push(n.rarePart),this.sessionLootedParts.push(n.rarePart)),this.missionComplete&&this.postCompletion){let e=this.postCompletion;e.wrecksLooted+=1,e.scrap+=n.scrap,e.fuel+=n.fuel,e.gunAmmo+=n.gunAmmo,e.missiles+=n.missiles,n.rarePart&&e.parts.push(n.rarePart)}return this._persistResources(),this.sound.playLoot(),this._emitRadio(`MAGS (Crew Boss)`,n.rarePart?`Nice haul! Stripped +${n.scrap} scrap, +${n.fuel} fuel, and salvaged a rare ${n.rarePart.name}! Now get back in the sky!`:`Good salvage! +${n.scrap} scrap, +${n.fuel} fuel, and ammo loaded. Watch your six on takeoff!`),n}_persistResources(){this.save.fuel=Math.round(this.fuel),this.save.gunAmmo=Math.round(this.gunAmmo),this.save.missileAmmo=Math.round(this.missileAmmo),x(this.save)}toggleGear(){this.flight.onGround||(this.flight.gearDown=!this.flight.gearDown,this.sound.beep(this.flight.gearDown?380:520,.08,`triangle`,.05))}toggleCamera(){let e=[`chase`,`cockpit`,`far`],t=e.indexOf(this.cameraMode);return this.cameraMode=e[(t+1)%e.length],this._syncPlayerMesh(),this.sound.beep(640,.05,`sine`,.04),this.cameraMode}getAllTargets(){let e=[];for(let t of this.enemies)t.alive&&!t.crashing&&e.push(t);for(let t of this.groundUnits)t.alive&&e.push(t);return this.boss&&this.boss.alive&&e.push(this.boss),e}cycleTarget(){let e=this.getAllTargets();if(!e.length){this.selectedTargetId=null,this.lockProgress=0;return}let t=e[(e.findIndex(e=>e.id===this.selectedTargetId)+1)%e.length];this.selectedTargetId=t.id,this.lockProgress=0}getSelectedTarget(){return this.getAllTargets().find(e=>e.id===this.selectedTargetId)||null}fireGun(){if(this.paused||this.ended||this.flight.crashed||this.gunCooldown>0||this.gunAmmo<=0)return!1;this.gunAmmo=Math.max(0,this.gunAmmo-2),this.gunCooldown=.095/this.stats.gunFireRateMult,r3.set(0,0,-1).applyQuaternion(this.flight.quat).normalize();let e=new U(1,0,0).applyQuaternion(this.flight.quat);for(let t of[-1,1]){let n=this.flight.pos.clone().addScaledVector(r3,6).addScaledVector(e,t*1.9),r=r3.clone().multiplyScalar(this.flight.speed+520);this._spawnTracer(n,r,!0,this.stats.gunDamage*.55)}return this.sound.playGun(),!0}fireMissile(){if(this.paused||this.ended||this.flight.crashed||this.missileCooldown>0||this.missileAmmo<=0)return!1;if(this.stats.specialType===`rockets`)return this._fireRocketSalvo();if(this.stats.specialType===`harpoon`)return this._fireHarpoon();--this.missileAmmo,this.missileCooldown=.9;let e=this.lockProgress>=.75?this.getSelectedTarget():null;r3.set(0,0,-1).applyQuaternion(this.flight.quat).normalize();let t=this.flight.pos.clone().addScaledVector(r3,6).add(new U(0,-1,0)),n=new K(new Tu(.18,.22,2.4,6),new el({color:0xffd27a}));n.rotation.x=Math.PI/2;let r=new va;r.add(n);let i=new bc(new oc({map:xy(),color:0xff8822,transparent:!0,blending:2}));return i.position.z=1.4,i.scale.set(3.2,3.2,1),r.add(i),r.position.copy(t),r.quaternion.copy(this.flight.quat),this.scene.add(r),this.missiles.push({id:o3(),fromPlayer:!0,holder:r,pos:t,vel:r3.clone().multiplyScalar(this.flight.speed+240),target:e,damage:this.stats.missileDamage,life:7,smokeAccum:0}),this.sound.playMissile(),!0}deployFlare(){if(this.paused||this.ended||this.flight.crashed||this.flareCooldown>0||this.flares<=0)return!1;--this.flares,this.flareCooldown=1.2;for(let e=0;e<3;e++){let e=new bc(new oc({map:xy(),color:0xfff0b0,transparent:!0,blending:2}));e.position.copy(this.flight.pos),e.scale.set(6,6,1),this.scene.add(e),this.flareEntities.push({sprite:e,vel:new U((Math.random()-.5)*28,-14-Math.random()*10,(Math.random()-.5)*28),life:3.2})}for(let e of this.missiles)e.fromPlayer||(e.decoyed=!0);return this.sound.playFlare(),!0}_fireRocketSalvo(){--this.missileAmmo,this.missileCooldown=.65,this.cameraShake=Math.min(1,this.cameraShake+.24),r3.set(0,0,-1).applyQuaternion(this.flight.quat).normalize();let e=new U(1,0,0).applyQuaternion(this.flight.quat).normalize(),t=new U(0,1,0).applyQuaternion(this.flight.quat).normalize(),n=[-3.6,-2.4,2.4,3.6];for(let r=0;r<n.length;r++){let i=this.flight.pos.clone().addScaledVector(r3,5.5).addScaledVector(e,n[r]).addScaledVector(t,-.6),a=r3.clone().addScaledVector(e,(r-1.5)*.014).addScaledVector(t,(Math.random()-.5)*.012).normalize(),o=new va,s=new K(new Tu(.14,.16,1.8,6),new el({color:0xffc668}));s.rotation.x=Math.PI/2;let c=new bc(new oc({map:xy(),color:0xff6b1c,transparent:!0,blending:2,depthWrite:!1}));c.position.z=1.1,c.scale.set(2.4,2.4,1),o.add(s,c),o.position.copy(i),o.quaternion.copy(this.flight.quat),this.scene.add(o),this.rockets.push({id:o3(),holder:o,pos:i,vel:a.multiplyScalar(this.flight.speed+275),damage:Math.round(this.stats.missileDamage*.42),life:3.4,smokeAccum:0})}return this.sound.playMissile(),!0}_fireHarpoon(){if(this.harpoon&&this.harpoon.active)return this._releaseHarpoon(),!0;--this.missileAmmo,this.missileCooldown=.85,this.cameraShake=Math.min(1,this.cameraShake+.3),r3.set(0,0,-1).applyQuaternion(this.flight.quat).normalize();let e=this.flight.pos.clone().addScaledVector(r3,6),t=new K(new Eu(.32,2.8,5),new el({color:0xf2b544}));t.rotation.x=-Math.PI/2,t.position.copy(e),t.quaternion.copy(this.flight.quat),this.scene.add(t);let n=new uu(new Ss().setFromPoints([this.flight.pos.clone(),e.clone()]),new nu({color:0xd8cfc2}));return this.scene.add(n),this.harpoon={active:!0,mode:`flying`,spear:t,cable:n,pos:e,vel:r3.clone().multiplyScalar(this.flight.speed+340),hookedEnemy:null,hookedPod:null,timer:1.6,damage:this.stats.missileDamage},this.sound.playMissile(),!0}_releaseHarpoon(){if(this.harpoon){try{this.scene.remove(this.harpoon.spear)}catch{}try{this.scene.remove(this.harpoon.cable)}catch{}this.harpoon.cable?.geometry&&this.harpoon.cable.geometry.dispose(),this.harpoon=null}}_updateHarpoon(e){let t=this.harpoon;if(!t||!t.active)return;if(t.timer-=e,t.mode===`flying`){t.pos.addScaledVector(t.vel,e),t.spear.position.copy(t.pos);for(let e of this.cargoPods)if(!e.collected&&t.pos.distanceTo(e.pos)<34){t.mode=`reeling_pod`,t.hookedPod=e,t.timer=2,this._triggerHitMarker(!1),this._emitRadio(`SPARKS (Wingman)`,`Harpoon latched onto a salvage pod — reeling it in!`);break}if(t.mode===`flying`){for(let e of this.enemies)if(e.alive&&!e.crashing&&t.pos.distanceTo(e.pos)<28){t.mode=`hooked_enemy`,t.hookedEnemy=e,t.timer=6,this.cameraShake=Math.min(1,this.cameraShake+.4),this._damageEnemy(e,Math.round(t.damage*.45)),this._spawnHitSparks(e.pos,10),this._triggerHitMarker(!1),this._emitRadio(`RIVET (Wingman)`,`Harpoon locked into ${e.callsign}! Dragging them down!`);break}}if(t.timer<=0||t.pos.distanceTo(this.flight.pos)>520){this._releaseHarpoon();return}}else if(t.mode===`hooked_enemy`){let n=t.hookedEnemy;if(!n||!n.alive||n.crashing||t.timer<=0||n.pos.distanceTo(this.flight.pos)>560){this._releaseHarpoon();return}let r=E4.subVectors(this.flight.pos,n.pos);r.length()>45&&(r.normalize(),n.pos.addScaledVector(r,42*e),n.speed=Math.max(48,n.speed-28*e)),this._damageEnemy(n,16*e),Math.random()<.35&&this._spawnHitSparks(n.pos,2),t.pos.copy(n.pos),t.spear.position.copy(n.pos)}else if(t.mode===`reeling_pod`){let n=t.hookedPod;if(!n||n.collected){this._releaseHarpoon();return}if(n.pos.lerp(this.flight.pos,Math.min(1,e*4.2)),n.mesh.position.copy(n.pos),t.pos.copy(n.pos),t.spear.position.copy(n.pos),n.pos.distanceTo(this.flight.pos)<22||t.timer<=0){n.collected=!0,this.scene.remove(n.mesh),this.save.scrap+=n.scrap,this.save.alloy=(this.save.alloy||0)+n.alloy,this.fuel=Math.min(this.stats.maxFuel,this.fuel+n.fuel),this.sessionScrap+=n.scrap,this._persistResources(),this._emitRadio(`MAGS (Crew Boss)`,`Pod reeled in! +${n.scrap} scrap, +${n.alloy} alloy, +${n.fuel} fuel.`),this._releaseHarpoon();return}}let n=t.cable.geometry.attributes.position;n.setXYZ(0,this.flight.pos.x,this.flight.pos.y-1,this.flight.pos.z),n.setXYZ(1,t.pos.x,t.pos.y,t.pos.z),n.needsUpdate=!0}_updateRockets(e){for(let t=this.rockets.length-1;t>=0;t--){let n=this.rockets[t];n.life-=e,n.pos.addScaledVector(n.vel,e),n.holder.position.copy(n.pos),n.smokeAccum+=e,n.smokeAccum>.05&&(n.smokeAccum=0,this._spawnSmokePuff(n.pos,3.2,!1));let r=!1;for(let e of this.enemies)if(e.alive&&!e.crashing&&e.pos.distanceTo(n.pos)<18){this._damageEnemy(e,n.damage),this._spawnHitSparks(n.pos,8),this._spawnDebris(n.pos,3),r=!0;break}if(!r){for(let e of this.groundUnits)if(e.alive&&!e.isFriendly&&e.pos.distanceTo(n.pos)<24){this._damageGroundUnit(e,n.damage*1.35),r=!0;break}}if(!r&&this.boss&&this.boss.alive){for(let e of this.boss.cores)if(e.alive&&e.localPos.clone().applyMatrix4(this.boss.meshObj.root.matrixWorld).distanceTo(n.pos)<26){this._damageBoss(n.damage*1.25),r=!0;break}}let i=Z(n.pos.x,n.pos.z);(r||n.life<=0||n.pos.y<=i+1)&&((r||n.pos.y<=i+1)&&this._spawnExplosion(n.pos,.75),this.scene.remove(n.holder),this.rockets.splice(t,1))}}_spawnCargoPods(){let e=[{x:520,z:-900},{x:-680,z:-1450},{x:1450,z:-1950}],t=this.flight.pos;for(let n=0;n<e.length;n++){let r=t.x+e[n].x,i=t.z+e[n].z,a=Math.max(Z(r,i)+45,165),o=new va,s=new K(new q(5.5,4.2,5.5),new J({color:0xc98a2c,roughness:.65,metalness:.45})),c=new K(new sp(5.8,10,6,0,Math.PI*2,0,Math.PI*.5),new J({color:0xd9cbb8,roughness:.9,side:2}));c.position.y=7.5;let l=new bc(new oc({map:xy(),color:0xffc648,transparent:!0,opacity:.75,blending:2,depthWrite:!1}));l.scale.set(14,14,1),l.position.y=2.5,o.add(s,c,l),o.position.set(r,a,i),this.scene.add(o),this.cargoPods.push({id:o3(),mesh:o,pos:new U(r,a,i),scrap:55+n*20,alloy:1+n%2,fuel:20,collected:!1})}}_spawnWingmen(){let e=[{callsign:`Sparks`,offset:new U(-28,3,22),style:`sparrow`},{callsign:`Rivet`,offset:new U(28,5,24),style:`viper`}];for(let t of e){let e=s4({style:t.style,paintId:this.save.paintId,sigilId:this.save.sigilId,isEnemy:!1}),n=this.flight.pos.clone().add(t.offset);n.y=Math.max(n.y,Z(n.x,n.z)+35),e.root.position.copy(n),this.scene.add(e.root),this.wingmen.push({id:o3(),callsign:t.callsign,offset:t.offset,meshObj:e,pos:n,quat:this.flight.quat.clone(),speed:Math.max(95,this.stats.cruiseSpeed),fireCooldown:.8+Math.random()*.6})}}setWingmanOrder(e){return[`attack`,`cover`,`hunt`,`regroup`].includes(e)&&(this.wingmanOrder=e,this._emitRadio(`SPARKS (Wingman)`,{attack:`Copy, locking onto your target now!`,cover:`On your six, boss — keeping bogeys off your tail.`,hunt:`Weapons free! Going hunting across the sector.`,regroup:`Forming up on your wings, leader.`}[e])),this.wingmanOrder}applyEnvironmentSettings(){if(!this.world)return;let e=this.save.settings.weatherPref&&this.save.settings.weatherPref!==`auto`?this.save.settings.weatherPref:this.mission?this.mission.weather:`clear`,t=this.save.settings.timeOfDay||this.mission?.timeOfDay||`day`;this.world.setEnvironment({weather:e,timeOfDay:t,sunLight:this._sunLight,hemiLight:this._hemiLight})}spawnRivalAce(e=`vex`){let t=e2(e)||Ey[0],n=new U(0,0,-1).applyQuaternion(this.flight.quat),r=this.flight.pos.x+n.x*1100+250,i=this.flight.pos.z+n.z*1100,a=Math.max(this.flight.pos.y+60,Z(r,i)+180),o=this._spawnEnemy(`ace`,t.callsign,r,a,i,t.id);return this._emitRadio(t.callsign.toUpperCase(),t.taunt),o}syncActiveJob(){this.stats=E(this.save);let e=this.save.activeJob;if(e&&!this._jobEntityIds.has(e.id)){if(this._jobEntityIds.add(e.id),e.type===`bounty`){let t=Math.max(280,Z(e.targetX,e.targetZ)+180);this._spawnEnemy(`elite`,`Cinder-Jaw (Bounty)`,e.targetX,t,e.targetZ,null,`bounty`),this._emitRadio(`MAGS (Crew Boss)`,`Bounty contract active: hunt down Cinder-Jaw marked on your radar.`)}else if(e.type===`escort`){let t=Math.max(280,Z(e.targetX,e.targetZ)+160);this._spawnEnemy(`raider`,`Convoy Raider 1`,e.targetX-180,t,e.targetZ,null,`escort`),this._spawnEnemy(`elite`,`Convoy Raider 2`,e.targetX+180,t+30,e.targetZ-160,null,`escort`),this._emitRadio(`MAGS (Crew Boss)`,`Escort contract active: shoot down the 2 raiders targeting our supply run.`)}else e.type===`salvage`?(this._spawnWreck(e.targetX,e.targetZ,`Courier Black-Box`,`elite`,null,`salvage`),this._emitRadio(`MAGS (Crew Boss)`,`Salvage hunt active: land beside the Courier Black-Box wreck and strip it.`)):e.type===`cargo`&&this._emitRadio(`MAGS (Crew Boss)`,`Cargo loaded (+${e.cargoWeight}t weight). Land at ${e.destTownName} to collect ${e.rewardScrap} scrap!`)}}_completeActiveJob(e=`Side job complete!`){let t=this.save.activeJob;t&&(this.save.scrap+=t.rewardScrap||200,this.save.alloy=(this.save.alloy||0)+(t.rewardAlloy||2),this.save.completedJobsCount=(this.save.completedJobsCount||0)+1,this.save.stats.jobsCompleted=(this.save.stats.jobsCompleted||0)+1,t.regionId&&t.controlShift&&i2(this.save,t.regionId,t.controlShift),this.sessionScrap+=t.rewardScrap||200,this.save.activeJob=null,this.stats=E(this.save),x(this.save),this._emitRadio(`MAGS (Crew Boss)`,`${e} +${t.rewardScrap} scrap, +${t.rewardAlloy} alloy paid!`))}_updateWingmen(e){let t=new U(0,0,-1).applyQuaternion(this.flight.quat),n=new U(1,0,0).applyQuaternion(this.flight.quat),r=new U(0,1,0).applyQuaternion(this.flight.quat);for(let i of this.wingmen){let a=null,o=this.enemies.filter(e=>e.alive&&!e.crashing),s;if(this.wingmanOrder===`attack`){let e=this.getSelectedTarget();a=e&&e.kind===`enemy`?e.ref:o[0]||null}else if(this.wingmanOrder===`cover`){let e=1/0;for(let t of o){let n=t.pos.distanceTo(this.flight.pos);n<e&&(e=n,a=t)}}else if(this.wingmanOrder===`hunt`){let e=1/0;for(let t of o){let n=t.pos.distanceTo(i.pos);n<e&&(e=n,a=t)}}this.wingmanOrder===`regroup`||!a?(s=this.flight.pos.clone().addScaledVector(n,i.offset.x).addScaledVector(r,i.offset.y).addScaledVector(t,-i.offset.z),s.y=Math.max(s.y,Z(s.x,s.z)+28)):s=E4.subVectors(a.pos,i.pos).length()>220?a.pos.clone():a.pos.clone().add(new U(i.offset.x*2,18,i.offset.z*2));let c=e3.subVectors(s,i.pos),l=c.length();if(l>1){c.normalize();let t=new Sr().setFromUnitVectors(new U(0,0,-1),c);i.quat.slerp(t,Math.min(1,e*2.8))}let u=t3.set(0,0,-1).applyQuaternion(i.quat),d=this.wingmanOrder===`regroup`?Math.max(85,this.flight.speed+Math.min(50,l*.4)):Math.max(115,this.stats.cruiseSpeed*1.05);i.speed=xr.lerp(i.speed,d,Math.min(1,e*2.5)),i.pos.addScaledVector(u,i.speed*e);let f=Z(i.pos.x,i.pos.z)+24;if(i.pos.y<f&&(i.pos.y=f),i.meshObj.root.position.copy(i.pos),i.meshObj.root.quaternion.copy(i.quat),i.meshObj.updateVisuals(e,.78,!1,!1),i.fireCooldown=Math.max(0,i.fireCooldown-e),a&&i.fireCooldown<=0){let e=E4.subVectors(a.pos,i.pos);if(e.length()<680&&e.normalize().dot(u)>.84){i.fireCooldown=.42;let t=e.clone().multiplyScalar(i.speed+420);this._spawnTracer(i.pos.clone().addScaledVector(u,6),t,!0,10)}}}}_triggerHitMarker(e=!1){this.hitMarkerTimer=e?.42:.22,this.hitMarkerKill=e}_spawnHitSparks(e,t=6){let n=xy();for(let r=0;r<t;r++){let t=new bc(new oc({map:n,color:r%2==0?0xffe488:0xff7b28,transparent:!0,opacity:.95,blending:2,depthWrite:!1}));t.position.copy(e);let i=2.2+Math.random()*2.5;t.scale.set(i,i,1),this.scene.add(t),this.particles.push({sprite:t,vel:new U((Math.random()-.5)*85,(Math.random()-.3)*75,(Math.random()-.5)*85),life:.35+Math.random()*.25,maxLife:.6,grow:-1.5})}}_spawnDebris(e,t=5){let n=new q(1.1,.22,1.4);for(let r=0;r<t;r++){let t=new K(n,new J({color:r%2==0?6044196:3156518,roughness:.8,metalness:.5}));t.position.copy(e),this.scene.add(t),this.debris.push({mesh:t,vel:new U((Math.random()-.5)*70,15+Math.random()*40,(Math.random()-.5)*70),rotVel:new U((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12),life:1.6+Math.random()*.9})}}_updateDebris(e){for(let t=this.debris.length-1;t>=0;t--){let n=this.debris[t];n.life-=e,n.vel.y-=28*e,n.mesh.position.addScaledVector(n.vel,e),n.mesh.rotation.x+=n.rotVel.x*e,n.mesh.rotation.y+=n.rotVel.y*e,n.mesh.rotation.z+=n.rotVel.z*e,n.life<=0&&(this.scene.remove(n.mesh),this.debris.splice(t,1))}}_spawnTracer(e,t,n,r){let i=new K(new q(.28,.28,4.8),new el({color:n?0xffe078:0xff5436}));i.position.copy(e),i.lookAt(e.clone().add(t)),this.scene.add(i),this.projectiles.push({mesh:i,pos:e,vel:t,fromPlayer:n,damage:r,life:2.1})}_spawnExplosion(e,t=1){let n=function(){if(uy)return uy;let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,60);return n.addColorStop(0,`rgba(255,255,240,1)`),n.addColorStop(.25,`rgba(255,215,90,0.95)`),n.addColorStop(.55,`rgba(245,95,22,0.65)`),n.addColorStop(.85,`rgba(130,30,10,0.2)`),n.addColorStop(1,`rgba(40,10,5,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),uy=new bu(e),uy.needsUpdate=!0,uy}(),r=Sy();for(let i=0;i<8;i++){let a=i<4,o=new bc(new oc({map:a?n:r,color:a?0xffffff:5391420,transparent:!0,blending:a?2:1,depthWrite:!1}));o.position.copy(e).add(new U((Math.random()-.5)*6*t,(Math.random()-.5)*6*t,(Math.random()-.5)*6*t));let s=(a?16:12)*t;o.scale.set(s,s,1),this.scene.add(o),this.particles.push({sprite:o,vel:new U((Math.random()-.5)*26*t,10+Math.random()*18*t,(Math.random()-.5)*26*t),life:a?.65:1.4,maxLife:a?.65:1.4,grow:(a?18:22)*t})}this.sound.playExplosion()}_spawnSmokePuff(e,t=7,n=!0){let r=new bc(new oc({map:Sy(),color:n?4537142:0xd6c6b2,transparent:!0,opacity:.72,depthWrite:!1}));r.position.copy(e),r.scale.set(t,t,1),this.scene.add(r),this.particles.push({sprite:r,vel:new U((Math.random()-.5)*4,8+Math.random()*5,(Math.random()-.5)*4),life:1.8,maxLife:1.8,grow:7})}_emitRadio(e,t){this.cb.onRadio&&this.cb.onRadio({speaker:e,text:t})}_gatherInputs(e){let t=this.save.settings.controlSensitivity??.45,n=this.save.settings.tiltSensitivity??.45;if(this.qaOverrideInput){let e=this.qaOverrideInput,n=e.rawX||0,r=e.rawY||0;e.applyShaping&&(n=D(n,t),r=D(r,t));let i=O(n,r,this.save.settings);return{pitchInput:i.pitchInput,rollInput:i.rollInput,yawInput:e.yawInput||0,throttle:e.throttle==null?this.flight.throttle:e.throttle,airbrake:!!e.airbrake,boost:!!e.boost,fireGun:!!e.fireGun}}let r=0,i=0,a=0,o=this.touchInput.throttle==null?this.flight.throttle:this.touchInput.throttle,s=this.touchInput.airbrake,c=!!this.touchInput.boost,l=this.touchInput.firingGun;if((this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`))&&--r,(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`))&&(r+=1),(this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`))&&--i,(this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`))&&(i+=1),this.keys.has(`KeyQ`)&&--a,this.keys.has(`KeyE`)&&(a+=1),(this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)||this.keys.has(`Equal`))&&(o=Math.min(1,o+e*.65),this.touchInput.throttle=o),(this.keys.has(`ControlLeft`)||this.keys.has(`ControlRight`)||this.keys.has(`Minus`))&&(o=Math.max(0,o-e*.65),this.touchInput.throttle=o),this.keys.has(`KeyB`)&&(s=!0),(this.keys.has(`KeyV`)||o>=.99&&(this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)))&&(c=!0),this.keys.has(`Space`)&&(l=!0),r!==0&&(r=D(r,t,.05,1.4)),i!==0&&(i=D(i,t,.05,1.4)),(Math.abs(this.touchInput.rawX)>.005||Math.abs(this.touchInput.rawY)>.005)&&(r+=D(this.touchInput.rawX,t,.08,2.1),i+=D(this.touchInput.rawY,t,.08,2.1)),this.save.settings.tiltSteering&&this.tiltInput.active&&(r+=D(this.tiltInput.rawX,n,.07,1.95),i+=D(this.tiltInput.rawY,n,.07,1.95)),navigator.getGamepads){let t=navigator.getGamepads(),n=t&&t[0];if(n){let t=Math.abs(n.axes[0]||0)>.12?n.axes[0]:0,a=Math.abs(n.axes[1]||0)>.12?n.axes[1]:0;r+=t,i+=a,n.buttons[7]&&n.buttons[7].pressed&&(o=Math.min(1,o+e*.6)),n.buttons[6]&&n.buttons[6].pressed&&(o=Math.max(0,o-e*.6)),n.buttons[0]&&n.buttons[0].pressed&&(l=!0),n.buttons[1]&&n.buttons[1].pressed&&this.fireMissile(),n.buttons[2]&&n.buttons[2].pressed&&this.deployFlare(),n.buttons[3]&&n.buttons[3].pressed&&(s=!0)}}r=xr.clamp(r,-1,1),i=xr.clamp(i,-1,1);let u=O(r,i,this.save.settings);return{pitchInput:u.pitchInput,rollInput:u.rollInput,yawInput:xr.clamp(a,-1,1),throttle:o,airbrake:s,boost:c,fireGun:l}}_loop(){if(this.disposed)return;requestAnimationFrame(()=>this._loop());let e=performance.now(),t=Math.min(.05,Math.max(.001,(e-this.lastTime)/1e3));this.lastTime=e,this.fpsAccum+=t,this.fpsFrames+=1,this.fpsAccum>=1&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0,this.save.settings.quality===`auto`&&this.currentFps<36&&this.renderer.setPixelRatio(1)),!this.paused&&!this.ended&&this._step(t),this._updateCamera(t),this.renderer.render(this.scene,this.camera),this._drawHudOverlay()}_step(e){if(this.elapsed+=e,this.gunCooldown=Math.max(0,this.gunCooldown-e),this.missileCooldown=Math.max(0,this.missileCooldown-e),this.flareCooldown=Math.max(0,this.flareCooldown-e),this.mission&&this.mission.chatter&&!this.missionComplete)for(let e of this.mission.chatter)this.elapsed>=e.at&&!this.chatterTriggered.has(e.at)&&(this.chatterTriggered.add(e.at),this._emitRadio(e.speaker,e.text));let t=this._gatherInputs(e);t.fireGun&&this.fireGun();let n=this.save.settings.flightMode===`sim`?.85:.42,r=(.12+t.throttle*n)*this.stats.fuelBurnMult*e,i=this.damage.fuelTank<60?(1-this.damage.fuelTank/60)*1.15*(1-(this.stats.leakResist||0)):0;if(this.fuel=Math.max(0,this.fuel-r-i*e),_4(this.flight,this.stats,this.save.settings,t,e,this.fuel>.1,{damage:this.damage,turbulence:this.world?.turbulence||0}),this.cameraShake=Math.max(0,this.cameraShake-e*2.4),this.hitMarkerTimer=Math.max(0,this.hitMarkerTimer-e),this.playerMesh&&this.playerMesh.applyDamageVisuals&&this.playerMesh.applyDamageVisuals(this.damage),this._dmgSmokeAccum+=e,this._dmgSmokeAccum>.14&&(this._dmgSmokeAccum=0,this.damage.engine<65&&this._spawnSmokePuff(this.flight.pos.clone(),this.damage.engine<40?9:6,!0),this.damage.fuelTank<60&&this.fuel>0&&this._spawnSmokePuff(this.flight.pos.clone(),4.5,!1)),this._syncPlayerMesh(),this.playerMesh.updateVisuals(e,this.flight.throttle,this.flight.gearDown,this.flight.boosting),this._sunLight&&(this._sunLight.position.set(this.flight.pos.x+180,this.flight.pos.y+240,this.flight.pos.z-240),this._sunLight.target.position.copy(this.flight.pos)),this._dustAccum+=e,this._dustAccum>.09&&this.flight.speed>28&&this.flight.altitudeAGL<28){this._dustAccum=0;let e=Z(this.flight.pos.x,this.flight.pos.z);this._spawnSmokePuff(new U(this.flight.pos.x,e+2.2,this.flight.pos.z),8+this.flight.speed*.04,!1)}if(this.save.settings.quality===`auto`&&(this._adaptiveAccum+=e,this._adaptiveFrames++,this._adaptiveAccum>=2.5)){let e=this._adaptiveFrames/this._adaptiveAccum;e<34&&this._adaptiveQualityTier!==`low`?(this._adaptiveQualityTier=this._adaptiveQualityTier===`high`?`med`:`low`,this._applyQuality()):e>54&&this._adaptiveQualityTier!==`high`&&(this._adaptiveQualityTier=`high`,this._applyQuality()),this._adaptiveAccum=0,this._adaptiveFrames=0}this.sound.updateEngineHum(this.flight.throttle,this.flight.speed/this.stats.maxSpeed,!this.flight.crashed),this.flight.justLanded&&(this.sound.playTouchdown(),this.save.stats.landings=(this.save.stats.landings||0)+1,x(this.save),this.flight.hardLandingDmg>0&&this._damagePlayer(this.flight.hardLandingDmg,`Rough touchdown!`)),this.flight.crashed&&!this.ended?(this._spawnExplosion(this.flight.pos,1.8),this._endSortie(!1,this.flight.crashReason||`Aircraft destroyed`)):(this.flight.onGround&&C2(this.flight.pos.x,this.flight.pos.z)&&this.flight.speed<12?(this.fuel<this.stats.maxFuel||this.hp<this.stats.maxHp)&&(this.fuel=Math.min(this.stats.maxFuel,this.fuel+e*22),this.hp=Math.min(this.stats.maxHp,this.hp+e*18),this.runwayRefuelNotified||(this.runwayRefuelNotified=!0,this._emitRadio(`MAGS (Crew Boss)`,`Welcome back on the strip! Crew is topping off your tanks and patching the hull.`))):this.runwayRefuelNotified=!1,this.world.update(this.flight.pos,e),this._updateTargetLock(e),this._updateEnemies(e),this._updateGroundUnits(e),this._updateBoss(e),this._updateProjectiles(e),this._updateMissiles(e),this._updateRockets(e),this._updateHarpoon(e),this._updateWingmen(e),this._updateDebris(e),this._updateFlares(e),this._updateWrecksAndExposure(e),this._updateParticles(e),this._checkObjectives(e),this.hudAccum+=e,this.hudAccum>=.08&&(this.hudAccum=0,this.cb.onHudUpdate&&this.cb.onHudUpdate(this.getHudSnapshot())))}_syncPlayerMesh(){this.playerMesh.root.position.copy(this.flight.pos),this.playerMesh.root.quaternion.copy(this.flight.quat),this.playerMesh.root.visible=this.cameraMode!==`cockpit`,this.cockpitFrame&&(this.cockpitFrame.visible=this.cameraMode===`cockpit`)}_updateCamera(e){if(this.cameraMode===`cockpit`){r3.set(0,0,-1).applyQuaternion(this.flight.quat),i3.set(0,1,0).applyQuaternion(this.flight.quat);let e=this.flight.pos.clone().addScaledVector(i3,1.35).addScaledVector(r3,1.8);this.cameraShake>.01&&(e.x+=(Math.random()-.5)*this.cameraShake*.45,e.y+=(Math.random()-.5)*this.cameraShake*.45),this.camera.position.copy(e),this.camera.quaternion.copy(this.flight.quat),this.cockpitFrame&&(this.cockpitFrame.position.copy(e),this.cockpitFrame.quaternion.copy(this.flight.quat)),this.camera.fov=74,this.camera.updateProjectionMatrix()}else{r3.set(0,0,-1).applyQuaternion(this.flight.quat),i3.set(0,1,0).applyQuaternion(this.flight.quat);let t=this.cameraMode===`far`,n=t?this.flight.boosting?41:37:this.flight.boosting?29.5:26,r=t?10.6:7.2,i=this.flight.pos.clone().addScaledVector(r3,-n).addScaledVector(i3,r);this.cameraShake>.01&&(i.x+=(Math.random()-.5)*this.cameraShake*1.4,i.y+=(Math.random()-.5)*this.cameraShake*1.4);let a=Z(i.x,i.z)+3.5;i.y<a&&(i.y=a);let o=this.flight.pos.clone().addScaledVector(r3,34);if(!this._camInited||this.camera.position.distanceTo(i)>120)this.camera.position.copy(i),this._camLookAt.copy(o),this._camInited=!0;else{let t=1-Math.exp(-6.2*e),n=1-Math.exp(-8.5*e);this.camera.position.lerp(i,t),this._camLookAt.lerp(o,n)}this.camera.lookAt(this._camLookAt);let s=60+this.flight.speed/this.stats.maxSpeed*14+(this.flight.boosting?6:0);this.camera.fov=xr.lerp(this.camera.fov,s,1-Math.exp(-4*e)),this.camera.updateProjectionMatrix()}}_updateTargetLock(e){let t=this.getSelectedTarget();if(t||(this.cycleTarget(),t=this.getSelectedTarget()),!t){this.lockProgress=0;return}r3.set(0,0,-1).applyQuaternion(this.flight.quat).normalize(),E4.copy(t.pos).sub(this.flight.pos);let n=E4.length(),r=E4.normalize().dot(r3);n<1750&&r>.84?(this.lockProgress=Math.min(1,this.lockProgress+e*.72*this.stats.lockSpeedMult),this.sound.playLockTone(e,this.lockProgress>=.98)):this.lockProgress=Math.max(0,this.lockProgress-e*1.2)}_updateEnemies(e){for(let t of this.enemies){if(!t.alive)continue;if(t.crashing){t.vel.y-=24*e,t.pos.addScaledVector(t.vel,e),t.meshObj.root.position.copy(t.pos),t.meshObj.root.rotation.z+=e*3.8,t.meshObj.root.rotation.x+=e*1.2,t.smokeAccum+=e,t.smokeAccum>=.08&&(t.smokeAccum=0,this._spawnSmokePuff(t.pos,8,!0));let n=Z(t.pos.x,t.pos.z);t.pos.y<=n+2&&(t.alive=!1,this.scene.remove(t.meshObj.root),this._spawnExplosion(new U(t.pos.x,n+2,t.pos.z),1.5),this._spawnWreck(t.pos.x,t.pos.z,t.callsign,t.type,t.aceId||null),this._emitRadio(`SPARKS (Wingman)`,`${t.callsign} hit the dirt! Wreck is smoking on your HUD—set down nearby to strip it!`));continue}t.aiTimer-=e;let n=this.friendlyRig&&this.friendlyRig.alive&&Math.random()<.01?this.friendlyRig.pos:this.flight.pos;E4.copy(n).sub(t.pos);let r=E4.length();t.aiTimer<=0&&(r<260?(t.aiState=`break`,t.turnDir=Math.random()>.5?1:-1,t.aiTimer=2.5+Math.random()*2):(t.aiState=`pursue`,t.aiTimer=3.5+Math.random()*3));let i=E4.clone().normalize();t.aiState===`break`&&i.set(-i.z*t.turnDir,.25,i.x*t.turnDir).normalize();let a=Z(t.pos.x,t.pos.z);t.pos.y<a+85&&(i.y=Math.max(i.y,.55)),t.pos.y>750&&(i.y=Math.min(i.y,-.3)),i.normalize();let o=t.vel.clone().normalize(),s=t.type===`ace`?2.4:t.type===`elite`?1.85:1.45;o.lerp(i,Math.min(1,e*s)).normalize(),t.vel.copy(o).multiplyScalar(t.speed),t.pos.addScaledVector(t.vel,e),t.meshObj.root.position.copy(t.pos),t.meshObj.root.lookAt(t.pos.clone().add(o.clone().multiplyScalar(-20))),t.meshObj.updateVisuals(e,.8,!1),t.hp<t.maxHp*.5&&(t.smokeAccum+=e,t.smokeAccum>.14&&(t.smokeAccum=0,this._spawnSmokePuff(t.pos,5.5,!0))),t.fireCooldown-=e,t.missileCooldown-=e;let c=e3.copy(this.flight.pos).sub(t.pos),l=c.length(),u=c.normalize().dot(o);if(l<850&&u>.9&&t.fireCooldown<=0){t.fireCooldown=t.type===`ace`?.35:.62;let e=new U((Math.random()-.5)*28,(Math.random()-.5)*28,(Math.random()-.5)*28),n=c.clone().multiplyScalar(420).add(e);this._spawnTracer(t.pos.clone(),n,!1,t.type===`ace`?7:4.5)}t.type!==`raider`&&l<1200&&l>300&&u>.88&&t.missileCooldown<=0&&(t.missileCooldown=t.type===`ace`?9:14,this._spawnEnemyMissile(t.pos.clone(),o))}}_spawnEnemyMissile(e,t){let n=new va,r=new bc(new oc({map:xy(),color:0xff4422,transparent:!0,blending:2}));r.scale.set(4.5,4.5,1),n.add(r),n.position.copy(e),this.scene.add(n),this.missiles.push({id:o3(),fromPlayer:!1,holder:n,pos:e,vel:t.clone().multiplyScalar(195),target:{pos:this.flight.pos,alive:!0},damage:24,life:5.5,decoyed:!1,smokeAccum:0})}_updateGroundUnits(e){let t=this.friendlyRig&&this.friendlyRig.alive?[...this.groundUnits,this.friendlyRig]:this.groundUnits;for(let n of t)if(n.alive&&(n.chasePlayer&&!n.isFriendly&&(E4.copy(this.flight.pos).sub(n.pos),E4.y=0,E4.length()>140?(E4.normalize().multiplyScalar(22),n.vel.lerp(E4,e*2)):n.vel.multiplyScalar(.9)),n.pos.x+=n.vel.x*e,n.pos.z+=n.vel.z*e,n.pos.y=Z(n.pos.x,n.pos.z),n.mesh.position.copy(n.pos),n.vel.lengthSq()>.2&&(n.mesh.rotation.y=Math.atan2(-n.vel.x,-n.vel.z)),!n.isFriendly&&(n.fireCooldown-=e,n.pos.distanceTo(this.flight.pos)<950&&n.fireCooldown<=0))){n.fireCooldown=n.type===`warrig`?1.15:1.5;let e=this.flight.pos.clone().sub(n.pos).normalize();e.x+=(Math.random()-.5)*.11,e.y+=(Math.random()-.5)*.11,e.z+=(Math.random()-.5)*.11,this._spawnTracer(n.pos.clone().add(new U(0,5,0)),e.multiplyScalar(340),!1,6)}}_updateBoss(e){let t=this.boss;if(!t||!t.alive)return;t.angle+=e*.085;let n=t.centerX+Math.cos(t.angle)*580,r=t.centerZ+Math.sin(t.angle)*580,i=t.pos.x,a=t.pos.z;if(t.pos.set(n,420+Math.sin(t.angle*2)*18,r),t.root.position.copy(t.pos),t.root.rotation.y=Math.atan2(-(n-i),-(r-a)),t.fireCooldown-=e,t.pos.distanceTo(this.flight.pos)<1400&&t.fireCooldown<=0){t.fireCooldown=.85;let e=this.flight.pos.clone().sub(t.pos).normalize();e.x+=(Math.random()-.5)*.14,e.y+=(Math.random()-.5)*.14,this._spawnTracer(t.pos.clone(),e.multiplyScalar(380),!1,7.5)}}_damageEnemy(e,t){if(e.alive&&!e.crashing&&(e.hp-=t,this._spawnHitSparks(e.pos,4),e.hp<=0)){this._triggerHitMarker(!0),this._spawnDebris(e.pos,7),this.cameraShake=Math.min(1,this.cameraShake+.35),e.crashing=!0,e.vel.y=-18,this._spawnExplosion(e.pos,1.1),this.sessionKills+=1,this.save.stats.kills=(this.save.stats.kills||0)+1;let t=x2(e.pos.x,e.pos.z);i2(this.save,t.id,e.aceId?-20:-6).liberated&&this._emitRadio(`MAGS (Crew Boss)`,`${t.name} liberated! Free Skyways now control the sector!`),e.aceId&&e.aceDef&&(this.save.defeatedAces.includes(e.aceId)||this.save.defeatedAces.push(e.aceId),this.save.stats.acesDefeated=(this.save.stats.acesDefeated||0)+1,this._emitRadio(e.aceDef.callsign.toUpperCase(),e.aceDef.defeatLine)),e.jobTag&&this.save.activeJob&&(e.jobTag===`bounty`?this._completeActiveJob(`Bounty target eliminated!`):e.jobTag===`escort`&&this.enemies.filter(t=>t.alive&&!t.crashing&&t.jobTag===`escort`&&t.id!==e.id).length===0&&this._completeActiveJob(`Convoy escort secured!`)),this.sessionScrap+=45,this.save.scrap+=45,x(this.save)}}_damageGroundUnit(e,t){if(e.alive&&!(e.isFriendly&&this.missionComplete)&&(e.hp-=t,e.hp<=0)){if(e.alive=!1,this.scene.remove(e.mesh),this._spawnExplosion(e.pos,1.4),e.isFriendly)this._endSortie(!1,`Our Crew Fuel Hauler was destroyed!`);else{this.sessionGroundKills+=1,this.save.stats.groundKills=(this.save.stats.groundKills||0)+1;let t=e.type===`warrig`?85:40;this.sessionScrap+=t,this.save.scrap+=t,x(this.save)}}}_damageBoss(e){let t=this.boss;if(!t||!t.alive)return;let n=t.cores.find(e=>e.alive);if(n){if(n.hp-=e,n.hp<=0){n.alive=!1,n.glow.visible=!1;let e=n.localPos.clone().applyMatrix4(t.root.matrixWorld);this._spawnExplosion(e,2);let r=t.cores.filter(e=>e.alive).length;this._emitRadio(`MAGS (Crew Boss)`,r>0?`Engine pod destroyed! ${r} left on the Dust Leviathan!`:`All four engine pods are down! Hit the main hull and finish the Leviathan!`)}}else t.hp-=e,t.hp<=0&&(t.alive=!1,this.scene.remove(t.root),this._spawnExplosion(t.pos,3.6),this.sessionScrap+=250,this.save.scrap+=250,x(this.save))}_damagePlayer(e,t=``,n=null){if(this.ended)return;this.hp=Math.max(0,this.hp-e),this.cameraShake=Math.min(1,this.cameraShake+Math.min(.65,e/30));let r=[`wings`,`engine`,`tail`,`fuelTank`],i=n&&this.damage[n]!==void 0?n:r[Math.floor(Math.random()*r.length)],a=this.damage[i];this.damage[i]=Math.max(0,+(this.damage[i]-e*1.45).toFixed(1)),a>=60&&this.damage[i]<60&&this._emitRadio(`MAGS (Crew Boss)`,{wings:`Wing spar sheared! Roll authority degraded — watch your stall speed!`,engine:`Engine smoking! Losing thrust — you can still limp back to an airstrip!`,tail:`Tail control cables hit! Pitch and yaw are sluggish!`,fuelTank:`Fuel tank punctured! We are leaking guzzoline!`}[i]),this._spawnHitSparks(this.flight.pos,5),this.hp<=0&&(this.flight.crashed=!0,this._spawnExplosion(this.flight.pos,1.8),this._endSortie(!1,t||`Shot down over the wasteland`))}_updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){let n=this.projectiles[t];n.life-=e,n.pos.addScaledVector(n.vel,e),n.mesh.position.copy(n.pos);let r=!1;if(n.fromPlayer){for(let e of this.enemies)if(e.alive&&!e.crashing&&n.pos.distanceTo(e.pos)<18){this._damageEnemy(e,n.damage),r=!0;break}if(!r){for(let e of this.groundUnits)if(e.alive&&n.pos.distanceTo(e.pos)<20){this._damageGroundUnit(e,n.damage),r=!0;break}}!r&&this.boss&&this.boss.alive&&n.pos.distanceTo(this.boss.pos)<62&&(this._damageBoss(n.damage),r=!0)}else n.pos.distanceTo(this.flight.pos)<11?(this._damagePlayer(n.damage,`Destroyed by enemy fire`),r=!0):this.friendlyRig&&this.friendlyRig.alive&&n.pos.distanceTo(this.friendlyRig.pos)<18&&(this._damageGroundUnit(this.friendlyRig,n.damage),r=!0);(r||n.life<=0||n.pos.y<Z(n.pos.x,n.pos.z))&&(this.scene.remove(n.mesh),this.projectiles.splice(t,1))}}_updateMissiles(e){this.incomingMissileWarning=!1;for(let t=this.missiles.length-1;t>=0;t--){let n=this.missiles[t];if(n.life-=e,!n.fromPlayer&&!n.decoyed&&(this.incomingMissileWarning=!0),n.target&&n.target.alive&&!n.decoyed){let t=n.fromPlayer?n.target.pos:this.flight.pos,r=E4.copy(t).sub(n.pos).normalize(),i=n.vel.clone().normalize();i.lerp(r,Math.min(1,e*(n.fromPlayer?4.8:2.6))).normalize();let a=n.fromPlayer?360:210;n.vel.copy(i).multiplyScalar(a)}n.pos.addScaledVector(n.vel,e),n.holder.position.copy(n.pos),n.holder.lookAt(n.pos.clone().add(n.vel.clone().multiplyScalar(-1))),n.smokeAccum+=e,n.smokeAccum>=.05&&(n.smokeAccum=0,this._spawnSmokePuff(n.pos,3.6,!1));let r=!1;if(n.fromPlayer){for(let e of this.enemies)if(e.alive&&!e.crashing&&n.pos.distanceTo(e.pos)<24){this._damageEnemy(e,n.damage),r=!0;break}if(!r){for(let e of this.groundUnits)if(e.alive&&n.pos.distanceTo(e.pos)<26){this._damageGroundUnit(e,n.damage),r=!0;break}}!r&&this.boss&&this.boss.alive&&n.pos.distanceTo(this.boss.pos)<68&&(this._damageBoss(n.damage),r=!0)}else!n.decoyed&&n.pos.distanceTo(this.flight.pos)<15&&(this._damagePlayer(n.damage,`Hit by enemy missile`),r=!0);(r||n.life<=0||n.pos.y<Z(n.pos.x,n.pos.z))&&(r&&this._spawnExplosion(n.pos,1),this.scene.remove(n.holder),this.missiles.splice(t,1))}}_updateFlares(e){for(let t=this.flareEntities.length-1;t>=0;t--){let n=this.flareEntities[t];n.life-=e,n.sprite.position.addScaledVector(n.vel,e),n.sprite.material.opacity=Math.max(0,n.life/3.2),n.life<=0&&(this.scene.remove(n.sprite),this.flareEntities.splice(t,1))}}_updateWrecksAndExposure(e){if(this.flight.onGround&&this.flight.speed<25?(this.nearbyTown=n2(this.flight.pos.x,this.flight.pos.z,750),this.nearbyTown&&this.save.activeJob&&this.save.activeJob.type===`cargo`&&this.save.activeJob.destTownId===this.nearbyTown.id&&this._completeActiveJob(`Cargo delivered to ${this.nearbyTown.name}!`)):this.nearbyTown=null,this.mode===`freeflight`&&!this._aceHuntSpawned&&this.elapsed>18&&!this.flight.onGround){let e=x2(this.flight.pos.x,this.flight.pos.z),t=r2(this.save,e.id);if(!t.isFree&&t.control>=60){let e=Ey.find(e=>e.gangId===t.gang.id);e&&(this._aceHuntSpawned=!0,this.spawnRivalAce(e.id))}}let t=null,n=1/0;for(let r of this.wrecks){let i=1+Math.sin(this.elapsed*5+r.id)*.18;if(!r.looted){r.built.beacon.scale.set(14*i,14*i,1),r.smokeAccum+=e,r.smokeAccum>=.42&&(r.smokeAccum=0,this._spawnSmokePuff(r.pos.clone().add(new U(0,3.5,0)),7.5,!0));let a=this.flight.pos.distanceTo(r.pos);a<n&&(n=a,t=r)}}if(this.nearbyWreck=this.flight.onGround&&this.flight.speed<22&&t&&n<135?t:null,this.flight.onGround&&!C2(this.flight.pos.x,this.flight.pos.z)){if(this.groundExposureTimer+=e,this.groundExposureTimer>12&&!this.groundRaidSpawned){this.groundRaidSpawned=!0;let e=Math.random()*Math.PI*2,t=this.flight.pos.x+Math.cos(e)*520,n=this.flight.pos.z+Math.sin(e)*520,r=this._spawnGroundUnit(`buggy`,`Gang Hunter Buggy`,t,n,0,0,!1);r.chasePlayer=!0,this._emitRadio(`SPARKS (Wingman)`,`Heads up! Gang flak buggy spotted closing on your position—grab the loot and take off!`)}}else this.groundExposureTimer=Math.max(0,this.groundExposureTimer-e*2),this.flight.onGround||(this.groundRaidSpawned=!1)}_updateParticles(e){for(let t=this.particles.length-1;t>=0;t--){let n=this.particles[t];n.life-=e,n.sprite.position.addScaledVector(n.vel,e);let r=n.sprite.scale.x+n.grow*e;n.sprite.scale.set(r,r,1),n.sprite.material.opacity=Math.max(0,n.life/n.maxLife),n.life<=0&&(this.scene.remove(n.sprite),this.particles.splice(t,1))}}_checkObjectives(e){if(!this.ended){if(this.mode===`campaign`&&this.mission&&this.missionComplete)this._updateRoamPatrols(e);else{if(this.mode===`campaign`&&this.mission){let e=this.enemies.filter(e=>e.alive&&!e.crashing).length,t=this.groundUnits.filter(e=>e.alive&&!e.chasePlayer).length,n=this.boss&&this.boss.alive?1:0;if(e===0&&t===0&&n===0){let e=this.mission.rewardScrap;this.sessionScrap+=e,this.save.scrap+=e,this.save.completedMissions.includes(this.mission.id)||this.save.completedMissions.push(this.mission.id),this.missionComplete=!0,this.completion={at:this.elapsed,reward:e,scrap:this.sessionScrap,kills:this.sessionKills,groundKills:this.sessionGroundKills,wrecksLooted:this.sessionWrecksLooted},this.postCompletion={wrecksLooted:0,scrap:0,fuel:0,gunAmmo:0,missiles:0,parts:[]},this.patrolTimer=0,this._updateRoamPatrols(0),this._persistResources(),this.sound.beep(660,.16,`triangle`,.07),this._emitRadio(`MAGS (Crew Boss)`,`Mission ${this.mission.code} complete! +${e} scrap is locked in. Keep salvaging until you choose END MISSION.`)}}if(this.mode!==`campaign`&&this.enemies.filter(e=>e.alive).length<2){let e=Math.random()*Math.PI*2;this._spawnEnemy(Math.random()>.65?`elite`:`raider`,`Wasteland Raider ${o3()}`,this.flight.pos.x+Math.cos(e)*1400,280+Math.random()*140,this.flight.pos.z+Math.sin(e)*1400)}}}}_spawnRoamPatrol(e=`air`){let t=this.flight.pos,n=new U(0,0,-1).applyQuaternion(this.flight.quat);n.y=0,n.lengthSq()<.001&&n.set(0,0,-1),n.normalize();let r=Math.atan2(n.z,n.x)+(Math.random()-.5)*1.8,i=a2/2-2e3,a=e=>Math.max(-i,Math.min(i,e));this.patrolCount+=1;let o=a(t.x+Math.cos(r)*1700),s=a(t.z+Math.sin(r)*1700);if(e===`ground`){let e=T2(o,s),t=this._spawnGroundUnit(`buggy`,`Gang Scout Buggy ${this.patrolCount}`,e.x,e.z,0,0,!1);return t.roamPatrol=!0,t}let c=this._spawnEnemy(Math.random()>.75?`elite`:`raider`,`Gang Patrol ${this.patrolCount}`,o,Math.max(280+Math.random()*120,Z(o,s)+160),s);return c.roamPatrol=!0,c}_updateRoamPatrols(e){if(this.patrolTimer-=e,this.patrolTimer>0)return;this.patrolTimer=6;let t=this.patrolCount===0,n=this.flight.pos,r=a2/2-2e3,i=e=>Math.max(-r,Math.min(r,e));for(let e of this.enemies)if(e.alive&&e.roamPatrol&&!e.crashing&&e.pos.distanceTo(n)>4500){let t=new U(0,0,-1).applyQuaternion(this.flight.quat);t.y=0,t.lengthSq()<.001&&t.set(0,0,-1),t.normalize();let r=i(n.x+t.x*1700+(Math.random()-.5)*600),a=i(n.z+t.z*1700+(Math.random()-.5)*600);e.pos.set(r,Math.max(300,Z(r,a)+160),a),e.meshObj.root.position.copy(e.pos)}let a=this.enemies.filter(e=>e.alive&&!e.crashing).length;if(t)for(;a<2;)this._spawnRoamPatrol(`air`),a++;else a<2&&this._spawnRoamPatrol(`air`);let o=this.groundUnits.find(e=>e.alive&&e.roamPatrol);if(!o)this._spawnRoamPatrol(`ground`);else if(o.pos.distanceTo(n)>5e3){let e=Math.random()*Math.PI*2,t=T2(n.x+Math.cos(e)*1500,n.z+Math.sin(e)*1500);o.pos.set(t.x,t.y,t.z),o.mesh.position.copy(o.pos)}if(this.enemies.length>80&&(this.enemies=this.enemies.filter(e=>e.alive)),this.groundUnits.length>40&&(this.groundUnits=this.groundUnits.filter(e=>e.alive)),this.wrecks.length>30){let e=new Set(this.wrecks.slice(-20));this.wrecks=this.wrecks.filter(t=>e.has(t)||!t.looted&&t.pos.distanceTo(n)<3e3?!0:(this.scene.remove(t.built.root),!1))}}endMission(){return!this.missionComplete||this.ended?!1:(this._endSortie(!0,`Mission ${this.mission.code} complete!`),!0)}_endSortie(e,t){if(this.ended)return;let n=!1;this.missionComplete&&!e&&(e=n=!0,t=`Mission ${this.mission.code} complete. Aircraft lost during free roam (${t.replace(/[.!]+$/,``)}). All rewards and salvage kept.`),this.ended=!0,this._persistResources(),this.sound.updateEngineHum(0,0,!1);let r=this.missionComplete;this.cb.onSortieEnd&&this.cb.onSortieEnd({missionComplete:r,lostAfterCompletion:n,missionReward:r?this.completion.reward:0,scrapAtCompletion:r?this.completion.scrap:0,postCompletion:r?{...this.postCompletion,parts:[...this.postCompletion.parts],kills:this.sessionKills-this.completion.kills,groundKills:this.sessionGroundKills-this.completion.groundKills,killScrap:this.sessionScrap-this.completion.scrap-this.postCompletion.scrap,totalScrap:this.sessionScrap-this.completion.scrap}:null,victory:e,summary:t,mode:this.mode,mission:this.mission,kills:this.sessionKills,groundKills:this.sessionGroundKills,wrecksLooted:this.sessionWrecksLooted,scrapEarned:this.sessionScrap,lootedParts:this.sessionLootedParts})}_projectToScreen(e){n3.copy(e).project(this.camera);let t=this.hudCanvas.width,n=this.hudCanvas.height;return{x:(n3.x*.5+.5)*t,y:(-n3.y*.5+.5)*n,inFront:n3.z<1&&n3.z>-1}}_drawHudOverlay(){let e=this.hudCtx,t=this.hudCanvas.width,n=this.hudCanvas.height;e.clearRect(0,0,t,n),this.flight.blackout>.02?(e.fillStyle=`rgba(0,0,0,${this.flight.blackout.toFixed(2)})`,e.fillRect(0,0,t,n)):this.flight.redout>.02&&(e.fillStyle=`rgba(180,20,15,${(this.flight.redout*.65).toFixed(2)})`,e.fillRect(0,0,t,n));let r=t*.5,i=n*.5;if(this.cameraMode===`cockpit`){let a=Math.max(-65,Math.min(65,this.flight.pitchDeg*2.1)),o=this.flight.rollDeg*Math.PI/180;e.save(),e.translate(r,i),e.rotate(-o),e.strokeStyle=`rgba(104, 214, 152, 0.62)`,e.lineWidth=1.5,e.beginPath(),e.moveTo(-82,a),e.lineTo(-28,a),e.moveTo(28,a),e.lineTo(82,a),e.stroke();for(let t of[-20,-10,10,20]){let n=a-t*2.1;e.beginPath(),e.moveTo(-36,n),e.lineTo(-16,n),e.moveTo(16,n),e.lineTo(36,n),e.stroke()}e.restore();let s=Math.min(350,t*.44),c=r-s/2,l=n-42-46;e.fillStyle=`rgba(16, 12, 9, 0.86)`,e.strokeStyle=`rgba(232, 162, 56, 0.65)`,e.lineWidth=1.3,e.fillRect(c,l,s,42),e.strokeRect(c,l,s,42),e.font=`bold 10px monospace`,e.textAlign=`left`;let u=this.damage.engine<40?`#ff4a36`:this.damage.engine<70?`#f2a93b`:`#68d698`,d=this.damage.wings<60?`#ff4a36`:`#68d698`,f=this.damage.tail<60?`#ff4a36`:`#68d698`,p=this.damage.fuelTank<60?`#ff4a36`:`#68d698`;e.fillStyle=`#f2e8d8`,e.fillText(`IAS ${Math.round(this.flight.speed*1.94)}KT`,c+10,l+15),e.fillText(`ALT ${Math.round(this.flight.altitudeAGL)}M`,c+10,l+32),e.fillStyle=u,e.fillText(`ENG ${Math.round(this.damage.engine)}%`,c+s*.35,l+15),e.fillStyle=d,e.fillText(`WNG ${Math.round(this.damage.wings)}%`,c+s*.35,l+32),e.fillStyle=f,e.fillText(`TIL ${Math.round(this.damage.tail)}%`,c+s*.68,l+15),e.fillStyle=p,e.fillText(`TNK ${Math.round(this.damage.fuelTank)}%`,c+s*.68,l+32)}if(this.hitMarkerTimer>0){let t=Math.min(1,this.hitMarkerTimer*4);e.strokeStyle=this.hitMarkerKill?`rgba(255, 76, 48, ${t})`:`rgba(255, 224, 128, ${t})`,e.lineWidth=this.hitMarkerKill?2.6:1.8;let n=this.hitMarkerKill?20:15;e.beginPath(),e.moveTo(r-n,i-n),e.lineTo(r-8,i-8),e.moveTo(r+n,i-n),e.lineTo(r+8,i-8),e.moveTo(r-n,i+n),e.lineTo(r-8,i+8),e.moveTo(r+n,i+n),e.lineTo(r+8,i+8),e.stroke()}this.cameraMode===`cockpit`&&(e.strokeStyle=`rgba(42, 30, 22, 0.85)`,e.lineWidth=10,e.beginPath(),e.moveTo(t*.14,n),e.lineTo(t*.24,n*.12),e.lineTo(t*.76,n*.12),e.lineTo(t*.86,n),e.stroke());let a=t*.5,o=n*.48;e.save(),e.translate(a,o),e.strokeStyle=`rgba(245, 194, 92, 0.72)`,e.lineWidth=1.6,e.beginPath(),e.moveTo(-18,0),e.lineTo(-6,0),e.moveTo(6,0),e.lineTo(18,0),e.moveTo(0,-14),e.lineTo(0,-5),e.stroke(),e.rotate(-xr.degToRad(this.flight.rollDeg));let s=xr.clamp(this.flight.pitchDeg*2.2,-70,70);e.strokeStyle=`rgba(130, 230, 170, 0.42)`,e.beginPath(),e.moveTo(-75,s),e.lineTo(-26,s),e.moveTo(26,s),e.lineTo(75,s),e.stroke(),e.restore();let c=this.getSelectedTarget(),l=this.getAllTargets();e.font=`bold 11px monospace`;for(let t of l){let n=this._projectToScreen(t.pos);if(!n.inFront)continue;let r=c&&c.id===t.id,i=Math.round(this.flight.pos.distanceTo(t.pos)),a=r?18:11;if(e.strokeStyle=r?this.lockProgress>=.75?`#ff4028`:`#ffb840`:`rgba(255,140,80,0.62)`,e.lineWidth=r?2.2:1.3,e.strokeRect(n.x-a,n.y-a,a*2,a*2),r&&(this.lockProgress>.05&&(e.beginPath(),e.arc(n.x,n.y,a+7,-Math.PI/2,-Math.PI/2+Math.PI*2*this.lockProgress),e.stroke()),e.fillStyle=this.lockProgress>=.75?`#ff5538`:`#ffd27a`,e.fillText(`${t.callsign} ${i}m`,n.x+a+6,n.y-4),this.lockProgress>=.75&&e.fillText(`LOCK`,n.x+a+6,n.y+10),t.vel&&i<1200)){let n=i/(this.flight.speed+520);t3.copy(t.pos).addScaledVector(t.vel,n);let r=this._projectToScreen(t3);r.inFront&&(e.strokeStyle=`#7dff9b`,e.lineWidth=1.8,e.beginPath(),e.arc(r.x,r.y,7,0,Math.PI*2),e.stroke())}}for(let t of this.wrecks){if(t.looted)continue;let n=this._projectToScreen(t.pos.clone().add(new U(0,12,0)));if(!n.inFront)continue;let r=Math.round(this.flight.pos.distanceTo(t.pos));e.strokeStyle=`#ffbe3d`,e.lineWidth=2,e.beginPath(),e.moveTo(n.x,n.y-11),e.lineTo(n.x+11,n.y),e.lineTo(n.x,n.y+11),e.lineTo(n.x-11,n.y),e.closePath(),e.stroke(),e.fillStyle=`#ffd573`,e.fillText(`WRECK ${r}m`,n.x+14,n.y+4)}let u=this._projectToScreen(new U(0,12,0));if(u.inFront){let t=Math.round(this.flight.pos.length());t>250&&(e.fillStyle=`rgba(120, 240, 165, 0.8)`,e.fillText(`BASE ${t}m`,u.x-24,u.y-6))}}getHudSnapshot(){let e=this.getAllTargets().length,t=this.wrecks.filter(e=>!e.looted).length;return{speedKt:Math.round(this.flight.speed*1.9438),speedMs:Math.round(this.flight.speed),altM:Math.round(this.flight.altitudeAGL),headingDeg:Math.round(this.flight.headingDeg),pitchDeg:+this.flight.pitchDeg.toFixed(1),rollDeg:+this.flight.rollDeg.toFixed(1),throttlePct:Math.round(this.flight.throttle*100),gForce:+this.flight.gForce.toFixed(1),onGround:this.flight.onGround,gearDown:this.flight.gearDown,airbrake:this.flight.airbrake,stalling:this.flight.stalling,hp:Math.round(this.hp),maxHp:this.stats.maxHp,fuel:Math.round(this.fuel),maxFuel:this.stats.maxFuel,gunAmmo:Math.round(this.gunAmmo),missileAmmo:Math.round(this.missileAmmo),flares:this.flares,scrap:this.save.scrap,alloy:this.save.alloy||0,specialType:this.stats.specialType||`missiles`,harpoonActive:!!(this.harpoon&&this.harpoon.active),harpoonMode:this.harpoon?this.harpoon.mode:null,wingmanOrder:this.wingmanOrder,wingmenCount:this.wingmen.length,weather:this.world?this.world.weather:`clear`,timeOfDay:this.world?this.world.timeOfDay:`day`,instrumentJam:this.world?this.world.instrumentJam:0,nearbyTown:this.nearbyTown?{id:this.nearbyTown.id,name:this.nearbyTown.name}:null,activeJob:this.save.activeJob?{id:this.save.activeJob.id,type:this.save.activeJob.type,title:this.save.activeJob.title}:null,regionOwner:r2(this.save,x2(this.flight.pos.x,this.flight.pos.z).id),damage:{wings:Math.round(this.damage.wings),engine:Math.round(this.damage.engine),tail:Math.round(this.damage.tail),fuelTank:Math.round(this.damage.fuelTank)},lockProgress:this.lockProgress,incomingMissile:this.incomingMissileWarning,cameraMode:this.cameraMode,flightMode:this.save.settings.flightMode,remainingTargets:e,unlootedWrecks:t,nearbyWreck:this.nearbyWreck?{id:this.nearbyWreck.id,callsign:this.nearbyWreck.callsign,loot:this.nearbyWreck.loot}:null,groundExposed:this.flight.onGround&&!C2(this.flight.pos.x,this.flight.pos.z),groundThreatPct:Math.min(100,Math.round(this.groundExposureTimer/12*100)),bossInfo:this.boss&&this.boss.alive?{callsign:this.boss.callsign,coresLeft:this.boss.cores.filter(e=>e.alive).length,hpPct:Math.round(this.boss.hp/this.boss.maxHp*100)}:null,radarBlips:this._getRadarBlips(),radarRange:this.radarRanges[this.radarRangeIdx],regionName:x2(this.flight.pos.x,this.flight.pos.z).name,boosting:this.flight.boosting,missionComplete:this.missionComplete,missionReward:this.completion?this.completion.reward:0,showMissionBanner:this.missionComplete&&this.elapsed-this.completion.at<6,nearestStrip:function(e,t){let n=h2[0],r=1/0;for(let i of h2){let a=Math.hypot(e-i.x,t-i.z);a<r&&(r=a,n=i)}return{strip:n,dist:r}}(this.flight.pos.x,this.flight.pos.z),fps:this.currentFps}}_getRadarBlips(){let e=[],t=this.radarRanges[this.radarRangeIdx]||2800,n=xr.degToRad(this.flight.headingDeg),r=Math.cos(n),i=Math.sin(n),a=(n,a)=>{let o=n.x-this.flight.pos.x,s=n.z-this.flight.pos.z,c=(o*r+s*i)/t,l=(-o*i+s*r)/t,u=Math.hypot(c,l),d=u>.92?.92/u:1;e.push({x:c*d,y:l*d,type:a})};for(let e of this.enemies)e.alive&&!e.crashing&&a(e.pos,`air`);for(let e of this.groundUnits)e.alive&&a(e.pos,`ground`);this.boss&&this.boss.alive&&a(this.boss.pos,`boss`),this.save.activeJob&&a({x:this.save.activeJob.targetX,z:this.save.activeJob.targetZ},`job`);for(let e of this.wingmen)a(e.pos,`wingman`);for(let e of this.cargoPods)e.collected||a(e.pos,`pod`);for(let e of this.wrecks)e.looted||a(e.pos,`wreck`);return e}setPaused(e){this.paused=!!e,this.paused&&this.sound.updateEngineHum(0,0,!1)}dispose(){this.disposed=!0,this.sound.stopEngineHum(),window.removeEventListener(`resize`,this._onResize),this._unsubOrient&&this._unsubOrient(),window.removeEventListener(`keydown`,this._onKeyDown),window.removeEventListener(`keyup`,this._onKeyUp),window.removeEventListener(`deviceorientation`,this._onDeviceOrientation);try{this.renderer.dispose()}catch{}this.container.innerHTML=``}},c3=class{constructor(e){this.container=e,this.disposed=!1,this.scene=new eo,this.scene.background=new G(1774093);let t=e.clientWidth||420,n=e.clientHeight||280;this.camera=new Tm(44,t/n,.5,200),this.camera.position.set(14,7.5,16),this.camera.lookAt(0,.5,0),this.renderer=new oy({antialias:!0}),this.renderer.setSize(t,n),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.innerHTML=``,e.appendChild(this.renderer.domElement);let r=new pm(0xffd29e,3875092,1.1),i=new th(0xffb56b,1.8);i.position.set(12,18,10);let a=new th(5417144,.9);a.position.set(-14,6,-12),this.scene.add(r,i,a);let o=new K(new Tu(9.5,10.2,.6,32),new J({color:2958109,roughness:.85,metalness:.35}));o.position.y=-2.2,this.scene.add(o),this.planeHolder=new va,this.scene.add(this.planeHolder),this.planeObj=null,this._onResize=()=>{if(this.disposed)return;let e=this.container.clientWidth||420,t=this.container.clientHeight||280;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)},window.addEventListener(`resize`,this._onResize),this._unsubOrient=C4(()=>this._onResize()),this.last=performance.now(),this._loop()}setPlane(e,t,n,r=null){this.planeObj&&this.planeHolder.remove(this.planeObj.root),this.planeObj=s4({style:e,paintId:t,sigilId:n,isEnemy:!1,partVisuals:r}),this.planeObj.root.position.y=.2,this.planeHolder.add(this.planeObj.root)}_loop(){if(this.disposed)return;requestAnimationFrame(()=>this._loop());let e=performance.now(),t=Math.min(.05,(e-this.last)/1e3);this.last=e,this.planeHolder.rotation.y+=t*.42,this.planeObj&&this.planeObj.updateVisuals(t,.25,!0),this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,window.removeEventListener(`resize`,this._onResize),this._unsubOrient&&this._unsubOrient();try{this.renderer.dispose()}catch{}this.container.innerHTML=``}};function l3(e,t,n){document.getElementById(`rsSettingsModal`)?.remove();let r=e.settings,i=Math.round((r.controlSensitivity??.45)*100),a=Math.round((r.tiltSensitivity??.45)*100),o=document.createElement(`div`);o.id=`rsSettingsModal`,o.className=`rs-modal-backdrop`,o.innerHTML=`
    <div class="rs-modal" role="dialog" aria-label="Settings">
      <div class="rs-modal-head">
        <h2>SETTINGS &amp; FLIGHT CONTROLS</h2>
        <button class="rs-btn rs-btn-ghost" id="btnCloseSettings" aria-label="Close">✕</button>
      </div>
      <div class="rs-modal-body">
        <div class="rs-setting-group">
          <div class="rs-setting-label">FLIGHT MODEL</div>
          <div class="rs-seg">
            <button class="rs-seg-btn ${r.flightMode===`arcade`?`active`:``}" id="setModeArcade" data-mode="arcade">
              ARCADE (Assisted)
            </button>
            <button class="rs-seg-btn ${r.flightMode===`sim`?`active`:``}" id="setModeSim" data-mode="sim">
              SIM (Stalls &amp; G-Forces)
            </button>
          </div>
          <p class="rs-setting-hint">
            Arcade mode gives smooth assisted handling and gentle auto-leveling. Sim mode enables aerodynamic stalls, G-force blackouts/redouts, and realistic takeoff/landing tolerances.
          </p>
        </div>

        <div class="rs-setting-group">
          <div class="rs-setting-label">CONTROL SMOOTHING &amp; SENSITIVITY</div>
          <div class="rs-slider-row">
            <div class="rs-slider-head">
              <span>Control Sensitivity</span>
              <strong id="lblControlSens">${i}%</strong>
            </div>
            <input type="range" id="rngControlSens" min="20" max="100" step="5" value="${i}" />
            <small>Lower = smoother, gentler small stick movements (expo curve + deadzone)</small>
          </div>
          <div class="rs-slider-row">
            <div class="rs-slider-head">
              <span>Tilt Sensitivity</span>
              <strong id="lblTiltSens">${a}%</strong>
            </div>
            <input type="range" id="rngTiltSens" min="20" max="100" step="5" value="${a}" />
            <small>Adjusts phone accelerometer steering response when Tilt Steering is ON</small>
          </div>
        </div>

        <div class="rs-setting-group">
          <div class="rs-setting-label">CONTROL AXES (STICK, TILT, KEYBOARD &amp; GAMEPAD)</div>
          <label class="rs-toggle-row">
            <span>
              <strong>Invert Y Axis (Pitch)</strong>
              <small>ON: pull stick down = nose UP (flight-sim style). OFF: push up = nose UP.</small>
            </span>
            <input type="checkbox" id="chkInvertY" ${r.invertY?`checked`:``} />
          </label>
          <label class="rs-toggle-row">
            <span>
              <strong>Invert X Axis (Roll)</strong>
              <small>Flips left/right roll direction on all controllers.</small>
            </span>
            <input type="checkbox" id="chkInvertX" ${r.invertX?`checked`:``} />
          </label>
          <label class="rs-toggle-row">
            <span>
              <strong>Swap X / Y Axes</strong>
              <small>Swaps pitch and roll axes across touch stick, tilt, keyboard, and gamepad.</small>
            </span>
            <input type="checkbox" id="chkSwapXY" ${r.swapXY?`checked`:``} />
          </label>
        </div>

        <div class="rs-setting-group">
          <div class="rs-setting-label">STEERING &amp; ASSIST</div>
          <label class="rs-toggle-row">
            <span>
              <strong>Auto-Level Wings (Arcade)</strong>
              <small>Gently levels wings and pitch when the stick is centered.</small>
            </span>
            <input type="checkbox" id="chkAutoLevel" ${r.autoLevel?`checked`:``} />
          </label>
          <label class="rs-toggle-row">
            <span>
              <strong>Tilt Steering (Phone Accelerometer)</strong>
              <small id="tiltHint">Tilt your phone in landscape to roll and pitch alongside the on-screen stick.</small>
            </span>
            <input type="checkbox" id="chkTiltSteering" ${r.tiltSteering?`checked`:``} />
          </label>
        </div>

        <div class="rs-setting-group">
          <div class="rs-setting-label">AUDIO &amp; GRAPHICS QUALITY</div>
          <label class="rs-toggle-row">
            <span>
              <strong>Engine &amp; Combat Audio</strong>
              <small>Procedural WebAudio turbine hum, guns, missile locks, and explosions.</small>
            </span>
            <input type="checkbox" id="chkSound" ${r.soundEnabled?`checked`:``} />
          </label>
          <div class="rs-seg" style="margin-top:8px;">
            <button class="rs-seg-btn ${r.quality===`auto`?`active`:``}" data-q="auto">AUTO</button>
            <button class="rs-seg-btn ${r.quality===`low`?`active`:``}" data-q="low">LOW</button>
            <button class="rs-seg-btn ${r.quality===`med`?`active`:``}" data-q="med">MED</button>
            <button class="rs-seg-btn ${r.quality===`high`?`active`:``}" data-q="high">HIGH</button>
          </div>
        </div>
        <div class="rs-setting-group">
          <div class="rs-setting-label">RENDER DISTANCE</div>
          <div class="rs-seg" id="segRenderDistance">
            <button class="rs-seg-btn ${(r.renderDistance??`far`)===`near`?`active`:``}" data-rd="near">NEAR</button>
            <button class="rs-seg-btn ${(r.renderDistance??`far`)===`medium`?`active`:``}" data-rd="medium">MEDIUM</button>
            <button class="rs-seg-btn ${(r.renderDistance??`far`)===`far`?`active`:``}" data-rd="far">FAR</button>
            <button class="rs-seg-btn ${(r.renderDistance??`far`)===`extreme`?`active`:``}" data-rd="extreme">EXTREME</button>
          </div>
          <p class="rs-setting-hint">
            How far you can see across the wasteland. FAR shows distant mesas, mountains and city skylines on the horizon. NEAR matches the old view distance; EXTREME reaches the edge of the 120 km map. Pick NEAR or MEDIUM if your phone runs slowly.
          </p>
        </div>
      </div>
      <div class="rs-modal-foot">
        <button class="rs-btn rs-btn-primary" id="btnDoneSettings">SAVE &amp; CLOSE</button>
      </div>
    </div>
  `,(document.getElementById(`app`)||document.body).appendChild(o);let s=()=>{x(e),t&&t(e.settings)};o.querySelectorAll(`[data-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{r.flightMode=e.dataset.mode,o.querySelectorAll(`[data-mode]`).forEach(t=>t.classList.toggle(`active`,t===e)),s()})}),o.querySelectorAll(`[data-q]`).forEach(e=>{e.addEventListener(`click`,()=>{r.quality=e.dataset.q,o.querySelectorAll(`[data-q]`).forEach(t=>t.classList.toggle(`active`,t===e)),s()})}),o.querySelectorAll(`[data-rd]`).forEach(e=>{e.addEventListener(`click`,()=>{r.renderDistance=e.dataset.rd,o.querySelectorAll(`[data-rd]`).forEach(t=>t.classList.toggle(`active`,t===e)),s()})});let c=o.querySelector(`#rngControlSens`),l=o.querySelector(`#lblControlSens`);c.addEventListener(`input`,()=>{let e=Math.max(20,Math.min(100,Number(c.value)||45));r.controlSensitivity=+(e/100).toFixed(2),l.textContent=e+`%`,s()});let u=o.querySelector(`#rngTiltSens`),d=o.querySelector(`#lblTiltSens`);u.addEventListener(`input`,()=>{let e=Math.max(20,Math.min(100,Number(u.value)||45));r.tiltSensitivity=+(e/100).toFixed(2),d.textContent=e+`%`,s()}),o.querySelector(`#chkAutoLevel`).addEventListener(`change`,e=>{r.autoLevel=e.target.checked,s()}),o.querySelector(`#chkInvertY`).addEventListener(`change`,e=>{r.invertY=e.target.checked,s()}),o.querySelector(`#chkInvertX`).addEventListener(`change`,e=>{r.invertX=e.target.checked,s()}),o.querySelector(`#chkSwapXY`).addEventListener(`change`,e=>{r.swapXY=e.target.checked,s()}),o.querySelector(`#chkTiltSteering`).addEventListener(`change`,async e=>{let t=e.target.checked,n=o.querySelector(`#tiltHint`);if(t&&window.DeviceOrientationEvent!==void 0&&typeof window.DeviceOrientationEvent.requestPermission==`function`)try{if(await window.DeviceOrientationEvent.requestPermission()!==`granted`){e.target.checked=!1,r.tiltSteering=!1,n.textContent=`Motion sensor permission was denied by the browser.`,s();return}}catch{}r.tiltSteering=t,s()}),o.querySelectorAll(`#segTimeOfDay .rs-seg-btn`).forEach(e=>{e.addEventListener(`click`,()=>{r.timeOfDay=e.dataset.tod,o.querySelectorAll(`#segTimeOfDay .rs-seg-btn`).forEach(t=>t.classList.toggle(`active`,t===e)),s()})}),o.querySelectorAll(`#segWeather .rs-seg-btn`).forEach(e=>{e.addEventListener(`click`,()=>{r.weatherPref=e.dataset.wp,o.querySelectorAll(`#segWeather .rs-seg-btn`).forEach(t=>t.classList.toggle(`active`,t===e)),s()})}),o.querySelector(`#chkSound`).addEventListener(`change`,e=>{r.soundEnabled=e.target.checked,s()});let f=()=>{o.remove(),n&&n()};o.querySelector(`#btnCloseSettings`).addEventListener(`click`,f),o.querySelector(`#btnDoneSettings`).addEventListener(`click`,f),o.addEventListener(`click`,e=>{e.target===o&&f()})}function u3(e,t){if(document.getElementById(`rsMapModal`)?.remove(),!e||!e.flight)return;let n=e.paused;e.setPaused(!0);let r=x2(e.flight.pos.x,e.flight.pos.z),i=r2(e.save,r.id),a=(e.flight.pos.x/1e3).toFixed(1),o=(e.flight.pos.z/1e3).toFixed(1),s=document.createElement(`div`);s.id=`rsMapModal`,s.className=`rs-modal-backdrop`,s.innerHTML=`
    <div class="rs-modal rs-map-modal" role="dialog" aria-label="Wasteland Tactical Map">
      <div class="rs-modal-head">
        <h2>WASTELAND TACTICAL MAP &bull; ${a2/1e3} km &times; ${a2/1e3} km</h2>
        <button class="rs-btn rs-btn-ghost" id="btnCloseMap" aria-label="Close">✕</button>
      </div>
      <div class="rs-map-body">
        <canvas id="worldMapCanvas" width="760" height="420"></canvas>
        <div class="rs-map-side">
          <div class="rs-map-stat"><span>REGION</span><strong>${r.name}</strong></div>
          <div class="rs-map-stat"><span>TERRITORY</span><strong style="color:${i.gang.color}">${i.gang.name} (${i.control}%)</strong></div>
          <div class="rs-map-stat"><span>SECTOR</span><strong>${a} km E, ${o} km S</strong></div>
          <div class="rs-map-stat"><span>AIRFIELDS</span><strong>${h2.length} Landable Strips</strong></div>
          <div class="rs-map-stat"><span>REGIONS</span><strong>${m2.length} Wasteland Zones</strong></div>
          <div class="rs-map-legend">
            <div><i style="background:#55ff88"></i> Your Aircraft</div>
            <div><i style="background:#e8c47a"></i> Landing Strip / Base</div>
            <div><i style="background:#ff4b33"></i> Enemy Aircraft</div>
            <div><i style="background:#ff9438"></i> Ground Convoy / Rig</div>
            <div><i style="background:#ffd573"></i> Smoking Wreck (Loot)</div>
            <div><i style="background:#8a7d72"></i> Rusted Interstate</div>
          </div>
        </div>
      </div>
      <div class="rs-modal-foot">
        <button class="rs-btn rs-btn-primary" id="btnDoneMap">RESUME FLIGHT</button>
      </div>
    </div>
  `,(document.getElementById(`app`)||document.body).appendChild(s);let c=s.querySelector(`#worldMapCanvas`),l=c.getContext(`2d`),u=c.width,d=c.height,f=74e3,p=e=>u*.5+e/f*(u*.9),m=e=>d*.5+e/f*(d*.9),h=l.createRadialGradient(u*.5,d*.5,40,u*.5,d*.5,u*.6);h.addColorStop(0,`#2a1d14`),h.addColorStop(1,`#150e09`),l.fillStyle=h,l.fillRect(0,0,u,d),l.strokeStyle=`rgba(232,162,56,0.1)`,l.lineWidth=1;for(let e=-3e4;e<=3e4;e+=1e4){let t=p(e);l.beginPath(),l.moveTo(t,0),l.lineTo(t,d),l.stroke()}for(let e=-3e4;e<=3e4;e+=1e4){let t=m(e);l.beginPath(),l.moveTo(0,t),l.lineTo(u,t),l.stroke()}for(let t of m2){let n=p(t.x),r=m(t.z),i=Math.max(20,t.radius/f*(u*.9)),a=r2(e.save,t.id);l.strokeStyle=a.gang.color,l.lineWidth=a.isFree?2:1.4,l.globalAlpha=.45,l.beginPath(),l.arc(n,r,i,0,Math.PI*2),l.stroke(),l.globalAlpha=1,l.fillStyle=a.gang.color,l.font=`bold 8px monospace`,l.textAlign=`center`,l.fillText(`${a.gang.name.split(` `)[0]} ${a.control}%`,n,r+13)}if(e.save?.activeJob){let t=p(e.save.activeJob.targetX),n=m(e.save.activeJob.targetZ);l.strokeStyle=`#d86aff`,l.lineWidth=2,l.beginPath(),l.arc(t,n,9,0,Math.PI*2),l.stroke(),l.fillStyle=`#d86aff`,l.font=`bold 9px monospace`,l.fillText(`JOB`,t,n-11)}for(let e of m2){let t=p(e.x),n=m(e.z),r=Math.max(18,e.radius/f*(u*.85)),i=l.createRadialGradient(t,n,4,t,n,r);i.addColorStop(0,e.color+`55`),i.addColorStop(1,e.color+`00`),l.fillStyle=i,l.beginPath(),l.arc(t,n,r,0,Math.PI*2),l.fill()}l.strokeStyle=`rgba(180,165,148,0.45)`,l.lineWidth=2.5,l.setLineDash([6,4]),l.beginPath(),l.moveTo(p(4500),m(-34e3)),l.lineTo(p(4500),m(32e3)),l.moveTo(p(-34e3),m(-5e3)),l.lineTo(p(34e3),m(-5e3)),l.stroke(),l.setLineDash([]);for(let e of h2){let t=p(e.x),n=m(e.z);l.fillStyle=`#e8c47a`,l.fillRect(t-3,n-7,6,14),l.strokeStyle=`#1a110b`,l.lineWidth=1,l.strokeRect(t-3,n-7,6,14)}l.font=`600 10px monospace`,l.textAlign=`center`;for(let e of m2){let t=p(e.x),n=m(e.z);l.fillStyle=`rgba(16,11,8,0.72)`;let r=l.measureText(e.name.toUpperCase()).width+8;l.fillRect(t-r/2,n-18,r,13),l.fillStyle=`#f2dec0`,l.fillText(e.name.toUpperCase(),t,n-8)}for(let t of e.wrecks){if(t.looted)continue;let e=p(t.pos.x),n=m(t.pos.z);l.fillStyle=`#ffd573`,l.beginPath(),l.moveTo(e,n-6),l.lineTo(e+5,n+5),l.lineTo(e-5,n+5),l.closePath(),l.fill()}for(let t of e.groundUnits){if(!t.alive)continue;let e=p(t.pos.x),n=m(t.pos.z);l.fillStyle=t.isFriendly?`#55ff88`:`#ff9438`,l.fillRect(e-3.5,n-3.5,7,7)}for(let t of e.enemies){if(!t.alive||t.crashing)continue;let e=p(t.pos.x),n=m(t.pos.z);l.fillStyle=`#ff4b33`,l.beginPath(),l.arc(e,n,4,0,Math.PI*2),l.fill()}if(e.boss&&e.boss.alive){let t=p(e.boss.pos.x),n=m(e.boss.pos.z);l.fillStyle=`#ff2244`,l.beginPath(),l.moveTo(t,n-9),l.lineTo(t+9,n),l.lineTo(t,n+9),l.lineTo(t-9,n),l.closePath(),l.fill()}let g=p(e.flight.pos.x),_=m(e.flight.pos.z);l.save(),l.translate(g,_),l.rotate(e.flight.headingDeg*Math.PI/180),l.fillStyle=`#55ff88`,l.strokeStyle=`#0d1f14`,l.lineWidth=1.5,l.beginPath(),l.moveTo(0,-9),l.lineTo(7,7),l.lineTo(0,3),l.lineTo(-7,7),l.closePath(),l.fill(),l.stroke(),l.restore(),l.fillStyle=`rgba(242,222,192,0.75)`,l.font=`10px monospace`,l.textAlign=`left`,l.fillText(`WORLD: ${a2/1e3} km x ${a2/1e3} km (${Math.round(o2/1e3)} km radius)`,12,d-12);let v=()=>{s.remove(),n||e.setPaused(!1),t&&t()};s.querySelector(`#btnCloseMap`).addEventListener(`click`,v),s.querySelector(`#btnDoneMap`).addEventListener(`click`,v),s.addEventListener(`click`,e=>{e.target===s&&v()})}function d3({town:e,save:t,engine:n=null,onClose:r}){document.getElementById(`rsTownModal`)?.remove(),e||(e=t2[0]);let i=n?n.paused:!1;n&&n.setPaused(!0);let a=`trade`,s=document.createElement(`div`);s.id=`rsTownModal`,s.className=`rs-modal-backdrop`;let u=()=>{s.remove(),n&&!i&&n.setPaused(!1),r&&r()},d=()=>{let r=E(t),i=r2(t,e.regionId),p=i.isFree?.9:1,h=n?n.fuel:t.fuel,g=n?n.hp:r.maxHp,_=n?n.damage:{wings:100,engine:100,tail:100,fuelTank:100},v=Math.max(0,Math.ceil(r.maxFuel-h)),y=Math.ceil(v*e.prices.fuel*p),b=n?n.gunAmmo:t.gunAmmo,S=n?n.missileAmmo:t.missileAmmo,C=Math.max(0,r.maxGunAmmo-b)+Math.max(0,r.maxMissiles-S)*25,w=Math.ceil(C*e.prices.ammo*p),T=100-_.wings+(100-_.engine)+(100-_.tail)+(100-_.fuelTank),D=Math.max(0,r.maxHp-g),O=D>1||T>1,k=Math.max(15,Math.ceil((D*.65+T*.35)*e.prices.repair*p)),A=t.partsInventory.filter(e=>t.equippedParts[e.slot]!==e.uid),j=function(e,t){let n=t2.filter(t=>t.id!==e.id),r=n[Math.floor((e.x+e.z+(t.completedJobsCount||0))%n.length+n.length)%n.length]||n[0],i=Math.round(Math.hypot(r.x-e.x,r.z-e.z)/1e3);return[{id:`job_bounty_${e.id}`,type:`bounty`,title:`Bounty: "Cinder-Jaw" Raider`,desc:`Hunt down a wanted gang captain harassing flights near ${e.name}.`,townId:e.id,regionId:e.regionId,targetX:e.x+1400,targetZ:e.z-1600,rewardScrap:260,rewardAlloy:3,controlShift:-18},{id:`job_cargo_${e.id}_${r.id}`,type:`cargo`,title:`Cargo Run → ${r.name}`,desc:`Haul heavy salvage crates (+0.28t weight) ${i} km to ${r.name} and land safely.`,townId:e.id,destTownId:r.id,destTownName:r.name,regionId:r.regionId,targetX:r.x,targetZ:r.z,cargoWeight:.28,rewardScrap:240+i*6,rewardAlloy:2,controlShift:-10},{id:`job_escort_${e.id}`,type:`escort`,title:`Convoy Escort: ${e.name} Supply`,desc:`Intercept 2 gang interceptors threatening a friendly supply hauler near ${e.name}.`,townId:e.id,regionId:e.regionId,targetX:e.x-1200,targetZ:e.z-1500,rewardScrap:280,rewardAlloy:3,controlShift:-15},{id:`job_salvage_${e.id}`,type:`salvage`,title:`Salvage Hunt: Black-Box Wreck`,desc:`Locate a downed pre-collapse courier wreck near ${e.name}, land, and strip its black box.`,townId:e.id,regionId:e.regionId,targetX:e.x+1150,targetZ:e.z-950,rewardScrap:220,rewardAlloy:4,controlShift:-12}]}(e,t);s.innerHTML=`
      <div class="rs-modal rs-town-modal" role="dialog" aria-label="${e.name}">
        <div class="rs-modal-head">
          <div>
            <h2>${e.name.toUpperCase()}</h2>
            <div style="font-size:11px;color:var(--muted);font-family:monospace;">
              ${e.stripName} &bull; Control: <strong style="color:${i.gang.color}">${i.gang.name} (${i.control}%)</strong>
              ${i.isFree?` &bull; FREE SKYWAYS -10% PRICES`:``}
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;">
            <span style="font-family:monospace;font-size:12px;color:var(--amber);">SCRAP <strong id="townScrap">${t.scrap}</strong> &bull; ALLOY <strong>${t.alloy||0}</strong></span>
            <button class="rs-btn rs-btn-ghost" id="btnCloseTown">&times;</button>
          </div>
        </div>

        <div class="rs-tabs" style="padding:0 16px;">
          <button class="rs-tab ${a===`trade`?`active`:``}" data-town-tab="trade">TRADE &amp; REPAIR</button>
          <button class="rs-tab ${a===`jobs`?`active`:``}" data-town-tab="jobs">SIDE JOBS BOARD</button>
        </div>

        <div class="rs-modal-body" id="townBody" style="max-height:56vh;overflow-y:auto;">
          ${a===`trade`?`
            <div style="font-size:11px;color:var(--sand);margin-bottom:8px;">${e.desc}</div>
            <div class="rs-town-grid">
              <div class="rs-card">
                <div class="rs-card-row">
                  <div><strong>Refuel Tanks</strong><div style="font-size:11px;color:var(--muted);">${Math.round(h)} / ${r.maxFuel} units</div></div>
                  <button class="rs-btn rs-btn-primary" id="btnTownFuel" ${v<=0||t.scrap<y?`disabled`:``}>${v<=0?`FULL`:`BUY (${y}S)`}</button>
                </div>
              </div>
              <div class="rs-card">
                <div class="rs-card-row">
                  <div><strong>Rearm Ordnance</strong><div style="font-size:11px;color:var(--muted);">${Math.round(b)}G / ${Math.round(S)}S</div></div>
                  <button class="rs-btn rs-btn-primary" id="btnTownAmmo" ${C<=0||t.scrap<w?`disabled`:``}>${C<=0?`FULL`:`BUY (${w}S)`}</button>
                </div>
              </div>
              <div class="rs-card">
                <div class="rs-card-row">
                  <div><strong>Hull &amp; Subsystem Repair</strong><div style="font-size:11px;color:var(--muted);">HP ${Math.round(g)}/${r.maxHp} &bull; Subsystems ${O?`Damaged`:`100%`}</div></div>
                  <button class="rs-btn rs-btn-primary" id="btnTownRepair" ${!O||t.scrap<k?`disabled`:``}>${O?`REPAIR (${k}S)`:`100%`}</button>
                </div>
              </div>
              <div class="rs-card">
                <div class="rs-card-row">
                  <div><strong>Sell Salvage Alloy</strong><div style="font-size:11px;color:var(--muted);">Town rate: +${Math.round(45*e.prices.partSell)} scrap / alloy</div></div>
                  <button class="rs-btn" id="btnTownSellAlloy" ${(t.alloy||0)<1?`disabled`:``}>SELL 1 ALLOY</button>
                </div>
              </div>
            </div>

            <div class="rs-wb-sec-title" style="margin-top:10px;">TOWN PARTS DEALER</div>
            ${e.stockTemplates.map(n=>{let r=l.find(e=>e.id===n);if(!r)return``;let i=c[r.rarity]||c.common,a=Math.round((r.craftCost?.scrap||200)*1.15*e.prices.partBuy*p);return`
                <div class="rs-card">
                  <div class="rs-card-row">
                    <div>
                      <span class="rs-rarity-tag" style="color:${i.color};border-color:${i.color}">${o[r.slot].short} &bull; ${i.label.toUpperCase()}</span>
                      <strong style="margin-left:6px;">${r.name}</strong>
                      <div style="font-size:11px;color:var(--muted);margin-top:2px;">${r.desc}</div>
                    </div>
                    <button class="rs-btn" data-town-buy="${r.id}" data-price="${a}" ${t.scrap<a?`disabled`:``}>BUY (${a}S)</button>
                  </div>
                </div>
              `}).join(``)}

            ${A.length?`
              <div class="rs-wb-sec-title" style="margin-top:10px;">SELL SPARE PARTS (${Math.round(e.prices.partSell*100)}% PAYOUT)</div>
              ${A.map(t=>{let n=m(t),r=Math.round(n.scrap*1.35*e.prices.partSell);return`
                  <div class="rs-card">
                    <div class="rs-card-row">
                      <strong>${t.name}</strong>
                      <button class="rs-btn" data-town-sell="${t.uid}" data-val="${r}">SELL (+${r}S)</button>
                    </div>
                  </div>
                `}).join(``)}
            `:``}
          `:`
            ${t.activeJob?`
              <div class="rs-card equipped" style="margin-bottom:10px;">
                <div class="rs-card-row">
                  <div>
                    <div style="font-size:10px;color:var(--amber);font-family:monospace;">ACTIVE SIDE JOB</div>
                    <strong>${t.activeJob.title}</strong>
                    <div style="font-size:11px;color:var(--muted);">${t.activeJob.desc}</div>
                  </div>
                  <button class="rs-btn" id="btnAbandonJob">ABANDON</button>
                </div>
              </div>
            `:``}
            ${j.map(e=>{let n=t.activeJob&&t.activeJob.id===e.id;return`
                <div class="rs-card ${n?`equipped`:``}">
                  <div class="rs-card-row">
                    <div>
                      <span class="rs-rarity-tag" style="color:var(--amber);border-color:var(--amber);">${e.type.toUpperCase()}</span>
                      <strong style="margin-left:6px;">${e.title}</strong>
                      <div style="font-size:11px;color:var(--muted);margin-top:3px;">${e.desc}</div>
                      <div style="font-size:10px;color:#68d698;font-family:monospace;margin-top:3px;">REWARD: +${e.rewardScrap} Scrap, +${e.rewardAlloy} Alloy, ${e.controlShift}% Gang Control</div>
                    </div>
                    ${n?`<span class="rs-pill">ACTIVE</span>`:`<button class="rs-btn rs-btn-primary" data-accept-job="${e.id}">ACCEPT</button>`}
                  </div>
                </div>
              `}).join(``)}
          `}
        </div>

        <div class="rs-modal-foot">
          <button class="rs-btn rs-btn-primary" id="btnLeaveTown">TAKE OFF / CLOSE</button>
        </div>
      </div>
    `,s.querySelectorAll(`[data-town-tab]`).forEach(e=>e.addEventListener(`click`,()=>{a=e.dataset.townTab,d()})),s.querySelector(`#btnCloseTown`)?.addEventListener(`click`,u),s.querySelector(`#btnLeaveTown`)?.addEventListener(`click`,u),s.querySelector(`#btnTownFuel`)?.addEventListener(`click`,()=>{v>0&&t.scrap>=y&&(t.scrap-=y,t.fuel=r.maxFuel,n&&(n.fuel=r.maxFuel),x(t),d())}),s.querySelector(`#btnTownAmmo`)?.addEventListener(`click`,()=>{C>0&&t.scrap>=w&&(t.scrap-=w,t.gunAmmo=r.maxGunAmmo,t.missileAmmo=r.maxMissiles,n&&(n.gunAmmo=r.maxGunAmmo,n.missileAmmo=r.maxMissiles),x(t),d())}),s.querySelector(`#btnTownRepair`)?.addEventListener(`click`,()=>{O&&t.scrap>=k&&(t.scrap-=k,n&&(n.hp=r.maxHp,n.damage={wings:100,engine:100,tail:100,fuelTank:100}),x(t),d())}),s.querySelector(`#btnTownSellAlloy`)?.addEventListener(`click`,()=>{(t.alloy||0)>=1&&(--t.alloy,t.scrap+=Math.round(45*e.prices.partSell),x(t),d())}),s.querySelectorAll(`[data-town-buy]`).forEach(n=>n.addEventListener(`click`,()=>{let r=Number(n.dataset.price);if(t.scrap>=r){t.scrap-=r;let i=f(n.dataset.townBuy,{fromCallsign:e.name});i&&t.partsInventory.push(i),x(t),d()}})),s.querySelectorAll(`[data-town-sell]`).forEach(e=>e.addEventListener(`click`,()=>{let n=e.dataset.townSell,r=Number(e.dataset.val),i=t.partsInventory.findIndex(e=>e.uid===n);i>=0&&t.equippedParts[t.partsInventory[i].slot]!==n&&(t.partsInventory.splice(i,1),t.scrap+=r,x(t),d())})),s.querySelector(`#btnAbandonJob`)?.addEventListener(`click`,()=>{t.activeJob=null,n&&n.syncActiveJob(),x(t),d()}),s.querySelectorAll(`[data-accept-job]`).forEach(e=>e.addEventListener(`click`,()=>{let r=j.find(t=>t.id===e.dataset.acceptJob);r&&(t.activeJob={...r,acceptedAt:Date.now()},x(t),n&&n.syncActiveJob(),d())}))};(document.getElementById(`app`)||document.body).appendChild(s),d()}var f3=document.getElementById(`app`),Q=function(){let e=function(){let{partsInventory:e,equippedParts:t}=_();return{version:k,saveSchemaVersion:2,scrap:180,alloy:3,fuel:100,gunAmmo:600,missileAmmo:8,selectedAirframe:`scrap_sparrow`,unlockedAirframes:[`scrap_sparrow`],upgrades:{engine:0,armor:0,guns:0,special:0},partsInventory:e,equippedParts:t,ownedParts:[],paintId:`scorched_ochre`,sigilId:`fuma`,completedMissions:[],lastMissionId:1,hasStarted:!1,defeatedAces:[],gangControl:{red_mesa:15,salt_flats:45,sunken_skyline:75,cinder_canyons:65,dune_sea:60,rusted_interstate:70,airliner_boneyard:55,oil_fields:80,scrap_yards:75,chrome_citadel:95,buzzard_roost:85},activeJob:null,completedJobsCount:0,storyChoices:{},stats:{kills:0,groundKills:0,wrecksLooted:0,landings:0,sorties:0,acesDefeated:0,jobsCompleted:0},settings:{flightMode:`arcade`,autoLevel:!0,tiltSteering:!1,invertY:!0,invertX:!1,swapXY:!1,controlSensitivity:.45,tiltSensitivity:.45,quality:`auto`,renderDistance:`far`,timeOfDay:`day`,weatherPref:`auto`,soundEnabled:!0}}}();try{let t=localStorage.getItem(A);if(!t)return e;let n=JSON.parse(t);(!n.saveSchemaVersion||n.saveSchemaVersion<2||!n.equippedParts)&&(n=y(n,e));let r={...e.settings,...n.settings||{}};return r.controlSensitivity=typeof r.controlSensitivity!=`number`||Number.isNaN(r.controlSensitivity)?e.settings.controlSensitivity:Math.max(.2,Math.min(1,r.controlSensitivity)),r.tiltSensitivity=typeof r.tiltSensitivity!=`number`||Number.isNaN(r.tiltSensitivity)?e.settings.tiltSensitivity:Math.max(.2,Math.min(1,r.tiltSensitivity)),[`near`,`medium`,`far`,`extreme`,`auto`].includes(r.renderDistance)||(r.renderDistance=e.settings.renderDistance),[`day`,`dusk`,`night`,`dawn`,`cycle`].includes(r.timeOfDay)||(r.timeOfDay=e.settings.timeOfDay),[`auto`,`clear`,`haze`,`sandstorm`,`storm`].includes(r.weatherPref)||(r.weatherPref=e.settings.weatherPref),b({...e,...n,version:k,saveSchemaVersion:2,alloy:typeof n.alloy==`number`&&!Number.isNaN(n.alloy)?n.alloy:e.alloy,upgrades:{...e.upgrades,...n.upgrades||{}},stats:{...e.stats,...n.stats||{}},gangControl:{...e.gangControl,...n.gangControl||{}},storyChoices:{...n.storyChoices||{}},settings:r,unlockedAirframes:Array.isArray(n.unlockedAirframes)&&n.unlockedAirframes.length?n.unlockedAirframes:e.unlockedAirframes,ownedParts:Array.isArray(n.ownedParts)?n.ownedParts:[],completedMissions:Array.isArray(n.completedMissions)?n.completedMissions:[],defeatedAces:Array.isArray(n.defeatedAces)?n.defeatedAces:[]})}catch{return e}}(),p3=new e;p3.setEnabled(Q.settings.soundEnabled),yy();var m3=`menu`,h3=null,g3=null,$=null;Q.lastMissionId;var _3=`airframes`,v3=`engine`,y3=null,b3=!1,x3=null,S3=0,C3=null;function w3(){h3&&(h3.stop(),h3=null),g3&&(g3.dispose(),g3=null),$&&($.dispose(),$=null),document.getElementById(`rsSettingsModal`)?.remove(),document.getElementById(`rsPauseModal`)?.remove(),document.getElementById(`rsLootModal`)?.remove(),document.getElementById(`rsDebriefModal`)?.remove()}function T3(){w3(),m3=`menu`;let e=S(Q.selectedAirframe),t=E(Q);f3.innerHTML=`
    <div class="rs-menu" id="screenMenu">
      <canvas class="rs-menu-bg" id="menuBgCanvas"></canvas>
      <div class="rs-menu-content">
        <div class="rs-title-lockup">
          <div class="rs-title-sigil"><img src="${by()}" alt="Fuma Sigil" /></div>
          <div>
            <div class="rs-title-kicker">RED MESA SALVAGE AIRFIELD</div>
            <h1 class="rs-title-h1">RUST SKY</h1>
            <div class="rs-title-sub">Wasteland Dogfighting &bull; Flight Sim &bull; Wreck Salvage</div>
          </div>
        </div>

        <div class="rs-menu-actions">
          ${Q.hasStarted?`
            <button class="rs-btn rs-btn-primary" id="btnContinue">
              <span>CONTINUE SORTIE</span>
              <span class="rs-menu-btn-sub">OP-0${Q.lastMissionId||1}</span>
            </button>
          `:``}
          <button class="rs-btn ${Q.hasStarted?``:`rs-btn-primary`}" id="btnCampaign">
            <span>CAMPAIGN</span>
            <span class="rs-menu-btn-sub">${Q.completedMissions.length}/${a.length} Cleared</span>
          </button>
          <button class="rs-btn" id="btnFreeFlight">
            <span>FREE FLIGHT</span>
            <span class="rs-menu-btn-sub">Open Wasteland</span>
          </button>
          <button class="rs-btn" id="btnHangar">
            <span>SALVAGE HANGAR</span>
            <span class="rs-menu-btn-sub">${Q.scrap} Scrap</span>
          </button>
          <button class="rs-btn" id="btnSettings">
            <span>SETTINGS</span>
            <span class="rs-menu-btn-sub">${Q.settings.flightMode.toUpperCase()}</span>
          </button>
        </div>

        <div class="rs-menu-status">
          <span>AIRCRAFT: <strong>${e.name}</strong></span>
          <span>SCRAP: <strong>${Q.scrap}</strong></span>
          <span>FUEL: <strong>${Math.round(Q.fuel)}/${t.maxFuel}</strong></span>
          <span>MODE: <strong>${Q.settings.flightMode.toUpperCase()}</strong></span>
        </div>
      </div>
      <div class="rs-version-label" id="versionLabel">v${k}</div>
    </div>
  `,h3=function(e){let t=e.getContext(`2d`),n=0,r=!0,i=0,a=Array.from({length:48},()=>({x:Math.random(),y:Math.random(),vx:.008+Math.random()*.025,vy:-.004-Math.random()*.012,r:1+Math.random()*2.2,a:.25+Math.random()*.65})),o=[{x:-.1,y:.26,speed:.032,scale:1},{x:-.22,y:.3,speed:.032,scale:.72},{x:1.12,y:.19,speed:-.024,scale:.6}];function s(){let n=Math.min(window.devicePixelRatio||1,1.5),r=e.clientWidth||window.innerWidth,i=e.clientHeight||window.innerHeight;e.width=Math.floor(r*n),e.height=Math.floor(i*n),t.setTransform(n,0,0,n,0,0)}s(),window.addEventListener(`resize`,s);let c=C4(s),l=performance.now();function u(s){if(!r)return;n=requestAnimationFrame(u);let c=Math.min(.05,(s-l)/1e3);l=s,i+=c;let d=e.clientWidth||window.innerWidth,f=e.clientHeight||window.innerHeight,p=t.createLinearGradient(0,0,0,f);p.addColorStop(0,`#10242e`),p.addColorStop(.32,`#22414c`),p.addColorStop(.58,`#a65022`),p.addColorStop(.76,`#d97630`),p.addColorStop(1,`#2b130a`),t.fillStyle=p,t.fillRect(0,0,d,f);let m=d*.72,h=f*.52,g=Math.min(d,f)*.34,_=t.createRadialGradient(m,h,6,m,h,g);_.addColorStop(0,`rgba(255,244,205,0.92)`),_.addColorStop(.24,`rgba(255,175,80,0.65)`),_.addColorStop(.65,`rgba(220,90,30,0.18)`),_.addColorStop(1,`rgba(220,90,30,0)`),t.fillStyle=_,t.beginPath(),t.arc(m,h,g,0,Math.PI*2),t.fill(),t.save(),t.strokeStyle=`rgba(240, 170, 75, 0.12)`,t.lineWidth=1.2;for(let e of[.16,.28,.42])t.beginPath(),t.arc(m,h,Math.min(d,f)*e,0,Math.PI*2),t.stroke();t.restore(),t.fillStyle=`#3b1c10`,t.beginPath(),t.moveTo(0,f);for(let e=0;e<=d;e+=18){let n=e/d,r=f*.66-Math.sin(n*5.2+i*.08)*18-Math.cos(n*11.5)*8;n>.12&&n<.26&&(r-=34),n>.56&&n<.66&&(r-=22+Math.floor(e/18)*17%28),t.lineTo(e,r)}t.lineTo(d,f),t.closePath(),t.fill(),t.fillStyle=`#1e0e08`,t.beginPath(),t.moveTo(0,f);for(let e=0;e<=d;e+=16){let n=e/d,r=f*.78+Math.sin(n*4.4-i*.14)*22+Math.cos(n*9.2+1)*9;t.lineTo(e,r)}t.lineTo(d,f),t.closePath(),t.fill();for(let e of o){e.x+=e.speed*c,e.speed>0&&e.x>1.18&&(e.x=-.15),e.speed<0&&e.x<-.18&&(e.x=1.15);let n=e.x*d,r=e.y*f+Math.sin(i*1.4+e.scale*4)*5,a=e.speed>0?1:-1;t.strokeStyle=`rgba(255, 200, 140, 0.22)`,t.lineWidth=1.6*e.scale,t.beginPath(),t.moveTo(n-a*12*e.scale,r),t.lineTo(n-a*95*e.scale,r+3),t.stroke(),t.save(),t.translate(n,r),t.scale(a*e.scale,e.scale),t.fillStyle=`#190d07`,t.beginPath(),t.moveTo(14,0),t.lineTo(-4,-3),t.lineTo(-12,-10),t.lineTo(-9,-2),t.lineTo(-15,-5),t.lineTo(-13,0),t.lineTo(-15,5),t.lineTo(-9,2),t.lineTo(-12,10),t.lineTo(-4,3),t.closePath(),t.fill(),t.restore()}for(let e of a)e.x+=e.vx*c,e.y+=e.vy*c,e.x>1.05&&(e.x=-.05),e.y<-.05&&(e.y=1.05),t.fillStyle=`rgba(255, 178, 88, ${e.a})`,t.beginPath(),t.arc(e.x*d,e.y*f,e.r,0,Math.PI*2),t.fill()}return n=requestAnimationFrame(u),{stop(){r=!1,cancelAnimationFrame(n),window.removeEventListener(`resize`,s),c()}}}(document.getElementById(`menuBgCanvas`)),document.getElementById(`btnContinue`)?.addEventListener(`click`,()=>{r6({mode:`campaign`,missionId:Q.lastMissionId||1})}),document.getElementById(`btnCampaign`).addEventListener(`click`,()=>e6()),document.getElementById(`btnFreeFlight`).addEventListener(`click`,()=>r6({mode:`freeflight`})),document.getElementById(`btnHangar`).addEventListener(`click`,()=>n6()),document.getElementById(`btnSettings`).addEventListener(`click`,()=>{l3(Q,e=>{p3.setEnabled(e.soundEnabled)},()=>T3())})}var E3=null;function e6(){w3(),m3=`campaign`;let e=a.find(e=>!Q.completedMissions.includes(e.id))?.id||a[a.length-1].id;E3||(E3=e);let t=a.find(e=>e.id===E3)||a[0];f3.innerHTML=`
    <div class="rs-screen" id="screenCampaign">
      <div class="rs-topbar">
        <button class="rs-btn rs-btn-ghost" id="btnBackMenu">&larr; MENU</button>
        <h2>CAMPAIGN &bull; ${Q.completedMissions.length}/${a.length} COMPLETE</h2>
        <div class="rs-resource-strip">
          <span>SCRAP <strong>${Q.scrap}</strong></span>
          <span>ALLOY <strong>${Q.alloy||0}</strong></span>
          <span>ACES <strong>${(Q.defeatedAces||[]).length}/${Ey.length}</strong></span>
        </div>
      </div>

      <div class="rs-campaign-split">
        <div class="rs-mission-list" id="missionList">
          ${a.map(n=>{let r=Q.completedMissions.includes(n.id),i=n.id===t.id,a=(n.enemies||[]).some(e=>e.aceId),o=!!n.boss;return`
              <div class="rs-mission-card ${r?`done`:``} ${i?`selected`:``}" data-select-mission="${n.id}">
                <div class="rs-mission-row">
                  <div>
                    <span class="rs-mission-code">${n.code}</span>
                    <strong>${n.title}</strong>
                  </div>
                  <span class="rs-mission-status ${r?`done`:``}">${r?`DONE`:n.id===e?`NEXT`:`OPEN`}</span>
                </div>
                <div class="rs-mission-meta">
                  <span>${n.region}</span>
                  <span>+${n.rewardScrap}S</span>
                  ${n.timeOfDay===`night`?`<span class="rs-tag-night">NIGHT</span>`:``}
                  ${n.weather===`sandstorm`?`<span class="rs-tag-sand">SANDSTORM</span>`:``}
                  ${a?`<span class="rs-tag-ace">ACE</span>`:``}
                  ${o?`<span class="rs-tag-boss">BOSS</span>`:``}
                </div>
              </div>
            `}).join(``)}
        </div>

        <div class="rs-mission-spotlight" id="missionSpotlight">
          <div class="rs-mission-code">${t.code} &bull; ${t.region.toUpperCase()}</div>
          <h3>${t.title}</h3>
          <div style="font-size:12px;color:var(--amber);margin-bottom:8px;">${t.subtitle}</div>
          <p style="font-size:12px;color:var(--sand);line-height:1.45;margin-bottom:10px;">${t.briefing}</p>
          <div class="rs-card" style="margin-bottom:10px;">
            <div style="font-size:10px;color:var(--amber);font-family:monospace;">OBJECTIVES</div>
            <div style="font-size:12px;color:#fff;margin-top:3px;">${t.objectivesText}</div>
          </div>
          <div class="rs-card" style="margin-bottom:12px;">
            <div style="font-size:11px;font-family:monospace;color:var(--sand);display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
              <span>WEATHER: <strong>${(t.weather||`clear`).toUpperCase()}</strong></span>
              <span>TIME: <strong>${(t.timeOfDay||`day`).toUpperCase()}</strong></span>
              <span>REWARD: <strong style="color:#68d698;">+${t.rewardScrap} SCRAP</strong></span>
            </div>
          </div>
          <button class="rs-btn rs-btn-primary" id="btnLaunchMission" style="width:100%;padding:11px;">LAUNCH ${t.code}: ${t.title.toUpperCase()}</button>
        </div>
      </div>
    </div>
  `,document.getElementById(`btnBackMenu`).addEventListener(`click`,()=>T3()),f3.querySelectorAll(`[data-select-mission]`).forEach(e=>{e.addEventListener(`click`,()=>{E3=Number(e.dataset.selectMission),e6()})}),document.getElementById(`btnLaunchMission`)?.addEventListener(`click`,()=>{r6({mode:`campaign`,missionId:t.id})})}function t6(e,t,n=``,r=!1){let i=+(t-e).toFixed(2);return Math.abs(i)<.01?``:` <span class="${(r?i<0:i>0)?`rs-delta-good`:`rs-delta-bad`}">(${i>0?`+`:``}${i}${n})</span>`}function n6(){w3(),m3=`hangar`;let e=E(Q),t=y3&&Q.partsInventory.find(e=>e.uid===y3)||null,n=t?E(Q,{previewPart:t}):e,r=by(),a=e.specialType===`rockets`?`RKT`:e.specialType===`harpoon`?`HRP`:`MSL`,d=Math.round(e.maxSpeed*1.94),p=Math.round(n.maxSpeed*1.94),g=Math.round(e.takeoffSpeed*1.94);Math.round(n.takeoffSpeed*1.94);let _=Math.round(e.stallSpeed*1.94);Math.round(n.stallSpeed*1.94),f3.innerHTML=`
    <div class="rs-screen" id="screenHangar">
      <div class="rs-topbar">
        <button class="rs-btn rs-btn-ghost" id="btnHangarBack">&larr; MENU</button>
        <h2>SALVAGE HANGAR</h2>
        <div class="rs-resource-strip">
          <span>SCRAP <strong id="hangarScrap">${Q.scrap}</strong></span>
          <span>ALLOY <strong id="hangarAlloy">${Q.alloy||0}</strong></span>
          <span>FUEL <strong>${Math.round(Q.fuel)}/${e.maxFuel}</strong></span>
          <span>AMMO <strong>${Q.gunAmmo} / ${Q.missileAmmo} ${a}</strong></span>
        </div>
      </div>
      <div class="rs-hangar-body">
        <div class="rs-hangar-left">
          <div class="rs-hangar-preview" id="hangar3D"></div>
          <div class="rs-hangar-stats">
            <div class="rs-stat-item">
              <div class="rs-stat-head"><span>TOP SPEED</span><strong>${d}kt${t6(d,p,`kt`)}</strong></div>
              <div class="rs-bar"><div class="rs-bar-fill" style="width:${Math.min(100,n.maxSpeed/340*100)}%"></div></div>
            </div>
            <div class="rs-stat-item">
              <div class="rs-stat-head"><span>THRUST</span><strong>${e.accel}${t6(e.accel,n.accel)}</strong></div>
              <div class="rs-bar"><div class="rs-bar-fill" style="width:${Math.min(100,n.accel/85*100)}%"></div></div>
            </div>
            <div class="rs-stat-item">
              <div class="rs-stat-head"><span>TURN RATE</span><strong>${e.pitchRate}${t6(e.pitchRate,n.pitchRate)}</strong></div>
              <div class="rs-bar"><div class="rs-bar-fill" style="width:${Math.min(100,n.pitchRate/2.2*100)}%"></div></div>
            </div>
            <div class="rs-stat-item">
              <div class="rs-stat-head"><span>ARMOR HP</span><strong>${e.maxHp}${t6(e.maxHp,n.maxHp)}</strong></div>
              <div class="rs-bar"><div class="rs-bar-fill" style="width:${Math.min(100,n.maxHp/400*100)}%"></div></div>
            </div>
            <div class="rs-stat-item">
              <div class="rs-stat-head"><span>GUN / ${a}</span><strong>${e.gunDamage} / ${e.maxMissiles}${t6(e.gunDamage,n.gunDamage)}</strong></div>
              <div class="rs-bar"><div class="rs-bar-fill" style="width:${Math.min(100,n.gunDamage/52*100)}%"></div></div>
            </div>
            <div class="rs-stat-item">
              <div class="rs-stat-head"><span>WT / TO / STL</span><strong>${e.weight}t · ${g}/${_}kt${t6(e.weight,n.weight,`t`,!0)}</strong></div>
              <div class="rs-bar"><div class="rs-bar-fill" style="width:${Math.min(100,n.weight/2.1*100)}%"></div></div>
            </div>
          </div>
        </div>

        <div class="rs-hangar-right">
          <div class="rs-tabs">
            <button class="rs-tab ${_3===`airframes`?`active`:``}" data-tab="airframes">AIRFRAMES</button>
            <button class="rs-tab ${_3===`parts`?`active`:``}" data-tab="parts">PARTS BUILD</button>
            <button class="rs-tab ${_3===`workbench`?`active`:``}" data-tab="workbench">WORKBENCH</button>
            <button class="rs-tab ${_3===`paint`?`active`:``}" data-tab="paint">PAINT &amp; SUPPLY</button>
          </div>
          <div class="rs-tab-panel" id="hangarPanel"></div>
        </div>
      </div>
    </div>
  `,(g3=new c3(document.getElementById(`hangar3D`))).setPlane(n.airframe.meshStyle,Q.paintId,Q.sigilId,n.partVisuals),document.getElementById(`btnHangarBack`).addEventListener(`click`,()=>{y3=null,T3()}),f3.querySelectorAll(`.rs-tab`).forEach(e=>{e.addEventListener(`click`,()=>{_3=e.dataset.tab,y3=null,n6()})});let v=document.getElementById(`hangarPanel`);if(_3===`airframes`)v.innerHTML=j.map(e=>{let t=Q.unlockedAirframes.includes(e.id),n=Q.selectedAirframe===e.id;return`
        <div class="rs-card ${n?`equipped`:``}">
          <div class="rs-card-row">
            <div>
              <strong>${e.name}</strong>
              <div style="font-size:11px;color:var(--amber);">${e.subtitle}</div>
            </div>
            ${n?`<span class="rs-pill">EQUIPPED</span>`:t?`<button class="rs-btn rs-btn-primary" data-select-af="${e.id}">EQUIP</button>`:`<button class="rs-btn" data-buy-af="${e.id}" ${Q.scrap<e.cost?`disabled`:``}>BUY (${e.cost})</button>`}
          </div>
          <div style="font-size:11px;color:var(--muted);margin-top:5px;">${e.desc}</div>
          <div style="font-size:10px;color:var(--sand);font-family:monospace;margin-top:5px;opacity:0.85;">
            SPD ${Math.round(e.stats.maxSpeed*1.94)}kt &bull; HP ${e.stats.maxHp} &bull; FUEL ${e.stats.maxFuel} &bull; WT ${e.stats.baseWeight}t
          </div>
        </div>
      `}).join(``),v.querySelectorAll(`[data-select-af]`).forEach(e=>e.addEventListener(`click`,()=>{Q.selectedAirframe=e.dataset.selectAf,x(Q),n6()})),v.querySelectorAll(`[data-buy-af]`).forEach(e=>e.addEventListener(`click`,()=>{let t=S(e.dataset.buyAf);Q.scrap>=t.cost&&(Q.scrap-=t.cost,Q.unlockedAirframes.push(t.id),Q.selectedAirframe=t.id,x(Q),n6())}));else if(_3===`parts`){let e=s.map(e=>{let t=o[e],n=C(Q,e),r=c[n?.rarity||`common`];return`
        <button class="rs-slot-pill ${v3===e?`active`:``}" data-slot-pick="${e}" style="border-left:3px solid ${r.color}">
          <span>${t.short}</span>
          <small>${n?n.name.split(` `)[0]:`--`}</small>
        </button>
      `}).join(``),t=o[v3],n=Q.equippedParts[v3],r=Q.partsInventory.filter(e=>e.slot===v3).map(e=>{let t=c[e.rarity]||c.common,r=e.uid===n,i=e.uid===y3,a=l.find(t=>t.id===e.templateId);return`
        <div class="rs-card ${r?`equipped`:``} ${i?`previewing`:``}" data-preview-uid="${e.uid}">
          <div class="rs-card-row">
            <div>
              <span class="rs-rarity-tag" style="color:${t.color};border-color:${t.color}">${t.label.toUpperCase()} &bull; LV ${e.level}/3</span>
              <div style="margin-top:3px;"><strong>${e.name}</strong></div>
            </div>
            <div style="display:flex;gap:6px;align-items:center;">
              ${r?`<span class="rs-pill">EQUIPPED</span>`:`<button class="rs-btn rs-btn-primary" data-equip-uid="${e.uid}">EQUIP</button>`}
            </div>
          </div>
          <div style="font-size:11px;color:var(--muted);margin-top:4px;">${a?.desc||``}${e.fromCallsign?` &bull; From: `+e.fromCallsign:``}</div>
        </div>
      `}).join(``);v.innerHTML=`
      <div class="rs-slot-bar">${e}</div>
      <div style="font-size:11px;color:var(--amber);font-family:monospace;margin:6px 0 8px;">${t.label.toUpperCase()} — ${t.desc} (tap a part to compare stats)</div>
      ${r}
    `,v.querySelectorAll(`[data-slot-pick]`).forEach(e=>e.addEventListener(`click`,()=>{v3=e.dataset.slotPick,y3=null,n6()})),v.querySelectorAll(`[data-equip-uid]`).forEach(e=>e.addEventListener(`click`,t=>{t.stopPropagation(),w(Q,e.dataset.equipUid),y3=null,x(Q),n6()})),v.querySelectorAll(`[data-preview-uid]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.previewUid;y3=y3===t?null:t,n6()}))}else if(_3===`workbench`){let e=s.map(e=>C(Q,e)).filter(Boolean),t=Q.partsInventory.filter(e=>Q.equippedParts[e.slot]!==e.uid),n=l.filter(e=>e.craftCost&&!e.starter);v.innerHTML=`
      <div class="rs-wb-sec-title">UPGRADE EQUIPPED PARTS</div>
      ${e.map(e=>{let t=c[e.rarity]||c.common,n=h(e),r=n&&Q.scrap>=n.scrap&&(Q.alloy||0)>=n.alloy;return`
          <div class="rs-card">
            <div class="rs-card-row">
              <div>
                <span class="rs-rarity-tag" style="color:${t.color};border-color:${t.color}">${o[e.slot].short} &bull; LV ${e.level}/3</span>
                <strong style="margin-left:6px;">${e.name}</strong>
              </div>
              ${n?`<button class="rs-btn rs-btn-primary" data-upg-uid="${e.uid}" ${r?``:`disabled`}>UPGRADE (${n.scrap}S / ${n.alloy}A)</button>`:`<span class="rs-pill">MAX LV</span>`}
            </div>
          </div>
        `}).join(``)}

      <div class="rs-wb-sec-title" style="margin-top:10px;">CRAFT SALVAGE BLUEPRINTS</div>
      ${n.map(e=>{let t=c[e.rarity]||c.common,n=Q.scrap>=e.craftCost.scrap&&(Q.alloy||0)>=e.craftCost.alloy;return`
          <div class="rs-card">
            <div class="rs-card-row">
              <div>
                <span class="rs-rarity-tag" style="color:${t.color};border-color:${t.color}">${o[e.slot].short} &bull; ${t.label.toUpperCase()}</span>
                <div style="margin-top:2px;"><strong>${e.name}</strong></div>
              </div>
              <button class="rs-btn" data-craft-id="${e.id}" ${n?``:`disabled`}>CRAFT (${e.craftCost.scrap}S / ${e.craftCost.alloy}A)</button>
            </div>
            <div style="font-size:11px;color:var(--muted);margin-top:4px;">${e.desc}</div>
          </div>
        `}).join(``)}

      <div class="rs-wb-sec-title" style="margin-top:10px;">SCRAP SPARE PARTS (${t.length})</div>
      ${t.length===0?`<div class="rs-card" style="font-size:11px;color:var(--muted);">No unequipped spare parts. Shoot down rivals and loot wrecks to salvage more!</div>`:t.map(e=>{let t=m(e),n=c[e.rarity]||c.common;return`
              <div class="rs-card">
                <div class="rs-card-row">
                  <div>
                    <span class="rs-rarity-tag" style="color:${n.color};border-color:${n.color}">${o[e.slot].short} &bull; ${n.label.toUpperCase()}</span>
                    <strong style="margin-left:6px;">${e.name}</strong>
                  </div>
                  <button class="rs-btn" data-scrap-uid="${e.uid}">SCRAP (+${t.scrap}S +${t.alloy}A)</button>
                </div>
              </div>
            `}).join(``)}
    `,v.querySelectorAll(`[data-upg-uid]`).forEach(e=>e.addEventListener(`click`,()=>{(function(e,t){b(e);let n=e.partsInventory.find(e=>e.uid===t);if(!n)return null;let r=h(n);return!r||e.scrap<r.scrap||(e.alloy||0)<r.alloy?null:(e.scrap-=r.scrap,e.alloy=(e.alloy||0)-r.alloy,n.level=r.nextLevel,{part:n,cost:r})})(Q,e.dataset.upgUid)&&(x(Q),n6())})),v.querySelectorAll(`[data-craft-id]`).forEach(e=>e.addEventListener(`click`,()=>{let t=function(e,t){b(e);let n=u(t);if(!n||!n.craftCost||e.scrap<n.craftCost.scrap||(e.alloy||0)<n.craftCost.alloy)return null;e.scrap-=n.craftCost.scrap,e.alloy=(e.alloy||0)-n.craftCost.alloy;let r=f(n.id,{level:0,fromCallsign:`Workbench`});return e.partsInventory.push(r),r}(Q,e.dataset.craftId);t&&(w(Q,t.uid),x(Q),n6())})),v.querySelectorAll(`[data-scrap-uid]`).forEach(e=>e.addEventListener(`click`,()=>{(function(e,t){b(e);let n=e.partsInventory.findIndex(e=>e.uid===t);if(n<0)return null;let r=e.partsInventory[n];if(e.equippedParts[r.slot]===r.uid||e.partsInventory.filter(e=>e.slot===r.slot).length<=1)return null;let i=m(r);return e.partsInventory.splice(n,1),e.scrap+=i.scrap,e.alloy=(e.alloy||0)+i.alloy,i})(Q,e.dataset.scrapUid)&&(x(Q),n6())}))}else{let t=Math.max(0,Math.ceil(e.maxFuel-Q.fuel)),n=Math.ceil(t*.6),o=Math.max(0,e.maxGunAmmo-Q.gunAmmo)+Math.max(0,e.maxMissiles-Q.missileAmmo)*25,s=Math.ceil(o*.08);v.innerHTML=`
      <div class="rs-card">
        <div style="font-size:11px;color:var(--amber);font-family:monospace;margin-bottom:8px;">WAR PAINT</div>
        <div class="rs-swatch-grid">
          ${ee.map(e=>`
            <button class="rs-swatch ${Q.paintId===e.id?`active`:``}" data-paint="${e.id}">
              <span class="rs-swatch-dot" style="background:${e.primary};"></span>
              <span>${e.name}</span>
            </button>
          `).join(``)}
        </div>
      </div>
      <div class="rs-card">
        <div style="font-size:11px;color:var(--amber);font-family:monospace;margin-bottom:8px;">CREW SIGIL</div>
        <div class="rs-sigil-grid">
          ${i.map(e=>`
            <button class="rs-sigil-btn ${Q.sigilId===e.id?`active`:``}" data-sigil="${e.id}">
              ${e.isImage?`<img src="${r}" alt="Fuma" />`:`<span style="font-size:18px;color:var(--amber);">&#9733;</span>`}
              <span>${e.name}</span>
            </button>
          `).join(``)}
        </div>
      </div>
      <div class="rs-card">
        <div class="rs-card-row">
          <div>
            <strong>Refuel Tanks</strong>
            <div style="font-size:11px;color:var(--muted);">${Math.round(Q.fuel)} / ${e.maxFuel} units</div>
          </div>
          <button class="rs-btn rs-btn-primary" id="btnBuyFuel" ${t<=0||Q.scrap<n?`disabled`:``}>
            ${t<=0?`FULL`:`REFUEL (${n})`}
          </button>
        </div>
      </div>
      <div class="rs-card">
        <div class="rs-card-row">
          <div>
            <strong>Rearm Guns &amp; ${a}</strong>
            <div style="font-size:11px;color:var(--muted);">${Q.gunAmmo}/${e.maxGunAmmo} rounds &bull; ${Q.missileAmmo}/${e.maxMissiles} ${a}</div>
          </div>
          <button class="rs-btn rs-btn-primary" id="btnBuyAmmo" ${o<=0||Q.scrap<s?`disabled`:``}>
            ${o<=0?`FULL`:`REARM (${s})`}
          </button>
        </div>
      </div>
    `,v.querySelectorAll(`[data-paint]`).forEach(e=>e.addEventListener(`click`,()=>{Q.paintId=e.dataset.paint,x(Q),n6()})),v.querySelectorAll(`[data-sigil]`).forEach(e=>e.addEventListener(`click`,()=>{Q.sigilId=e.dataset.sigil,x(Q),n6()})),document.getElementById(`btnBuyFuel`)?.addEventListener(`click`,()=>{t>0&&Q.scrap>=n&&(Q.scrap-=n,Q.fuel=e.maxFuel,x(Q),n6())}),document.getElementById(`btnBuyAmmo`)?.addEventListener(`click`,()=>{o>0&&Q.scrap>=s&&(Q.scrap-=s,Q.gunAmmo=e.maxGunAmmo,Q.missileAmmo=e.maxMissiles,x(Q),n6())})}}function r6({mode:e=`freeflight`,missionId:t=1}={}){T4(),w3(),m3=`flight`;let n=e===`campaign`?a.find(e=>e.id===t)||a[0]:null;f3.innerHTML=`
    <div class="rs-flight-wrap" id="screenFlight">
      <div id="flightViewport" style="position:absolute;inset:0;"></div>

      <div class="rs-hud-ui">
        <div class="rs-hud-top">
          <div class="rs-hud-obj" id="hudObj">
            <strong>${n?n.code+`: `+n.title:`FREE FLIGHT`}</strong>
            <span id="hudObjCount">Targets: --</span>
            <span id="hudRegionName" style="font-size:10px;color:var(--muted);margin-left:6px;"></span>
          </div>
          <div class="rs-hud-top-right">
            <span class="rs-mode-badge" id="hudModeBadge">${Q.settings.flightMode.toUpperCase()}</span>
            <button class="rs-btn" id="btnWingmen" style="padding:5px 8px;font-size:11px;background:rgba(20,12,8,0.84);">WING</button>
            <button class="rs-btn" id="btnMap" style="padding:5px 9px;font-size:11px;background:rgba(20,12,8,0.84);">MAP</button>
            <button class="rs-btn rs-end-mission" id="btnEndMission" hidden>END MISSION</button>
            <button class="rs-btn" id="btnPause" style="padding:5px 10px;font-size:12px;background:rgba(20,12,8,0.84);">PAUSE</button>
          </div>
        </div>

        <div class="rs-wingman-bar" id="hudWingmanBar" hidden>
          <button class="rs-wm-btn" data-wm-order="attack">1 ATTACK</button>
          <button class="rs-wm-btn" data-wm-order="cover">2 COVER</button>
          <button class="rs-wm-btn active" data-wm-order="hunt">3 HUNT</button>
          <button class="rs-wm-btn" data-wm-order="regroup">4 REGROUP</button>
        </div>

        <div class="rs-dmg-strip" id="hudDamageStrip" hidden>
          <span id="dmgWng">WNG 100%</span>
          <span id="dmgEng">ENG 100%</span>
          <span id="dmgTil">TIL 100%</span>
          <span id="dmgTnk">TNK 100%</span>
        </div>

        <div class="rs-radio-box" id="hudRadio">
          <div class="rs-radio-speaker" id="hudRadioSpeaker"></div>
          <div id="hudRadioText"></div>
        </div>

        <div class="rs-mission-banner" id="hudMissionBanner" role="status">
          <div class="rs-mission-banner-title">MISSION COMPLETE</div>
          <div class="rs-mission-banner-sub" id="hudMissionBannerSub"></div>
        </div>

        <div class="rs-warn-stack" id="hudWarnings"></div>

        <div class="rs-loot-prompt" id="hudLootPrompt">
          <button class="rs-btn rs-btn-primary" id="btnOpenLoot">LOOT SMOKING WRECK [L]</button>
        </div>

        <!-- Left Touch Controls -->
        <div class="rs-left-controls">
          <div class="rs-stick-base rs-touch-zone" id="virtualStick">
            <div class="rs-stick-knob" id="virtualStickKnob"></div>
          </div>
          <div class="rs-throttle-wrap">
            <div class="rs-throttle-lbl" id="hudThrLbl">0%</div>
            <div class="rs-throttle-track rs-touch-zone" id="throttleTrack">
              <div class="rs-throttle-fill" id="throttleFill"></div>
            </div>
          </div>
          <div class="rs-left-toggles">
            <button class="rs-mini-btn active" id="btnGear">GEAR</button>
            <button class="rs-mini-btn" id="btnBrake">BRK</button>
          </div>
        </div>

        <!-- Center Telemetry -->
        <div class="rs-telemetry" id="hudTelemetry">
          <div class="rs-tel-item"><span>SPD</span><strong id="tSpd">0</strong></div>
          <div class="rs-tel-item"><span>ALT</span><strong id="tAlt">0</strong></div>
          <div class="rs-tel-item" id="tFuelWrap"><span>FUEL</span><strong id="tFuel">100</strong></div>
          <div class="rs-tel-item" id="tHpWrap"><span>HP</span><strong id="tHp">110</strong></div>
          <div class="rs-tel-item"><span>GUN</span><strong id="tGun">600</strong></div>
          <div class="rs-tel-item"><span>MSL</span><strong id="tMsl">8</strong></div>
        </div>

        <!-- Right Touch Controls & Radar -->
        <div class="rs-right-controls">
          <canvas class="rs-radar" id="hudRadar" width="82" height="82"></canvas>
          <div class="rs-action-grid">
            <button class="rs-act-btn fire" id="btnFireGun">GUN</button>
            <button class="rs-act-btn msl" id="btnFireMsl">MSL</button>
            <button class="rs-act-btn" id="btnFlare">FLR</button>
            <button class="rs-act-btn" id="btnTarget">TGT</button>
            <button class="rs-act-btn" id="btnCam">CAM</button>
            <button class="rs-act-btn boost" id="btnBoost" title="Hold to boost [V]" aria-label="Boost">BST</button>
          </div>
          <button class="rs-act-btn rs-loot-quick" id="btnLootQuick" style="display:none;border-color:#ffd573;color:#ffd573;">LOOT</button>
          <button class="rs-act-btn rs-town-quick" id="btnTownQuick" style="display:none;border-color:#68d698;color:#68d698;">TOWN</button>
        </div>
      </div>
    </div>
  `;let r=document.getElementById(`hudRadar`).getContext(`2d`);$=new s3(document.getElementById(`flightViewport`),Q,p3,{onRadio:({speaker:e,text:t})=>i6(e,t),onHudUpdate:e=>function(e,t){let n=(e,t)=>{let n=document.getElementById(e);n&&(n.textContent=t)};n(`tSpd`,e.speedKt+`kt`),n(`tAlt`,e.altM+`m`),n(`tFuel`,e.fuel),n(`tHp`,e.hp),n(`tGun`,e.gunAmmo),n(`tMsl`,e.missileAmmo),n(`hudThrLbl`,e.throttlePct+`%`),n(`hudModeBadge`,e.flightMode.toUpperCase()+(e.flightMode===`sim`?` ${e.gForce}G`:``));let r=e.bossInfo?`BOSS CORES: ${e.bossInfo.coresLeft}/4 | HULL ${e.bossInfo.hpPct}%`:`Targets: ${e.remainingTargets} | Wrecks: ${e.unlootedWrecks}`;n(`hudObjCount`,e.missionComplete?`FREE ROAM | Targets: ${e.remainingTargets} | Wrecks: ${e.unlootedWrecks}`:r),document.getElementById(`screenFlight`)?.classList.toggle(`rs-completed`,!!e.missionComplete);let i=document.getElementById(`btnEndMission`);i&&(i.hidden=!e.missionComplete);let a=document.getElementById(`hudMissionBanner`);a&&(a.classList.toggle(`show`,!!e.showMissionBanner),e.showMissionBanner&&n(`hudMissionBannerSub`,`+${e.missionReward} scrap secured · Keep flying or end the mission anytime`)),function(e){let t=document.getElementById(`hudWarnings`);if(t?.classList.toggle(`below-banner`,!!e),!$?.missionComplete)return;let n=document.querySelector(`.rs-hud-top`),r=document.getElementById(`hudRadio`),i=document.getElementById(`hudMissionBanner`);if(!n||!r||!i)return;let a=(window.__rustSky?.getOrientationState().effectiveHeight||window.innerHeight)<=460,o=n.offsetTop+n.offsetHeight+5;if(r.classList.contains(`show`)){let e=Math.max(o,a?38:48);r.style.top=e+`px`,o=e+r.offsetHeight+5}if(e){let e=Math.max(o,a?84:116);i.style.top=e+`px`,o=e+i.offsetHeight+5}t&&(t.style.top=Math.max(o,a?88:112)+`px`)}(e.showMissionBanner),e.regionName&&n(`hudRegionName`,`• `+e.regionName);let o=document.getElementById(`throttleFill`);o&&(o.style.height=e.throttlePct+`%`),document.getElementById(`tFuelWrap`)?.classList.toggle(`low`,e.fuel<20),document.getElementById(`tHpWrap`)?.classList.toggle(`low`,e.hp<e.maxHp*.3),document.getElementById(`btnGear`)?.classList.toggle(`active`,e.gearDown),document.getElementById(`btnBrake`)?.classList.toggle(`active`,e.airbrake),document.getElementById(`btnBoost`)?.classList.toggle(`active`,!!e.boosting);let s=document.getElementById(`btnFireMsl`);s&&(s.textContent=e.specialType===`harpoon`?e.harpoonActive?`REL`:`HRP`:e.specialType===`rockets`?`RKT`:`MSL`);let c=document.getElementById(`btnCam`);c&&(c.textContent=e.cameraMode===`cockpit`?`CPT`:e.cameraMode===`far`?`FAR`:`CAM`),document.querySelectorAll(`[data-wm-order]`).forEach(t=>{t.classList.toggle(`active`,t.dataset.wmOrder===e.wingmanOrder)});let l=document.getElementById(`hudDamageStrip`);if(l&&e.damage){let t=e.damage.wings<100||e.damage.engine<100||e.damage.tail<100||e.damage.fuelTank<100;if(l.hidden=!t,t){let t=(e,t,n)=>{let r=document.getElementById(e);r&&(r.textContent=`${t} ${n}%`,r.className=n<40?`crit`:n<70?`warn`:`ok`)};t(`dmgWng`,`WNG`,e.damage.wings),t(`dmgEng`,`ENG`,e.damage.engine),t(`dmgTil`,`TIL`,e.damage.tail),t(`dmgTnk`,`TNK`,e.damage.fuelTank)}}let u=document.getElementById(`hudWarnings`);if(u){let t=[];e.incomingMissile&&t.push(`<div class="rs-warn-pill">MISSILE INBOUND — DEPLOY FLARES!</div>`),e.stalling&&t.push(`<div class="rs-warn-pill">STALL — NOSE DOWN &amp; THROTTLE UP</div>`),e.fuel<15&&t.push(`<div class="rs-warn-pill amber">LOW FUEL — LAND AT BASE OR LOOT A WRECK</div>`),e.groundExposed&&t.push(`<div class="rs-warn-pill amber">EXPOSED ON GROUND — GANG RESPONSE ${e.groundThreatPct}%</div>`),e.instrumentJam>.4&&t.push(`<div class="rs-warn-pill amber">SANDSTORM — TURBULENCE &amp; RADAR INTERFERENCE</div>`),u.innerHTML=t.join(``)}let d=document.getElementById(`hudLootPrompt`),f=document.getElementById(`btnLootQuick`);d&&d.classList.toggle(`show`,!!e.nearbyWreck),f&&(f.style.display=e.nearbyWreck?`block`:`none`);let p=document.getElementById(`btnTownQuick`);if(p&&(p.style.display=e.nearbyTown&&!e.nearbyWreck?`block`:`none`),t){let n=t.canvas.width,r=t.canvas.height,i=n/2,a=r/2;t.clearRect(0,0,n,r),t.strokeStyle=`rgba(110, 224, 154, 0.28)`,t.lineWidth=1,t.beginPath(),t.arc(i,a,i*.5,0,Math.PI*2),t.moveTo(i,2),t.lineTo(i,r-2),t.moveTo(2,a),t.lineTo(n-2,a),t.stroke(),t.fillStyle=`#7effa8`,t.beginPath(),t.moveTo(i,a-4),t.lineTo(i-3,a+3),t.lineTo(i+3,a+3),t.closePath(),t.fill();for(let n of e.radarBlips){let e=i+n.x*(i-6),r=a+n.y*(a-6);t.fillStyle=n.type===`job`?`#d86aff`:n.type===`wingman`?`#4de6ff`:n.type===`pod`?`#ffd966`:n.type===`wreck`?`#ffca44`:n.type===`boss`?`#ff2a70`:n.type===`ground`?`#ff8b3d`:`#ff4b36`,t.beginPath(),t.arc(e,r,n.type===`boss`?4:2.6,0,Math.PI*2),t.fill()}if(e.instrumentJam>.35){t.strokeStyle=`rgba(242, 169, 59, 0.35)`;for(let e=0;e<4;e++){let e=Math.random()*r;t.beginPath(),t.moveTo(0,e),t.lineTo(n,e),t.stroke()}}}}(e,r),onTogglePause:()=>s6(),onOpenLoot:e=>o6(e),onSortieEnd:e=>function(e){document.getElementById(`rsDebriefModal`)?.remove(),e.missionComplete&&(document.getElementById(`rsPauseModal`)?.remove(),document.getElementById(`rsLootModal`)?.remove(),document.getElementById(`rsMapModal`)?.remove(),document.getElementById(`rsSettingsModal`)?.remove(),S3=0);let t=document.createElement(`div`);t.id=`rsDebriefModal`,t.className=`rs-modal-backdrop`,t.innerHTML=`
    <div class="rs-modal ${e.missionComplete?`rs-debrief-roam`:``}" role="dialog" aria-label="Debrief">
      <div class="rs-modal-head">
        <h2>${e.victory?`SORTIE COMPLETE`:`AIRCRAFT LOST`}</h2>
      </div>
      <div class="rs-modal-body">
        <div style="font-size:14px;color:${e.victory?`var(--ok)`:`var(--danger)`};font-weight:700;">${e.summary}</div>
        ${e.missionComplete?`
          <div class="rs-debrief-breakdown" id="debriefBreakdown">
            <div class="rs-debrief-section" id="debriefCompletion">
              <div class="rs-debrief-label">SECURED AT COMPLETION</div>
              <div><span>Mission reward</span><strong>+${e.missionReward} scrap</strong></div>
              <div><span>Kills &amp; salvage before completion</span><strong>+${e.scrapAtCompletion-e.missionReward} scrap</strong></div>
              <div class="rs-debrief-total"><span>Subtotal</span><strong>+${e.scrapAtCompletion} scrap</strong></div>
            </div>
            <div class="rs-debrief-section post" id="debriefPostCompletion">
              <div class="rs-debrief-label">FREE ROAM AFTER COMPLETION</div>
              <div><span>Wreck loot (${e.postCompletion.wrecksLooted} ${e.postCompletion.wrecksLooted===1?`wreck`:`wrecks`})</span><strong>+${e.postCompletion.scrap} scrap</strong></div>
              <div><span>Additional kills (${e.postCompletion.kills} air, ${e.postCompletion.groundKills} ground)</span><strong>+${e.postCompletion.killScrap} scrap</strong></div>
              <div class="rs-debrief-supplies">Fuel ${e.postCompletion.fuel} · Gun ammo ${e.postCompletion.gunAmmo} · Missiles ${e.postCompletion.missiles}</div>
              ${e.postCompletion.parts.length?`<div class="rs-debrief-parts">Rare parts: ${e.postCompletion.parts.map(e=>e.name).join(`, `)}</div>`:``}
              <div class="rs-debrief-total"><span>Free-roam subtotal</span><strong>+${e.postCompletion.totalScrap} scrap</strong></div>
            </div>
          </div>
        `:``}
        <div class="rs-loot-grid">
          <div class="rs-loot-item">AIR KILLS: <strong>${e.kills}</strong></div>
          <div class="rs-loot-item">GROUND KILLS: <strong>${e.groundKills}</strong></div>
          <div class="rs-loot-item">WRECKS LOOTED: <strong>${e.wrecksLooted}</strong></div>
          <div class="rs-loot-item">SCRAP EARNED: <strong style="color:var(--amber);">+${e.scrapEarned}</strong></div>
        </div>
        ${e.lootedParts.length?`
          <div class="rs-card rs-debrief-parts-card">
            <div style="font-size:11px;color:var(--amber);font-family:monospace;">SALVAGED PARTS</div>
            ${e.lootedParts.map(e=>`<div style="font-size:12px;">&bull; ${e.name} (${e.slotLabel})</div>`).join(``)}
          </div>
        `:``}
      </div>
      <div class="rs-modal-foot">
        <button class="rs-btn" id="btnDebriefMenu">MAIN MENU</button>
        <button class="rs-btn" id="btnDebriefHangar">HANGAR</button>
        <button class="rs-btn rs-btn-primary" id="btnDebriefRetry">${e.victory&&e.mission&&e.mission.id<a.length?`NEXT MISSION`:`FLY AGAIN`}</button>
      </div>
    </div>
  `,f3.appendChild(t),t.querySelector(`#btnDebriefMenu`).addEventListener(`click`,()=>T3()),t.querySelector(`#btnDebriefHangar`).addEventListener(`click`,()=>n6()),t.querySelector(`#btnDebriefRetry`).addEventListener(`click`,()=>{e.victory&&e.mission&&e.mission.id<a.length?r6({mode:`campaign`,missionId:e.mission.id+1}):e.mission?r6({mode:`campaign`,missionId:e.mission.id}):r6({mode:`freeflight`})})}(e)}),S3=0,function(){let e=document.getElementById(`virtualStick`),t=document.getElementById(`virtualStickKnob`),n=null,r=(n,r)=>{let i=e.getBoundingClientRect(),a=i.left+i.width/2,o=i.top+i.height/2,s=Math.min(i.width,i.height)*.38,c=function(e,t){return v4?{dx:t,dy:-e}:{dx:e,dy:t}}(n-a,r-o),l=c.dx,u=c.dy,d=Math.hypot(l,u);d>s&&(l=l/d*s,u=u/d*s),t.style.transform=`translate(calc(-50% + ${l}px), calc(-50% + ${u}px))`,$&&($.touchInput.rawX=l/s,$.touchInput.rawY=u/s)};e.addEventListener(`pointerdown`,t=>{n=t.pointerId;try{e.setPointerCapture(t.pointerId)}catch{}p3.unlock(),r(t.clientX,t.clientY)}),e.addEventListener(`pointermove`,e=>{e.pointerId===n&&r(e.clientX,e.clientY)});let i=()=>{n=null,t.style.transform=`translate(-50%, -50%)`,$&&($.touchInput.rawX=0,$.touchInput.rawY=0)};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i);let a=document.getElementById(`throttleTrack`),o=null,s=(e,t)=>{let n=function(e,t,n){return v4?Math.max(0,Math.min(1,(e-n.left)/Math.max(1,n.width))):Math.max(0,Math.min(1,1-(t-n.top)/Math.max(1,n.height)))}(e,t,a.getBoundingClientRect());$&&($.touchInput.throttle=n)};a.addEventListener(`pointerdown`,e=>{o=e.pointerId;try{a.setPointerCapture(e.pointerId)}catch{}p3.unlock(),s(e.clientX,e.clientY)}),a.addEventListener(`pointermove`,e=>{e.pointerId===o&&s(e.clientX,e.clientY)}),a.addEventListener(`pointerup`,()=>{o=null});let c=document.getElementById(`btnFireGun`);c.addEventListener(`pointerdown`,()=>{p3.unlock(),$&&($.touchInput.firingGun=!0)}),c.addEventListener(`pointerup`,()=>{$&&($.touchInput.firingGun=!1)}),c.addEventListener(`pointerleave`,()=>{$&&($.touchInput.firingGun=!1)}),document.getElementById(`btnFireMsl`).addEventListener(`click`,()=>{p3.unlock(),$?.fireMissile()}),document.getElementById(`btnFlare`).addEventListener(`click`,()=>{p3.unlock(),$?.deployFlare()}),document.getElementById(`btnTarget`).addEventListener(`click`,()=>$?.cycleTarget()),document.getElementById(`btnCam`).addEventListener(`click`,()=>$?.toggleCamera()),document.getElementById(`btnGear`).addEventListener(`click`,()=>$?.toggleGear());let l=document.getElementById(`btnBrake`);l.addEventListener(`pointerdown`,()=>{$&&($.touchInput.airbrake=!0)}),l.addEventListener(`pointerup`,()=>{$&&($.touchInput.airbrake=!1)}),l.addEventListener(`pointerleave`,()=>{$&&($.touchInput.airbrake=!1)});let u=document.getElementById(`btnBoost`);u&&(u.addEventListener(`pointerdown`,()=>{p3.unlock(),$&&($.touchInput.boost=!0,($.touchInput.throttle??0)<.8&&($.touchInput.throttle=1))}),u.addEventListener(`pointerup`,()=>{$&&($.touchInput.boost=!1)}),u.addEventListener(`pointerleave`,()=>{$&&($.touchInput.boost=!1)}),u.addEventListener(`pointercancel`,()=>{$&&($.touchInput.boost=!1)})),document.getElementById(`btnEndMission`)?.addEventListener(`click`,()=>a6()),document.getElementById(`btnMap`)?.addEventListener(`click`,()=>u3($)),document.getElementById(`hudRadar`)?.addEventListener(`click`,()=>$?.cycleRadarRange()),document.getElementById(`btnPause`).addEventListener(`click`,()=>s6()),document.getElementById(`btnOpenLoot`).addEventListener(`click`,()=>{$?.nearbyWreck&&o6($.nearbyWreck)}),document.getElementById(`btnLootQuick`).addEventListener(`click`,()=>{$?.nearbyWreck&&o6($.nearbyWreck)})}(),b3=!1,document.getElementById(`btnTownQuick`)?.addEventListener(`click`,()=>{$&&$.nearbyTown&&d3({town:$.nearbyTown,save:Q,engine:$})}),document.getElementById(`btnWingmen`)?.addEventListener(`click`,()=>{b3=!b3;let e=document.getElementById(`hudWingmanBar`);e&&(e.hidden=!b3)}),document.querySelectorAll(`[data-wm-order]`).forEach(e=>{e.addEventListener(`click`,()=>{if(!$)return;$.setWingmanOrder(e.dataset.wmOrder),b3=!1;let t=document.getElementById(`hudWingmanBar`);t&&(t.hidden=!0)})}),$.start({mode:e,missionId:t})}function i6(e,t){let n=document.getElementById(`hudRadio`);if(!n)return;let r=performance.now();if($?.missionComplete&&!$._completionRadioShown&&t.includes(`scrap is locked in`))$._completionRadioShown=!0,S3=r+3200;else if(r<S3){let n=$;clearTimeout(C3),C3=setTimeout(()=>{$&&$===n&&!$.ended&&i6(e,t)},S3-r+10);return}document.getElementById(`hudRadioSpeaker`).textContent=e,document.getElementById(`hudRadioText`).textContent=t,n.classList.add(`show`),clearTimeout(x3),x3=setTimeout(()=>n.classList.remove(`show`),5200)}function a6(){$&&$.missionComplete&&!$.ended&&$.endMission()}function o6(e){if(!$||!e||e.looted)return;document.getElementById(`rsLootModal`)?.remove();let t=e.loot,n=document.createElement(`div`);n.id=`rsLootModal`,n.className=`rs-modal-backdrop`,n.innerHTML=`
    <div class="rs-modal" role="dialog" aria-label="Salvage Wreck">
      <div class="rs-modal-head">
        <h2>SALVAGE WRECK &bull; ${e.callsign}</h2>
        <button class="rs-btn rs-btn-ghost" id="btnLootClose">✕</button>
      </div>
      <div class="rs-modal-body">
        <div style="font-size:12px;color:var(--muted);">
          Your plane is parked beside the smoking wreckage. Strip what you can before gang flak buggies close in!
        </div>
        <div class="rs-loot-grid">
          <div class="rs-loot-item">FUEL: <strong style="color:var(--ok);">+${t.fuel}</strong></div>
          <div class="rs-loot-item">SCRAP: <strong style="color:var(--amber);">+${t.scrap}</strong></div>
          <div class="rs-loot-item">GUN AMMO: <strong>+${t.gunAmmo}</strong></div>
          <div class="rs-loot-item">MISSILES: <strong>+${t.missiles}</strong></div>
          ${t.rarePart?`
            <div class="rs-loot-item rare">
              RARE PART FOUND: <strong style="color:#ffe28a;">${t.rarePart.name}</strong> (${t.rarePart.slotLabel} Tier ${t.rarePart.tier})
              <div style="font-size:11px;color:var(--sand);margin-top:2px;">Install for free in the Salvage Hangar!</div>
            </div>
          `:``}
        </div>
      </div>
      <div class="rs-modal-foot">
        <button class="rs-btn" id="btnLootLeave">LEAVE IT</button>
        <button class="rs-btn rs-btn-primary" id="btnStripWreck">STRIP WRECK</button>
      </div>
    </div>
  `,f3.appendChild(n);let r=()=>n.remove();n.querySelector(`#btnLootClose`).addEventListener(`click`,r),n.querySelector(`#btnLootLeave`).addEventListener(`click`,r),n.querySelector(`#btnStripWreck`).addEventListener(`click`,()=>{$.lootWreck(e.id),r()})}function s6(){if(!$||$.ended)return;let e=document.getElementById(`rsPauseModal`);if(e){e.remove(),$.setPaused(!1);return}$.setPaused(!0);let t=document.createElement(`div`);t.id=`rsPauseModal`,t.className=`rs-modal-backdrop`,t.innerHTML=`
    <div class="rs-modal" role="dialog" aria-label="Paused" style="max-width:380px;">
      <div class="rs-modal-head">
        <h2>SORTIE PAUSED</h2>
      </div>
      <div class="rs-modal-body" style="gap:8px;">
        <button class="rs-btn rs-btn-primary" id="btnResume">RESUME FLIGHT</button>
        ${$.missionComplete?`<button class="rs-btn rs-pause-end" id="btnPauseEndMission">END MISSION — VIEW DEBRIEF</button>`:``}
        <button class="rs-btn" id="btnPauseSettings">SETTINGS &amp; CONTROL AXES</button>
        <button class="rs-btn" id="btnPauseHangar">RETURN TO HANGAR</button>
        <button class="rs-btn rs-btn-danger" id="btnPauseMenu">ABORT TO MAIN MENU</button>
      </div>
    </div>
  `,f3.appendChild(t),t.querySelector(`#btnResume`).addEventListener(`click`,()=>{t.remove(),$?.setPaused(!1)}),t.querySelector(`#btnPauseEndMission`)?.addEventListener(`click`,()=>a6()),t.querySelector(`#btnPauseSettings`).addEventListener(`click`,()=>{l3(Q,e=>{p3.setEnabled(e.soundEnabled),$?._applyQuality()})}),t.querySelector(`#btnPauseHangar`).addEventListener(`click`,()=>{$?._persistResources(),n6()}),t.querySelector(`#btnPauseMenu`).addEventListener(`click`,()=>{$?._persistResources(),T3()})}window.addEventListener(`keydown`,e=>{if(e.code===`KeyM`&&m3===`flight`&&$&&!$.ended){let e=document.getElementById(`rsMapModal`);e?(e.remove(),$.setPaused(!1)):u3($)}}),window.__rustSky={version:k,worldSize:a2,regions:m2,landingStrips:h2,towns:t2,rivalAces:Ey,openTown:e=>{d3({town:t2.find(t=>t.id===e)||t2[0],save:Q,engine:$})},getScreen:()=>m3,getSave:()=>Q,getEngine:()=>$,getOrientationState:S4,shapeControlInput:(e,t)=>D(e,t??Q.settings.controlSensitivity),applyAxisSettings:(e,t)=>O(e,t,Q.settings),renderMenu:T3,renderCampaign:e6,renderHangar:n6,launchFlight:r6,openLootModal:o6,openMapModal:()=>u3($),togglePauseMenu:s6},w4(),window.addEventListener(`resize`,w4),window.addEventListener(`orientationchange`,()=>{setTimeout(w4,60),setTimeout(w4,250)}),window.addEventListener(`pointerdown`,()=>{(window.innerHeight>window.innerWidth||navigator.maxTouchPoints>0&&Math.max(window.innerWidth,window.innerHeight)<=1024)&&T4()},{once:!0,passive:!0}),T3(),window.__boot=!0,`serviceWorker`in navigator&&!location.search.includes(`qa=1`)&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`).catch(()=>{})});
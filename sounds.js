// =============================================
//  ClipBoard — sounds.js
//  ✏️  THIS IS THE ONLY FILE YOU NEED TO EDIT
//  to add or remove sounds from your board.
// =============================================

const SOUNDS = [
  // INTRO
  { id: 1, name: "Among Us Role Reveal", cat: "intro", file: "audio/intro/among-us-role-reveal-sound.mp3", tags: ["reveal", "notification"], license: "royalty-free" },
  { id: 2, name: "Awkward Moment", cat: "intro", file: "audio/intro/Awkward Moment (1).mp3", tags: ["awkward", "comedic"], license: "royalty-free" },
  { id: 3, name: "Inception Button", cat: "intro", file: "audio/intro/inceptionbutton.mp3", tags: ["button", "dramatic"], license: "royalty-free" },
  { id: 4, name: "Kids Saying Yay", cat: "intro", file: "audio/intro/kids-saying-yay-sound-effect_3 (1).mp3", tags: ["kids", "celebration"], license: "royalty-free" },
  { id: 5, name: "Lobotomy Sound", cat: "intro", file: "audio/intro/lobotomy-sound-effect.mp3", tags: ["sci-fi", "horror"], license: "royalty-free" },
  { id: 6, name: "Metallic Riser", cat: "intro", file: "audio/intro/popular-riser-metallic-sound-effect.mp3", tags: ["riser", "metallic"], license: "royalty-free" },
  { id: 7, name: "Tindeck", cat: "intro", file: "audio/intro/tindeck_1.mp3", tags: ["transition", "electronic"], license: "royalty-free" },
  
  // WHOOSH
  { id: 8, name: "Fast Whoosh", cat: "whoosh", file: "audio/whoosh/fast-whoosh.mp3", tags: ["transition", "fast"], license: "royalty-free" },
  { id: 9, name: "Fire Whoosh", cat: "whoosh", file: "audio/whoosh/fire-whoosh.mp3", tags: ["fire", "impact"], license: "royalty-free" },
  { id: 10, name: "Transition Whoosh", cat: "whoosh", file: "audio/whoosh/transition-whoosh.mp3", tags: ["transition", "swipe"], license: "royalty-free" },
  { id: 11, name: "Whoosh 1", cat: "whoosh", file: "audio/whoosh/whoosh-1.mp3", tags: ["whoosh", "effect"], license: "royalty-free" },
  { id: 12, name: "Whoosh SFX", cat: "whoosh", file: "audio/whoosh/whoosh-sfx.mp3", tags: ["whoosh", "sound"], license: "royalty-free" },
  { id: 13, name: "Whoosh Wind", cat: "whoosh", file: "audio/whoosh/whoosh-wind (fav).mp3", tags: ["wind", "favorite"], license: "royalty-free" },

  // OUTRO
  { id: 14, name: "Cat Laugh Meme", cat: "outro", file: "audio/outro/cat-laugh-meme-1.mp3", tags: ["laugh", "meme"], license: "royalty-free" },
  { id: 15, name: "Discord Leave Noise", cat: "outro", file: "audio/outro/discord-leave-noise.mp3", tags: ["discord", "notification"], license: "royalty-free" },
  { id: 16, name: "GTA V Death Sound", cat: "outro", file: "audio/outro/gta-v-death-sound-effect-102.mp3", tags: ["game", "death"], license: "royalty-free" },
  { id: 17, name: "Tuco Get Out", cat: "outro", file: "audio/outro/tuco-get-out.mp3", tags: ["breakingbad", "quote"], license: "royalty-free" },

  // KEVINMC
  { id: 18, name: "Almost Bliss", cat: "kevinmc", file: "audio/kevinmc/Almost-Bliss(chosic.com).mp3", tags: ["music", "bliss"], license: "royalty-free" },
  { id: 19, name: "Carefree", cat: "kevinmc", file: "audio/kevinmc/Carefree(chosic.com).mp3", tags: ["music", "chill"], license: "royalty-free" },
  { id: 20, name: "Elevator Music", cat: "kevinmc", file: "audio/kevinmc/Elevator-music(chosic.com).mp3", tags: ["elevator", "background"], license: "royalty-free" },
  { id: 21, name: "Fluffing a Duck", cat: "kevinmc", file: "audio/kevinmc/Fluffing-a-Duck(chosic.com).mp3", tags: ["funny", "quirky"], license: "royalty-free" },
  { id: 22, name: "Kevin MacLeod Investigations", cat: "kevinmc", file: "audio/kevinmc/Kevin-MacLeod-Investigations(chosic.com).mp3", tags: ["mystery", "investigation"], license: "royalty-free" },
  { id: 23, name: "Monkeys Spinning Monkeys", cat: "kevinmc", file: "audio/kevinmc/Monkeys-Spinning-Monkeys(chosic.com).mp3", tags: ["fun", "upbeat"], license: "royalty-free" },
  { id: 24, name: "Pixel Peeker Polka", cat: "kevinmc", file: "audio/kevinmc/Pixel-Peeker-Polka-faster(chosic.com).mp3", tags: ["retro", "fast"], license: "royalty-free" },
  { id: 25, name: "Run Amok", cat: "kevinmc", file: "audio/kevinmc/Run-Amok(chosic.com).mp3", tags: ["action", "chaotic"], license: "royalty-free" },
  { id: 26, name: "Run Amok 2", cat: "kevinmc", file: "audio/kevinmc/Run-Amok(chosic.com) (1).mp3", tags: ["action", "chaotic"], license: "royalty-free" },
  { id: 27, name: "Scheming Weasel", cat: "kevinmc", file: "audio/kevinmc/Scheming-Weasel-faster(chosic.com).mp3", tags: ["mischief", "sneaky"], license: "royalty-free" },
  { id: 28, name: "Sneaky Adventure", cat: "kevinmc", file: "audio/kevinmc/Sneaky-Adventure(chosic.com).mp3", tags: ["adventure", "sneaky"], license: "royalty-free" },
  { id: 29, name: "Sneaky Snitch", cat: "kevinmc", file: "audio/kevinmc/Sneaky-Snitch(chosic.com).mp3", tags: ["sneak", "cool"], license: "royalty-free" },
  { id: 30, name: "Sneaky Snitch 2", cat: "kevinmc", file: "audio/kevinmc/Sneaky-Snitch(chosic.com) (1).mp3", tags: ["sneak", "cool"], license: "royalty-free" },
  { id: 31, name: "The Builder", cat: "kevinmc", file: "audio/kevinmc/The-Builder(chosic.com).mp3", tags: ["upbeat", "constructive"], license: "royalty-free" },
  { id: 32, name: "Wallpaper", cat: "kevinmc", file: "audio/kevinmc/Wallpaper(chosic.com).mp3", tags: ["ambient", "background"], license: "royalty-free" },

  // LEASTUSED
  { id: 33, name: "Bone Crack", cat: "leastused", file: "audio/leastused/bone-crack.mp3", tags: ["impact", "ouch"], license: "royalty-free" },
  { id: 34, name: "Daddy Chill", cat: "leastused", file: "audio/leastused/daddyy-chill.mp3", tags: ["quote", "viral"], license: "royalty-free" },
  { id: 35, name: "Erro", cat: "leastused", file: "audio/leastused/erro.mp3", tags: ["error", "sound"], license: "royalty-free" },
  { id: 36, name: "Kids Saying Yay", cat: "leastused", file: "audio/leastused/kids-saying-yay-sound-effect_3.mp3", tags: ["kids", "celebration"], license: "royalty-free" },
  { id: 37, name: "Mac Quack", cat: "leastused", file: "audio/leastused/mac-quack.mp3", tags: ["duck", "funny"], license: "royalty-free" },
  { id: 38, name: "Oh My God Bro", cat: "leastused", file: "audio/leastused/oh-my-god-bro-oh-hell-nah-man.mp3", tags: ["quote", "reaction"], license: "royalty-free" },
  { id: 39, name: "Punch Gaming", cat: "leastused", file: "audio/leastused/punch-gaming-sound-effect-hd_RzlG1GE.mp3", tags: ["punch", "game"], license: "royalty-free" },
  { id: 40, name: "Rizz Sound", cat: "leastused", file: "audio/leastused/rizz-sound-effect.mp3", tags: ["rizz", "meme"], license: "royalty-free" },
  { id: 41, name: "Snoring Man", cat: "leastused", file: "audio/leastused/snoring man.mp3", tags: ["snoring", "sleep"], license: "royalty-free" },
  { id: 42, name: "SpongeBob Boowomp", cat: "leastused", file: "audio/leastused/spongebob-boowomp.mp3", tags: ["spongebob", "fail"], license: "royalty-free" },

  // MEME
  { id: 43, name: "Chezile - Beanie", cat: "meme", file: "audio/meme/Chezile - Beanie (Official Visualizer).mp3", tags: ["music", "meme"], license: "royalty-free" },
  { id: 44, name: "Chill Guy", cat: "meme", file: "audio/meme/chill guy.mp3", tags: ["meme", "chill"], license: "royalty-free" },
  { id: 45, name: "Dia Delicia", cat: "meme", file: "audio/meme/DIA DELÍCIA.mp3", tags: ["portuguese", "meme"], license: "royalty-free" },
  { id: 46, name: "EEYUH Fluxxwave", cat: "meme", file: "audio/meme/EEYUH! x Fluxxwave (Slowed  Reverb).mp3", tags: ["slowed", "reverb"], license: "royalty-free" },
  { id: 47, name: "Get Out", cat: "meme", file: "audio/meme/get out!.mp3", tags: ["meme", "quote"], license: "royalty-free" },
  { id: 48, name: "Interstellar Cornfield", cat: "meme", file: "audio/meme/Interstellar - Cornfield Chase.mp3", tags: ["interstellar", "epic"], license: "royalty-free" },
  { id: 49, name: "Its Going Down Now", cat: "meme", file: "audio/meme/It's Going Down Now.mp3 - PERSONAAA.mp3", tags: ["hype", "persona"], license: "royalty-free" },
  { id: 50, name: "KCK Mixes Sybau", cat: "meme", file: "audio/meme/KCK Mixes - Sybau (Official Audio).mp3", tags: ["music", "mix"], license: "royalty-free" },
  { id: 51, name: "Kilgore Doubtfire Escape", cat: "meme", file: "audio/meme/Kilgore Doubtfire - Escape.mp3", tags: ["escape", "music"], license: "royalty-free" },
  { id: 52, name: "Let Me Know Meme", cat: "meme", file: "audio/meme/Let me know - Meme Sound Effect.mp3", tags: ["meme", "notification"], license: "royalty-free" },
  { id: 53, name: "Lil Phoebe Melodica", cat: "meme", file: "audio/meme/lil-phoebe-melodica.mp3", tags: ["melodica", "cute"], license: "royalty-free" },
  { id: 54, name: "Montagem Hikari", cat: "meme", file: "audio/meme/MONTAGEM HIKARI.mp3", tags: ["montage", "epic"], license: "royalty-free" },
  { id: 55, name: "Mother Sea", cat: "meme", file: "audio/meme/Mother Sea.mp3", tags: ["ambient", "nature"], license: "royalty-free" },
  { id: 56, name: "Dont Copy My Flow", cat: "meme", file: "audio/meme/mwizz x george kipa x frozy - dont copy my flow x kompa (Slowed and reverb).mp3", tags: ["slowed", "hip-hop"], license: "royalty-free" },
  { id: 57, name: "Want U Slowed", cat: "meme", file: "audio/meme/noevdv_ want u - slowed  reverb [official lyric video].mp3", tags: ["slowed", "reverb"], license: "royalty-free" },
  { id: 58, name: "Roblox Rant Music", cat: "meme", file: "audio/meme/Roblox Rant Music Green Screen [UK3La1IaWZo].mp3", tags: ["roblox", "greenscreen"], license: "royalty-free" },
  { id: 59, name: "Running Off", cat: "meme", file: "audio/meme/Running Off.mp3", tags: ["escape", "chase"], license: "royalty-free" },
  { id: 60, name: "Say Goodbye Lodoni", cat: "meme", file: "audio/meme/Say Goodbye - Lodoni.mp3", tags: ["goodbye", "sad"], license: "royalty-free" },
  { id: 61, name: "Scizzie Aquatic Ambience", cat: "meme", file: "audio/meme/scizzie - aquatic ambience.mp3", tags: ["aquatic", "ambient"], license: "royalty-free" },
  { id: 62, name: "Young Girl A", cat: "meme", file: "audio/meme/椎名もた(siinamota) - Young Girl A  少女A.mp3", tags: ["japanese", "vocaloid"], license: "royalty-free" },

  // PHONK
  { id: 63, name: "ATLXS Passo Bem Solto", cat: "phonk", file: "audio/phonk/ATLXS - PASSO BEM SOLTO (SLOWED).mp3", tags: ["phonk", "slowed"], license: "royalty-free" },
  { id: 64, name: "Bountyhunter WOOPS", cat: "phonk", file: "audio/phonk/BOUNTYHUNTER - WOOPS (TECHNO).mp3", tags: ["techno", "energy"], license: "royalty-free" },
  { id: 65, name: "Dxrk RAVE", cat: "phonk", file: "audio/phonk/Dxrk ダーク - RAVE (Official Audio).mp3", tags: ["phonk", "rave"], license: "royalty-free" },
  { id: 66, name: "Fragment Slowed", cat: "phonk", file: "audio/phonk/Fragment Slowed (tiktok version).mp3", tags: ["slowed", "tiktok"], license: "royalty-free" },
  { id: 67, name: "GLXXMSTRIDER Dont Stop", cat: "phonk", file: "audio/phonk/GLXXMSTRIDER - DON'T STOP - Slowed.mp3", tags: ["phonk", "slowed"], license: "royalty-free" },
  { id: 68, name: "Interworld Metamorphosis", cat: "phonk", file: "audio/phonk/Interworld - METAMORPHOSIS [EXTENDED MIX].mp3", tags: ["phonk", "extended"], license: "royalty-free" },
  { id: 69, name: "ISQ Hypnotic", cat: "phonk", file: "audio/phonk/isq - Hypnotic [ Extended Loop Best Part ].mp3", tags: ["hypnotic", "loop"], license: "royalty-free" },
  { id: 70, name: "ISQ Void", cat: "phonk", file: "audio/phonk/ISQ - VOID (SUPER SLOWED).mp3", tags: ["void", "slowed"], license: "royalty-free" },
  { id: 71, name: "KREZUS Surreal Skins", cat: "phonk", file: "audio/phonk/KREZUS, Surreal_dvd - Skins.mp3", tags: ["phonk", "surreal"], license: "royalty-free" },
  { id: 72, name: "Miguel Angeles Protection", cat: "phonk", file: "audio/phonk/Miguel Angeles - Protection Charm ( Best Part + Slowed + Reverb ).mp3", tags: ["slowed", "reverb"], license: "royalty-free" },
  { id: 73, name: "Montagem Alquimia", cat: "phonk", file: "audio/phonk/MONTAGEM ALQUIMIA.mp3", tags: ["montage", "phonk"], license: "royalty-free" },
  { id: 74, name: "Ogryzek AURA", cat: "phonk", file: "audio/phonk/Ogryzek - AURA (super slowed + reverb).mp3", tags: ["aura", "slowed"], license: "royalty-free" },
  { id: 75, name: "Sayfalse DARE", cat: "phonk", file: "audio/phonk/Sayfalse, TRXVELER, DJ ALIM - DARE.mp3", tags: ["phonk", "dare"], license: "royalty-free" },
  { id: 76, name: "Skins Slowed", cat: "phonk", file: "audio/phonk/Skins (Slowed + Reverb).mp3", tags: ["slowed", "reverb"], license: "royalty-free" },
  { id: 77, name: "Sleepwalker Slowed", cat: "phonk", file: "audio/phonk/Sleepwalker (Slowed).mp3", tags: ["sleepwalker", "slowed"], license: "royalty-free" },
  { id: 78, name: "The Lost Soul Down", cat: "phonk", file: "audio/phonk/The Lost Soul Down X Lost Soul.mp3", tags: ["dark", "phonk"], license: "royalty-free" },
  { id: 79, name: "Violento Slowed", cat: "phonk", file: "audio/phonk/VIOLENTO (Slowed).mp3", tags: ["violent", "slowed"], license: "royalty-free" },
  { id: 80, name: "WHOOPS", cat: "phonk", file: "audio/phonk/WHOOPS!.mp3", tags: ["whoops", "funny"], license: "royalty-free" },
  { id: 81, name: "XLOWLY Super Slowed", cat: "phonk", file: "audio/phonk/XLOWLY (SUPER SLOWED).mp3", tags: ["slowed", "ambient"], license: "royalty-free" },
  { id: 82, name: "Lost Soul Extended", cat: "phonk", file: "audio/phonk/✻H+3+ЯД✻7luCJIo0T6... (second drop + super slowed).mp3", tags: ["phonk", "extended"], license: "royalty-free" },

  // PLOT
  { id: 83, name: "Anime Wow Sound", cat: "plot", file: "audio/plot/anime-wow-sound-effect.mp3", tags: ["anime", "wow"], license: "royalty-free" },
  { id: 84, name: "Apple Pay", cat: "plot", file: "audio/plot/applepay.mp3", tags: ["notification", "pay"], license: "royalty-free" },
  { id: 85, name: "Bruh", cat: "plot", file: "audio/plot/bruh.mp3", tags: ["reaction", "meme"], license: "royalty-free" },
  { id: 86, name: "Camera Click", cat: "plot", file: "audio/plot/camera click.mp3", tags: ["camera", "click"], license: "royalty-free" },
  { id: 87, name: "Dexter Meme", cat: "plot", file: "audio/plot/dexter-meme.mp3", tags: ["dexter", "meme"], license: "royalty-free" },
  { id: 88, name: "Ding Sound", cat: "plot", file: "audio/plot/ding-sound-effect_2.mp3", tags: ["ding", "notification"], license: "royalty-free" },
  { id: 89, name: "Dry Fart", cat: "plot", file: "audio/plot/dry-fart.mp3", tags: ["fart", "funny"], license: "royalty-free" },
  { id: 90, name: "Fahhhhhhhhhh", cat: "plot", file: "audio/plot/fahhhhhhhhhhhhhh.mp3", tags: ["scream", "long"], license: "royalty-free" },
  { id: 91, name: "Gah Dayum", cat: "plot", file: "audio/plot/gah-dayum.mp3", tags: ["reaction", "viral"], license: "royalty-free" },
  { id: 92, name: "Ive Got This Faaaah", cat: "plot", file: "audio/plot/ive-got-this-faaaaaaaaahhhhh.mp3", tags: ["confidence", "scream"], license: "royalty-free" },
  { id: 93, name: "Mouse Click", cat: "plot", file: "audio/plot/mouse-click-sound.mp3", tags: ["click", "computer"], license: "royalty-free" },
  { id: 94, name: "Nope", cat: "plot", file: "audio/plot/nope.mp3", tags: ["rejection", "nope"], license: "royalty-free" },
  { id: 95, name: "Notification", cat: "plot", file: "audio/plot/notification_o14egLP.mp3", tags: ["notification", "ping"], license: "royalty-free" },
  { id: 96, name: "Pluh", cat: "plot", file: "audio/plot/pluh.mp3", tags: ["sound", "effect"], license: "royalty-free" },
  { id: 97, name: "Prowler Sound", cat: "plot", file: "audio/plot/prowler-sound-effect_6bXErot.mp3", tags: ["prowler", "scary"], license: "royalty-free" },
  { id: 98, name: "Sad Violin", cat: "plot", file: "audio/plot/sad violin.mp3", tags: ["sad", "violin"], license: "royalty-free" },
  { id: 99, name: "Vine Boom", cat: "plot", file: "audio/plot/vine-boom.mp3", tags: ["vine", "boom"], license: "royalty-free" },
  { id: 100, name: "Wrongg Engkk", cat: "plot", file: "audio/plot/wrongg-engkk.mp3", tags: ["wrong", "error"], license: "royalty-free" },

  // PODCASTS
  { id: 101, name: "Else Paris", cat: "podcasts", file: "audio/podcasts/Else - Paris.mp3", tags: ["music", "ambient"], license: "royalty-free" },
  { id: 102, name: "Me and the Devil", cat: "podcasts", file: "audio/podcasts/Me and the Devil (Instrumental).mp3", tags: ["instrumental", "blues"], license: "royalty-free" },
  { id: 103, name: "Shadowraze Kholod", cat: "podcasts", file: "audio/podcasts/SHADOWRAZE - Холод (Instrumental ⧸ минус) Prod. artemtia.mp3", tags: ["russian", "instrumental"], license: "royalty-free" },
  { id: 104, name: "Shadowraze Kholod 2", cat: "podcasts", file: "audio/podcasts/shadowraze - Холод.mp3", tags: ["russian", "music"], license: "royalty-free" },
  { id: 105, name: "Shadowraze Kholod Text", cat: "podcasts", file: "audio/podcasts/shadowraze-холод (instrumental-текст).mp3", tags: ["russian", "lyrics"], license: "royalty-free" },
  { id: 106, name: "TikTok Audio 1", cat: "podcasts", file: "audio/podcasts/ssstik.io_1777492594347.mp3", tags: ["tiktok", "viral"], license: "royalty-free" },
  { id: 107, name: "Transgender Pearl White", cat: "podcasts", file: "audio/podcasts/TRANSGENDER (PEARL WHITE VIP) (1).mp3", tags: ["music", "vip"], license: "royalty-free" },
];

// ── How to add a sound ─────────────────────────
//
//  1. Drop your .mp3 or .wav into the right audio/ subfolder
//  2. Add an entry below following this template:
//
//  {
//    id: 6,                              ← next number in sequence
//    name: "My Cool Sound",             ← display name on the card
//    cat: "whoosh",                     ← intro | outro | whoosh | clicks | music | other
//    file: "audio/whoosh/my-sound.mp3", ← path relative to index.html
//    tags: ["tag1", "tag2"],            ← searchable keywords
//    license: "CC0",                    ← where you got it (for your records)
//  },
//
//  3. Save & refresh — done!

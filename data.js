// The Qur'an Atlas — Ultra-Detailed Scaffolded Dependency Tree & Submaps
// Every node unfolds left-to-right to show how concepts, chapters, and history depend on one another.

window.QURAN_ATLAS_DATA = {
  id: "root",
  title: "The Qur'an",
  subtitle: "Master Atlas of Islam's Sacred Scripture",
  arabic: "القرآن · Al-Qur'an (\"The Recitation\")",
  badge: "Master Root",
  color: "#9a6e24",
  question: "What is the central book of Islam, how is it built, and how does every part connect?",
  summary:
    "The Qur'an is the foundational sacred scripture of Islam—delivered orally to the Prophet Muhammad over 23 years (610–632 CE) in 7th-century Arabia. Unlike the Bible's chronological sequence of separate books, the Qur'an is a single interconnected recitation of 114 chapters (Surahs) woven around recurring themes. Follow this map left-to-right to see how history, structure, individual chapters, theology, law, and companion texts unfold from one another—or open any branch as its own dedicated Submap.",
  keyTakeaway:
    "Everything in Islam flows outward from the Qur'an: first understand the world it entered, then how the book is built, then its landmark chapters, core ideas, and lived practices.",
  references: ["114 Surahs (Chapters)", "~6,236 Ayahs (Verses)", "30 Juz'", "Revealed 610–632 CE"],
  children: [
    // =========================================================================
    // SUBMAP 1: ORIGINS, PROPHETS & THE 23-YEAR TIMELINE
    // =========================================================================
    {
      id: "origins",
      title: "1. Origins & What Came Before",
      subtitle: "From Pre-Islamic Arabia to the 23-Year Revelation",
      arabic: "التاريخ والوحي · History & Lineage",
      badge: "Submap 1",
      color: "#c86d1f",
      question: "What came before Islam, and what historical chain produced the Qur'an?",
      summary:
        "Islam did not begin in a vacuum. Just as the Israelite story grew out of the ancient Near East alongside the rise of writing, the Qur'an emerged in 7th-century Arabia—a crossroads of oral tribal poetry, polytheistic shrines, and neighboring Jewish and Christian communities. It explicitly frames itself as the restoration of Abraham's ancient monotheism.",
      keyTakeaway:
        "Understanding the pre-Islamic desert world, the Biblical prophets, and Muhammad's 23-year timeline explains WHY every chapter sounds the way it does.",
      references: ["Pre-Islamic Arabia", "Abrahamic Prophets", "610–632 CE Timeline"],
      children: [
        {
          id: "pre-islamic-arabia",
          title: "Pre-Islamic Arabia (Jahiliyyah)",
          subtitle: "The Desert World Before 610 CE",
          arabic: "الجاهلية · Age of Ignorance",
          badge: "Stage 1",
          color: "#c86d1f",
          question: "What was Arabian society like right before the Qur'an arrived?",
          summary:
            "With no unified king or empire, Arabia was governed by fierce tribal loyalty ('Asabiyyah'). Mecca thrived as a neutral trade sanctuary around the Kaaba—a cube-shaped shrine housing 360 tribal idols. While writing was rare, memorized spoken poetry was the supreme cultural power.",
          keyTakeaway:
            "The Qur'an directly challenged Arabia's three pillars: tribal pride, idol worship, and poetic supremacy.",
          references: ["Mecca & Quraish Tribe", "Asabiyyah (Tribalism)", "360 Idols"],
          children: [
            {
              id: "tribal-honor",
              title: "Tribal Honor & Social Crises",
              subtitle: "Blood Feuds, Trade & The Vulnerable",
              arabic: "العصبية القبلية · Tribal Code",
              badge: "Society",
              color: "#c86d1f",
              question: "What social problems in Mecca did the earliest Qur'anic verses attack?",
              summary:
                "Without a state, your tribe was your only survival insurance. Orphans, widows, slaves, and the poor had almost no protection—and some tribes even practiced female infanticide out of poverty or shame. Wealthy Meccan merchants hoarded caravan profits while neglecting the destitute, which became the #1 moral target of early Meccan chapters.",
              keyTakeaway:
                "Before talking about rituals, the earliest verses fiercely condemned hoarding wealth and mistreating orphans and infant girls.",
              references: ["Surah 81:8–9 (Buried infant girl)", "Surah 107 (Al-Ma'un — Neglecting orphans)", "Surah 102 (Rivalry in wealth)"]
            },
            {
              id: "oral-poetry",
              title: "Oral Memory vs. Early Writing",
              subtitle: "Why It Is Called 'The Recitation'",
              arabic: "الشعر والشفاهية · Oral Culture",
              badge: "Medium",
              color: "#c86d1f",
              question: "How did oral poetry and scarce writing shape the Qur'an's style?",
              summary:
                "Paper had not yet reached Arabia, and most people were unlettered. Poets were the media and historians of their tribes—capable of memorizing thousands of lines after one hearing. When the Qur'an arrived in rhythmic, rhyming Arabic prose ('Saj') that broke every poetic meter, listeners debated whether it was poetry, sorcery, or divine speech.",
              keyTakeaway:
                "The Qur'an was built first to be heard, felt, and memorized aloud—and written on parchment and bone in parallel.",
              references: ["Surah 26:224–227 (The Poets)", "Hifz (Memorization)", "Early Hijazi Script"],
              children: [
                {
                  id: "muallaqat-poems",
                  title: "The Hanging Poems (Mu'allaqat)",
                  subtitle: "Mecca's Literary Olympics",
                  arabic: "المعلقات · Seven Golden Odes",
                  badge: "Context",
                  color: "#c86d1f",
                  question: "What literary standard was the Qur'an competing against?",
                  summary:
                    "At the annual Fair of Ukaz near Mecca, Arabia's greatest poets competed for immortality; the seven winning odes were reportedly stitched in gold and hung on the Kaaba. The Qur'an famously challenged this literary elite to produce even a single chapter matching its power.",
                  keyTakeaway:
                    "The Qur'an entered Arabia's proudest arena—mastery of spoken language—and redefined Arabic forever.",
                  references: ["Imru' al-Qais", "Fair of Ukaz", "Surah 2:23 (The Challenge)"]
                },
                {
                  id: "saj-tajwid",
                  title: "Rhythmic Prose (Saj') & Tajwid",
                  subtitle: "The Acoustic Architecture",
                  arabic: "السجع والتجويد · Cadence & Chanting",
                  badge: "Sound",
                  color: "#c86d1f",
                  question: "Why does Arabic recitation sound almost musical without instruments?",
                  summary:
                    "The Qur'an blends internal rhymes, breath pauses, and sudden speaker shifts ('I', 'We', 'He'). Over generations, teachers preserved its exact phonetic cadence as 'Tajwid'—a science of elongation, nasal resonance, and rhythm that makes listening to the Arabic radically different from reading a flat translation.",
                  keyTakeaway:
                    "A translation gives you the blueprint; Tajwid lets you hear the living symphony.",
                  references: ["Surah 73:4 (Measured recitation)", "Surah 55 (Musical refrain)", "I'jaz (Inimitability)"]
                }
              ]
            },
            {
              id: "hanifs",
              title: "The Hanifs & Arabian Monotheists",
              subtitle: "Seekers Before Islam",
              arabic: "الحنفاء · Al-Hunafa'",
              badge: "Precursors",
              color: "#c86d1f",
              question: "Who believed in One God in Arabia before 610 CE?",
              summary:
                "Alongside Jewish tribes in Medina/Yemen and Christian communities in Najran and Syria, a small circle of independent Meccan seekers—called Hanifs—rejected idols and sought the original monotheism of Abraham. Figures like Zayd ibn Amr and Waraqah ibn Nawfal prepared the spiritual soil before Muhammad's first revelation.",
              keyTakeaway:
                "Monotheism was already a living conversation in Arabia before Islam began.",
              references: ["Surah 3:67 (Abraham as Hanif)", "Zayd ibn Amr", "Waraqah ibn Nawfal", "Christians of Najran"]
            }
          ]
        },
        {
          id: "abrahamic-lineage",
          title: "The Prophetic Chain (Adam to Jesus)",
          subtitle: "How the Qur'an Connects to the Bible",
          arabic: "سلسلة الأنبياء · 25 Named Prophets",
          badge: "Lineage",
          color: "#c86d1f",
          question: "How does the Qur'an connect to the God and prophets of the Bible?",
          summary:
            "The Qur'an declares it speaks of the exact same God ('Allah' = 'The God' in Arabic) and honors 25 named prophets—most of them familiar from the Hebrew Bible and New Testament. It treats Judaism, Christianity, and Islam as successive chapters of one unfolding monotheistic story.",
          keyTakeaway:
            "Islam views itself not as replacing Abraham's God, but as restoring the original covenant shared by all prophets.",
          references: ["Surah 2:136", "25 Named Prophets", "Surah 21 (Al-Anbiya — The Prophets)"],
          children: [
            {
              id: "adam-nuh",
              title: "Adam & Nuh (Noah)",
              subtitle: "Human Beginning & The Flood",
              arabic: "آدم ونوح · First Messengers",
              badge: "Era 1",
              color: "#c86d1f",
              question: "How do the Qur'an's accounts of Adam and Noah differ from Genesis?",
              summary:
                "In the Qur'an, Adam is not just the first human—he is the first Prophet and 'Khalifah' (steward of Earth), taught 'the names of all things' (knowledge). Both Adam and Eve are equally tempted, both repent, and both are forgiven—so there is no Original Sin. Noah (Nuh) preaches patiently for 950 years before the flood, and even his own son refuses to board the Ark—showing faith cannot be inherited by bloodline.",
              keyTakeaway:
                "Human history begins with knowledge, stewardship, and forgiveness—never inherited guilt.",
              references: ["Surah 2:30–38 (Adam)", "Surah 71 (Nuh)", "Surah 11:42–46 (Noah's son)"]
            },
            {
              id: "ibrahim-kaaba",
              title: "Ibrahim (Abraham), Hajar & Ismail",
              subtitle: "Breaking Idols & Building the Kaaba",
              arabic: "إبراهيم وإسماعيل · Friend of God",
              badge: "Era 2",
              color: "#c86d1f",
              question: "Why is Abraham the central bridge between the Bible and Mecca?",
              summary:
                "Called 'Khalilullah' (Friend of God), Abraham discovers monotheism by reasoning over the fading stars, moon, and sun, smashes his town's idols, and survives the tyrant's furnace ('Be coolness and peace!'). While the Bible traces Isaac's line (Jacob/Israel), the Qur'an also traces Abraham's elder son Ishmael (Ismail) and Hajar in Mecca—where Abraham and Ishmael raise the Kaaba as an empty cube dedicated purely to One God.",
              keyTakeaway:
                "Abraham's two sons link the Jerusalem/Israelite lineage (Isaac → Jacob) and the Arabian/Meccan lineage (Ishmael → Muhammad).",
              references: ["Surah 6:74–79", "Surah 21:51–70", "Surah 2:125–129 (Raising the Kaaba)", "Surah 37:102–107 (The Sacrifice)"],
              children: [
                {
                  id: "kaaba-empty-cube",
                  title: "Why the Kaaba Is an Empty Cube",
                  subtitle: "A Global Compass (Qiblah), Not an Idol",
                  arabic: "الكعبة والقبلة · The Qiblah",
                  badge: "Symbolism",
                  color: "#c86d1f",
                  question: "Do Muslims worship the black cube in Mecca?",
                  summary:
                    "No! Inside the Kaaba there is no statue or image—just empty space. It serves as the 'Qiblah' (compass point) so Muslims across every continent face one shared center during prayer, symbolizing human unity under an unseen God.",
                  keyTakeaway:
                    "The Kaaba's emptiness is its message: God cannot be contained in stone.",
                  references: ["Surah 2:144 (Qiblah changed from Jerusalem to Mecca)", "Hajar & Zamzam Well"]
                }
              ]
            },
            {
              id: "yaqub-yusuf",
              title: "Ya'qub (Jacob / Israel) & Yusuf",
              subtitle: "Directly Connecting to Your Earlier Study!",
              arabic: "يعقوب ويوسف · Israel & Joseph",
              badge: "Era 3",
              color: "#c86d1f",
              question: "How does the Qur'an portray Jacob ('Israel') and his 12 sons?",
              summary:
                "Jacob (Ya'qub—also called 'Isra'il' in the Qur'an) is revered as a tender, deeply patient prophet whose grief over losing his son Joseph (Yusuf) turns his eyes white with tears. On his deathbed, Jacob gathers his 12 sons and asks: 'What will you worship after me?' They answer: 'The God of your fathers Abraham, Ishmael, and Isaac—One God.'",
              keyTakeaway:
                "The Qur'an treats Jacob ('Israel') and his son Joseph as models of 'Beautiful Patience' (Sabrun Jamil) and radical forgiveness.",
              references: ["Surah 2:132–133 (Jacob's deathbed)", "Surah 12 (Yusuf)", "Surah 3:93 (Name 'Isra'il')"]
            },
            {
              id: "musa-quran",
              title: "Musa (Moses) & Banu Isra'il",
              subtitle: "The Most Mentioned Prophet (136 Times)",
              arabic: "موسى وبنو إسرائيل · Moses",
              badge: "Era 4",
              color: "#c86d1f",
              question: "Why is Moses mentioned more times in the Qur'an than anyone else?",
              summary:
                "Moses (Musa) is named 136 times—more than Muhammad! From floating in a basket on the Nile and confronting Pharaoh's ego ('I am your highest lord!') to receiving the Torah on Mount Sinai, Moses's struggle to liberate an oppressed people became the primary mirror for Muhammad's own struggle against Meccan tyranny.",
              keyTakeaway:
                "Moses is the Qur'an's ultimate archetype for speaking truth to empire and guiding a flawed community.",
              references: ["Surah 20 (Ta-Ha)", "Surah 28 (Al-Qasas)", "Surah 2:40–61 (Children of Israel)"],
              children: [
                {
                  id: "musa-pharaoh-magicians",
                  title: "Pharaoh, His Magicians & Queen Asiya",
                  subtitle: "Truth Inside the Tyrant's Own Palace",
                  arabic: "فرعون وآسية · Inside Pharaoh's House",
                  badge: "Episode",
                  color: "#c86d1f",
                  question: "Who are the unexpected heroes in the Qur'an's Exodus story?",
                  summary:
                    "Two astonishing characters stand out: Pharaoh's own royal magicians—who immediately recognize Moses's miracle isn't illusion and refuse to recant even under threat of death—and Pharaoh's wife Asiya, whom the Qur'an holds up as one of the greatest models of faith in human history for resisting tyranny inside the palace itself.",
                  keyTakeaway:
                    "Even inside the darkest empire, conscience can stay free.",
                  references: ["Surah 20:70–73 (The Magicians)", "Surah 66:11 (Asiya's prayer)"]
                }
              ]
            },
            {
              id: "dawud-sulayman",
              title: "Dawud (David) & Sulayman (Solomon)",
              subtitle: "Prophet-Kings, Psalms & Wisdom",
              arabic: "داود وسليمان · David & Solomon",
              badge: "Era 5",
              color: "#c86d1f",
              question: "How does the Qur'an portray King David and King Solomon?",
              summary:
                "David (Dawud) defeats Goliath (Jalut), receives the Psalms (Zabur), and has a voice so moving that mountains and birds echo his praise. His son Solomon (Sulayman) is gifted wisdom, the language of birds and ants, command over the wind and Jinn, and a famous diplomatic encounter with the Queen of Sheba (Bilqis)—always reminding himself: 'This is by the grace of my Lord, to test whether I am grateful.'",
              keyTakeaway:
                "David and Solomon show how power, art, and kingdom can coexist with humility and gratitude.",
              references: ["Surah 2:251 (David & Goliath)", "Surah 27:15–44 (Solomon, the Ant & Queen of Sheba)", "Zabur (Psalms)"]
            },
            {
              id: "isa-quran",
              title: "Isa (Jesus) & Maryam (Mary)",
              subtitle: "The Messiah & Virgin Birth",
              arabic: "عيسى ومريم · Isa & Maryam",
              badge: "Era 6",
              color: "#c86d1f",
              question: "What does the Qur'an say about Jesus, and why does it differ from Christianity?",
              summary:
                "The Qur'an deeply reveres Jesus (Isa) as the Messiah (Al-Masih), born miraculously to the Virgin Mary (Maryam), speaking from the cradle, healing the blind, and bringing the Gospel (Injil). However, it rejects the Trinity and Jesus's divinity, and teaches he was not crucified (since Islam has no Original Sin needing blood atonement) but raised up by God and will return before the End of Time.",
              keyTakeaway:
                "Jesus is honored as one of the five mightiest prophets—strictly human, never divine, while God remains purely One.",
              references: ["Surah 19 (Maryam)", "Surah 3:42–55", "Surah 4:157–158", "Surah 5:110–116"]
            }
          ]
        },
        {
          id: "revelation-timeline",
          title: "The 23-Year Revelation Timeline",
          subtitle: "How Historical Events Shaped the Book (610–632 CE)",
          arabic: "السيرة والوحي · Chronological Arc",
          badge: "Timeline",
          color: "#c86d1f",
          question: "In what actual order did Muhammad's 23-year mission unfold?",
          summary:
            "Because the Qur'an isn't printed in chronological order, knowing the 5 major turning points of Muhammad's 23-year mission gives you the 'skeleton key' to place almost any verse in history.",
          keyTakeaway:
            "Every Surah fits onto one of these 5 historical milestones between 610 and 632 CE.",
          references: ["610 CE (Hira)", "619 CE (Year of Sorrow)", "622 CE (Hijrah)", "630 CE (Mecca)", "632 CE (Farewell)"],
          children: [
            {
              id: "timeline-hira",
              title: "1. Cave of Hira & 'Iqra!' (610 CE)",
              subtitle: "The First 5 Verses",
              arabic: "غار حراء · Read/Recite!",
              badge: "610 CE",
              color: "#c86d1f",
              question: "How did the revelation begin?",
              summary:
                "Meditating at age 40 in the Cave of Hira, Muhammad encountered Angel Gabriel (Jibril) with the command 'Iqra!' ('Recite/Read!'). Shaken, he ran home to his wife Khadijah—who comforted him and became the very first Muslim. For 3 years, the message spread quietly among close friends, women, and enslaved people like Bilal.",
              keyTakeaway:
                "Islam began with a command to read and learn—and its earliest circle was anchored by women and marginalized people.",
              references: ["Surah 96:1–5 (Al-Alaq)", "Khadijah bint Khuwaylid", "Bilal ibn Rabah"]
            },
            {
              id: "timeline-sorrow-miraj",
              title: "2. Persecution, Grief & Night Journey (619–620 CE)",
              subtitle: "The Year of Sorrow & Al-Isra wal-Mi'raj",
              arabic: "عام الحزن والإسراء · Grief & Ascension",
              badge: "619 CE",
              color: "#c86d1f",
              question: "What happened at Muhammad's lowest emotional point in Mecca?",
              summary:
                "After a brutal 3-year boycott in Mecca, Muhammad lost both his beloved wife Khadijah and his protective uncle Abu Talib in the same year ('The Year of Sorrow'). At this rock bottom, Islamic tradition recounts the miraculous Night Journey (Al-Isra) from Mecca to Jerusalem (Al-Aqsa) and Ascension (Al-Mi'raj) through the heavens—where the 5 daily prayers were gifted as a lifeline.",
              keyTakeaway:
                "At the darkest moment of grief, the five daily prayers were introduced as a daily ascent back to peace.",
              references: ["Surah 17:1 (Al-Isra)", "Surah 53:1–18", "Al-Aqsa Mosque (Jerusalem)"]
            },
            {
              id: "timeline-hijrah",
              title: "3. The Hijrah & Constitution of Medina (622 CE)",
              subtitle: "Year 1 of the Islamic Calendar",
              arabic: "الهجرة وصحيفة المدينة · Migration",
              badge: "622 CE",
              color: "#c86d1f",
              question: "Why does the Islamic calendar start with a migration instead of a birth or victory?",
              summary:
                "Invited by rival tribes in Yathrib (renamed Medina, 'City of the Prophet') to mediate their civil war, Muslims migrated north to escape assassination in Mecca. There, Muhammad drafted the Constitution of Medina—one of history's earliest pluralistic civic charters granting Muslim and Jewish tribes mutual defense and religious freedom.",
              keyTakeaway:
                "The Hijrah turned a persecuted spiritual movement into a diverse, law-governed community.",
              references: ["Year 1 AH (622 CE)", "Constitution of Medina", "Medinan Surahs begin"]
            },
            {
              id: "timeline-mecca-farewell",
              title: "4. Hudaybiyyah, Return to Mecca & Farewell (628–632 CE)",
              subtitle: "Diplomacy, Amnesty & Completion",
              arabic: "الفتح وحجة الوداع · Completion",
              badge: "628–632 CE",
              color: "#c86d1f",
              question: "How did the 23-year mission conclude?",
              summary:
                "After defensive battles (Badr, Uhud, Trench), Muhammad signed the 10-year Peace Treaty of Hudaybiyyah (628 CE). When Mecca broke the truce in 630 CE, Muhammad entered Mecca almost bloodlessly, cleared the 360 idols from the Kaaba, and declared general amnesty for his former persecutors. In 632 CE, he gave his Farewell Sermon affirming universal human equality ('No Arab is superior to a non-Arab... except by character') before passing away.",
              keyTakeaway:
                "The mission closed not with vengeance, but with amnesty in Mecca and a universal declaration of human equality.",
              references: ["Surah 48 (Al-Fath — Victory via Peace Treaty)", "Surah 5:3 ('Today I have perfected your religion')", "Farewell Sermon (632 CE)"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // SUBMAP 2: ARCHITECTURE & STRUCTURE OF THE QUR'AN
    // =========================================================================
    {
      id: "structure",
      title: "2. How the Book Is Structured",
      subtitle: "Anatomy, Divisions, Literary Design & Preservation",
      arabic: "بنية القرآن وعلومه · Architecture",
      badge: "Submap 2",
      color: "#0f8c7a",
      question: "How is the Qur'an organized if it doesn't have chronological 'books' like the Bible?",
      summary:
        "If you open the Bible, it runs from Creation (Genesis) to the End of Time (Revelation). The Qur'an works completely differently: after a 7-verse opening prayer, its 114 chapters (Surahs) are arranged roughly LONGEST to SHORTEST, grouped into 4 classical bands, sliced into 30 reading parts (Juz'), and tagged by Meccan or Medinan era.",
      keyTakeaway:
        "Once you see the Qur'an's 4 structural layers—Surahs, 4 Classical Bands, Meccan/Medinan Eras, and 30 Juz'—the whole book clicks into focus.",
      references: ["114 Surahs", "4 Classical Divisions", "30 Juz' & 60 Hizb", "Meccan & Medinan"],
      children: [
        {
          id: "units-anatomy",
          title: "Units of the Text (From Verse to Book)",
          subtitle: "Ayah → Surah → Hizb → Juz' → Manzil",
          arabic: "أقسام المصحف · Structural Units",
          badge: "Anatomy",
          color: "#0f8c7a",
          question: "What are all the divisions inside a physical copy of the Qur'an?",
          summary:
            "A physical Qur'an (called a 'Mushaf') overlays two independent grids: a content grid (6,236 Ayahs grouped into 114 Surahs) and a reading-pace grid (30 Juz' for monthly reading, 60 Hizb for half-Juz' pacing, and 7 Manzil for finishing in one week).",
          keyTakeaway:
            "Chapters organize the MESSAGE; Juz' and Manzil organize your READING SCHEDULE.",
          references: ["6,236 Ayahs", "114 Surahs", "30 Juz'", "60 Hizb", "7 Manzil"],
          children: [
            {
              id: "ayah-sign",
              title: "Ayah (Verse = 'Sign')",
              subtitle: "Why Verses Share the Word for Miracles",
              arabic: "آية · Ayah",
              badge: "Unit 1",
              color: "#0f8c7a",
              question: "Why does the Arabic word for 'verse' literally mean 'Sign'?",
              summary:
                "The Qur'an uses the exact same word—Ayah—for a sentence in the book AND for phenomena in nature (stars, rain, DNA-like human diversity, shifting seasons). Both scripture and the universe are treated as twin books of signs pointing to the same Author.",
              keyTakeaway:
                "Reading the Qur'an and studying nature are both acts of reading 'Ayahs' (Signs).",
              references: ["Surah 41:53 ('Signs on the horizons and within themselves')", "14 Sajdah (Prostration) verses"]
            },
            {
              id: "surah-openings",
              title: "Surah Titles, Bismillah & Mysterious Letters",
              subtitle: "How Each Chapter Gets Its Name & Opening",
              arabic: "أسماء السور والحروف المقطعة · Openings",
              badge: "Unit 2",
              color: "#0f8c7a",
              question: "Why are chapters named 'The Cow', 'The Spider', or 'The Ant'—and what are 'Alif-Lam-Mim'?",
              summary:
                "Surah titles aren't topic summaries—they are memorable 'tags' taken from a striking image inside the chapter (like 'The Cow' in Surah 2 or 'The Spider's Web' in Surah 29). Meanwhile, 29 chapters open with mysterious disconnected letters ('Alif-Lam-Mim', 'Ya-Sin')—almost always followed by a verse about scripture, reminding listeners that this book is built from the exact same alphabet they speak.",
              keyTakeaway:
                "Think of Surah names as memorable anchor-images rather than encyclopedia chapter titles.",
              references: ["Surah 2 (The Cow)", "Surah 29 (The Spider)", "29 Surahs with Muqatta'at letters", "Surah 9 (Only Surah without Bismillah)"]
            },
            {
              id: "juz-hizb-manzil",
              title: "30 Juz', 60 Hizb & 7 Manzil",
              subtitle: "Built-In Pacing Bookmarks",
              arabic: "الأجزاء والأحزاب · Reading Grids",
              badge: "Unit 3",
              color: "#0f8c7a",
              question: "How do people read the entire Qur'an in 30 days or 7 days?",
              summary:
                "Because Surahs vary wildly in length (from 286 verses down to 3), early scholars divided the text into 30 equal-length Juz' (1 per night of Ramadan), subdivided into 60 Hizb and 240 Rub' (quarters)—marked in the margins with the famous 8-point star ('Rub el Hizb' ۞, the exact emblem in this app's logo!).",
              keyTakeaway:
                "The 8-point star (۞) in Qur'an margins is a pacing bookmark dividing the book into 240 bite-sized quarters.",
              references: ["Juz' Amma (Juz' 30 — Surahs 78–114)", "Rub el Hizb (۞)", "7 Manzil (Weekly cycle)"]
            }
          ]
        },
        {
          id: "four-divisions",
          title: "The 4 Classical Chapter Bands",
          subtitle: "The Closest Equivalent to Biblical 'Sections'",
          arabic: "أقسام السور الأربعة · 4 Movements",
          badge: "4 Bands",
          color: "#0f8c7a",
          question: "How are the 114 chapters grouped into 4 larger thematic & literary sections?",
          summary:
            "Classical scholars grouped the 114 Surahs into four bands by length and tone—creating a sweeping 4-movement arc from civic/interfaith constitution at the front, through prophetic storytelling in the middle, to thunderous cosmic poetry at the back.",
          keyTakeaway:
            "Each band has a distinct mood: Law & History → Prophetic Stories → Inner Character → Cosmic Poetry.",
          references: ["Al-Tiwal (2–10)", "Al-Mi'in (11–35)", "Al-Mathani (36–49)", "Al-Mufassal (50–114)"],
          children: [
            {
              id: "div-tiwal",
              title: "Band 1: Al-Tiwal (Surahs 2–10)",
              subtitle: "The Long Foundational Manifesto",
              arabic: "الطوال · The Long Ones",
              badge: "Surahs 2–10",
              color: "#0f8c7a",
              question: "What do the massive opening chapters (Surahs 2–10) lay out?",
              summary:
                "These long chapters form Islam's foundational constitution: dialogue with Jews and Christians, family and inheritance justice, charity, fasting, pilgrimage, treaties, and ethics of war and peace.",
              keyTakeaway:
                "Al-Tiwal establishes the social, legal, and interfaith foundations of the community.",
              references: ["Surah 2 (Al-Baqarah)", "Surah 3 (Ali 'Imran)", "Surah 4 (An-Nisa)", "Surah 5 (Al-Ma'idah)", "Surah 6–10"]
            },
            {
              id: "div-miin",
              title: "Band 2: Al-Mi'in (Surahs 11–35)",
              subtitle: "The Hundreds — Prophetic Storytelling",
              arabic: "المئون · ~100 Verses Each",
              badge: "Surahs 11–35",
              color: "#0f8c7a",
              question: "What fills the middle chapters of roughly 100 verses?",
              summary:
                "The narrative heart of the Qur'an! Packed with dramatic accounts of Noah, Abraham, Joseph (Surah 12), Moses, Solomon, Mary & Jesus (Surah 19), and the parables of Surah 18—tracing how civilizations rise, grow arrogant, and collapse.",
              keyTakeaway:
                "If you love stories, parables, and historical drama, Band 2 is your home.",
              references: ["Surah 12 (Yusuf)", "Surah 17 (Al-Isra)", "Surah 18 (Al-Kahf)", "Surah 19 (Maryam)", "Surah 24 (An-Nur)"]
            },
            {
              id: "div-mathani",
              title: "Band 3: Al-Mathani (Surahs 36–49)",
              subtitle: "The Oft-Repeated — Theology & Character",
              arabic: "المثاني · Medium Chapters",
              badge: "Surahs 36–49",
              color: "#0f8c7a",
              question: "What shifts in Surahs 36–49?",
              summary:
                "Medium-length chapters focused on cosmic signs, spiritual psychology, forgiveness, and civic etiquette—including Surah 36 (Ya-Sin, 'Heart of the Qur'an'), the 'Ha-Mim' seven-chapter suite (Surahs 40–46), and Surah 49 (Al-Hujurat) on anti-racism and fact-checking rumors.",
              keyTakeaway:
                "Band 3 refines the inner heart and the manners of a healthy society.",
              references: ["Surah 36 (Ya-Sin)", "Surahs 40–46 (Ha-Mim Suite)", "Surah 49 (Al-Hujurat)"]
            },
            {
              id: "div-mufassal",
              title: "Band 4: Al-Mufassal (Surahs 50–114)",
              subtitle: "The Short, Vivid & Poetic Crescendo",
              arabic: "المفصل · Short Poetic Surahs",
              badge: "Surahs 50–114",
              color: "#0f8c7a",
              question: "Why do beginners usually start at the BACK of the Qur'an?",
              summary:
                "These 65 short chapters (many from the earliest Meccan years) hit like lightning—swearing by the dawn, the stars, the fig, and passing time to awaken awe, gratitude, and urgency. Divided into Long Mufassal (50–77), Medium (78–92), and Short (93–114), they are the verses recited most in daily prayer.",
              keyTakeaway:
                "Read Band 4 (especially Surahs 78–114) first to feel the Qur'an's poetic pulse.",
              references: ["Surah 55 (Ar-Rahman)", "Surah 67 (Al-Mulk)", "Surah 93 (Ad-Duha)", "Surah 103 (Al-Asr)", "Surahs 112–114"]
            }
          ]
        },
        {
          id: "meccan-medinan",
          title: "Meccan vs. Medinan Chapters",
          subtitle: "How Place & Era Change the Tone",
          arabic: "المكي والمدني · Two Eras",
          badge: "Era Filter",
          color: "#0f8c7a",
          question: "How do Meccan chapters (86) differ from Medinan chapters (28)?",
          summary:
            "Every Surah is classified by whether it was revealed before or after the 622 CE migration (Hijrah). Meccan chapters (13 years) are short, rhythmic, universal ('O Humanity!'), and forge inner faith under persecution. Medinan chapters (10 years) are longer, legislative ('O you who believe!'), and build a diverse society.",
          keyTakeaway:
            "Meccan Surahs build the soul; Medinan Surahs build the society.",
          references: ["86 Meccan Surahs (610–622 CE)", "28 Medinan Surahs (622–632 CE)"]
        },
        {
          id: "literary-design",
          title: "Hidden Literary Design",
          subtitle: "Ring Symmetry, Pairs & Speaker Shifts",
          arabic: "النظم القرآني · Literary Architecture",
          badge: "Craft",
          color: "#0f8c7a",
          question: "Why does the Qur'an seem to jump between topics? Look closer at its hidden patterns!",
          summary:
            "Modern literary scholars discovered that what looks non-linear to Western eyes follows ancient Semitic architectural patterns: symmetrical Ring Composition (A-B-C-B'-A'), paired chapters ('Al-Zahrawan' like Surahs 2 & 3, or 113 & 114), and dramatic pronoun shifts ('Iltifat') that pull the listener straight into the scene.",
          keyTakeaway:
            "The Qur'an is organized like a woven tapestry or musical symphony rather than a linear textbook.",
          references: ["Ring Composition (Surah 2 & Surah 12)", "Surah Pairs (2&3, 113&114)", "Iltifat (Pronoun shifts)"]
        },
        {
          id: "compilation-preservation",
          title: "Compilation & Preservation History",
          subtitle: "From Oral Memory to Standard Codex",
          arabic: "جمع القرآن · Textual History",
          badge: "Preservation",
          color: "#0f8c7a",
          question: "How was an oral revelation turned into one standardized book?",
          summary:
            "During Muhammad's lifetime, verses were both memorized by hundreds of companions ('Huffaz') and dictated to scribes (led by Zayd ibn Thabit) onto parchment, palm stalks, and shoulder bones. Within 2 years of his death, Caliph Abu Bakr compiled one master set; ~18 years later, Caliph Uthman distributed standardized codices across the provinces.",
          keyTakeaway:
            "Dual preservation—mass oral memorization cross-checked against early written manuscripts—stabilized the text remarkably early.",
          references: ["Zayd ibn Thabit (Chief Scribe)", "Abu Bakr's Master Sheets (633 CE)", "Uthmanic Codex (~650 CE)", "Birmingham Manuscript (568–645 CE)"],
          children: [
            {
              id: "ahruf-qiraat",
              title: "The 7 Ahruf & 10 Qira'at (Recitation Styles)",
              subtitle: "Dialectal Flexibility Preserved",
              arabic: "الأحرف والقراءات · Readings",
              badge: "Linguistics",
              color: "#0f8c7a",
              question: "Are there different 'versions' of the Qur'an, or different recitation traditions?",
              summary:
                "Because 7th-century Arabian tribes spoke slightly different dialects, the Qur'an was revealed in 7 dialectical modes ('Ahruf') to make it easy to recite. Today, 10 canonical recitation styles ('Qira'at'—most commonly 'Hafs' worldwide and 'Warsh' in North Africa) preserve minor vocalization nuances that actually enrich the meaning without ever changing core theology.",
              keyTakeaway:
                "Qira'at are authorized oral reading traditions—like subtle harmonic layers over the exact same consonantal skeleton.",
              references: ["Hafs 'an 'Asim (most common)", "Warsh 'an Nafi' (North/West Africa)", "Rasm (Consonantal script)"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // SUBMAP 3: GUIDED MAP OF LANDMARK CHAPTERS (SURAHS)
    // =========================================================================
    {
      id: "key-surahs",
      title: "3. Landmark Chapters (Surahs) Map",
      subtitle: "16 Essential Chapters Broken Into Movements",
      arabic: "خريطة السور · Chapter-by-Chapter Guide",
      badge: "Submap 3",
      color: "#6d4fc2",
      question: "Which specific chapters should I study, and what is actually INSIDE each one?",
      summary:
        "Instead of getting lost across 114 chapters, this submap organizes 16 landmark Surahs into 4 clear thematic clusters—Foundational Pillars, Great Narratives, Spiritual Masterpieces, and Short Powerhouses—and breaks the biggest chapters into their actual internal movements.",
      keyTakeaway:
        "Exploring these 16 chapters gives you a complete tour of the Qur'an's theology, storytelling, ethics, and poetry.",
      references: ["16 Landmark Surahs", "4 Study Clusters", "Internal Chapter Movements"],
      children: [
        {
          id: "cluster-foundations",
          title: "Cluster A: The Foundational Pillars",
          subtitle: "Surahs 1, 2, 3, 4 & 5",
          arabic: "السور التأسيسية · Foundations",
          badge: "5 Surahs",
          color: "#6d4fc2",
          question: "What do the opening 5 chapters of the Qur'an establish?",
          summary:
            "The first five chapters sit at the front of the Qur'an for a reason: Surah 1 opens the doorway of prayer, and Surahs 2–5 lay down the complete spiritual, historical, legal, and interfaith foundation of Islam.",
          keyTakeaway:
            "Surahs 1–5 are the 'Pentateuch' (opening fivefold foundation) of the Qur'an.",
          references: ["Surah 1", "Surah 2", "Surah 3", "Surah 4", "Surah 5"],
          children: [
            {
              id: "surah-1",
              title: "Surah 1: Al-Fatihah (The Opening)",
              subtitle: "7 Verses — 'Mother of the Book'",
              arabic: "الفاتحة · 7 Verses",
              badge: "Surah 1",
              color: "#6d4fc2",
              question: "Why is this 7-verse prayer recited 17+ times a day?",
              summary:
                "Spoken from humanity back to God, Al-Fatihah unfolds in 3 movements: (1) Praise & Mercy (vv. 1–4), (2) The Covenant of Devotion ('You alone we worship', v. 5), and (3) The Communal Prayer ('Guide US to the straight path', vv. 6–7—always in the plural 'us' even when praying alone!).",
              keyTakeaway:
                "Gratitude and Mercy frame everything; guidance is always prayed for in solidarity with others.",
              references: ["Surah 1:1–7", "Al-Rahman & Al-Rahim", "Sirat al-Mustaqim"]
            },
            {
              id: "surah-2",
              title: "Surah 2: Al-Baqarah (The Cow)",
              subtitle: "286 Verses — The Miniature Qur'an",
              arabic: "البقرة · 286 Verses",
              badge: "Surah 2",
              color: "#6d4fc2",
              question: "How is the longest chapter in the Qur'an structured internally?",
              summary:
                "Built as a giant symmetrical ring, Surah 2 moves through 4 sweeping arcs: (1) Human archetypes & Adam's creation (vv. 1–39), (2) Dialogue with the Children of Israel & Abraham building the Kaaba (vv. 40–141), (3) The 'Middle Nation' pivot & community laws on fasting, charity, and contracts (vv. 142–254), and (4) Ayat al-Kursi & 'No compulsion in religion' (vv. 255–286).",
              keyTakeaway:
                "Right at the exact center (2:143) sits the mission statement: a balanced 'Middle Nation.'",
              references: ["Surah 2:30 (Adam)", "Surah 2:143 (Middle Nation)", "Surah 2:255 (Ayat al-Kursi)", "Surah 2:256 (No compulsion)"],
              children: [
                {
                  id: "ayat-al-kursi",
                  title: "Ayat al-Kursi (2:255)",
                  subtitle: "The Verse of the Throne",
                  arabic: "آية الكرسي · 2:255",
                  badge: "Climax Verse",
                  color: "#6d4fc2",
                  question: "Why is this single verse considered the greatest verse in the Qur'an?",
                  summary:
                    "In 50 Arabic words arranged in its own miniature 9-sentence ring, Ayat al-Kursi portrays God as the Ever-Living Sustainer untouched by drowsiness or fatigue, whose knowledge encompasses past and future and whose dominion holds heavens and earth effortlessly.",
                  keyTakeaway:
                    "It pairs infinite cosmic majesty with intimate, sleepless care for creation.",
                  references: ["Surah 2:255", "Miniature 9-part ring structure"]
                }
              ]
            },
            {
              id: "surah-3-imran",
              title: "Surah 3: Ali 'Imran (Family of Imran)",
              subtitle: "200 Verses — Interfaith Bridge & Resilience",
              arabic: "آل عمران · 200 Verses",
              badge: "Surah 3",
              color: "#6d4fc2",
              question: "What makes Surah 3 the twin partner of Surah 2?",
              summary:
                "While Surah 2 engages deeply with Jewish history, Surah 3 engages deeply with Christian theology—honoring Mary, Zechariah, and Jesus, and calling for 'a common word between us and you' (3:64). Its second half processes the painful setback at the Battle of Uhud, teaching how to recover from failure without losing hope.",
              keyTakeaway:
                "Surah 3 pairs interfaith dialogue with emotional resilience after defeat.",
              references: ["Surah 3:42–55 (Mary & Jesus)", "Surah 3:64 ('A common word')", "Surah 3:139 (Don't lose heart)"]
            },
            {
              id: "surah-4-nisa",
              title: "Surah 4: An-Nisa (The Women)",
              subtitle: "176 Verses — Social Justice & Family Law",
              arabic: "النساء · 176 Verses",
              badge: "Surah 4",
              color: "#6d4fc2",
              question: "Why is one of the longest chapters named 'The Women'?",
              summary:
                "Revealed after battle left many widows and orphans vulnerable, Surah 4 established women's independent inheritance rights, property ownership, and legal dignity in 7th-century Arabia—opening with humanity's creation from 'a single soul' and commanding justice even against yourself or your own family (4:135).",
              keyTakeaway:
                "A cornerstone of family ethics, orphan protection, and impartial justice.",
              references: ["Surah 4:1 (Single soul)", "Surah 4:7 (Inheritance)", "Surah 4:135 (Stand for justice)"]
            },
            {
              id: "surah-5-maidah",
              title: "Surah 5: Al-Ma'idah (The Table Spread)",
              subtitle: "120 Verses — Covenants & Religious Pluralism",
              arabic: "المائدة · 120 Verses",
              badge: "Surah 5",
              color: "#6d4fc2",
              question: "What famous ethical principles appear in Surah 5?",
              summary:
                "Opening with 'Fulfill your covenants!', Surah 5 contains two of the Qur'an's most celebrated universal verses: 'Whoever saves one life, it is as if he saved all of humanity' (5:32), and 'Had God willed, He would have made you one single community—so compete with one another in good deeds!' (5:48).",
              keyTakeaway:
                "Surah 5 frames religious diversity as a divine invitation to compete in doing good.",
              references: ["Surah 5:32 (Saving one life)", "Surah 5:48 (Religious pluralism)", "Surah 5:112–115 (Jesus's Table Spread)"]
            }
          ]
        },
        {
          id: "cluster-narratives",
          title: "Cluster B: The Great Narratives & Parables",
          subtitle: "Surahs 12, 17, 18 & 19",
          arabic: "سور القصص والأمثال · Stories",
          badge: "4 Surahs",
          color: "#6d4fc2",
          question: "Which chapters tell the Qur'an's most unforgettable stories?",
          summary:
            "These four middle chapters showcase the Qur'an's storytelling genius—from a single unbroken novelistic arc (Joseph) to four philosophical parables (The Cave) and the tender birth of Jesus (Mary).",
          keyTakeaway:
            "Stories in the Qur'an aren't ancient trivia—they are psychological mirrors of jealousy, patience, power, and mercy.",
          references: ["Surah 12 (Yusuf)", "Surah 17 (Al-Isra)", "Surah 18 (Al-Kahf)", "Surah 19 (Maryam)"],
          children: [
            {
              id: "surah-12",
              title: "Surah 12: Yusuf (Joseph)",
              subtitle: "111 Verses — One Complete Story",
              arabic: "يوسف · 'The Best of Stories'",
              badge: "Surah 12",
              color: "#6d4fc2",
              question: "How does Surah 12 weave Joseph's entire life into one chapter?",
              summary:
                "The only Surah devoted end-to-end to one narrative: Joseph's dream of 11 stars, betrayal into a well, temptation and prison in Egypt, dream-interpretation for Pharaoh, and tearful reconciliation with Jacob and his brothers—tied together by the recurring symbol of Three Shirts (fake blood, torn from behind, and scent restoring Jacob's sight).",
              keyTakeaway:
                "Joseph's forgiveness ('No blame upon you today', 12:92) became Muhammad's exact quote when pardoning Mecca.",
              references: ["Surah 12:18, 25, 93 (Three Shirts)", "Surah 12:86 (Jacob's grief)", "Surah 12:92 (Forgiveness)"]
            },
            {
              id: "surah-17-isra",
              title: "Surah 17: Al-Isra (The Night Journey)",
              subtitle: "111 Verses — Jerusalem & The Ethical Code",
              arabic: "الإسراء · Night Journey",
              badge: "Surah 17",
              color: "#6d4fc2",
              question: "Does the Qur'an have a passage like the Ten Commandments?",
              summary:
                "Yes! Right in the heart of Surah 17 (vv. 23–39) sits a crisp moral code echoing the Ten Commandments: worship One God, show deep kindness to aging parents ('don't even say uff to them!'), give to kin and travelers, don't waste wealth, don't kill children out of poverty, avoid adultery, protect orphans' property, measure fairly, and 'do not walk arrogantly upon the Earth.'",
              keyTakeaway:
                "Surah 17:23–39 is the clearest single-page summary of Qur'anic everyday ethics.",
              references: ["Surah 17:1 (Mecca to Jerusalem)", "Surah 17:23–39 (Qur'anic Ethical Code)"]
            },
            {
              id: "surah-18",
              title: "Surah 18: Al-Kahf (The Cave)",
              subtitle: "110 Verses — Four Trials of Human Life",
              arabic: "الكهف · Read Every Friday",
              badge: "Surah 18",
              color: "#6d4fc2",
              question: "What are the 4 parables inside Surah 18?",
              summary:
                "Surah 18 tests four classic human illusions through four stories: (1) Youths sleeping 309 years in a cave (Trial of Faith), (2) The boastful owner of two gardens ruined overnight (Trial of Wealth), (3) Moses traveling with the mysterious sage Al-Khidr (Trial of Knowledge), and (4) The humble ruler Dhul-Qarnayn (Trial of Power).",
              keyTakeaway:
                "Faith, wealth, knowledge, and power are all temporary tests of humility.",
              references: ["Sleepers (18:9–26)", "Two Gardens (18:32–44)", "Moses & Al-Khidr (18:60–82)", "Dhul-Qarnayn (18:83–98)"]
            },
            {
              id: "surah-19",
              title: "Surah 19: Maryam (Mary)",
              subtitle: "98 Verses — Mercy & The Birth of Jesus",
              arabic: "مريم · Named After Mary",
              badge: "Surah 19",
              color: "#6d4fc2",
              question: "Why is Mary the only woman with a chapter named after her?",
              summary:
                "Mentioned more times in the Qur'an than in the New Testament, Maryam's chapter celebrates quiet courage and divine mercy—narrating Zechariah's prayer in old age, the angel's announcement, and Mary giving birth alone beneath a date palm where a miraculous stream flows at her feet. Early Muslim refugees recited it to the Christian King of Ethiopia, who wept and sheltered them.",
              keyTakeaway:
                "Surah 19 is the Qur'an's most tender interfaith bridge with Christianity.",
              references: ["Surah 19:16–36", "Christian King Negus of Ethiopia"]
            }
          ]
        },
        {
          id: "cluster-spiritual",
          title: "Cluster C: Spiritual & Wisdom Masterpieces",
          subtitle: "Surahs 24, 31, 36, 55 & 67",
          arabic: "سور النور والحكمة · Wisdom & Awe",
          badge: "5 Surahs",
          color: "#6d4fc2",
          question: "Which chapters explore light, parenting wisdom, cosmic wonder, and the heart?",
          summary:
            "These five chapters are beloved for their luminous metaphors—from the famous 'Verse of Light' and a father's gentle advice to his son, to the musical refrain of Ar-Rahman and the cosmic awe of Al-Mulk.",
          keyTakeaway:
            "Here you see the Qur'an's philosophical, poetic, and contemplative voice at its peak.",
          references: ["Surah 24 (An-Nur)", "Surah 31 (Luqman)", "Surah 36 (Ya-Sin)", "Surah 55 (Ar-Rahman)", "Surah 67 (Al-Mulk)"],
          children: [
            {
              id: "surah-24-nur",
              title: "Surah 24: An-Nur (The Light)",
              subtitle: "The Famous 'Verse of Light' (24:35)",
              arabic: "النور · Light Upon Light",
              badge: "Surah 24",
              color: "#6d4fc2",
              question: "What is the 'Verse of Light' that inspired centuries of Islamic art and philosophy?",
              summary:
                "Verse 24:35 compares God's light to a luminous lamp inside a crystal glass inside a niche, fueled by a blessed olive tree 'neither of the East nor of the West'—glowing 'Light upon Light!' Alongside this mystical apex, Surah 24 also lays down strict privacy ethics (never enter a home without knocking and greeting, never spread gossip).",
              keyTakeaway:
                "Surah 24 joins cosmic mysticism with practical respect for personal privacy.",
              references: ["Surah 24:35 (Ayat an-Nur)", "Surah 24:27 (Privacy at home)"]
            },
            {
              id: "surah-31-luqman",
              title: "Surah 31: Luqman (A Father's Wisdom)",
              subtitle: "Timeless Advice from a Wise Sage",
              arabic: "لقمان · Luqman's Counsel",
              badge: "Surah 31",
              color: "#6d4fc2",
              question: "Who was Luqman, and what advice does he give his son?",
              summary:
                "Luqman wasn't even a prophet—he was a wise African/Nubian sage! His gentle conversation with his son ('O my dear son...') distills character into 6 habits: gratitude, honoring parents even when you disagree, staying mindful of hidden deeds, praying consistently, speaking up for good with patience, and walking humbly with a gentle voice.",
              keyTakeaway:
                "Wisdom in the Qur'an isn't restricted to prophets or one ethnicity—anyone who reflects can embody it.",
              references: ["Surah 31:12–19", "Moderation in walking and voice (31:19)"]
            },
            {
              id: "surah-36-yasin",
              title: "Surah 36: Ya-Sin ('Heart of the Qur'an')",
              subtitle: "83 Verses — Life, Death & Awakening",
              arabic: "يس · Heart of the Qur'an",
              badge: "Surah 36",
              color: "#6d4fc2",
              question: "Why is Surah 36 affectionately called 'The Heart of the Qur'an'?",
              summary:
                "Often recited at moments of grief or transition, Surah 36 weaves together every core Qur'anic theme in breathtaking cadence: the parable of an unnamed ordinary townsman who runs from the far edge of the city to defend truth, signs of renewal in dead earth blooming with rain, and the orbits of sun and moon swimming in space.",
              keyTakeaway:
                "Even an unnamed ordinary citizen standing up for truth becomes immortal in Surah 36.",
              references: ["Surah 36:20–27 (Man from the far end of the city)", "Surah 36:38–40 (Cosmic orbits)"]
            },
            {
              id: "surah-55-67",
              title: "Surahs 55 (Ar-Rahman) & 67 (Al-Mulk)",
              subtitle: "Cosmic Gratitude & Stargazing",
              arabic: "الرحمن والملك · The Cosmos",
              badge: "Surahs 55 & 67",
              color: "#6d4fc2",
              question: "How does the Qur'an invite readers to look at the night sky and nature?",
              summary:
                "Surah 55 ('The All-Merciful') repeats its famous refrain 31 times—'Which of your Lord's favors will you deny?'—listing oceans, fruits, and balance in nature. Surah 67 ('The Sovereignty') challenges you to gaze up at the night sky again and again to look for a single flaw in the universe's order, and reminds us that life and death were created 'to test who is best in deeds' (not merely most).",
              keyTakeaway:
                "Quality of deeds—not just quantity—is the test of life (67:2).",
              references: ["Surah 55:1–78", "Surah 67:2–4 (Look again at the sky)"]
            }
          ]
        },
        {
          id: "cluster-short",
          title: "Cluster D: Short Powerhouses (The Back)",
          subtitle: "Surahs 93, 103 & 112–114",
          arabic: "قصار السور · Instant Essence",
          badge: "5 Surahs",
          color: "#6d4fc2",
          question: "Which tiny 3-to-11-verse chapters pack the biggest punch?",
          summary:
            "Sitting near the back of the Qur'an, these short chapters can be read in 60 seconds each—yet they carry the sharpest comfort, philosophy, and pure theology in the entire book.",
          keyTakeaway:
            "Start here if you want to read real chapters of the Qur'an in under 5 minutes.",
          references: ["Surah 93 (Ad-Duha)", "Surah 103 (Al-Asr)", "Surahs 112, 113, 114 (The 3 Quls)"],
          children: [
            {
              id: "surah-93-duha",
              title: "Surah 93: Ad-Duha (The Morning Light)",
              subtitle: "11 Verses — Comfort in Depression & Silence",
              arabic: "الضحى · Morning Brightness",
              badge: "Surah 93",
              color: "#6d4fc2",
              question: "What did the Qur'an say when Muhammad felt abandoned and depressed?",
              summary:
                "After months of silence with no revelation, skeptics mocked Muhammad that God had abandoned him. Surah 93 arrived like warm sunrise: 'By the morning light, and by the night when it grows still—your Lord has NOT forsaken you, nor is He displeased! And what comes after will be better for you than what came before.' It ends by turning healed pain into empathy: 'So do not oppress the orphan, nor turn away the one who asks.'",
              keyTakeaway:
                "Dark seasons are part of the rhythm (like night before dawn)—and surviving hardship should make you kinder to others.",
              references: ["Surah 93:1–11", "Surah 94:5–6 ('With hardship comes ease')"]
            },
            {
              id: "surah-103-asr",
              title: "Surah 103: Al-Asr (Passing Time)",
              subtitle: "3 Verses — Salvation in 14 Words",
              arabic: "العصر · By Time",
              badge: "Surah 103",
              color: "#6d4fc2",
              question: "How can 3 short lines summarize the entire meaning of life?",
              summary:
                "Swearing by fleeting afternoon time ('Al-Asr'), it declares humanity is in loss EXCEPT those who unite four things: sincere faith, good action, encouraging each other toward truth, and encouraging each other toward patience.",
              keyTakeaway:
                "Nobody makes it alone—truth and patience must be practiced together in community.",
              references: ["Surah 103:1–3", "Imam al-Shafi'i's tribute"]
            },
            {
              id: "surahs-112-114",
              title: "Surahs 112, 113 & 114 (The Three Quls)",
              subtitle: "The Closing Seal of the Qur'an",
              arabic: "المعوذات والإخلاص · Closing Trio",
              badge: "Surahs 112–114",
              color: "#6d4fc2",
              question: "How does the Qur'an end?",
              summary:
                "The book closes with three tiny, diamond-sharp prayers: Surah 112 (Al-Ikhlas) defines God's pure Oneness in 4 lines ('neither begets nor is born'); Surah 113 (Al-Falaq) seeks refuge from external harm and envy; and Surah 114 (An-Nas) seeks refuge from internal evil—the 'whisperer' (Waswas) inside human hearts. The Qur'an opens by asking for guidance (Surah 1) and closes by asking for inner protection (Surah 114)!",
              keyTakeaway:
                "Notice the bookends: Surah 1 asks God to guide your path; Surah 114 asks God to guard your heart.",
              references: ["Surah 112 (Al-Ikhlas)", "Surah 113 (Al-Falaq)", "Surah 114 (An-Nas)"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // SUBMAP 4: CORE CONCEPTS, THEOLOGY & INNER PSYCHOLOGY
    // =========================================================================
    {
      id: "core-concepts",
      title: "4. Core Concepts & Worldview",
      subtitle: "God, The Unseen, Afterlife & Human Psychology",
      arabic: "العقيدة والفلسفة · Worldview",
      badge: "Submap 4",
      color: "#0284c7",
      question: "What foundational philosophical ideas does everything in Islam rest upon?",
      summary:
        "Six articles of faith (Iman) form the intellectual backbone of the Qur'an: One God (Tawhid), Angels, Revealed Books, Prophets, the Afterlife, and Divine Wisdom (Qadr). Every law and story flows from how these ideas fit together.",
      keyTakeaway:
        "In Islam, theology is practical psychology: how you picture God and the unseen shapes how you treat every living being.",
      references: ["Tawhid", "99 Names", "Angels, Jinn & Iblis", "Afterlife & Qadr", "Psychology of the Soul"],
      children: [
        {
          id: "tawhid",
          title: "Tawhid (Radical Oneness of God)",
          subtitle: "The Center of Gravity",
          arabic: "التوحيد · Tawhid",
          badge: "Core Pillar",
          color: "#0284c7",
          question: "What does 'Oneness of God' mean beyond simply counting to one?",
          summary:
            "Tawhid means God is utterly unique—beyond gender, physical form, or tribal ownership—and that nothing else (money, nation, ego, or saint) deserves ultimate worship. Its opposite is Shirk (idolatry/associating partners), treated as the deepest fracture of human freedom.",
          keyTakeaway:
            "Bowing only to the Infinite liberates you from bowing to any earthly tyrant or ego.",
          references: ["Surah 112", "Surah 42:11 ('Nothing is like unto Him')", "Shirk (Idolatry)"],
          children: [
            {
              id: "99-names",
              title: "The 99 Names of God (Asma ul-Husna)",
              subtitle: "Jamal (Beauty) & Jalal (Majesty)",
              arabic: "أسماء الله الحسنى · 99 Attributes",
              badge: "Attributes",
              color: "#0284c7",
              question: "Without pictures of God, how does the Qur'an reveal God's character?",
              summary:
                "Through 99 paired attributes balancing Beauty/Mercy ('Jamal' — The Loving, The Gentle, The Forgiving) and Majesty/Justice ('Jalal' — The Just, The Sovereign, The Wise). Almost every Surah opens with two shades of Mercy: Al-Rahman (universal mercy pouring over all creation) and Al-Rahim (intimate, lasting mercy)—both rooted in the Arabic word for a mother's womb (R-H-M).",
              keyTakeaway:
                "Mercy (Rahmah) is the #1 most repeated attribute of God in the Qur'an.",
              references: ["Root R-H-M (Womb)", "Al-Rahman vs Al-Rahim", "Al-Wadud (The Loving)", "Surah 59:22–24"]
            },
            {
              id: "hidden-shirk",
              title: "Hidden Idolatry (Ego & Applause)",
              subtitle: "Taking Your Own Desire as a God",
              arabic: "الشرك الخفي · Hidden Shirk",
              badge: "Psychology",
              color: "#0284c7",
              question: "How does the Qur'an talk about modern, invisible forms of idolatry?",
              summary:
                "The Qur'an asks: 'Have you seen the one who takes his own ego/desire as his god?' (25:43). Showing off for praise ('Riya') or letting wealth, status, or tribe dictate your morality is called 'hidden idolatry'—so Tawhid becomes a lifelong detox of intention.",
              keyTakeaway:
                "Anything that owns your heart more than truth becomes your functional idol.",
              references: ["Surah 25:43", "Riya (Showing off)", "Ikhlas (Sincerity)"]
            }
          ]
        },
        {
          id: "unseen-afterlife",
          title: "The Unseen & The Afterlife",
          subtitle: "Angels, Jinn, Iblis, Barzakh & Judgment",
          arabic: "الغيب والآخرة · Cosmology",
          badge: "Cosmology",
          color: "#0284c7",
          question: "What exists beyond the physical world and after death?",
          summary:
            "Reality has two dimensions: the visible world and 'Al-Ghayb' (The Unseen)—inhabited by Angels (beings of light) and Jinn (beings of smokeless fire with free will). Life is a brief moral arena followed by Barzakh (the bridge after death) and the Day of Judgment.",
          keyTakeaway:
            "The Unseen gives cosmic weight to quiet, unnoticed choices.",
          references: ["Al-Ghayb (The Unseen)", "Angels", "Jinn & Iblis", "Barzakh", "Yawm al-Qiyamah"],
          children: [
            {
              id: "angels-malaikah",
              title: "Angels (Mala'ikah)",
              subtitle: "Beings of Light Without Ego",
              arabic: "الملائكة · Beings of Light",
              badge: "Unseen 1",
              color: "#0284c7",
              question: "What roles do angels play in Islamic cosmology?",
              summary:
                "Created from light ('Nur'), angels cannot disobey God and run the unseen machinery of creation: Jibril (Gabriel) carries revelation, Mika'il (Michael) oversees rain and sustenance, Israfil blows the trumpet at the end of time, and two recording angels ('Kiraman Katibin') accompany each human—recording good deeds tenfold and pausing before writing a mistake to give room for repentance.",
              keyTakeaway:
                "Even the cosmic record-keeping is tilted generously toward mercy.",
              references: ["Jibril & Mika'il", "Kiraman Katibin (Surah 82:10–12)"]
            },
            {
              id: "jinn-iblis",
              title: "Jinn & Iblis (Satan)",
              subtitle: "Why Satan Is NOT a Fallen Angel in Islam",
              arabic: "الجن وإبليس · Free Will in Fire",
              badge: "Unseen 2",
              color: "#0284c7",
              question: "Who are the Jinn, and why isn't Satan a fallen angel?",
              summary:
                "Because angels lack rebellious ego, Iblis (Satan) was one of the Jinn—a parallel unseen species made of 'smokeless fire' with free will (the origin of the English word 'genie'). When God honored Adam (clay), Iblis refused to bow out of elitist pride: 'I am better than him!'",
              keyTakeaway:
                "Evil enters the story through arrogance ('I am better than him'), not a rival dark god.",
              references: ["Surah 18:50 ('He was of the Jinn')", "Surah 7:11–18", "Surah 72 (Al-Jinn)"],
              children: [
                {
                  id: "iblis-pride-vs-adam",
                  title: "Adam's Repentance vs. Iblis's Pride",
                  subtitle: "Owning Mistakes vs. Blaming God",
                  arabic: "توبة آدم وكبر إبليس · Two Responses",
                  badge: "Psychology",
                  color: "#0284c7",
                  question: "Both Adam and Iblis disobeyed—why was Adam forgiven while Iblis fell?",
                  summary:
                    "When Adam and Eve erred, they took instant ownership ('Our Lord, we wronged ourselves!', 7:23). Iblis blamed God ('Because You misled me!') and doubled down in pride. Stumbling never destroys you; refusing humility does.",
                  keyTakeaway:
                    "Humility turns a fall into growth; pride turns a slip into ruin.",
                  references: ["Surah 7:16", "Surah 7:23"]
                },
                {
                  id: "waswasah-whisper",
                  title: "Waswasah (Whispering Without Force)",
                  subtitle: "Why Satan Cannot Force Anyone",
                  arabic: "الوسوسة · The Whisper",
                  badge: "Agency",
                  color: "#0284c7",
                  question: "Can Satan force humans to do evil?",
                  summary:
                    "Never! Satan's only tool is 'Waswasah'—whispering suggestions to make bad choices look shiny. On Judgment Day, Satan himself tells his followers: 'I had no power over you—I only invited you, and you answered. Don't blame me; blame yourselves!' (14:22).",
                  keyTakeaway:
                    "You always keep full moral agency; temptation is just a whisper unless you open the door.",
                  references: ["Surah 14:22", "Surah 114 (An-Nas)"]
                },
                {
                  id: "jinn-types",
                  title: "Good vs. Rebellious Jinn",
                  subtitle: "A Parallel Sentient World",
                  arabic: "سورة الجن · Surah 72",
                  badge: "Cosmology",
                  color: "#0284c7",
                  question: "Are all Jinn evil?",
                  summary:
                    "No! Just like humans, Jinn have families, beliefs, and moral choices—some are righteous, some ordinary, and some rebellious ('Shayatin'). Surah 72 describes Jinn overhearing the Qur'an at night, marveling at it, and returning home to preach monotheism to their own community.",
                  keyTakeaway:
                    "Jinn are not 'demons'—they are an unseen free-willed species alongside humanity.",
                  references: ["Surah 72:1–15", "Surah 27:39 (Solomon & the Jinn)"]
                }
              ]
            },
            {
              id: "barzakh-judgment",
              title: "Barzakh, Judgment Day, Jannah & Jahannam",
              subtitle: "Death, The Scales & Ultimate Justice",
              arabic: "البرزخ والقيامة · Afterlife Arc",
              badge: "Afterlife",
              color: "#0284c7",
              question: "What happens after death through the Day of Judgment?",
              summary:
                "After death, souls enter 'Barzakh' (the barrier/waiting realm) until the Day of Rising (Yawm al-Qiyamah), when every human receives their Book of Deeds and even an atom's weight of unnoticed kindness or cruelty is weighed on the Scales (Mizan). Jannah (Paradise) is pictured as lush gardens of peace and reunion with loved ones; Jahannam (Hell) as the consequence of persistent cruelty and denial of truth.",
              keyTakeaway:
                "No hidden kindness is ever wasted, and no tyrant escapes accountability forever.",
              references: ["Surah 23:100 (Barzakh)", "Surah 99:7–8 (Atom's weight)", "Mizan (The Scales)"]
            },
            {
              id: "qadr-free-will",
              title: "Free Will (Ikhtiyar) vs. Divine Decree (Qadr)",
              subtitle: "How Both Coexist",
              arabic: "القدر والاختيار · Destiny & Choice",
              badge: "Philosophy",
              color: "#0284c7",
              question: "If God knows everything in advance, do humans really have free will?",
              summary:
                "Islamic philosophy distinguishes God's timeless knowledge from human coercion: just as a weather forecaster knowing it will rain doesn't cause the rain, God seeing all of time at once doesn't force your hand. You choose freely within the circumstances you're given—and are judged only on your choices and effort, never on outcomes outside your control.",
              keyTakeaway:
                "Trust God with what you cannot control (Tawakkul); take full responsibility for what you can (Ikhtiyar).",
              references: ["Tie your camel and trust God (Hadith)", "Surah 13:11 ('God does not change a people until they change themselves')"]
            }
          ]
        },
        {
          id: "human-psychology",
          title: "Human Purpose & Psychology of the Soul",
          subtitle: "Fitrah, Nafs, Qalb, Taqwa & Ihsan",
          arabic: "النفس والقلب · Inner Map",
          badge: "Psychology",
          color: "#0284c7",
          question: "How does the Qur'an map the human mind, heart, and inner growth?",
          summary:
            "Long before modern psychology, the Qur'an laid out a subtle anatomy of the inner self: we are born pure (Fitrah), wrestle with our ego/impulses (Nafs), polish our spiritual heart (Qalb), cultivate watchful awareness (Taqwa), and aim for beauty in every deed (Ihsan).",
          keyTakeaway:
            "No inherited sin—life is an active journey of refining the ego into a peaceful, compassionate heart.",
          references: ["Fitrah", "3 Stages of the Nafs", "Qalb Salim (Sound Heart)", "Taqwa & Ihsan"],
          children: [
            {
              id: "fitrah-no-original-sin",
              title: "Fitrah (Born Pure — No Original Sin)",
              subtitle: "Everyone Starts with a Clean Slate",
              arabic: "الفطرة · Innate Compass",
              badge: "Origin",
              color: "#0284c7",
              question: "Are humans born broken or born good in Islam?",
              summary:
                "Every child is born on 'Fitrah'—an innate moral compass drawn toward truth, fairness, and compassion. Because 'no soul bears the burden of another' (6:164), there is no inherited guilt from Adam.",
              keyTakeaway:
                "Human nature is fundamentally good and capable of growth from day one.",
              references: ["Surah 30:30", "Surah 6:164"]
            },
            {
              id: "three-stages-nafs",
              title: "The 3 Stages of the Ego (Nafs)",
              subtitle: "From Impulse → Conscience → Peace",
              arabic: "مراتب النفس · Growth of the Self",
              badge: "Inner Growth",
              color: "#0284c7",
              question: "How does the Qur'an describe personal psychological growth?",
              summary:
                "The Qur'an names three ascending states of the human self: (1) Nafs al-Ammarah—the impulsive ego that chases immediate desires (12:53); (2) Nafs al-Lawwamah—the self-reproaching conscience that notices mistakes and corrects course (75:2); and (3) Nafs al-Mutma'innah—the tranquil, grounded soul at deep peace (89:27).",
              keyTakeaway:
                "Feeling a tug of conscience isn't failure—it's Stage 2 of outgrowing your impulsive ego!",
              references: ["Surah 12:53 (Impulsive)", "Surah 75:2 (Conscience)", "Surah 89:27–30 (Tranquil Soul)"]
            },
            {
              id: "taqwa-ihsan",
              title: "Taqwa (Mindfulness) & Ihsan (Excellence)",
              subtitle: "The Compass & The Summit",
              arabic: "التقوى والإحسان · Character",
              badge: "Summit",
              color: "#0284c7",
              question: "What are the highest virtues a person aims for?",
              summary:
                "Taqwa is often translated as 'God-consciousness'—walking carefully through life like stepping through a thorny field, protecting your integrity. Above it sits Ihsan: doing every single act with beauty and care, 'as if you see God'—turning kindness to animals, honest craft, and patience into worship.",
              keyTakeaway:
                "Taqwa keeps you from harm; Ihsan elevates ordinary life into beauty.",
              references: ["Hadith of Gabriel (Islam, Iman, Ihsan)", "Surah 55:60"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // SUBMAP 5: PRACTICE, LAW & SOCIETY
    // =========================================================================
    {
      id: "practice",
      title: "5. Practice, Law & Society",
      subtitle: "Five Pillars, Sharia/Fiqh, Branches & Ethics",
      arabic: "العبادات والشريعة · Lived Islam",
      badge: "Submap 5",
      color: "#be3465",
      question: "How do the Qur'an's ideas turn into daily habits, legal schools, and social ethics?",
      summary:
        "In the Qur'an, faith ('Iman') is almost never mentioned without righteous action ('Amal Salih'). This submap traces how scripture shapes the Five Pillars of daily life, the legal traditions of Sharia and Fiqh, the Sunni–Shia history, and interfaith ethics.",
      keyTakeaway:
        "Spiritual devotion and social justice are treated as two halves of the same breath.",
      references: ["Five Pillars", "Sharia & Fiqh", "Sunni & Shia", "Jihad & Coexistence"],
      children: [
        {
          id: "five-pillars",
          title: "The Five Pillars (Arkan al-Islam)",
          subtitle: "The Structural Rhythm of Daily Life",
          arabic: "أركان الإسلام · 5 Anchors",
          badge: "5 Pillars",
          color: "#be3465",
          question: "What are the 5 essential practices every Muslim builds life around?",
          summary:
            "Together, the Five Pillars train the mind (Shahada), body & schedule (Salah), wallet (Zakat), willpower (Sawm), and global brotherhood (Hajj).",
          keyTakeaway:
            "Islam turns abstract beliefs into embodied daily, weekly, annual, and lifetime rhythms.",
          references: ["Shahada", "Salah", "Zakat", "Sawm", "Hajj"],
          children: [
            {
              id: "pillar-shahada",
              title: "1. Shahada (Testimony of Faith)",
              subtitle: "The Doorway in Two Sentences",
              arabic: "الشهادة · Declaration",
              badge: "Pillar 1",
              color: "#be3465",
              question: "What are the exact words that make someone a Muslim?",
              summary:
                "'There is no god worthy of worship except God, and Muhammad is the messenger of God.' No priest, baptism, or bureaucracy is required—sincerely speaking and believing this testimony is the entire doorway into Islam.",
              keyTakeaway:
                "First clears away every false idol ('No god...'), then affirms the One ('...except God').",
              references: ["La ilaha illallah", "Direct relationship with God (no clergy)"]
            },
            {
              id: "pillar-salah",
              title: "2. Salah (5 Daily Prayers)",
              subtitle: "Mindfulness Woven Into the Sun's Arc",
              arabic: "الصلاة · 5x Daily",
              badge: "Pillar 2",
              color: "#be3465",
              question: "Why pray 5 times a day, and what do Wudu and Sujud mean?",
              summary:
                "Timed to dawn, noon, afternoon, sunset, and night, Salah interrupts work with 5-minute pauses of presence. Washing with water ('Wudu') resets the mind; standing, bowing, and touching forehead to the floor ('Sujud') express total humility.",
              keyTakeaway:
                "Salah embeds stillness into the middle of busy life instead of saving spirituality for one day a week.",
              references: ["Fajr, Dhuhr, Asr, Maghrib, Isha", "Wudu (Ablution)", "Sujud (Prostration)"]
            },
            {
              id: "pillar-zakat",
              title: "3. Zakat (2.5% Purifying Charity)",
              subtitle: "The Poor's Built-In Right",
              arabic: "الزكاة · Obligatory Charity",
              badge: "Pillar 3",
              color: "#be3465",
              question: "Why does 'Zakat' literally mean 'purification' and 'growth'?",
              summary:
                "Every year, Muslims with savings above a threshold give 2.5% of surplus wealth directly to the poor, debtors, and travelers in need. The Qur'an calls it 'a recognized right' of the poor—purifying the giver from greed while keeping wealth circulating.",
              keyTakeaway:
                "Charity is engineered into the economic system as a right of the vulnerable, not an afterthought.",
              references: ["Surah 9:60 (8 categories)", "Sadaqah (Voluntary giving)"]
            },
            {
              id: "pillar-sawm",
              title: "4. Sawm (Ramadan Fasting)",
              subtitle: "Willpower, Empathy & Laylat al-Qadr",
              arabic: "الصوم · Ramadan",
              badge: "Pillar 4",
              color: "#be3465",
              question: "What is the deeper goal of fasting from dawn to sunset for a month?",
              summary:
                "During Ramadan (the month the Qur'an began), healthy adults abstain from food, water, and harsh speech from dawn to sunset—breaking fast together at dusk ('Iftar'). It builds self-mastery, empathy for the hungry, and peaks in the final 10 nights seeking 'Laylat al-Qadr' (Night of Power).",
              keyTakeaway:
                "Fasting proves you command your appetites rather than being commanded by them.",
              references: ["Surah 2:183–185", "Surah 97 (Laylat al-Qadr)", "Eid al-Fitr"]
            },
            {
              id: "pillar-hajj",
              title: "5. Hajj (Pilgrimage to Mecca)",
              subtitle: "Radical Equality in White Cloth",
              arabic: "الحج · Pilgrimage",
              badge: "Pillar 5",
              color: "#be3465",
              question: "What happens during Hajj?",
              summary:
                "Once in a lifetime if able, millions from every nation gather in Mecca. Wearing simple unstitched white cloth ('Ihram') strips away all status—kings and laborers circle the Kaaba ('Tawaf') side by side and re-enact Abraham and Hajar's footsteps.",
              keyTakeaway:
                "A living annual rehearsal of radical human equality before God.",
              references: ["Ihram", "Tawaf", "Day of Arafah", "Eid al-Adha"]
            }
          ]
        },
        {
          id: "sharia-fiqh",
          title: "Sharia, Fiqh & Islamic Branches",
          subtitle: "Divine Path vs. Human Legal Schools",
          arabic: "الشريعة والفقه · Law & Schools",
          badge: "Law",
          color: "#be3465",
          question: "What does 'Sharia' really mean, and how do scholars derive laws?",
          summary:
            "'Sharia' literally means 'the path to a watering hole'—God's ideal moral way of life. 'Fiqh' means 'human understanding'—scholarly legal reasoning derived from 4 sources: Qur'an, Sunnah, Consensus (Ijma), and Analogy (Qiyas), guided by 5 Higher Objectives (Maqasid: protecting Life, Intellect, Faith, Family, and Property).",
          keyTakeaway:
            "Sharia is the moral ideal; Fiqh is fallible human interpretation—which is why diverse legal schools coexist peacefully.",
          references: ["Maqasid al-Sharia (5 Objectives)", "4 Sources of Law", "Hanafi, Maliki, Shafi'i, Hanbali, Ja'fari"],
          children: [
            {
              id: "sunni-shia",
              title: "Sunni & Shia Branches",
              subtitle: "Same Qur'an, Different Leadership History",
              arabic: "السنة والشيعة · Historical Split",
              badge: "History",
              color: "#be3465",
              question: "Do Sunni and Shia Muslims share the same Qur'an?",
              summary:
                "YES—both Sunnis (~85–90%) and Shias (~10–15%) read the exact same Arabic Qur'an and share the Five Pillars. The split began over political succession after Muhammad died in 632 CE: Sunnis supported selecting the most qualified leader (Abu Bakr), while Shias believed leadership belonged to Muhammad's family lineage (his cousin/son-in-law Ali and his descendants, the Imams).",
              keyTakeaway:
                "A 632 CE leadership succession dispute—not two different scriptures.",
              references: ["Abu Bakr & Ali ibn Abi Talib", "Karbala (680 CE)", "Twelver Shia & 4 Sunni Schools"]
            }
          ]
        },
        {
          id: "jihad-coexistence",
          title: "Jihad, Interfaith & Social Ethics",
          subtitle: "Striving, People of the Book & Stewardship",
          arabic: "الجهاد وأهل الكتاب · Ethics",
          badge: "Clarifier",
          color: "#be3465",
          question: "What does 'Jihad' mean, and how does the Qur'an treat Jews, Christians, and nature?",
          summary:
            "'Jihad' means 'striving/struggle'—first and foremost the inner struggle against ego and anger (paralleling how 'Israel' means 'struggling with God'!). Armed conflict is strictly defensive with tight ethical limits (never harming civilians or trees) and a command to accept peace whenever offered. Jews and Christians hold a protected status as 'People of the Book' (Ahl al-Kitab), and animals are called 'communities like you' (6:38).",
          keyTakeaway:
            "Qur'anic ethics extend beyond humans to interfaith neighbors, economic fairness, and even animals and trees.",
          references: ["Surah 2:190 (Defensive limits)", "Surah 8:61 (Incline to peace)", "Surah 2:256 (No compulsion)", "Surah 6:38 (Animals as communities)"]
        }
      ]
    },

    // =========================================================================
    // SUBMAP 6: COMPANION ECOSYSTEM & HOW TO STUDY FURTHER
    // =========================================================================
    {
      id: "companion-texts",
      title: "6. Beyond the Qur'an (Study Ecosystem)",
      subtitle: "Hadith, Tafsir, Arabic Roots & Golden Age",
      arabic: "الحديث والتفسير · Companion Works",
      badge: "Submap 6",
      color: "#d12a4d",
      question: "What companion books and tools help you study the Qur'an deeply on your own?",
      summary:
        "The Qur'an gives the core principles, while three companion disciplines unlock the practical and historical details: Hadith (verified sayings/actions of Muhammad), Sirah (his chronological biography), and Tafsir (verse-by-verse linguistic, historical, and mystical commentary).",
      keyTakeaway:
        "Muslims keep a bright line between the Qur'an (Word of God) and Hadith/Tafsir (human-transmitted history & scholarship).",
      references: ["Hadith & Sunnah", "Tafsir & Asbab al-Nuzul", "3-Letter Arabic Roots", "Islamic Golden Age"],
      children: [
        {
          id: "hadith-sunnah",
          title: "Hadith & Sunnah (Verification Science)",
          subtitle: "Isnad Chains, Matn & The 4 Grades",
          arabic: "علم الحديث · Source Criticism",
          badge: "Companion 1",
          color: "#d12a4d",
          question: "How did early scholars separate authentic sayings of Muhammad from fakes?",
          summary:
            "To combat forged quotes, scholars invented 'Isnad' (tracing the unbroken chain of narrators and checking their biographies for honesty and memory) plus 'Matn' (checking the content against the Qur'an). Imam al-Bukhari sifted 600,000 circulating reports down to ~2,600 unique verified traditions, grading reports as Sahih (Sound), Hasan (Good), Da'if (Weak), or Mawdu' (Fabricated).",
          keyTakeaway:
            "Hadith science was one of history's earliest systematic citation and peer-review systems.",
          references: ["Sahih al-Bukhari & Sahih Muslim", "Kutub al-Sittah (Six Books)", "40 Hadith of An-Nawawi"]
        },
        {
          id: "tafsir-roots",
          title: "Tafsir & The 3-Letter Arabic Root Secret",
          subtitle: "Historical Context, Language & Sufism",
          arabic: "التفسير والجذور · Commentary",
          badge: "Companion 2",
          color: "#d12a4d",
          question: "How do scholars unpack hidden layers inside a single Arabic verse?",
          summary:
            "Tafsir combines three lenses: (1) Asbab al-Nuzul (the exact historical event that triggered a verse), (2) 3-Letter Arabic Roots (e.g., S-L-M connects Salam/Peace, Islam/Surrender, Muslim, and Salim/Whole Heart), and (3) Spiritual/Sufi reflection (as in Rumi's poetry, reading Pharaoh as the ego and Moses as conscience).",
          keyTakeaway:
            "Learning just 10 Arabic 3-letter roots reveals poetic bridges across the entire Qur'an.",
          references: ["Root S-L-M (Peace/Islam)", "Root R-H-M (Womb/Mercy)", "The Study Quran (ed. Nasr)", "Rumi & Al-Ghazali"]
        },
        {
          id: "golden-age-legacy",
          title: "From the Qur'an to the Islamic Golden Age",
          subtitle: "How 'Iqra!' Sparked Science, Algebra & Libraries",
          arabic: "العصر الذهبي · House of Wisdom",
          badge: "Legacy",
          color: "#d12a4d",
          question: "How did the Qur'an's emphasis on 'Signs' and 'Read!' shape world history?",
          summary:
            "Inspired by the Qur'an's constant call to observe nature's 'Ayahs' (Signs), Baghdad's House of Wisdom (9th–13th c.) and universities like Al-Qarawiyyin (founded in 859 CE by Fatima al-Fihri—the world's oldest continually operating university!) translated Greek, Indian, and Persian science, giving the world Algebra (Al-Khwarizmi), modern Optics & the scientific method (Ibn al-Haytham), and medical encyclopedias (Ibn Sina / Avicenna).",
          keyTakeaway:
            "The first word of the Qur'an ('Read!') helped ignite a 500-year scientific and philosophical renaissance.",
          references: ["House of Wisdom (Baghdad)", "Al-Qarawiyyin (859 CE)", "Al-Khwarizmi (Algebra)", "Ibn al-Haytham (Optics)"]
        }
      ]
    }
  ]
};

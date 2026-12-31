// The Qur'an Atlas — Deep Scaffolded, Question-Driven Knowledge Tree (Up to 6 Layers Deep)
// Designed for recursive exploration from big-picture structure down to specific verses, Arabic roots & stories.

window.QURAN_ATLAS_DATA = {
  id: "root",
  title: "The Qur'an",
  subtitle: "The Sacred Scripture of Islam",
  arabic: "القرآن · Al-Qur'an (\"The Recitation\")",
  badge: "Start Here",
  color: "#d4af63",
  question: "What is the central book of Islam, and how do I begin exploring it?",
  summary:
    "The Qur'an is the foundational sacred scripture of Islam—comparable in centrality to the Bible in Christianity or the Torah in Judaism, though very different in structure. Rather than a chronological history written by multiple authors over centuries, Muslims view it as a single continuous revelation delivered orally to the Prophet Muhammad over 23 years (610–632 CE) in 7th-century Arabia. Click any orbiting branch below to zoom inside and keep going 4 to 6 layers deep.",
  keyTakeaway:
    "Think of the Qur'an not as a linear storybook from start to finish, but as a symphony of 114 spoken chapters weaving together history, ethics, poetry, and theology.",
  references: ["114 Surahs (Chapters)", "~6,236 Ayahs (Verses)", "Revealed 610–632 CE", "Classical Arabic"],
  children: [
    // =========================================================================
    // BRANCH 1: ORIGINS & WHAT CAME BEFORE
    // =========================================================================
    {
      id: "origins",
      title: "Origins & What Came Before",
      subtitle: "The World Before 610 CE",
      arabic: "التاريخ والوحي · History & Revelation",
      badge: "Branch 1",
      color: "#d9822b",
      question: "What came before Islam, and how did the Qur'an enter history?",
      summary:
        "Islam did not appear in a vacuum. Just as the story of the Israelites emerged out of the ancient Near East alongside the rise of writing, Islam emerged in 7th-century Arabia—a crossroads of oral tribal poetry, caravan trade, polytheistic shrines, and neighboring Jewish and Christian communities. The Qur'an explicitly frames itself not as a brand-new religion, but as the final restoration of the ancient monotheism of Abraham.",
      keyTakeaway:
        "To understand the Qur'an, you first have to understand the oral desert world of Arabia and the Abrahamic prophets who came centuries before.",
      references: ["Pre-Islamic Arabia", "Abrahamic Lineage", "610 CE Revelation"],
      children: [
        {
          id: "pre-islamic-arabia",
          title: "Pre-Islamic Arabia",
          subtitle: "The Age of Ignorance (Jahiliyyah)",
          arabic: "الجاهلية · Al-Jahiliyyah",
          badge: "Context",
          color: "#d9822b",
          question: "What was Arabia like before Muhammad and the Qur'an?",
          summary:
            "Before Islam, the Arabian Peninsula had no unified state or empire—unlike neighboring Byzantium and Persia. Society was organized around fiercely loyal nomadic and merchant tribes. Mecca was a wealthy sanctuary city housing the Kaaba, a cube-shaped shrine surrounded by 360 tribal idols. While writing existed for trade contracts, the highest art form was memorized spoken poetry.",
          keyTakeaway:
            "Arabia was a deeply oral, tribal, polytheistic world where poetic mastery was the ultimate symbol of authority.",
          references: ["Mecca & Quraish Tribe", "Mu'allaqat (Hanging Poems)", "360 Idols of the Kaaba"],
          children: [
            {
              id: "oral-poetry",
              title: "Oral Culture & Writing",
              subtitle: "Why the Book Is Called 'The Recitation'",
              arabic: "الشعر والشفاهية · Oral Tradition",
              badge: "Deep Dive",
              color: "#d9822b",
              question: "How did oral memory and early writing shape the Qur'an?",
              summary:
                "In 7th-century Arabia, paper had not yet arrived from China, and literacy was rare. Poets were the journalists, historians, and celebrity entertainers of their tribes—people could memorize thousands of lines of verse after hearing them once. Because the Qur'an arrived in rhythmic, rhyming Arabic prose that broke every known poetic meter, listeners were stunned and debated whether it was poetry, magic, or divine speech.",
              keyTakeaway:
                "The Qur'an was designed first to be heard and memorized aloud, and written down in parallel as a safeguard.",
              references: ["Surah 26:224–227 (The Poets)", "Hifz (Memorization)", "Early Hijazi Script"],
              children: [
                {
                  id: "saj-style",
                  title: "Rhythmic Prose (Saj')",
                  subtitle: "Not Poetry, Not Ordinary Speech",
                  arabic: "السجع · Saj'",
                  badge: "Literary Art",
                  color: "#d9822b",
                  question: "Why does the Qur'an sound so different in Arabic than in translation?",
                  summary:
                    "In Arabic, the Qur'an uses cadences, internal rhymes, and sudden shifts in speaker ('I', 'We', 'He') that create a haunting acoustic texture. Translations capture the meaning, which is why Muslims often call an English Qur'an an 'interpretation of the meanings' rather than the Qur'an itself.",
                  keyTakeaway:
                    "Reading a translation is like reading the sheet music of a symphony without hearing the instruments.",
                  references: ["Surah 55 (Ar-Rahman refrain)", "Surah 81 (At-Takwir)", "I'jaz (Inimitability)"],
                  children: [
                    {
                      id: "tajwid-recitation",
                      title: "Tajwid (The Art of Recitation)",
                      subtitle: "Musical Rules Without Instruments",
                      arabic: "التجويد · Tajwid",
                      badge: "Essence",
                      color: "#d9822b",
                      question: "Why does Qur'anic recitation sound almost like chanting or singing?",
                      summary:
                        "Tajwid literally means 'to make better.' It is a centuries-old phonetic science governing breath, vowel elongation, nasal resonance, and pauses so that every Arabic letter is pronounced with clarity and emotional weight—passed down teacher-to-student in an unbroken oral chain back to 7th-century Arabia.",
                      keyTakeaway:
                        "Tajwid preserves the living soundscape of the Qur'an, not just its ink on paper.",
                      references: ["Surah 73:4 ('Recite with measured tone')", "Maqamat (Melodic modes)", "Hafiz (Memorizer)"]
                    }
                  ]
                },
                {
                  id: "muallaqat-poems",
                  title: "The Hanging Poems (Mu'allaqat)",
                  subtitle: "Mecca's Pre-Islamic Literary Olympics",
                  arabic: "المعلقات · Al-Mu'allaqat",
                  badge: "History",
                  color: "#d9822b",
                  question: "What kind of poetry were Arabs listening to right before the Qur'an?",
                  summary:
                    "Every year at the fair of Ukaz near Mecca, tribes held fierce poetry competitions. The seven greatest odes were reportedly embroidered in gold letters and hung on the walls of the Kaaba—celebrating desert love, tribal pride, camels, wine, and bravery in battle. The Qur'an directly challenged this literary elite to produce even a single chapter like it.",
                  keyTakeaway:
                    "The Qur'an arrived in the exact arena where Arabian culture prided itself most: mastery of the spoken word.",
                  references: ["Imru' al-Qais", "Fair of Ukaz", "Surah 2:23 (The Literary Challenge)"]
                }
              ]
            },
            {
              id: "hanifs",
              title: "The Hanifs",
              subtitle: "Seekers Before Islam",
              arabic: "الحنفاء · Al-Hunafa'",
              badge: "Deep Dive",
              color: "#d9822b",
              question: "Were there people in Arabia who believed in One God before Islam?",
              summary:
                "Yes! Even before the Qur'an, a small group of spiritual seekers in Arabia—known as Hanifs—rejected the 360 idols of Mecca without formally joining Judaism or Christianity. They believed they were following the original, pure monotheism of Abraham (Ibrahim), who legend held had built the Kaaba centuries earlier.",
              keyTakeaway:
                "Monotheism was already echoing in Arabia before 610 CE through Jews, Christians, and independent seekers called Hanifs.",
              references: ["Surah 3:67 (Abraham as a Hanif)", "Zayd ibn Amr", "Waraqah ibn Nawfal"],
              children: [
                {
                  id: "zayd-waraqah",
                  title: "Zayd ibn Amr & Waraqah",
                  subtitle: "Two Pre-Islamic Monotheists",
                  arabic: "زيد وورقة · Seekers of Mecca",
                  badge: "Profiles",
                  color: "#d9822b",
                  question: "Who were real historical Hanifs living in Mecca during Muhammad's youth?",
                  summary:
                    "Zayd ibn Amr famously leaned against the Kaaba saying, 'O God, if I knew how You wished to be worshipped, I would worship You that way!' He spoke out against burying infant girls alive and eating idol-sacrificed meat. Waraqah ibn Nawfal, cousin of Muhammad's wife Khadijah, translated parts of the Gospels into Arabic and was the first to recognize Muhammad's experience in the cave as the same Angel Gabriel who came to Moses.",
                  keyTakeaway:
                    "These figures show that a hunger for ethical monotheism was already alive in Mecca before a single verse was revealed.",
                  references: ["Waraqah ibn Nawfal", "Zayd ibn Amr", "Pre-Islamic Mecca"]
                }
              ]
            }
          ]
        },
        {
          id: "abrahamic-lineage",
          title: "The Abrahamic Lineage",
          subtitle: "How Islam Connects to the Bible",
          arabic: "الأنبياء · The Prophets",
          badge: "Roots",
          color: "#d9822b",
          question: "How does the Qur'an relate to the God and prophets of the Bible?",
          summary:
            "The Qur'an insists it is speaking about the exact same God—'Allah' is simply the Arabic word for 'The God' (used by Arabic-speaking Christians and Jews too). It retells the stories of Adam, Noah, Abraham, Joseph, Moses, David, Solomon, and Jesus, viewing them all as messengers in one unbroken chain. Where the Bible and Qur'an differ, the Qur'an presents itself as correcting earlier misunderstandings.",
          keyTakeaway:
            "Islam sees itself as Chapter 3 of the Abrahamic story—after Judaism and Christianity—returning to the original covenant of Abraham.",
          references: ["Surah 2:136", "25 Named Prophets", "Allah = Al-Ilah ('The God')"],
          children: [
            {
              id: "ibrahim-kaaba",
              title: "Ibrahim (Abraham) & the Kaaba",
              subtitle: "The Patriarch of Monotheism",
              arabic: "إبراهيم والكعبة · Ibrahim",
              badge: "Story",
              color: "#d9822b",
              question: "Why is Abraham so central to Islam and the shrine in Mecca?",
              summary:
                "In Islamic tradition, Abraham (Ibrahim) is called 'Khalilullah' (the Friend of God). While the Hebrew Bible focuses on Abraham's son Isaac (ancestor of Jacob/Israel), the Qur'an also highlights his elder son Ishmael (Ismail). Together, Abraham and Ishmael are said to have raised the foundations of the Kaaba in Mecca as the first house dedicated purely to One God.",
              keyTakeaway:
                "Just as Jacob ('Israel') anchors the Israelite covenant, Abraham and Ishmael anchor the Arabian monotheistic memory.",
              references: ["Surah 2:125–129", "Surah 14 (Ibrahim)", "Surah 37:102–107 (The Sacrifice)"],
              children: [
                {
                  id: "ibrahim-idols-fire",
                  title: "Breaking the Idols & The Cool Fire",
                  subtitle: "Abraham's Youthful Rebellion",
                  arabic: "تحطيم الأصنام · Testing the Idols",
                  badge: "Episode",
                  color: "#d9822b",
                  question: "How did young Abraham discover One God in the Qur'an?",
                  summary:
                    "The Qur'an shows young Abraham gazing at a star, the moon, and the sun—realizing each sets and fades, so none can be the Eternal Creator. When he smashes his town's idols and leaves the axe hanging on the biggest statue to expose their helplessness, the king throws him into a blazing furnace—and God commands the fire: 'Be coolness and peace for Abraham.'",
                  keyTakeaway:
                    "Abraham's faith begins with reason, questioning inherited traditions, and refusing to bow to lifeless symbols.",
                  references: ["Surah 6:74–79 (Star, Moon, Sun)", "Surah 21:51–70 (The Axe & Fire)"]
                },
                {
                  id: "kaaba-empty-cube",
                  title: "Why the Kaaba Is an Empty Cube",
                  subtitle: "A Compass, Not an Idol",
                  arabic: "الكعبة · The Qiblah",
                  badge: "Symbolism",
                  color: "#d9822b",
                  question: "Do Muslims worship the black cube in Mecca?",
                  summary:
                    "No! Inside the Kaaba there is no statue, altar, or image of God—just empty space and three wooden pillars. It functions as a global compass point ('Qiblah') so that 2 billion Muslims around the planet physically face one shared center when they pray, symbolizing unity under an unseen God.",
                  keyTakeaway:
                    "The Kaaba's emptiness is the whole point: God is not trapped inside any building or statue.",
                  references: ["Surah 2:144 (Changing the Qiblah from Jerusalem to Mecca)", "Hajar & Zamzam Well"]
                }
              ]
            },
            {
              id: "musa-quran",
              title: "Musa (Moses) in the Qur'an",
              subtitle: "The Most Mentioned Prophet",
              arabic: "موسى · Musa",
              badge: "Story",
              color: "#d9822b",
              question: "Who is mentioned most often by name in the Qur'an? Surprise: Moses!",
              summary:
                "Moses (Musa) is mentioned by name 136 times in the Qur'an—more than any other human being, including Muhammad! His confrontation with Pharaoh, the burning bush, the liberation of the Israelites, and the struggle to keep a community faithful became the central mirror for Muhammad's own struggle against the powerful rulers of Mecca.",
              keyTakeaway:
                "Moses's story serves as the Qur'an's recurring blueprint for speaking truth to tyranny.",
              references: ["Surah 20 (Ta-Ha)", "Surah 28 (Al-Qasas)", "Surah 7:103–162"],
              children: [
                {
                  id: "musa-pharaoh",
                  title: "Moses vs. Pharaoh & The Magicians",
                  subtitle: "Truth Against Empire",
                  arabic: "موسى وفرعون · Confronting Tyranny",
                  badge: "Episode",
                  color: "#d9822b",
                  question: "What makes the Qur'an's version of Pharaoh and the magicians unique?",
                  summary:
                    "In the Qur'an, Pharaoh represents ultimate human ego—proclaiming 'I am your highest lord!' When Pharaoh's royal magicians throw down ropes that appear as snakes and Moses's staff swallows them, the magicians—experts in illusion—instantly recognize the difference between trickery and reality, fall into prostration, and refuse to recant even when Pharaoh threatens execution.",
                  keyTakeaway:
                    "Those who know illusions best are the first to recognize authentic truth.",
                  references: ["Surah 20:56–73", "Surah 79:24", "Asiya (Pharaoh's believing wife, Surah 66:11)"]
                },
                {
                  id: "musa-israelites",
                  title: "The Israelites & The Covenant",
                  subtitle: "Echoing Your Earlier Study!",
                  arabic: "بنو إسرائيل · Banu Isra'il",
                  badge: "Connection",
                  color: "#d9822b",
                  question: "How does the Qur'an talk about the Israelites and Jacob ('Israel')?",
                  summary:
                    "The Qur'an frequently addresses 'Banu Isra'il' (Children of Israel)—reminding them of God's favors: parting the sea, sending manna and quail in the desert, and giving Moses the Torah ('guidance and light'). It treats the Israelite covenant not as an alien story, but as a living moral lesson for Muslims themselves not to repeat the same pride or forgetfulness.",
                  keyTakeaway:
                    "The Qur'an holds up the Israelite story as a mirror: being chosen carries responsibility, never automatic privilege.",
                  references: ["Surah 2:40–61", "Surah 5:44 (The Torah as Light)", "Surah 17 (Al-Isra)"]
                }
              ]
            },
            {
              id: "isa-quran",
              title: "Isa (Jesus) & Maryam (Mary)",
              subtitle: "Revered Prophet, Not Divine",
              arabic: "عيسى ومريم · Isa & Maryam",
              badge: "Story",
              color: "#d9822b",
              question: "What does the Qur'an say about Jesus, and how is it different from Christianity?",
              summary:
                "The Qur'an deeply honors Jesus (Isa) as the Messiah (Al-Masih), born miraculously to the Virgin Mary (Maryam), performing miracles by God's permission, and bringing the Gospel (Injil). However, it firmly rejects the Trinity and the idea that Jesus is God or the literal Son of God—and teaches that he was not crucified, but was raised up by God.",
              keyTakeaway:
                "In Islam, Jesus is one of the greatest human prophets and the Messiah, while God remains strictly One without partners or offspring.",
              references: ["Surah 19 (Maryam)", "Surah 3:42–55", "Surah 4:157–158", "Surah 5:110–116"],
              children: [
                {
                  id: "jesus-miracles",
                  title: "Miracles of Jesus in the Qur'an",
                  subtitle: "Speaking from the Cradle & The Clay Bird",
                  arabic: "معجزات عيسى · Signs by God's Leave",
                  badge: "Details",
                  color: "#d9822b",
                  question: "What miracles does the Qur'an attribute to Jesus?",
                  summary:
                    "Along with healing the blind, curing lepers, and reviving the dead, the Qur'an describes two remarkable miracles: as a newborn infant in Mary's arms, Jesus speaks to defend his mother's honor ('Indeed, I am the servant of God; He has given me the Scripture and made me a prophet'), and he shapes a bird out of clay and breathes life into it—each time emphasizing 'by God's permission.'",
                  keyTakeaway:
                    "Every miracle of Jesus is celebrated, while always crediting the power to God alone.",
                  references: ["Surah 19:29–33 (Cradle speech)", "Surah 3:49 (Clay bird)", "Surah 5:112–115 (Table Spread)"]
                },
                {
                  id: "jesus-crucifixion-return",
                  title: "The Ascension & Future Return",
                  subtitle: "Why Islam Differs on the Cross",
                  arabic: "رفع عيسى · Raised Up",
                  badge: "Theology",
                  color: "#d9822b",
                  question: "If Muslims don't believe Jesus was crucified, what do they think happened?",
                  summary:
                    "Surah 4:157 says 'they did not kill him, nor did they crucify him, but it was made to appear so to them—rather, God raised him up to Himself.' Because Islam has no doctrine of Original Sin requiring a blood atonement, Jesus did not need to die for humanity's sins. Islamic tradition also holds that Jesus will return before the Day of Judgment to restore justice and peace.",
                  keyTakeaway:
                    "Understanding the absence of 'Original Sin' in Islam instantly explains why Islam and Christianity diverge on the crucifixion.",
                  references: ["Surah 4:157–158", "Surah 43:61", "No Original Sin in Islam"]
                }
              ]
            }
          ]
        },
        {
          id: "first-revelation",
          title: "The First Revelation (610 CE)",
          subtitle: "Cave of Hira & 'Iqra!'",
          arabic: "غار حراء · Ghar Hira",
          badge: "Turning Point",
          color: "#d9822b",
          question: "How did the very first verses of the Qur'an come to be?",
          summary:
            "At age 40, Muhammad—a respected Meccan merchant known as 'Al-Amin' (The Trustworthy)—was meditating alone in the Cave of Hira during Ramadan. According to Islamic history, the Angel Gabriel (Jibril) appeared and commanded him: 'Iqra!' ('Recite!' or 'Read!'). Terrified, Muhammad protested he could not read, and the first five verses of Surah 96 were revealed.",
          keyTakeaway:
            "The very first command of the Qur'an wasn't about war or ritual—it was about reading, learning, and the pen.",
          references: ["Surah 96:1–5 (Al-Alaq)", "Cave of Hira", "Khadijah (First Believer)"],
          children: [
            {
              id: "gradual-revelation",
              title: "23 Years of Gradual Revelation",
              subtitle: "A Living Dialogue with History",
              arabic: "التنزيل التدريجي · Gradual Descent",
              badge: "Deep Dive",
              color: "#d9822b",
              question: "Why wasn't the Qur'an delivered all at once like stone tablets?",
              summary:
                "Instead of arriving as a finished manuscript on day one, the Qur'an unfolded piece by piece over 23 years (13 years in Mecca, 10 years in Medina) in direct response to real-life crises, questions from skeptics, grief, battles, and community dilemmas. The Qur'an itself explains this gradual unfolding was meant to 'strengthen the heart' and allow society to transform step by step.",
              keyTakeaway:
                "The Qur'an reads like a real-time conversation with a struggling, evolving community over two decades.",
              references: ["Surah 25:32", "Surah 17:106", "Asbab al-Nuzul (Occasions of Revelation)"],
              children: [
                {
                  id: "gradual-prohibition",
                  title: "Example: How Alcohol Was Phased Out",
                  subtitle: "3-Stage Social Transformation",
                  arabic: "التدرج في التشريع · Gradual Law",
                  badge: "Case Study",
                  color: "#d9822b",
                  question: "Can you give a concrete example of how gradual revelation changed society?",
                  summary:
                    "Pre-Islamic Arabia loved wine, so the Qur'an didn't ban it overnight. Stage 1 (Surah 2:219): acknowledged it has some benefit, 'but its harm is greater.' Stage 2 (Surah 4:43): forbade coming to prayer while intoxicated. Stage 3 (Surah 5:90): prohibited it completely once the community's hearts were ready—showing a psychological, step-by-step approach to habit change.",
                  keyTakeaway:
                    "The Qur'an changed deep cultural habits in stages rather than shocking people with sudden rules.",
                  references: ["Surah 2:219", "Surah 4:43", "Surah 5:90–91"]
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BRANCH 2: HOW THE BOOK IS BUILT (QUR'AN VS. BIBLE)
    // =========================================================================
    {
      id: "structure",
      title: "How the Book Is Built",
      subtitle: "Architecture of the Qur'an",
      arabic: "بنية القرآن · Structure & Divisions",
      badge: "Branch 2",
      color: "#0f9d8a",
      question: "How is the Qur'an organized if it doesn't have 'books' like the Bible?",
      summary:
        "If you open the Bible, it starts at the Creation of the World (Genesis) and ends at the End of Time (Revelation). If you open the Qur'an expecting a timeline, you'll be surprised! It has 114 chapters called Surahs, and after a tiny 7-verse opening prayer, they are arranged roughly from LONGEST to SHORTEST. Understanding this unique architecture unlocks the whole book.",
      keyTakeaway:
        "The Qur'an is organized by length and thematic resonance rather than chronological order—like a musical composition with recurring motifs.",
      references: ["114 Surahs", "30 Juz'", "4 Classical Divisions", "Meccan & Medinan"],
      children: [
        {
          id: "surahs-ayahs",
          title: "Surahs & Ayahs",
          subtitle: "Chapters & 'Signs'",
          arabic: "سورة وآية · Surah & Ayah",
          badge: "Anatomy",
          color: "#0f9d8a",
          question: "What are the chapters and verses called, and why is it ordered longest-to-shortest?",
          summary:
            "Each chapter is a Surah (literally 'enclosure' or 'high wall'), ranging from 286 verses (Surah 2) down to just 3 verses (Surah 108). Each verse is an Ayah—which literally means 'Sign' or 'Miracle,' the same word used for stars, rain, and human consciousness. Placing the longest chapters first gives a sweeping overview of law and history, while the short, punchy chapters at the end build toward an intense spiritual crescendo.",
          keyTakeaway:
            "Every single verse is called an 'Ayah' (a Sign), inviting the reader to look for meaning both in the text and in the universe.",
          references: ["Surah 2 (286 verses — longest)", "Surah 108 (3 verses — shortest)", "Bismillah opening phrase"],
          children: [
            {
              id: "bismillah-mystery",
              title: "The Bismillah & Mysterious Letters",
              subtitle: "How Chapters Open",
              arabic: "البسملة والحروف المقطعة · Openings",
              badge: "Feature",
              color: "#0f9d8a",
              question: "What are the strange single letters like 'Alif, Lam, Mim' at the start of some chapters?",
              summary:
                "113 of the 114 chapters open with 'Bismillah ir-Rahman ir-Rahim' ('In the Name of God, the Most Compassionate, the Most Merciful'). Even more intriguing, 29 chapters begin with disconnected Arabic letters—like 'Alif-Lam-Mim' or 'Ya-Sin' (Al-Huruf al-Muqatta'at). Their exact meaning is a deliberate mystery—scholars note they almost always precede a verse about the miracle of language and scripture, as if saying: 'This book is made of the same alphabet you use every day!'",
              keyTakeaway:
                "The mysterious letters act like an acoustic chime announcing that ordinary letters are about to carry extraordinary meaning.",
              references: ["Surah 2:1 (Alif-Lam-Mim)", "Surah 36:1 (Ya-Sin)", "Surah 9 (Only Surah without Bismillah)"]
            }
          ]
        },
        {
          id: "four-divisions",
          title: "The 4 Classical Divisions",
          subtitle: "Closest Equivalent to Biblical 'Sections'",
          arabic: "أقسام السور · Four Groups",
          badge: "Map",
          color: "#0f9d8a",
          question: "Are the 114 chapters grouped into larger sections I can study?",
          summary:
            "Yes! Classical scholars grouped the 114 Surahs into four distinct 'bands' based on length and tone. Think of them as four movements of a symphony: moving from grand civic and interfaith foundations at the start, through prophetic storytelling in the middle, to thunderous, poetic meditations on the cosmos and the soul at the end.",
          keyTakeaway:
            "Studying the Qur'an by its 4 bands (Tiwal, Mi'in, Mathani, Mufassal) lets you experience its four distinct literary moods.",
          references: ["Al-Tiwal", "Al-Mi'in", "Al-Mathani", "Al-Mufassal"],
          children: [
            {
              id: "div-tiwal",
              title: "1. Al-Tiwal (The Long Ones)",
              subtitle: "Surahs 2 to 10",
              arabic: "الطوال · Surahs 2–10",
              badge: "Section 1",
              color: "#0f9d8a",
              question: "What is covered in the massive opening chapters (Surahs 2–10)?",
              summary:
                "These long chapters form the foundational manifesto of Islam. They lay out the relationship with Judaism and Christianity, social and family laws, charity, fasting, ethics of war and peace, and the full arc of human accountability. Surah 2 (The Cow) alone covers almost every theme in the entire Qur'an.",
              keyTakeaway:
                "Al-Tiwal is the 'constitution' band—dense, legal, historical, and deeply engaged with earlier scriptures.",
              references: ["Surah 2 (Al-Baqarah)", "Surah 3 (Ali 'Imran)", "Surah 4 (An-Nisa)", "Surah 5 (Al-Ma'idah)"],
              children: [
                {
                  id: "surah-4-nisa",
                  title: "Surah 4: An-Nisa (The Women)",
                  subtitle: "Protecting Orphans, Women & Estates",
                  arabic: "النساء · An-Nisa",
                  badge: "Spotlight",
                  color: "#0f9d8a",
                  question: "Why is one of the longest chapters in the Qur'an named 'The Women'?",
                  summary:
                    "Revealed after a battle left many widows and orphans vulnerable, Surah 4 revolutionized 7th-century Arabian law by granting women independent inheritance rights, dowry ownership, and legal personhood—at a time when women in Arabia could themselves be inherited as property. It also commands justice even 'against yourselves or your parents.'",
                  keyTakeaway:
                    "Surah 4 anchors the Qur'an's social-justice revolution for the vulnerable members of society.",
                  references: ["Surah 4:1 (Shared human origin)", "Surah 4:7 (Women's inheritance)", "Surah 4:135 (Stand firmly for justice)"]
                }
              ]
            },
            {
              id: "div-miin",
              title: "2. Al-Mi'in (The Hundreds)",
              subtitle: "Surahs 11 to 35",
              arabic: "المئون · ~100 Verses Each",
              badge: "Section 2",
              color: "#0f9d8a",
              question: "What happens in the middle chapters of roughly 100 verses?",
              summary:
                "Named because each chapter has roughly 100 verses, this band is the storytelling heart of the Qur'an. Here you'll find rich narratives of Noah, Abraham, Joseph (Surah 12), Moses, Mary and Jesus (Surah 19), and the People of the Cave (Surah 18)—exploring how civilizations rise, grow arrogant, and fall.",
              keyTakeaway:
                "If you love stories, parables, and dramatic history, Al-Mi'in is the richest section to explore.",
              references: ["Surah 12 (Yusuf)", "Surah 18 (Al-Kahf)", "Surah 19 (Maryam)", "Surah 20 (Ta-Ha)"]
            },
            {
              id: "div-mathani",
              title: "3. Al-Mathani (The Oft-Repeated)",
              subtitle: "Surahs 36 to 49",
              arabic: "المثاني · Medium Chapters",
              badge: "Section 3",
              color: "#0f9d8a",
              question: "What is the focus of Surahs 36–49?",
              summary:
                "These medium-length chapters dive into deep theology, spiritual psychology, and the inner etiquette of a believing community. They include Surah 36 (Ya-Sin, called 'the Heart of the Qur'an') and Surah 49 (Al-Hujurat), which gives famous ethical rules against backbiting, mocking others, and tribal prejudice.",
              keyTakeaway:
                "Al-Mathani shifts focus toward inner character, cosmic reflection, and community harmony.",
              references: ["Surah 36 (Ya-Sin)", "Surah 39 (Az-Zumar)", "Surah 49 (Al-Hujurat)"],
              children: [
                {
                  id: "surah-49-ethics",
                  title: "Surah 49: The Blueprint for Human Respect",
                  subtitle: "Anti-Racism, Fact-Checking & Dignity",
                  arabic: "الحجرات · Al-Hujurat",
                  badge: "Spotlight",
                  color: "#0f9d8a",
                  question: "What social ethics are packed into Surah 49?",
                  summary:
                    "In just 18 verses, Surah 49 lays out a timeless civic code: verify news before spreading rumors (49:6), never mock or give cruel nicknames, avoid suspicion, spying, and backbiting (49:12), and remember that humanity was created into nations and tribes 'so that you may know one another'—the noblest person is the one with the best character, never race or wealth (49:13).",
                  keyTakeaway:
                    "Surah 49 reads like an ancient manifesto against gossip, misinformation, and racism.",
                  references: ["Surah 49:6 (Verify news)", "Surah 49:12 (No spying/backbiting)", "Surah 49:13 (Diversity)"]
                }
              ]
            },
            {
              id: "div-mufassal",
              title: "4. Al-Mufassal (The Short & Vivid)",
              subtitle: "Surahs 50 to 114",
              arabic: "المفصل · Short Poetic Surahs",
              badge: "Section 4",
              color: "#0f9d8a",
              question: "Why do beginners and children usually start at the BACK of the Qur'an?",
              summary:
                "The final 65 chapters are short, rhythmic, and breathtakingly poetic—many were among the earliest verses revealed in Mecca. They open with dramatic oaths by the dawn, the stars, the fig, and time itself, cutting straight to awe, mortality, gratitude, and the Day of Judgment. Because they are short, they are the chapters recited most often in daily prayer.",
              keyTakeaway:
                "Want an instant feel for the Qur'an's emotional power? Read the back third (Surahs 78–114) first!",
              references: ["Surah 55 (Ar-Rahman)", "Surah 81 (At-Takwir)", "Surah 93 (Ad-Duha)", "Surah 103 (Al-Asr)"],
              children: [
                {
                  id: "surah-103-asr",
                  title: "Surah 103: Al-Asr (Time)",
                  subtitle: "The Entire Qur'an in 3 Verses",
                  arabic: "العصر · By Passing Time",
                  badge: "Gem",
                  color: "#0f9d8a",
                  question: "Which 3-verse chapter did Imam al-Shafi'i say would be enough on its own?",
                  summary:
                    "Surah 103 swears by 'Al-Asr' (the fleeting afternoon/passing time) that humanity is in constant loss—EXCEPT those who do four things: have sincere faith, do righteous deeds, encourage one another toward truth, and encourage one another toward patience. It compresses human meaning into 14 Arabic words.",
                  keyTakeaway:
                    "Time is slipping away like melting ice; only faith, action, truth, and mutual patience endure.",
                  references: ["Surah 103:1–3", "Imam al-Shafi'i's remark"]
                },
                {
                  id: "surah-55-rahman",
                  title: "Surah 55: Ar-Rahman (The Merciful)",
                  subtitle: "The 'Bride of the Qur'an'",
                  arabic: "الرحمن · Ar-Rahman",
                  badge: "Poetry",
                  color: "#0f9d8a",
                  question: "Why does Surah 55 repeat the same question 31 times?",
                  summary:
                    "Surah 55 paints a dazzling mural of the cosmos—the orbits of sun and moon, balance in nature, pomegranates, pearls, and two seas meeting—and interrupts 31 times with the musical refrain: 'So which of the favors of your Lord will you both deny?' addressing both humans and Jinn.",
                  keyTakeaway:
                    "Its 31-time refrain works like a hypnotic chorus training the listener to notice everyday miracles.",
                  references: ["Surah 55:1–78", "The 31-time refrain"]
                }
              ]
            }
          ]
        },
        {
          id: "meccan-medinan",
          title: "Meccan vs. Medinan Chapters",
          subtitle: "The Two Historical Eras",
          arabic: "المكي والمدني · Two Phases",
          badge: "Timeline Key",
          color: "#0f9d8a",
          question: "How do I tell when a chapter was revealed, and why does it matter?",
          summary:
            "Every single Surah is tagged as either 'Meccan' (revealed during the first 13 years in Mecca, when Muslims were a persecuted minority) or 'Medinan' (revealed during the last 10 years in Medina, after the migration/Hijrah, when Muslims built a city-state). Knowing which era a verse comes from instantly explains its tone and purpose.",
          keyTakeaway:
            "Meccan chapters build the soul and worldview; Medinan chapters build the society and laws.",
          references: ["86 Meccan Surahs", "28 Medinan Surahs", "The Hijrah (622 CE)"],
          children: [
            {
              id: "meccan-era",
              title: "The Meccan Era (610–622 CE)",
              subtitle: "Faith Under Persecution",
              arabic: "العهد المكي · Mecca",
              badge: "Phase 1",
              color: "#0f9d8a",
              question: "What do Meccan chapters talk about?",
              summary:
                "Revealed while Muhammad's followers were mocked, boycotted, and tortured in Mecca, Meccan Surahs rarely mention detailed laws. Instead, they focus intensely on three things: the Oneness of God, the reality of the Afterlife, and stories of past prophets who endured rejection—offering comfort and resilience.",
              keyTakeaway:
                "Meccan verses address 'O Humanity!'—universal, poetic, and focused on inner awakening.",
              references: ["Surah 93 (The Morning Light)", "Surah 109 (The Disbelievers)", "Surah 112 (Sincerity)"]
            },
            {
              id: "medinan-era",
              title: "The Medinan Era (622–632 CE)",
              subtitle: "Building a Community",
              arabic: "العهد المدني · Medina",
              badge: "Phase 2",
              color: "#0f9d8a",
              question: "How does the Qur'an change after the migration to Medina?",
              summary:
                "Once Muslims migrated to Medina (the Hijrah, Year 1 of the Islamic calendar), they were no longer just a persecuted movement—they were governing a diverse city with Jewish tribes, new converts, and external military threats. Medinan chapters are longer and address 'O you who believe!'—covering contracts, inheritance, charity, diplomacy, fasting, and ethical rules of self-defense.",
              keyTakeaway:
                "Medinan verses translate spiritual principles into practical civic, legal, and interfaith guidelines.",
              references: ["Surah 2 (Al-Baqarah)", "Surah 4 (An-Nisa)", "Constitution of Medina"]
            }
          ]
        },
        {
          id: "juz-preservation",
          title: "30 Juz' & Preservation",
          subtitle: "How It Was Compiled & Read",
          arabic: "الأجزاء وجمع القرآن · Juz' & Codex",
          badge: "History",
          color: "#0f9d8a",
          question: "How was the Qur'an turned into a single book, and what is a 'Juz'?",
          summary:
            "Alongside the 114 chapters, the Qur'an is also sliced into 30 equal-length portions called Juz' (parts) so a reader can finish the entire book in 30 days—especially during Ramadan. Historically, after Muhammad's death in 632 CE, the first Caliph (Abu Bakr) collected all written fragments and cross-checked them with hundreds of memorizers; the third Caliph (Uthman) then distributed standardized copies across the empire.",
          keyTakeaway:
            "A 'Juz' is a pacing bookmark (1/30th of the book), while the Uthmanic Codex unified the written text within ~20 years of Muhammad's death.",
          references: ["30 Juz' (Ramadan reading)", "Birmingham Qur'an Manuscript", "Uthmanic Codex (~650 CE)"],
          children: [
            {
              id: "birmingham-manuscript",
              title: "The Birmingham Manuscript",
              subtitle: "Radiocarbon-Dated to ~568–645 CE",
              arabic: "مخطوطة برمنغهام · Ancient Parchment",
              badge: "Archaeology",
              color: "#0f9d8a",
              question: "What is the oldest surviving physical copy of the Qur'an?",
              summary:
                "In 2015, Oxford radiocarbon-dated two parchment leaves kept at the University of Birmingham (containing parts of Surahs 18, 19, and 20) to between 568 and 645 CE—meaning the animal skin was prepared either during Muhammad's lifetime or within ~13 years of his death, and the text matches the modern Qur'an virtually word-for-word.",
              keyTakeaway:
                "Physical archaeology confirms that the Qur'an's written text stabilized remarkably early in history.",
              references: ["Birmingham Qur'an (568–645 CE)", "Sana'a Palimpsest", "Topkapi Manuscript"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BRANCH 3: KEY CHAPTERS (SURAHS) TO START WITH
    // =========================================================================
    {
      id: "key-surahs",
      title: "Key Chapters to Study",
      subtitle: "A Guided Reading Path",
      arabic: "سور مختارة · Essential Surahs",
      badge: "Branch 3",
      color: "#7c5cbf",
      question: "Which specific chapters should I read first to actually experience the Qur'an?",
      summary:
        "Because the Qur'an has 114 chapters and isn't chronological, many newcomers get stuck trying to read straight through from page 1. A much better approach is to explore 6 landmark Surahs that act as windows into every major dimension of the book: prayer, law, storytelling, parables, interfaith bridges, and pure theology.",
      keyTakeaway:
        "Reading these 6 landmark chapters gives you a panoramic tour of the entire Qur'an's style and message.",
      references: ["Surah 1", "Surah 2", "Surah 12", "Surah 18", "Surah 19", "Surah 112"],
      children: [
        {
          id: "surah-1",
          title: "Surah 1: Al-Fatihah",
          subtitle: "The Opening (7 Verses)",
          arabic: "الفاتحة · Al-Fatihah",
          badge: "Essential",
          color: "#7c5cbf",
          question: "Why is this tiny 7-verse chapter called 'The Mother of the Book'?",
          summary:
            "Al-Fatihah sits at the very front of the Qur'an as a doorway. Unlike the rest of the book (which speaks from God to humanity), Al-Fatihah is a prayer spoken from humanity back to God—asking for guidance along 'the straight path.' Practicing Muslims recite it at least 17 times a day during their five daily prayers.",
          keyTakeaway:
            "It compresses the entire Qur'an into 7 lines: gratitude, God's mercy, accountability, devotion, and asking for guidance.",
          references: ["Surah 1:1–7", "Al-Rahman & Al-Rahim (Mercy)", "Sirat al-Mustaqim (Straight Path)"],
          children: [
            {
              id: "fatihah-praise",
              title: "Part 1: Praise & Mercy (Verses 1–4)",
              subtitle: "Starting with Gratitude",
              arabic: "الحمد لله · Al-Hamdulillah",
              badge: "Verses 1–4",
              color: "#7c5cbf",
              question: "How does Al-Fatihah frame the relationship between humans and God?",
              summary:
                "It opens not with fear or demands, but with gratitude ('All praise belongs to God, Lord of all worlds'), then immediately highlights Mercy ('The Most Compassionate, the Most Merciful') before mentioning Justice ('Master of the Day of Judgment'). Mercy always frames justice.",
              keyTakeaway:
                "Gratitude and Mercy come before Judgment.",
              references: ["Surah 1:1–4", "Rabb al-'Alamin (Lord of all worlds)"]
            },
            {
              id: "fatihah-path",
              title: "Part 2: The Covenant & Straight Path (Verses 5–7)",
              subtitle: "'You Alone We Worship... Guide Us'",
              arabic: "الصراط المستقيم · Sirat al-Mustaqim",
              badge: "Verses 5–7",
              color: "#7c5cbf",
              question: "Notice the pronoun shift: why does it say 'Guide US' instead of 'Guide ME'?",
              summary:
                "Verse 5 is the turning point: 'You alone we worship, and You alone we ask for help.' Notice the plural 'we' and 'us'—even when praying completely alone in a room, a Muslim prays in the plural, standing in solidarity with all of humanity seeking the straight path.",
              keyTakeaway:
                "In Islam, spiritual guidance is never selfish; even solo prayer is spoken in 'we.'",
              references: ["Surah 1:5–7", "Communal solidarity in prayer"]
            }
          ]
        },
        {
          id: "surah-2",
          title: "Surah 2: Al-Baqarah",
          subtitle: "The Cow (286 Verses — The Longest)",
          arabic: "البقرة · Al-Baqarah",
          badge: "Foundation",
          color: "#7c5cbf",
          question: "What makes Surah 2 a 'miniature version' of the entire Qur'an?",
          summary:
            "Named after a brief parable about the Israelites hesitating to follow Moses's command to sacrifice a cow, Surah 2 is the Qur'an's longest chapter. It opens by describing three types of people (sincere seekers, open deniers, and hypocrites), tells the creation of Adam, speaks extensively to the Children of Israel, establishes fasting and charity, and contains the famous 'Verse of the Throne.'",
          keyTakeaway:
            "Surah 2 is the grand overview: theology, Abrahamic history, ethics, and community law woven into a ring structure.",
          references: ["Surah 2:30 (Adam as Steward)", "Surah 2:255 (Ayat al-Kursi)", "Surah 2:256 ('No compulsion in religion')"],
          children: [
            {
              id: "ayat-al-kursi",
              title: "Ayat al-Kursi (2:255)",
              subtitle: "The Verse of the Throne",
              arabic: "آية الكرسي · Verse 2:255",
              badge: "Famous Verse",
              color: "#7c5cbf",
              question: "Why is this single verse considered the greatest verse in the Qur'an?",
              summary:
                "Positioned near the climax of Surah 2, Ayat al-Kursi is a soaring one-verse portrait of God: eternally alive, sustaining all of creation without ever growing drowsy or tired, knowing what lies before and behind every creature, and encompassing the heavens and earth effortlessly.",
              keyTakeaway:
                "It captures the Islamic vision of a God who is both infinitely transcendent and intimately aware of every moment.",
              references: ["Surah 2:255", "Calligraphy centerpiece in mosques"]
            },
            {
              id: "baqarah-ring",
              title: "Ring Composition of Surah 2",
              subtitle: "Hidden Literary Symmetry",
              arabic: "التناظر الحلقي · Ring Structure",
              badge: "Structure",
              color: "#7c5cbf",
              question: "Why does Surah 2 jump between stories and laws? Scholars found a hidden mirror!",
              summary:
                "Modern literary scholars (like Raymond Farrin) discovered that Surah 2's 286 verses form a giant symmetrical ring (A-B-C-D-E-D'-C'-B'-A'): its opening themes mirror its closing themes, and right at the exact mathematical center (verse 143) sits the declaration that the community is a 'Middle Nation' (Ummatan Wasatan) balanced between extremes.",
              keyTakeaway:
                "What looks chaotic on a first read is actually built on ancient Semitic ring symmetry.",
              references: ["Surah 2:143 (The Middle Nation)", "Ring Composition in the Qur'an"]
            }
          ]
        },
        {
          id: "surah-12",
          title: "Surah 12: Yusuf (Joseph)",
          subtitle: "The Complete Story (111 Verses)",
          arabic: "يوسف · Yusuf",
          badge: "Narrative",
          color: "#7c5cbf",
          question: "Is there a chapter that tells one single story from beginning to end?",
          summary:
            "Yes! Unlike most Surahs, which weave together multiple themes, Surah 12 is devoted entirely to the life of Joseph (son of Jacob/Israel)—from his childhood dream and betrayal by his jealous brothers, to slavery and false accusation in Egypt, to interpreting Pharaoh's dreams and forgiving his family. The Qur'an calls it 'the best of stories.'",
          keyTakeaway:
            "Reading Surah 12 alongside Genesis 37–50 is one of the most fascinating ways to compare Biblical and Qur'anic storytelling.",
          references: ["Surah 12:1–111", "Jacob (Ya'qub) & 'Beautiful Patience'", "Comparison with Genesis 37–50"],
          children: [
            {
              id: "yusuf-shirts",
              title: "The Motif of the Three Shirts",
              subtitle: "A Masterclass in Storytelling",
              arabic: "القمصان الثلاثة · Three Shirts",
              badge: "Literary Detail",
              color: "#7c5cbf",
              question: "How does Surah 12 use a single object—a shirt—to tie Joseph's whole life together?",
              summary:
                "Three shirts mark the three turning points of Joseph's life: (1) the shirt stained with fake blood his brothers use to lie to Jacob; (2) the shirt torn from behind in Egypt that proves his innocence against false accusation; and (3) the shirt Joseph sends home years later whose scent miraculously restores his grieving father Jacob's eyesight.",
              keyTakeaway:
                "Every single detail in Surah 12 echoes back—turning betrayal into healing.",
              references: ["Surah 12:18 (Fake blood)", "Surah 12:25–28 (Torn from behind)", "Surah 12:93–96 (Restoring sight)"]
            },
            {
              id: "yusuf-forgiveness",
              title: "Jacob's 'Beautiful Patience' & Forgiveness",
              subtitle: "No Blame Upon You Today",
              arabic: "صبر جميل · Sabrun Jamil",
              badge: "Theme",
              color: "#7c5cbf",
              question: "How does Joseph respond when his brothers finally stand helpless before him?",
              summary:
                "After decades of slavery and prison caused by his brothers, Joseph becomes treasurer of Egypt. When they arrive starving and recognize him in terror, he doesn't seek revenge—he says, 'No blame will there be upon you today. May God forgive you.' Years later, Muhammad quoted those exact words when he peacefully entered Mecca and pardoned his former persecutors.",
              keyTakeaway:
                "Joseph's forgiveness became Muhammad's direct real-life template for mercy in victory.",
              references: ["Surah 12:92", "Surah 12:86 (Jacob's grief)", "Conquest of Mecca (630 CE)"]
            }
          ]
        },
        {
          id: "surah-18",
          title: "Surah 18: Al-Kahf (The Cave)",
          subtitle: "Four Parables of Life's Trials",
          arabic: "الكهف · Al-Kahf",
          badge: "Parables",
          color: "#7c5cbf",
          question: "Why do many Muslims read Surah 18 every single Friday?",
          summary:
            "Surah 18 is structured around four unforgettable stories, each testing a different human temptation: Faith, Wealth, Knowledge, and Power. Dive inside to explore all four parables!",
          keyTakeaway:
            "It's a timeless meditation on humility—reminding us that faith, wealth, knowledge, and power are all temporary tests.",
          references: ["Surah 18:9–26 (Sleepers)", "Surah 18:32–44 (Two Gardens)", "Surah 18:60–82 (Moses & Al-Khidr)", "Surah 18:83–98 (Dhul-Qarnayn)"],
          children: [
            {
              id: "kahf-sleepers",
              title: "1. The Sleepers of the Cave (Faith)",
              subtitle: "Waking Up 300 Years Later",
              arabic: "أصحاب الكهف · Trial of Faith",
              badge: "Parable 1",
              color: "#7c5cbf",
              question: "What happens when young believers flee persecution into a mountain cave?",
              summary:
                "A group of youths and their loyal dog flee an oppressive ruler into a cave to preserve their conscience. God puts them into a miraculous sleep for 309 years. When they wake up thinking only a day has passed, their ancient silver coins reveal how completely empires fade while integrity endures.",
              keyTakeaway:
                "Standing by your principles outlasts every empire.",
              references: ["Surah 18:9–26", "Seven Sleepers of Ephesus"]
            },
            {
              id: "kahf-gardens",
              title: "2. The Man with Two Gardens (Wealth)",
              subtitle: "The Illusion of Permanence",
              arabic: "صاحب الجنتين · Trial of Wealth",
              badge: "Parable 2",
              color: "#7c5cbf",
              question: "How does wealth quietly corrupt the heart in the second parable?",
              summary:
                "A man blessed with two lush grape-and-palm gardens boasts to his humble neighbor, 'I don't think this will ever perish!' Overnight, a storm flattens his orchards, leaving him wringing his hands—a sharp reminder that abundance is a loan, not a guarantee.",
              keyTakeaway:
                "Gratitude protects wealth; arrogance blinds you to how fragile it is.",
              references: ["Surah 18:32–44", "Masha'Allah ('What God wills')"]
            },
            {
              id: "kahf-khidr",
              title: "3. Moses & Al-Khidr (Knowledge)",
              subtitle: "When You Don't See the Whole Picture",
              arabic: "موسى والخضر · Trial of Knowledge",
              badge: "Parable 3",
              color: "#7c5cbf",
              question: "Why does even the great Prophet Moses struggle to understand a mysterious sage?",
              summary:
                "Moses travels to meet a mysterious wise servant (traditionally called Al-Khidr, 'The Green One') who does three shocking things—scuttling a poor fisherman's boat, stopping a future tragedy, and rebuilding a wall for orphans in an inhospitable town. Each act looks wrong on the surface until the hidden wisdom behind it is revealed (e.g., damaging the boat saved it from a tyrant seizing every intact ship).",
              keyTakeaway:
                "Human knowledge is tiny compared to the hidden mercy weaving through events we don't yet understand.",
              references: ["Surah 18:60–82", "Al-Khidr in Islamic mysticism"]
            },
            {
              id: "kahf-dhulqarnayn",
              title: "4. Dhul-Qarnayn (Power)",
              subtitle: "The Humble Ruler",
              arabic: "ذو القرنين · Trial of Power",
              badge: "Parable 4",
              color: "#7c5cbf",
              question: "What does righteous leadership look like when you have total power?",
              summary:
                "Dhul-Qarnayn ('The Two-Horned One') travels across the world with immense resources, yet refuses tribute and uses his strength to build an iron barrier protecting a vulnerable people from marauders (Gog and Magog)—crediting his success entirely to God's mercy rather than his own genius.",
              keyTakeaway:
                "True power serves and protects the vulnerable without demanding praise.",
              references: ["Surah 18:83–98", "Gog and Magog (Ya'juj & Ma'juj)"]
            }
          ]
        },
        {
          id: "surah-19",
          title: "Surah 19: Maryam (Mary)",
          subtitle: "Mercy & The Birth of Jesus",
          arabic: "مريم · Maryam",
          badge: "Interfaith",
          color: "#7c5cbf",
          question: "Why is there an entire chapter named after Mary, the mother of Jesus?",
          summary:
            "Mary (Maryam) is the only woman named directly in the Qur'an—and she is actually mentioned more times in the Qur'an than in the entire New Testament! Surah 19 tenderly narrates Zechariah praying for a son, the angel announcing Jesus to Mary, and Mary giving birth alone beneath a date palm where a miraculous stream flows to comfort her.",
          keyTakeaway:
            "Early Muslim refugees recited Surah 19 to the Christian King of Ethiopia, who wept and granted them sanctuary.",
          references: ["Surah 19:16–36", "Migration to Abyssinia (Ethiopia)", "Surah 3:42"]
        },
        {
          id: "surah-112",
          title: "Surah 112: Al-Ikhlas",
          subtitle: "Pure Monotheism in 4 Verses",
          arabic: "الإخلاص · Sincerity",
          badge: "Core Creed",
          color: "#7c5cbf",
          question: "How can just 4 short verses be called 'one-third of the Qur'an'?",
          summary:
            "Revealed when skeptics asked Muhammad to 'describe the lineage of your Lord,' Surah 112 gives the purest, starkest definition of God in Islam: 'Say: He is God, the One; God, the Eternal Refuge; He neither begets nor is born; Nor is there to Him any equivalent.' It strips away every human projection from the Divine.",
          keyTakeaway:
            "If you want the theology of Islam distilled into 15 Arabic words, Surah 112 is it.",
          references: ["Surah 112:1–4", "Al-Samad (The Eternal Refuge)", "Tawhid (Divine Oneness)"]
        }
      ]
    },

    // =========================================================================
    // BRANCH 4: CORE CONCEPTS & WORLDVIEW
    // =========================================================================
    {
      id: "core-concepts",
      title: "Core Concepts & Worldview",
      subtitle: "The Pillars of Belief (Iman)",
      arabic: "العقيدة · Theology & Meaning",
      badge: "Branch 4",
      color: "#0284c7",
      question: "What are the big philosophical and spiritual ideas that hold everything together?",
      summary:
        "Beneath the stories and chapters lies a tight, interconnected worldview built on six articles of faith: One God, Angels, Revealed Books, Prophets, the Day of Judgment, and Divine Wisdom. Every ethical command in the Qur'an flows directly out of these core concepts.",
      keyTakeaway:
        "In Islam, theology isn't abstract trivia—how you picture God and human purpose directly shapes how you treat your neighbor.",
      references: ["Tawhid", "Prophethood", "The Unseen & Afterlife", "Taqwa (Mindfulness)"],
      children: [
        {
          id: "tawhid",
          title: "Tawhid (Oneness of God)",
          subtitle: "The Center of Gravity",
          arabic: "التوحيد · Tawhid",
          badge: "Core Idea",
          color: "#0284c7",
          question: "What does 'Oneness of God' actually mean beyond just counting to one?",
          summary:
            "Tawhid doesn't merely mean 'there is 1 god instead of 360.' It means God is utterly unique—beyond gender, physical body, or tribal ownership—and that nothing else (not money, ego, nation, or a saint) deserves ultimate worship. Its opposite is Shirk (associating partners with God), which the Qur'an treats as the deepest fracture of human freedom.",
          keyTakeaway:
            "Tawhid is both theological and liberating: if you bow only to the Infinite, you are enslaved to no earthly power.",
          references: ["Surah 112", "Surah 42:11 ('Nothing is like unto Him')", "Shirk (Idolatry)"],
          children: [
            {
              id: "99-names",
              title: "The 99 Names of God",
              subtitle: "Attributes of Beauty & Majesty",
              arabic: "أسماء الله الحسنى · Asma ul-Husna",
              badge: "Deep Dive",
              color: "#0284c7",
              question: "If God cannot be pictured, how do Muslims understand God's character?",
              summary:
                "Since Islamic art avoids depicting God in physical form, the Qur'an paints God's portrait through 99 'Beautiful Names'—paired attributes of Majesty (Jalal) and Beauty (Jamal). Almost every chapter begins with the two names of Mercy: Al-Rahman and Al-Rahim.",
              keyTakeaway:
                "Mercy (Rahmah)—derived from the Arabic word for a mother's womb—is the #1 most repeated attribute of God in the Qur'an.",
              references: ["Surah 59:22–24", "Al-Rahman (All-Merciful)", "Al-Wadud (The Loving)", "Al-Adl (The Just)"],
              children: [
                {
                  id: "rahman-vs-rahim",
                  title: "Al-Rahman vs. Al-Rahim",
                  subtitle: "Universal Mercy vs. Intimate Mercy",
                  arabic: "الرحمن والرحيم · Two Shades of Mercy",
                  badge: "Arabic Root",
                  color: "#0284c7",
                  question: "Why does the Qur'an use TWO different words for 'Merciful' back-to-back?",
                  summary:
                    "Both come from the Arabic root R-H-M (womb—unconditional nurturing love). Scholars explain that 'Al-Rahman' describes God's vast, immediate, universal mercy pouring over EVERY creature—believer or unbeliever, bird or tree (sunlight, oxygen, rain). 'Al-Rahim' describes God's special, enduring, personal mercy toward those who consciously seek goodness.",
                  keyTakeaway:
                    "One word captures mercy as an ocean for all creation; the other captures mercy as an intimate, lasting bond.",
                  references: ["Root: R-H-M (Rahim = Womb)", "Surah 7:156 ('My mercy encompasses all things')"]
                },
                {
                  id: "jamal-jalal",
                  title: "Jamal (Beauty) & Jalal (Majesty)",
                  subtitle: "The Balance of Hope and Awe",
                  arabic: "الجمال والجلال · Paired Attributes",
                  badge: "Theology",
                  color: "#0284c7",
                  question: "How do the 99 Names balance love with accountability?",
                  summary:
                    "Classical thinkers noticed the 99 Names come in balancing pairs: The Forgiver (Al-Ghaffar) & The Just (Al-Adl); The Gentle (Al-Latif) & The Mighty (Al-Aziz); The Expander (Al-Basit) & The Restrainer (Al-Qabid). Together they prevent two extremes: despairing of God's forgiveness, or taking morality lightly.",
                  keyTakeaway:
                    "Islamic spirituality flies on two wings: hope in God's Beauty and awe of God's Majesty.",
                  references: ["Al-Wadud (The Loving)", "Al-Hakim (The Wise)", "Al-Salam (The Source of Peace)"]
                }
              ]
            },
            {
              id: "hidden-shirk",
              title: "Hidden Idolatry (Ego & Desires)",
              subtitle: "Modern Forms of Shirk",
              arabic: "الشرك الخفي · Hidden Shirk",
              badge: "Psychology",
              color: "#0284c7",
              question: "Does idolatry only mean bowing to stone statues?",
              summary:
                "No! The Qur'an famously asks: 'Have you seen the one who takes his own ego/desire as his god?' (25:43). Islamic spirituality calls showing off for applause ('Riya') or obsessing over status, wealth, or tribe 'hidden idolatry'—because anything that dominates your heart becomes your functional god.",
              keyTakeaway:
                "Tawhid is an ongoing psychological detox from chasing applause, status, and ego.",
              references: ["Surah 25:43 (Ego as a god)", "Riya (Showing off)", "Ikhlas (Sincerity)"]
            }
          ]
        },
        {
          id: "unseen-afterlife",
          title: "The Unseen & The Afterlife",
          subtitle: "Angels, Jinn & Accountability",
          arabic: "الغيب والآخرة · Al-Ghayb & Akhirah",
          badge: "Cosmology",
          color: "#0284c7",
          question: "What does the Qur'an say exists beyond the physical world and after death?",
          summary:
            "The Qur'an describes reality as having two layers: the visible world and 'Al-Ghayb' (The Unseen), which includes Angels (beings of light who carry out God's will) and Jinn (beings made of smokeless fire who, like humans, have free will). Life on Earth is portrayed as a brief moral exam leading to the Day of Judgment, where every atom of good or harm is weighed with total justice.",
          keyTakeaway:
            "Believing in the Afterlife gives immense weight to small, unseen acts of kindness and justice in this world.",
          references: ["Surah 99 (The Earthquake)", "Jannah (Garden/Paradise)", "Jahannam (Hell)", "Mala'ikah & Jinn"],
          children: [
            {
              id: "jinn-iblis",
              title: "Who Are the Jinn & Iblis (Satan)?",
              subtitle: "A Key Difference from Christian Lore",
              arabic: "الجن وإبليس · Jinn & Iblis",
              badge: "Deep Dive",
              color: "#0284c7",
              question: "In Islam, is Satan a fallen angel?",
              summary:
                "Actually, no! In the Qur'an, angels do not have the capacity to disobey God. Iblis (Satan) was one of the Jinn—a parallel unseen creation with free will, made of 'smokeless fire' (where 'genie' in English comes from!). When God created Adam from clay and asked the assembly to bow in honor, Iblis refused out of pride: 'I am better than him—You created me from fire and him from clay.'",
              keyTakeaway:
                "In the Qur'an, the root of evil isn't a cosmic rival god—it is arrogance and elitism ('I am better than him').",
              references: ["Surah 7:11–18", "Surah 18:50 ('He was of the Jinn')", "Surah 72 (Al-Jinn)"],
              children: [
                {
                  id: "iblis-pride-vs-adam",
                  title: "Adam's Repentance vs. Iblis's Pride",
                  subtitle: "Two Ways of Failing",
                  arabic: "توبة آدم وكبر إبليس · Humility vs. Ego",
                  badge: "Psychology",
                  color: "#0284c7",
                  question: "Both Adam and Iblis disobeyed God—so why was Adam forgiven while Iblis was cast out?",
                  summary:
                    "This contrast is one of the deepest lessons in the Qur'an. When Adam and Eve slipped, they immediately owned their mistake: 'Our Lord, we have wronged ourselves!' (7:23). When Iblis disobeyed, he blamed God ('Because You misled me!'), rationalized his superiority, and refused to apologize. In Islam, stumbling doesn't ruin you—arrogance does.",
                  keyTakeaway:
                    "The Qur'an distinguishes a mistake followed by humility from rebellion fueled by pride.",
                  references: ["Surah 7:16 (Iblis blames God)", "Surah 7:23 (Adam's prayer of repentance)"],
                  children: [
                    {
                      id: "waswasah-whisper",
                      title: "Waswasah (How Satan Tempts)",
                      subtitle: "Whispering Without Force",
                      arabic: "الوسوسة · The Whisper",
                      badge: "Core Essence",
                      color: "#0284c7",
                      question: "Does Satan have the power to force humans to do evil?",
                      summary:
                        "No! The Qur'an makes clear that Satan has ZERO authority to coerce anyone—his only tool is 'Waswasah' (subtle whispering, decorating bad choices to look attractive). On the Day of Judgment, Satan himself tells his followers: 'I had no power over you—I only invited you, and you answered me. So do not blame me; blame yourselves!' (14:22).",
                      keyTakeaway:
                        "Humans retain full moral agency; temptation is only a whisper unless you choose to open the door.",
                      references: ["Surah 14:22 (Satan's speech)", "Surah 114 (An-Nas — Seeking refuge from the whisperer)"]
                    }
                  ]
                },
                {
                  id: "jinn-types",
                  title: "Good vs. Rebellious Jinn",
                  subtitle: "An Entire Parallel World with Free Will",
                  arabic: "سورة الجن · Surah Al-Jinn",
                  badge: "Cosmology",
                  color: "#0284c7",
                  question: "Are all Jinn evil like demons?",
                  summary:
                    "Not at all! Just like humans, Jinn have families, cultures, beliefs, and free will—some are righteous, some are mischievous, and some are rebellious ('Shayatin'). Surah 72 ('The Jinn') even narrates a group of Jinn who overheard Muhammad reciting the Qur'an at night, were moved to awe, and went back to preach monotheism to their own people!",
                  keyTakeaway:
                    "Jinn aren't 'demons'—they are an unseen sentient species with their own moral choices.",
                  references: ["Surah 72:1–15 (Surah Al-Jinn)", "Surah 27:39 (Solomon & the Jinn)", "Surah 55:33"]
                }
              ]
            },
            {
              id: "angels-malaikah",
              title: "Angels (Mala'ikah)",
              subtitle: "Beings of Light & Cosmic Roles",
              arabic: "الملائكة · Al-Mala'ikah",
              badge: "Deep Dive",
              color: "#0284c7",
              question: "What do angels actually do in Islamic cosmology?",
              summary:
                "Created from light ('Nur'), angels have no ego or rebellious impulse and carry out the machinery of the universe: Jibril (Gabriel) delivers revelation, Mika'il (Michael) oversees rain and sustenance, Israfil will blow the trumpet at the end of time, and two recording angels ('Kiraman Katibin') sit by every human—recording every good deed tenfold and waiting before writing a bad deed in case you repent.",
              keyTakeaway:
                "Even the angels recording human actions are weighted heavily toward mercy.",
              references: ["Jibril (Gabriel)", "Kiraman Katibin (Surah 82:10–12)", "Surah 35:1"]
            },
            {
              id: "day-of-judgment",
              title: "Day of Judgment & The Scales",
              subtitle: "Ultimate Cosmic Justice",
              arabic: "يوم القيامة · Yawm al-Qiyamah",
              badge: "Afterlife",
              color: "#0284c7",
              question: "What happens on the Day of Judgment in the Qur'an?",
              summary:
                "Called 'The Day of Rising' (Qiyamah), it is portrayed with vivid cinematic urgency: the heavens fold like a scroll, mountains turn to drifting wool, and every human receives their 'Book of Deeds.' An atom's weight of unnoticed kindness is seen, and an atom's weight of cruelty is accounted for—answering the timeless human ache for justice when tyrants escape punishment in this life.",
              keyTakeaway:
                "The Day of Judgment guarantees that no quiet act of kindness is wasted and no injustice goes unanswered forever.",
              references: ["Surah 99:7–8 (Atom's weight)", "Surah 81 (At-Takwir)", "Mizan (The Balance/Scale)"]
            }
          ]
        },
        {
          id: "human-purpose",
          title: "Human Purpose & Ethics",
          subtitle: "Stewardship, Free Will & Taqwa",
          arabic: "الخلافة والتقوى · Khalifah & Taqwa",
          badge: "Ethics",
          color: "#0284c7",
          question: "According to the Qur'an, why do humans exist and what makes a 'good' life?",
          summary:
            "Humans are called 'Khalifah'—stewards or caretakers of the Earth. Unlike the Christian doctrine of Original Sin, the Qur'an teaches that Adam and Eve were both tempted, both repented, and were completely forgiven—so every child is born pure ('Fitrah'). The goal of life is 'Taqwa': a vivid, watchful awareness of God that steers you toward mercy, honesty, and protecting the vulnerable.",
          keyTakeaway:
            "No inherited guilt: every human starts with a clean slate (Fitrah) and is judged solely by their own choices and intentions.",
          references: ["Surah 2:30 (Khalifah)", "Surah 30:30 (Fitrah)", "Surah 49:13 (Human Diversity)"],
          children: [
            {
              id: "fitrah-clean-slate",
              title: "Fitrah (Innate Goodness)",
              subtitle: "Why Islam Has No Original Sin",
              arabic: "الفطرة · Al-Fitrah",
              badge: "Human Nature",
              color: "#0284c7",
              question: "Are humans born sinful or born good in Islam?",
              summary:
                "Every human is born on 'Fitrah'—an innate compass oriented toward truth, beauty, compassion, and recognizing a Creator. The Qur'an states explicitly: 'No soul shall bear the burden of another' (6:164). You don't inherit Adam's mistake; life is about keeping your inner compass clear rather than erasing an inherited stain.",
              keyTakeaway:
                "Human nature is fundamentally good and capable of growth, not broken from birth.",
              references: ["Surah 30:30", "Surah 6:164 (No inherited guilt)", "Surah 95:4 ('Best of stature')"]
            },
            {
              id: "ihsan-excellence",
              title: "Ihsan (Spiritual Excellence)",
              subtitle: "Doing Good as If You See God",
              arabic: "الإحسان · Ihsan",
              badge: "Highest Ideal",
              color: "#0284c7",
              question: "What is the highest level of character in Islam?",
              summary:
                "Beyond outward practice (Islam) and inner belief (Iman) sits the summit: 'Ihsan'—doing everything with beauty, integrity, and excellence, 'as if you see God, and even though you do not see Him, He sees you.' It turns ordinary acts—being kind to animals, crafting honest work, smiling at a stranger—into sacred worship.",
              keyTakeaway:
                "Ihsan means excellence and beauty in how you treat every creature, even when nobody is watching.",
              references: ["Hadith of Gabriel (Islam, Iman, Ihsan)", "Surah 55:60 ('Is the reward of excellence anything but excellence?')"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BRANCH 5: DAILY PRACTICE, LAW & SOCIETY
    // =========================================================================
    {
      id: "practice",
      title: "Practice, Law & Society",
      subtitle: "Living the Book Day-to-Day",
      arabic: "العمل والشريعة · Practice & Sharia",
      badge: "Branch 5",
      color: "#c84b7a",
      question: "How do the Qur'an's ideas turn into daily habits, laws, and ethics?",
      summary:
        "Islam is intensely practical. Belief ('Iman') is always paired in the Qur'an with righteous action ('Amal Salih'). From the rhythm of five daily prayers and annual charity to complex legal traditions and rules of coexistence, this branch shows how scripture becomes lived life.",
      keyTakeaway:
        "The Qur'an treats spiritual devotion and social justice—like feeding the poor and keeping promises—as inseparable.",
      references: ["Five Pillars", "Sharia & Fiqh", "Jihad Explained", "People of the Book"],
      children: [
        {
          id: "five-pillars",
          title: "The Five Pillars of Islam",
          subtitle: "The Core Rhythm of Practice",
          arabic: "أركان الإسلام · Arkan al-Islam",
          badge: "Foundation",
          color: "#c84b7a",
          question: "What are the five essential practices every Muslim builds life around?",
          summary:
            "The Five Pillars are the structural anchors of Islamic life: Shahada (faith), Salah (prayer), Zakat (charity), Sawm (fasting), and Hajj (pilgrimage). Dive inside to see how each pillar works and what it trains in the human soul!",
          keyTakeaway:
            "Together, the Five Pillars train the mind (creed), body (prayer & fasting), wallet (charity), and global community (pilgrimage).",
          references: ["Shahada", "Salah (5x daily)", "Zakat (2.5%)", "Sawm (Ramadan)", "Hajj (Mecca)"],
          children: [
            {
              id: "pillar-salah",
              title: "Salah (5 Daily Prayers)",
              subtitle: "Pausing the Rush of the Day",
              arabic: "الصلاة · Salah",
              badge: "Pillar 2",
              color: "#c84b7a",
              question: "Why pray 5 specific times a day—and what do the physical movements mean?",
              summary:
                "Anchored to the sun's arc (dawn, noon, afternoon, sunset, night), Salah interrupts work and distraction five times a day with 5 minutes of mindfulness. Before praying, Muslims wash face, hands, and feet ('Wudu') as a mental reset; during prayer, standing, bowing, and placing the forehead on the ground ('Sujud') express total humility.",
              keyTakeaway:
                "Salah weaves mindfulness directly into the clock of everyday life instead of reserving faith only for weekends.",
              references: ["Fajr, Dhuhr, Asr, Maghrib, Isha", "Wudu (Ablution)", "Sujud (Prostration)"]
            },
            {
              id: "pillar-zakat",
              title: "Zakat (Purifying Charity)",
              subtitle: "The Poor's Right in Wealth",
              arabic: "الزكاة · Zakat (2.5%)",
              badge: "Pillar 3",
              color: "#c84b7a",
              question: "Why does the word 'Zakat' literally mean 'purification' and 'growth'?",
              summary:
                "Every year, Muslims with savings above a minimum threshold give 2.5% of their surplus wealth directly to the poor, debtors, and those in need. The Qur'an calls it 'a recognized right' of the poor—not optional generosity—purifying the giver's heart from greed while circulating wealth back through society.",
              keyTakeaway:
                "In Islam, charity isn't just a nice bonus—it is a built-in economic duty to keep wealth from stagnating.",
              references: ["Surah 9:60 (8 categories of recipients)", "Sadaqah (Voluntary charity)", "Surah 70:24–25"]
            },
            {
              id: "pillar-sawm",
              title: "Sawm (Ramadan Fasting)",
              subtitle: "Empathy, Discipline & Night of Power",
              arabic: "الصوم · Sawm",
              badge: "Pillar 4",
              color: "#c84b7a",
              question: "Why fast from food and water from dawn to sunset for a whole month?",
              summary:
                "During the lunar month of Ramadan (when the Qur'an was first revealed), healthy adults abstain from food, drink, and harsh speech from dawn to sunset. Far more than a physical diet, fasting builds willpower over impulses, deepens empathy for the hungry, and culminates in the last 10 nights seeking 'Laylat al-Qadr' (the Night of Power, 'better than a thousand months').",
              keyTakeaway:
                "Fasting proves you are the master of your appetites—not their slave.",
              references: ["Surah 2:183–185", "Surah 97 (Laylat al-Qadr)", "Eid al-Fitr celebration"]
            },
            {
              id: "pillar-hajj",
              title: "Hajj (Pilgrimage to Mecca)",
              subtitle: "Radical Equality in White Cloth",
              arabic: "الحج · Hajj",
              badge: "Pillar 5",
              color: "#c84b7a",
              question: "What actually happens during the Hajj pilgrimage?",
              summary:
                "Once in a lifetime (if physically and financially able), millions from every race and nation gather in Mecca. Men wear two unstitched white cloths ('Ihram')—stripping away every badge of wealth, rank, or nationality so kings and laborers stand side by side, circling the Kaaba ('Tawaf') and re-enacting Abraham and Hajar's story.",
              keyTakeaway:
                "Malcolm X famously wrote that witnessing Hajj's radical racial equality transformed his entire worldview.",
              references: ["Ihram (White garments)", "Tawaf (Circling the Kaaba)", "Day of Arafah"]
            }
          ]
        },
        {
          id: "sharia-fiqh",
          title: "Sharia vs. Fiqh",
          subtitle: "Divine Path vs. Human Law",
          arabic: "الشريعة والفقه · Sharia & Fiqh",
          badge: "Clarifier",
          color: "#c84b7a",
          question: "What does 'Sharia' actually mean, and why do Muslims disagree on laws?",
          summary:
            "In Arabic, 'Sharia' literally means 'the well-trodden path to a watering hole'—representing God's ideal moral and spiritual way of life (mostly covering prayer, charity, diet, and honesty). 'Fiqh' means 'human understanding'—the scholarly legal codes jurists derive from the Qur'an and Hadith. Because human interpretation varies, multiple major schools of law (Sunni and Shia) coexist.",
          keyTakeaway:
            "Sharia is the moral ideal; Fiqh is fallible human legal interpretation—which is why Islamic law has always had diverse schools of thought.",
          references: ["Maqasid al-Sharia (5 Higher Objectives)", "Sunni Schools (Hanafi, Maliki, Shafi'i, Hanbali)", "Shia (Ja'fari) School"],
          children: [
            {
              id: "maqasid-sharia",
              title: "Maqasid (The 5 Higher Goals of Law)",
              subtitle: "Why Islamic Law Exists",
              arabic: "مقاصد الشريعة · Higher Objectives",
              badge: "Philosophy",
              color: "#c84b7a",
              question: "What overarching goals is Islamic law supposed to protect?",
              summary:
                "Classical jurists like Al-Ghazali and Al-Shatibi distilled all Islamic ethics into five universal protections ('Maqasid'): protecting (1) Life, (2) Intellect/Reason, (3) Faith/Conscience, (4) Family/Lineage, and (5) Property/Dignity. Any legal ruling that violates justice, mercy, or wisdom contradicts the very spirit of Sharia.",
              keyTakeaway:
                "At its core, Islamic jurisprudence asks: does this protect human life, mind, dignity, family, and fairness?",
              references: ["Al-Shatibi (14th-c. jurist)", "Ibn Qayyim on Justice & Mercy"]
            },
            {
              id: "sunni-shia",
              title: "Sunni & Shia Traditions",
              subtitle: "How the Two Main Branches Formed",
              arabic: "السنة والشيعة · Historical Split",
              badge: "History",
              color: "#c84b7a",
              question: "Do Sunni and Shia Muslims read the same Qur'an? What is the difference?",
              summary:
                "YES—both Sunnis (~85–90%) and Shias (~10–15%) read the exact same Arabic Qur'an, pray facing Mecca, and share the Five Pillars! The split began as a political leadership dispute right after Muhammad's death in 632 CE: Sunnis supported selecting the best qualified leader from the community (starting with Abu Bakr), while Shias believed leadership should stay within Muhammad's family lineage (starting with his cousin and son-in-law, Ali).",
              keyTakeaway:
                "The Sunni–Shia divide began over leadership succession after 632 CE, not over different Qur'ans.",
              references: ["Abu Bakr & Ali ibn Abi Talib", "Battle of Karbala (680 CE)", "Shared Qur'an"]
            }
          ]
        },
        {
          id: "jihad-coexistence",
          title: "Jihad & Interfaith Coexistence",
          subtitle: "Clearing Up Common Misconceptions",
          arabic: "الجهاد وأهل الكتاب · Struggle & Neighbors",
          badge: "Clarifier",
          color: "#c84b7a",
          question: "What does 'Jihad' actually mean, and how does the Qur'an view Jews and Christians?",
          summary:
            "The word 'Jihad' does NOT mean 'holy war'—it means 'striving' or 'inner struggle.' Its highest form is mastering one's own ego, anger, and greed; in a military context, the Qur'an permits defensive fighting with strict limits (never harming non-combatants or trees) and commands accepting peace whenever offered. Jews and Christians are honored with a special status: 'People of the Book' (Ahl al-Kitab).",
          keyTakeaway:
            "Just as 'Israel' means 'struggling with God,' 'Jihad' means 'striving in the path of God'—starting inside the human heart.",
          references: ["Surah 2:190 (Limits in conflict)", "Surah 8:61 (Incline to peace)", "Surah 5:48 (Religious pluralism)", "Surah 2:256 (No compulsion)"]
        }
      ]
    },

    // =========================================================================
    // BRANCH 6: BEYOND THE QUR'AN (COMPANION TEXTS)
    // =========================================================================
    {
      id: "companion-texts",
      title: "Beyond the Qur'an",
      subtitle: "Hadith, Tafsir & Biography",
      arabic: "الحديث والتفسير · The Ecosystem",
      badge: "Branch 6",
      color: "#e11d48",
      question: "If the Qur'an is the core scripture, what other texts do Muslims study alongside it?",
      summary:
        "If you try to learn how to perform the five daily prayers using ONLY the Qur'an, you won't find the step-by-step movements! The Qur'an gives the principles, while a rich ecosystem of companion literature—Hadith (Muhammad's sayings), Sirah (his biography), and Tafsir (verse-by-verse commentary)—provides the practical details and historical backdrop.",
      keyTakeaway:
        "Never confuse the Qur'an with Hadith: Muslims treat the Qur'an as the exact Word of God, and Hadith as historically verified reports of Muhammad's life.",
      references: ["Hadith & Sunnah", "Tafsir (Commentary)", "Sirah (Biography)"],
      children: [
        {
          id: "hadith-sunnah",
          title: "Hadith & Sunnah",
          subtitle: "The Prophet's Living Example",
          arabic: "الحديث والسنة · Hadith & Sunnah",
          badge: "Companion",
          color: "#e11d48",
          question: "What is the Hadith, and how did scholars tell real quotes from fake ones?",
          summary:
            "Sunnah means the lived example of Muhammad; Hadith are the written reports of what he said and did. Because thousands of fabricated quotes circulated centuries later, early Muslim historians invented a rigorous verification science called 'Isnad'—tracing the exact chain of narrators ('A heard from B who heard from C') and grading every report from 'Sahih' (authentic) down to 'Weak' or 'Fabricated.'",
          keyTakeaway:
            "Hadith science was one of history's earliest peer-review and source-citation systems.",
          references: ["Sahih al-Bukhari", "Sahih Muslim", "Isnad (Chain of Transmission)", "40 Hadith of An-Nawawi"],
          children: [
            {
              id: "hadith-grades",
              title: "How Hadith Are Graded (Isnad & Matn)",
              subtitle: "Sahih, Hasan, Da'if & Mawdu'",
              arabic: "علم الحديث · Verification Science",
              badge: "Methodology",
              color: "#e11d48",
              question: "How did Imam al-Bukhari filter 600,000 rumored quotes down to ~2,600 unique reports?",
              summary:
                "Scholars examined both the 'Isnad' (chain of human transmitters—checking whether two people actually lived in the same city and era, plus their reputation for honesty and memory) and the 'Matn' (whether the text contradicted the Qur'an or reason). Reports were graded as Sahih (Sound), Hasan (Good), Da'if (Weak), or Mawdu' (Fabricated).",
              keyTakeaway:
                "Imam al-Bukhari rejected over 99% of circulating reports to preserve only the most rigorously verified chains.",
              references: ["Ilm al-Rijal (Biographical dictionaries)", "Sahih al-Bukhari", "Kutub al-Sittah (Six Books)"]
            }
          ]
        },
        {
          id: "tafsir-sirah",
          title: "Tafsir & Sirah",
          subtitle: "Commentary & Historical Timeline",
          arabic: "التفسير والسيرة · Context & Story",
          badge: "Study Tools",
          color: "#e11d48",
          question: "What tools help a modern reader understand the hidden context behind a verse?",
          summary:
            "Because the Qur'an often alludes to events without narrating the full backstory, readers rely on two companions: Sirah (chronological biographies of Muhammad's 23-year mission) and Tafsir (scholarly commentary explaining the Arabic word roots, historical triggers, and spiritual meanings). Reading a good 'Study Qur'an' combines both right in the margins.",
          keyTakeaway:
            "If you want to investigate the Qur'an on your own, pairing a modern translation with a Sirah timeline and Tafsir notes makes everything click.",
          references: ["The Study Quran (ed. Seyyed Hossein Nasr)", "Tafsir Ibn Kathir", "Muhammad: His Life Based on the Earliest Sources (Martin Lings)"],
          children: [
            {
              id: "arabic-roots",
              title: "The 3-Letter Root Secret of Arabic",
              subtitle: "How One Root Connects Whole Ideas",
              arabic: "الجذور الثلاثية · 3-Letter Roots",
              badge: "Language Key",
              color: "#e11d48",
              question: "Why do scholars say Arabic words in the Qur'an work like interlocking crystals?",
              summary:
                "Almost every Arabic word grows out of a 3-consonant root that links seemingly separate concepts together! For example, the root S-L-M produces 'Salam' (Peace), 'Islam' (Finding peace through surrender to God), 'Muslim' (One who seeks peace/surrender), and 'Salim' (Whole/Sound heart). Knowing the 3-letter root reveals hidden poetic links across the entire Qur'an.",
              keyTakeaway:
                "Learning just 10 key 3-letter Arabic roots (like S-L-M, R-H-M, H-K-M) unlocks layers of meaning invisible in translation.",
              references: ["Root S-L-M (Peace / Islam)", "Root R-H-M (Womb / Mercy)", "Root Q-R-' (Read / Recite / Qur'an)"]
            },
            {
              id: "sufi-mystical-tafsir",
              title: "Mystical & Literary Tafsir (Sufism)",
              subtitle: "Reading the Inner Dimension",
              arabic: "التفسير الإشاري · Inner Meaning",
              badge: "Tradition",
              color: "#e11d48",
              question: "How do Sufi poets like Rumi read the Qur'an?",
              summary:
                "Alongside historical and legal commentary, Islamic mysticism (Tasawwuf / Sufism) reads the Qur'an as a map of the human heart—where 'Pharaoh' is your own stubborn ego, 'Moses' is your awakened conscience, and 'the Kaaba' is the heart purified for love. Rumi's famous poetry (the Masnavi) was called 'the Qur'an in Persian.'",
              keyTakeaway:
                "The Qur'an has been read for 1,400 years on multiple levels: historical, ethical, linguistic, and deeply mystical.",
              references: ["Rumi (Masnavi)", "Al-Ghazali", "Ibn Arabi", "Surah 50:16 ('Closer than your jugular vein')"]
            }
          ]
        }
      ]
    }
  ]
};

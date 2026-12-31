// The Qur'an Atlas — Scaffolded, Question-Driven Knowledge Tree
// Designed for deep, recursive exploration from big-picture structure down to specific chapters & concepts.

window.QURAN_ATLAS_DATA = {
  id: "root",
  title: "The Qur'an",
  subtitle: "The Sacred Scripture of Islam",
  arabic: "القرآن · Al-Qur'an (\"The Recitation\")",
  badge: "Start Here",
  color: "#d4af63",
  question: "What is the central book of Islam, and how do I begin exploring it?",
  summary:
    "The Qur'an is the foundational sacred scripture of Islam—comparable in centrality to the Bible in Christianity or the Torah in Judaism, though very different in structure. Rather than a chronological history written by multiple authors over centuries, Muslims view it as a single continuous revelation delivered orally to the Prophet Muhammad over 23 years (610–632 CE) in 7th-century Arabia. Click any orbiting branch below to zoom inside and follow the questions deeper.",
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
      color: "#e09f3e",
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
          color: "#e09f3e",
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
              color: "#e09f3e",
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
                  badge: "Concept",
                  color: "#e09f3e",
                  question: "Why does the Qur'an sound so different in Arabic than in translation?",
                  summary:
                    "In Arabic, the Qur'an uses cadences, internal rhymes, and sudden shifts in speaker ('I', 'We', 'He') that create a haunting acoustic texture. Translations capture the meaning, which is why Muslims often call an English Qur'an an 'interpretation of the meanings' rather than the Qur'an itself.",
                  keyTakeaway:
                    "Reading a translation is like reading the sheet music of a symphony without hearing the instruments.",
                  references: ["Surah 55 (Ar-Rahman refrain)", "Surah 81 (At-Takwir)", "I'jaz (Inimitability)"]
                }
              ]
            },
            {
              id: "hanifs",
              title: "The Hanifs",
              subtitle: "Seekers Before Islam",
              arabic: "الحنفاء · Al-Hunafa'",
              badge: "Deep Dive",
              color: "#e09f3e",
              question: "Were there people in Arabia who believed in One God before Islam?",
              summary:
                "Yes! Even before the Qur'an, a small group of spiritual seekers in Arabia—known as Hanifs—rejected the 360 idols of Mecca without formally joining Judaism or Christianity. They believed they were following the original, pure monotheism of Abraham (Ibrahim), who legend held had built the Kaaba centuries earlier. Muhammad himself spent retreats meditating in the mountains in this same spirit.",
              keyTakeaway:
                "Monotheism was already echoing in Arabia before 610 CE through Jews, Christians, and independent seekers called Hanifs.",
              references: ["Surah 3:67 (Abraham as a Hanif)", "Zayd ibn Amr", "Waraqah ibn Nawfal"]
            }
          ]
        },
        {
          id: "abrahamic-lineage",
          title: "The Abrahamic Lineage",
          subtitle: "How Islam Connects to the Bible",
          arabic: "الأنبياء · The Prophets",
          badge: "Roots",
          color: "#e09f3e",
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
              color: "#e09f3e",
              question: "Why is Abraham so central to Islam and the shrine in Mecca?",
              summary:
                "In Islamic tradition, Abraham (Ibrahim) is called 'Khalilullah' (the Friend of God). While the Hebrew Bible focuses on Abraham's son Isaac (ancestor of Jacob/Israel), the Qur'an also highlights his elder son Ishmael (Ismail). Together, Abraham and Ishmael are said to have raised the foundations of the Kaaba in Mecca as the first house dedicated purely to One God.",
              keyTakeaway:
                "Just as Jacob ('Israel') anchors the Israelite covenant, Abraham and Ishmael anchor the Arabian monotheistic memory.",
              references: ["Surah 2:125–129", "Surah 14 (Ibrahim)", "Surah 37:102–107 (The Sacrifice)"]
            },
            {
              id: "musa-quran",
              title: "Musa (Moses) in the Qur'an",
              subtitle: "The Most Mentioned Prophet",
              arabic: "موسى · Musa",
              badge: "Story",
              color: "#e09f3e",
              question: "Who is mentioned most often by name in the Qur'an? Surprise: Moses!",
              summary:
                "Moses (Musa) is mentioned by name 136 times in the Qur'an—more than any other human being, including Muhammad! His confrontation with Pharaoh, the burning bush, the liberation of the Israelites, and the struggle to keep a community faithful became the central mirror for Muhammad's own struggle against the powerful rulers of Mecca.",
              keyTakeaway:
                "Moses's story serves as the Qur'an's recurring blueprint for speaking truth to tyranny.",
              references: ["Surah 20 (Ta-Ha)", "Surah 28 (Al-Qasas)", "Surah 7:103–162"]
            },
            {
              id: "isa-quran",
              title: "Isa (Jesus) & Maryam (Mary)",
              subtitle: "Revered Prophet, Not Divine",
              arabic: "عيسى ومريم · Isa & Maryam",
              badge: "Story",
              color: "#e09f3e",
              question: "What does the Qur'an say about Jesus, and how is it different from Christianity?",
              summary:
                "The Qur'an deeply honors Jesus (Isa) as the Messiah (Al-Masih), born miraculously to the Virgin Mary (Maryam), performing miracles by God's permission, and bringing the Gospel (Injil). However, it firmly rejects the Trinity and the idea that Jesus is God or the literal Son of God—and teaches that he was not crucified, but was raised up by God.",
              keyTakeaway:
                "In Islam, Jesus is one of the greatest human prophets and the Messiah, while God remains strictly One without partners or offspring.",
              references: ["Surah 19 (Maryam)", "Surah 3:42–55", "Surah 4:157–158", "Surah 5:110–116"]
            }
          ]
        },
        {
          id: "first-revelation",
          title: "The First Revelation (610 CE)",
          subtitle: "Cave of Hira & 'Iqra!'",
          arabic: "غار حراء · Ghar Hira",
          badge: "Turning Point",
          color: "#e09f3e",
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
              color: "#e09f3e",
              question: "Why wasn't the Qur'an delivered all at once like stone tablets?",
              summary:
                "Instead of arriving as a finished manuscript on day one, the Qur'an unfolded piece by piece over 23 years (13 years in Mecca, 10 years in Medina) in direct response to real-life crises, questions from skeptics, grief, battles, and community dilemmas. The Qur'an itself explains this gradual unfolding was meant to 'strengthen the heart' and allow society to transform step by step.",
              keyTakeaway:
                "The Qur'an reads like a real-time conversation with a struggling, evolving community over two decades.",
              references: ["Surah 25:32", "Surah 17:106", "Asbab al-Nuzul (Occasions of Revelation)"]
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
      color: "#2dd4bf",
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
          color: "#2dd4bf",
          question: "What are the chapters and verses called, and why is it ordered longest-to-shortest?",
          summary:
            "Each chapter is a Surah (literally 'enclosure' or 'high wall'), ranging from 286 verses (Surah 2) down to just 3 verses (Surah 108). Each verse is an Ayah—which literally means 'Sign' or 'Miracle,' the same word used for stars, rain, and human consciousness. Placing the longest chapters first gives a sweeping overview of law and history, while the short, punchy chapters at the end build toward an intense spiritual crescendo.",
          keyTakeaway:
            "Every single verse is called an 'Ayah' (a Sign), inviting the reader to look for meaning both in the text and in the universe.",
          references: ["Surah 2 (286 verses — longest)", "Surah 108 (3 verses — shortest)", "Bismillah opening phrase"]
        },
        {
          id: "four-divisions",
          title: "The 4 Classical Divisions",
          subtitle: "Closest Equivalent to Biblical 'Sections'",
          arabic: "أقسام السور · Four Groups",
          badge: "Map",
          color: "#2dd4bf",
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
              color: "#2dd4bf",
              question: "What is covered in the massive opening chapters (Surahs 2–10)?",
              summary:
                "These 7–9 long chapters form the foundational manifesto of Islam. They lay out the relationship with Judaism and Christianity, social and family laws, charity, fasting, ethics of war and peace, and the full arc of human accountability. Surah 2 (The Cow) alone covers almost every theme in the entire Qur'an.",
              keyTakeaway:
                "Al-Tiwal is the 'constitution' band—dense, legal, historical, and deeply engaged with earlier scriptures.",
              references: ["Surah 2 (Al-Baqarah)", "Surah 3 (Ali 'Imran)", "Surah 4 (An-Nisa)", "Surah 5 (Al-Ma'idah)"]
            },
            {
              id: "div-miin",
              title: "2. Al-Mi'in (The Hundreds)",
              subtitle: "Surahs 11 to 35",
              arabic: "المئون · ~100 Verses Each",
              badge: "Section 2",
              color: "#2dd4bf",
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
              color: "#2dd4bf",
              question: "What is the focus of Surahs 36–49?",
              summary:
                "These medium-length chapters (often under 100 verses) dive into deep theology, spiritual psychology, and the inner etiquette of a believing community. They include Surah 36 (Ya-Sin, called 'the Heart of the Qur'an') and Surah 49 (Al-Hujurat), which gives famous ethical rules against backbiting, mocking others, and tribal prejudice.",
              keyTakeaway:
                "Al-Mathani shifts focus toward inner character, cosmic reflection, and community harmony.",
              references: ["Surah 36 (Ya-Sin)", "Surah 39 (Az-Zumar)", "Surah 49 (Al-Hujurat)"]
            },
            {
              id: "div-mufassal",
              title: "4. Al-Mufassal (The Short & Vivid)",
              subtitle: "Surahs 50 to 114",
              arabic: "المفصل · Short Poetic Surahs",
              badge: "Section 4",
              color: "#2dd4bf",
              question: "Why do beginners and children usually start at the BACK of the Qur'an?",
              summary:
                "The final 65 chapters are short, rhythmic, and breathtakingly poetic—many were among the earliest verses revealed in Mecca. They open with dramatic oaths by the dawn, the stars, the fig, and time itself, cutting straight to awe, mortality, gratitude, and the Day of Judgment. Because they are short, they are the chapters recited most often in daily prayer.",
              keyTakeaway:
                "Want an instant feel for the Qur'an's emotional power? Read the back third (Surahs 78–114) first!",
              references: ["Surah 55 (Ar-Rahman)", "Surah 81 (At-Takwir)", "Surah 93 (Ad-Duha)", "Surah 103 (Al-Asr)"]
            }
          ]
        },
        {
          id: "meccan-medinan",
          title: "Meccan vs. Medinan Chapters",
          subtitle: "The Two Historical Eras",
          arabic: "المكي والمدني · Two Phases",
          badge: "Timeline Key",
          color: "#2dd4bf",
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
              color: "#2dd4bf",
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
              color: "#2dd4bf",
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
          color: "#2dd4bf",
          question: "How was the Qur'an turned into a single book, and what is a 'Juz'?",
          summary:
            "Alongside the 114 chapters, the Qur'an is also sliced into 30 equal-length portions called Juz' (parts) so a reader can finish the entire book in 30 days—especially during Ramadan. Historically, after Muhammad's death in 632 CE, the first Caliph (Abu Bakr) collected all written fragments and cross-checked them with hundreds of memorizers; the third Caliph (Uthman) then distributed standardized copies across the empire.",
          keyTakeaway:
            "A 'Juz' is a pacing bookmark (1/30th of the book), while the Uthmanic Codex unified the written text within ~20 years of Muhammad's death.",
          references: ["30 Juz' (Ramadan reading)", "Birmingham Qur'an Manuscript", "Uthmanic Codex (~650 CE)"]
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
      color: "#a78bfa",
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
          color: "#a78bfa",
          question: "Why is this tiny 7-verse chapter called 'The Mother of the Book'?",
          summary:
            "Al-Fatihah sits at the very front of the Qur'an as a doorway. Unlike the rest of the book (which speaks from God to humanity), Al-Fatihah is a prayer spoken from humanity back to God—asking for guidance along 'the straight path.' Practicing Muslims recite it at least 17 times a day during their five daily prayers.",
          keyTakeaway:
            "It compresses the entire Qur'an into 7 lines: gratitude, God's mercy, accountability, devotion, and asking for guidance.",
          references: ["Surah 1:1–7", "Al-Rahman & Al-Rahim (Mercy)", "Sirat al-Mustaqim (Straight Path)"]
        },
        {
          id: "surah-2",
          title: "Surah 2: Al-Baqarah",
          subtitle: "The Cow (286 Verses — The Longest)",
          arabic: "البقرة · Al-Baqarah",
          badge: "Foundation",
          color: "#a78bfa",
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
              color: "#a78bfa",
              question: "Why is this single verse considered the greatest verse in the Qur'an?",
              summary:
                "Positioned near the climax of Surah 2, Ayat al-Kursi is a soaring one-verse portrait of God: eternally alive, sustaining all of creation without ever growing drowsy or tired, knowing what lies before and behind every creature, and encompassing the heavens and earth effortlessly.",
              keyTakeaway:
                "It captures the Islamic vision of a God who is both infinitely transcendent and intimately aware of every moment.",
              references: ["Surah 2:255", "Calligraphy centerpiece in mosques"]
            }
          ]
        },
        {
          id: "surah-12",
          title: "Surah 12: Yusuf (Joseph)",
          subtitle: "The Complete Story (111 Verses)",
          arabic: "يوسف · Yusuf",
          badge: "Narrative",
          color: "#a78bfa",
          question: "Is there a chapter that tells one single story from beginning to end?",
          summary:
            "Yes! Unlike most Surahs, which weave together multiple themes, Surah 12 is devoted entirely to the life of Joseph (son of Jacob/Israel)—from his childhood dream and betrayal by his jealous brothers, to slavery and false accusation in Egypt, to interpreting Pharaoh's dreams and forgiving his family. The Qur'an calls it 'the best of stories.'",
          keyTakeaway:
            "Reading Surah 12 alongside Genesis 37–50 is one of the most fascinating ways to compare Biblical and Qur'anic storytelling.",
          references: ["Surah 12:1–111", "Jacob (Ya'qub) & 'Beautiful Patience'", "Comparison with Genesis 37–50"]
        },
        {
          id: "surah-18",
          title: "Surah 18: Al-Kahf (The Cave)",
          subtitle: "Four Parables of Life's Trials",
          arabic: "الكهف · Al-Kahf",
          badge: "Parables",
          color: "#a78bfa",
          question: "Why do many Muslims read Surah 18 every single Friday?",
          summary:
            "Surah 18 is structured around four unforgettable stories, each testing a different human temptation: (1) Youths who sleep in a cave for centuries (Trial of Faith), (2) A rich man blinded by his two lush gardens (Trial of Wealth), (3) Moses traveling with the mysterious sage Al-Khidr (Trial of Knowledge), and (4) The righteous ruler Dhul-Qarnayn (Trial of Power).",
          keyTakeaway:
            "It's a timeless meditation on humility—reminding us that faith, wealth, knowledge, and power are all temporary tests.",
          references: ["Surah 18:9–26 (Sleepers)", "Surah 18:60–82 (Moses & Al-Khidr)", "Surah 18:83–98 (Dhul-Qarnayn)"]
        },
        {
          id: "surah-19",
          title: "Surah 19: Maryam (Mary)",
          subtitle: "Mercy & The Birth of Jesus",
          arabic: "مريم · Maryam",
          badge: "Interfaith",
          color: "#a78bfa",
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
          color: "#a78bfa",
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
      color: "#38bdf8",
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
          color: "#38bdf8",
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
              color: "#38bdf8",
              question: "If God cannot be pictured, how do Muslims understand God's character?",
              summary:
                "Since Islamic art avoids depicting God in physical form, the Qur'an paints God's portrait through 99 'Beautiful Names'—paired attributes of Majesty (The Just, The Mighty, The Sovereign) and Beauty (The All-Merciful, The Loving, The Source of Peace, The Forgiving). Almost every chapter begins with the two names of Mercy: Al-Rahman and Al-Rahim.",
              keyTakeaway:
                "Mercy (Rahmah)—derived from the Arabic word for a mother's womb—is the #1 most repeated attribute of God in the Qur'an.",
              references: ["Surah 59:22–24", "Al-Rahman (All-Merciful)", "Al-Wadud (The Loving)", "Al-Adl (The Just)"]
            }
          ]
        },
        {
          id: "unseen-afterlife",
          title: "The Unseen & The Afterlife",
          subtitle: "Angels, Jinn & Accountability",
          arabic: "الغيب والآخرة · Al-Ghayb & Akhirah",
          badge: "Cosmology",
          color: "#38bdf8",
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
              color: "#38bdf8",
              question: "In Islam, is Satan a fallen angel?",
              summary:
                "Actually, no! In the Qur'an, angels do not have the capacity to disobey God. Iblis (Satan) was one of the Jinn—a parallel unseen creation with free will, made of 'smokeless fire' (where 'genie' in English comes from!). When God created Adam from clay and asked the assembly to bow in honor, Iblis refused out of pride: 'I am better than him—You created me from fire and him from clay.'",
              keyTakeaway:
                "In the Qur'an, the root of evil isn't a cosmic rival god—it is arrogance and racism/elitism ('I am better than him').",
              references: ["Surah 7:11–18", "Surah 18:50 ('He was of the Jinn')", "Surah 72 (Al-Jinn)"]
            }
          ]
        },
        {
          id: "human-purpose",
          title: "Human Purpose & Ethics",
          subtitle: "Stewardship, Free Will & Taqwa",
          arabic: "الخلافة والتقوى · Khalifah & Taqwa",
          badge: "Ethics",
          color: "#38bdf8",
          question: "According to the Qur'an, why do humans exist and what makes a 'good' life?",
          summary:
            "Humans are called 'Khalifah'—stewards or caretakers of the Earth. Unlike the Christian doctrine of Original Sin, the Qur'an teaches that Adam and Eve were both tempted, both repented, and were completely forgiven—so every child is born pure ('Fitrah'). The goal of life is 'Taqwa': a vivid, watchful awareness of God that steers you toward mercy, honesty, and protecting the vulnerable.",
          keyTakeaway:
            "No inherited guilt: every human starts with a clean slate (Fitrah) and is judged solely by their own choices and intentions.",
          references: ["Surah 2:30 (Khalifah)", "Surah 30:30 (Fitrah)", "Surah 49:13 (Human Diversity)"]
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
      color: "#f472b6",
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
          color: "#f472b6",
          question: "What are the five essential practices every Muslim builds life around?",
          summary:
            "The Five Pillars are the structural anchors of Islamic life: (1) Shahada — declaring there is one God and Muhammad is His messenger; (2) Salah — five daily prayers facing Mecca; (3) Zakat — giving 2.5% of surplus annual wealth to the needy; (4) Sawm — fasting from dawn to sunset during Ramadan; and (5) Hajj — making the pilgrimage to Mecca once in a lifetime if able.",
          keyTakeaway:
            "Together, the Five Pillars train the mind (creed), body (prayer & fasting), wallet (charity), and global community (pilgrimage).",
          references: ["Shahada", "Salah (5x daily)", "Zakat (2.5%)", "Sawm (Ramadan)", "Hajj (Mecca)"]
        },
        {
          id: "sharia-fiqh",
          title: "Sharia vs. Fiqh",
          subtitle: "Divine Path vs. Human Law",
          arabic: "الشريعة والفقه · Sharia & Fiqh",
          badge: "Clarifier",
          color: "#f472b6",
          question: "What does 'Sharia' actually mean, and why do Muslims disagree on laws?",
          summary:
            "In Arabic, 'Sharia' literally means 'the well-trodden path to a watering hole'—representing God's ideal moral and spiritual way of life (mostly covering prayer, charity, diet, and honesty). 'Fiqh' means 'human understanding'—the scholarly legal codes jurists derive from the Qur'an and Hadith. Because human interpretation varies, multiple major schools of law (Sunni and Shia) coexist.",
          keyTakeaway:
            "Sharia is the moral ideal; Fiqh is fallible human legal interpretation—which is why Islamic law has always had diverse schools of thought.",
          references: ["Maqasid al-Sharia (5 Higher Objectives)", "Sunni Schools (Hanafi, Maliki, Shafi'i, Hanbali)", "Shia (Ja'fari) School"]
        },
        {
          id: "jihad-coexistence",
          title: "Jihad & Interfaith Coexistence",
          subtitle: "Clearing Up Common Misconceptions",
          arabic: "الجهاد وأهل الكتاب · Struggle & Neighbors",
          badge: "Clarifier",
          color: "#f472b6",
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
      color: "#fb7185",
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
          color: "#fb7185",
          question: "What is the Hadith, and how did scholars tell real quotes from fake ones?",
          summary:
            "Sunnah means the lived example of Muhammad; Hadith are the written reports of what he said and did. Because thousands of fabricated quotes circulated centuries later, early Muslim historians invented a rigorous verification science called 'Isnad'—tracing the exact chain of narrators ('A heard from B who heard from C') and grading every report from 'Sahih' (authentic) down to 'Weak' or 'Fabricated.'",
          keyTakeaway:
            "Hadith science was one of history's earliest peer-review and source-citation systems.",
          references: ["Sahih al-Bukhari", "Sahih Muslim", "Isnad (Chain of Transmission)", "40 Hadith of An-Nawawi"]
        },
        {
          id: "tafsir-sirah",
          title: "Tafsir & Sirah",
          subtitle: "Commentary & Historical Timeline",
          arabic: "التفسير والسيرة · Context & Story",
          badge: "Study Tools",
          color: "#fb7185",
          question: "What tools help a modern reader understand the hidden context behind a verse?",
          summary:
            "Because the Qur'an often alludes to events without narrating the full backstory, readers rely on two companions: Sirah (chronological biographies of Muhammad's 23-year mission) and Tafsir (scholarly commentary explaining the Arabic word roots, historical triggers, and spiritual meanings). Reading a good 'Study Qur'an' combines both right in the margins.",
          keyTakeaway:
            "If you want to investigate the Qur'an on your own, pairing a modern translation with a Sirah timeline and Tafsir notes makes everything click.",
          references: ["The Study Quran (ed. Seyyed Hossein Nasr)", "Tafsir Ibn Kathir", "Muhammad: His Life Based on the Earliest Sources (Martin Lings)"]
        }
      ]
    }
  ]
};

// Quiz Questions and Translations
// This file contains all 9 quiz questions in both Arabic and English

const translations = {
    ar: {
        questions: [
            {
                question: "أنت مع أصدقاء وتريدون تنظيم لعبة هروب (Escape Game). رد فعلك؟",
                answers: [
                    { text: "❌ حل المشاكل ليس ملعبي! سأقول أنني في إجازة.", value: 0 },
                    { text: "🤔 تبدو فكرة جيدة نظرياً، لكني لست متأكداً من مهارتي.", value: 1 },
                    { text: "🎉 رائع! أعشق حل المشكلات، لا أطيق الانتظار.", value: 2 }
                ]
            },
            {
                question: "عند ظهور منتج تقني جديد أو وظيفة جديدة في السوق، رد فعلك:",
                answers: [
                    { text: "📚 فكرة عديمة الفائدة أخرى، سأكمل قراءة روايتي.", value: 0 },
                    { text: "🔍 لدي فضول، سأرى إن كان مفيداً لي.", value: 1 },
                    { text: "🚀 جديد؟ ربما لغيري. قرأت مقالاً عنه مسبقاً.", value: 2 }
                ]
            },
            {
                question: "عندما يذهب أصدقاؤك معك في إجازة، غالباً ما يقولون:",
                answers: [
                    { text: "🗺️ لنأخذ مرشداً، لأنك بالتأكيد ستتركين التنظيم للحظة الأخيرة.", value: 0 },
                    { text: "📋 كل شيء منظم قبل السفر، لكن التغييرات المفاجئة قد تربكك.", value: 1 },
                    { text: "✈️ رائع! أنتِ منظمة جداً! سأستمتع بالرحلة فقط.", value: 2 }
                ]
            },
            {
                question: "لو تحدثنا عن تكنولوجيا المعلومات (IT)، هل تشعرين أنكِ:",
                answers: [
                    { text: "👵 مثل جدتي: لماذا الإيميل بينما يوجد القلم والورقة؟", value: 0 },
                    { text: "🍏 مثل ستيف جوبز: مخترع مذهل، حتى لو كان رجلاً!", value: 1 },
                    { text: "💻 مثل آدا لوفلايس: أول مبرمجة في التاريخ؛ هذا هو الذكاء!", value: 2 }
                ]
            },
            {
                question: "لديك مشكلة تحتاج لحل، ما الأسلوب الذي ستستخدمينه؟",
                answers: [
                    { text: "📖 سأبحث عما هو موجود مسبقاً؛ لا شيء أفضل من الخبرة.", value: 0 },
                    { text: "🧪 سأطبق مبدأ 'جرب وتعلم' (Test & Learn)، أجرب وأحسن.", value: 1 },
                    { text: "🤝 سأشكل مجموعة لإيجاد حل مبتكر؛ نحن أفضل معاً.", value: 2 }
                ]
            },
            {
                question: "عُرضت عليك دورة تدريبية لتعلم كيفية أداء عملك بطريقة مختلفة:",
                answers: [
                    { text: "✋ لا شكراً، لقد أنهيت الدراسة منذ زمن وهذا أفضل لي.", value: 0 },
                    { text: "🤔 لم لا؟ قد تكون مفيدة لاكتشاف طرق جديدة.", value: 1 },
                    { text: "🎓 سأكون أول المسجلين، أنا أعشق التعلم!", value: 2 }
                ]
            },
            {
                question: "أهداكِ شخص ما هاتفاً ذكياً (Smartphone)، ماذا تقولين لنفسك؟",
                answers: [
                    { text: "📞 إنه مجرد هاتف، مفيد للعمل والتواصل مع الناس.", value: 0 },
                    { text: "✨ لنكتشف الميزات الجديدة في هذه الجوهرة الصغيرة!", value: 1 },
                    { text: "🔧 سأقوم بتفكيكه لأفهم كيف يعمل من الداخل!", value: 2 }
                ]
            },
            {
                question: "85% من الوظائف في عام 2030 غير موجودة الآن!",
                answers: [
                    { text: "😰 لا أريد التفكير في الأمر، هذا يوترني.", value: 0 },
                    { text: "💪 أخبار رائعة، أحب التحديات!", value: 1 },
                    { text: "🌟 لا أطيق الانتظار لاكتشافها، أحب التطور المستمر.", value: 2 }
                ]
            },
            {
                question: "دعاكِ شخص للعب الشطرنج:",
                answers: [
                    { text: "♟️ لا أعرف كيف ألعب، ولست مهتمة بالتعلم.", value: 0 },
                    { text: "🤔 لا أعرف الكثير عنه، ولكن لم لا؟ أحب الاستراتيجية.", value: 1 },
                    { text: "🧠 احذر! سأهزمك. التركيز والرياضيات نقاط قوتي!", value: 2 }
                ]
            }
        ],
        ui: {
            title: "🎯 اختبار الملف التقني",
            subtitle: "اكتشف شخصيتك التقنية مع Orange Jordan! 🚀",
            questionLabel: "السؤال",
            of: "من",
            points: "النقاط:",
            pointsLabel: "نقطة",
            saveButton: "💾 حفظ النتيجة",
            saveSuccess: "✅ تم حفظ النتيجة بنجاح!",
            saveError: "❌ حدث خطأ في الحفظ. حاول مرة أخرى.",
            restartButton: "🔄 ابدأ من جديد",
            displayNameLabel: "الاسم:",
            displayEmailLabel: "البريد:",
            displayPhoneLabel: "الهاتف:"
        },
        profiles: {
            beginner: {
                title: "🌱 مبتدئ (Beginner)",
                desc: "أنت في بداية رحلتك التقنية! لا تقلق، هناك الكثير من الفرص الرائعة في انتظارك. ابدأ باستكشاف عالم التكنولوجيا خطوة بخطوة! 🚀"
            },
            interested: {
                title: "🔥 مهتم (Interested)",
                desc: "رائع! أنت على دراية جيدة بالمجال الرقمي وتظهر اهتماماً حقيقياً. استمر في التعلم والاستكشاف، المستقبل مشرق! ✨"
            },
            expert: {
                title: "⭐ خبير (Expert)",
                desc: "مذهل! أنت خبير تقني حقيقي! لديك شغف كبير بالتكنولوجيا ومتحمس لما يخبئه المستقبل. استمر في الإبداع! 🏆"
            }
        }
    },
    en: {
        questions: [
            {
                question: "You and your friends want to organize an Escape Game. Your reaction?",
                answers: [
                    { text: "❌ Problem-solving isn't my thing! I'll say I'm on vacation.", value: 0 },
                    { text: "🤔 Sounds good in theory, but I'm not sure about my skills.", value: 1 },
                    { text: "🎉 Awesome! I love solving problems, can't wait!", value: 2 }
                ]
            },
            {
                question: "When a new tech product or job appears in the market, your reaction:",
                answers: [
                    { text: "📚 Another useless idea, I'll continue reading my novel.", value: 0 },
                    { text: "🔍 I'm curious, I'll see if it's useful for me.", value: 1 },
                    { text: "🚀 New? Maybe for others. I already read an article about it.", value: 2 }
                ]
            },
            {
                question: "When your friends go on holiday with you, they tend to say:",
                answers: [
                    { text: "🗺️ Let's take a guide, because everything will be last-minute with you.", value: 0 },
                    { text: "📋 Everything is organized, but last-minute changes might be tricky.", value: 1 },
                    { text: "✈️ Great! You're fantastic at organizing! I'll just enjoy the ride.", value: 2 }
                ]
            },
            {
                question: "If we talked about IT, would you be?",
                answers: [
                    { text: "👵 Like my grandmother: why bother with email vs pen & paper?", value: 0 },
                    { text: "🍏 Like Steve Jobs: an amazing inventor, even if he was a man!", value: 1 },
                    { text: "💻 Like Ada Lovelace: the first woman programmer; that's SMART!", value: 2 }
                ]
            },
            {
                question: "You have a problem to solve, what method would you use?",
                answers: [
                    { text: "📖 I'd look at what already exists; nothing better than experience.", value: 0 },
                    { text: "🧪 I'd apply the 'test and learn' method; test and improve.", value: 1 },
                    { text: "🤝 I'd set up a group to find an innovative solution; better together.", value: 2 }
                ]
            },
            {
                question: "You are offered a training course to learn to approach your job differently:",
                answers: [
                    { text: "✋ No thanks, I finished school a while ago.", value: 0 },
                    { text: "🤔 Why not, it could be useful to discover new methods.", value: 1 },
                    { text: "🎓 I would be the first to sign up, I love learning!", value: 2 }
                ]
            },
            {
                question: "Someone offers you a smartphone, and you say to yourself:",
                answers: [
                    { text: "📞 It's a phone, useful for working and staying in touch.", value: 0 },
                    { text: "✨ Let's check out the new features of this little gem!", value: 1 },
                    { text: "🔧 I'm going to take it apart to understand how it works!", value: 2 }
                ]
            },
            {
                question: "85% of jobs in 2030 don't exist yet!",
                answers: [
                    { text: "😰 I don't want to think about it, it stresses me out.", value: 0 },
                    { text: "💪 Great news, I love challenges!", value: 1 },
                    { text: "🌟 Can't wait to discover them, I love continuous evolution.", value: 2 }
                ]
            },
            {
                question: "Someone invites you to play a game of chess:",
                answers: [
                    { text: "♟️ I don't know how to play, and not interested in learning.", value: 0 },
                    { text: "🤔 I don't know much, but why not? I like strategy.", value: 1 },
                    { text: "🧠 Watch out! I'll beat you. Math strategies are my strong point!", value: 2 }
                ]
            }
        ],
        ui: {
            title: "🎯 Tech Profile Quiz",
            subtitle: "Discover your tech personality with Orange Jordan! 🚀",
            questionLabel: "Question",
            of: "of",
            points: "Points:",
            pointsLabel: "points",
            saveButton: "💾 Save Result",
            saveSuccess: "✅ Result saved successfully!",
            saveError: "❌ An error occurred while saving. Try again.",
            restartButton: "🔄 Start Over",
            displayNameLabel: "Name:",
            displayEmailLabel: "Email:",
            displayPhoneLabel: "Phone:"
        },
        profiles: {
            beginner: {
                title: "🌱 Beginner",
                desc: "You're at the beginning of your tech journey! Don't worry, there are many great opportunities waiting for you. Start exploring the world of technology step by step! 🚀"
            },
            interested: {
                title: "🔥 Interested",
                desc: "Great! You have good knowledge of the digital field and show real interest. Keep learning and exploring, the future is bright! ✨"
            },
            expert: {
                title: "⭐ Expert",
                desc: "Amazing! You're a true tech expert! You have great passion for technology and are excited about what the future holds. Keep creating! 🏆"
            }
        }
    }
};
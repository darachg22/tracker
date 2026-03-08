import React, { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

export default function Courses({ sex }) {
    const [activeCourse, setActiveCourse] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    const { width, height } = useWindowSize();

    const courses = [
        {
            id: 1,
            title: "Understanding Your Changing Body",
            description: "Learn about the physical changes that happen during puberty and why they are completely normal.",
            icon: "🧬",
            color: "var(--accent-blue)",
            modules: [
                { type: "info", content: "Puberty is a natural process where your body transitions from childhood to adulthood. These changes are triggered by hormones—special chemical messengers in your body." },
                { type: "quiz", question: "What triggers the physical changes during puberty?", options: ["Eating too much sugar", "Sweat glands", "Hormones", "Vitamins"], correctAnswer: 2, explanation: "Hormones act like chemical messengers that tell your body it's time to start growing and changing!" },
                { type: "info", content: "Growth Spurts: You might suddenly shoot up in height. This can make you feel clumsy as your brain adjusts to your new proportions. Your arms and legs often grow faster than your torso." },
                { type: "fillInTheBlank", question: "A sudden, rapid increase in height during puberty is called a ______ spurt.", correctAnswer: "growth" },
                { type: "info", content: "Sweat Glands: During puberty, your sweat glands become much more active, and the sweat they produce has a stronger scent. This is normal, but it means daily hygiene is now more important." },
                { type: "quiz", question: "How often should you apply deodorant/antiperspirant?", options: ["Only when you work out", "Once a day, usually after showering", "Once a week", "Never"], correctAnswer: 1, explanation: "Applying deodorant daily helps manage body odor caused by active sweat glands." },
                { type: "info", content: "Body Hair: You will start noticing thicker, darker hair growing in new places, like your underarms and pubic area. This happens to everyone and is a core sign of physical maturity." },
                { type: "info", content: "Voice Changes: As your vocal cords thicken and your larynx (voice box) grows, your voice may begin to crack and eventually deepen." },
                { type: "quiz", question: "Why does your voice crack or squeak during puberty?", options: ["Because you yell too much", "Because your vocal cords and voice box are growing", "Because you need more water"], correctAnswer: 1, explanation: "As your larynx grows, it takes time for your body to learn how to control the new size of your vocal cords safely." },
                { type: "info", content: "Remember: Everyone goes through puberty at their own pace. Some finish early, while others start later. Never compare your timeline to your friends' timelines." }
            ]
        },
        {
            id: 2,
            title: "Managing Mood Swings",
            description: "Hormones can make emotions feel overwhelming. Discover strategies to stay balanced.",
            icon: "🧘‍♀️",
            color: "var(--accent-purple)",
            modules: [
                { type: "info", content: "During puberty, your brain is doing heavy lifting. It's actually unwiring old child-like connections and rewiring itself for adulthood. Combined with hormonal floods, this is a recipe for intense emotions." },
                { type: "quiz", question: "Are intense, sudden changes in your mood during puberty normal?", options: ["Yes, it's a completely normal part of brain development", "No, it means you need to see a doctor immediately"], correctAnswer: 0, explanation: "It is completely normal! Your brain is doing a lot of hard work rewiring itself." },
                { type: "info", content: "The Amygdala: This is the emotional center of your brain. During early puberty, the amygdala develops faster than your prefrontal cortex (the logical, decision-making center). This means you often feel emotions before you can logically process them." },
                { type: "fillInTheBlank", question: "The emotional center of the brain that develops very quickly during puberty is called the ______.", correctAnswer: "amygdala" },
                { type: "info", content: "The Rollercoaster: You might feel thrilled one minute and deeply frustrated the next. You aren't 'going crazy'—your body is just literally pumping shifting levels of estrogen and testosterone." },
                { type: "quiz", question: "If you feel sudden, intense anger over something small, you should...", options: ["Yell at the nearest person", "Hold it in forever", "Take a beat, walk away, and take deep breaths"], correctAnswer: 2, explanation: "Taking a beat gives your logical brain time to catch up with your fast-acting emotional brain." },
                { type: "info", content: "Physical Outlets: When emotions feel overwhelming, physical movement can help burn off the adrenaline. A brisk walk, dancing, or playing a sport can hit the 'reset' button on a bad mood." },
                { type: "breathing", content: "Let's practice 'Taking a Beat'. Follow the circle to regulate your nervous system." },
                { type: "info", content: "Talk It Out: Bottling up intense emotions makes them worse. Finding a trusted adult—like a parent, teacher, or counselor—can help you process what you are feeling." }
            ]
        },
        {
            id: 3,
            title: "Skincare 101",
            description: "Breakouts happen! Here is a simple guide to building a healthy skincare routine.",
            icon: "✨",
            color: "#FFB7A5",
            modules: [
                { type: "info", content: "As your hormones change, your skin produces more oil (sebum). This oil can mix with dead skin cells and plug up your pores, which creates the perfect environment for bacteria to grow into a pimple." },
                { type: "quiz", question: "What is the natural oil produced by your skin called?", options: ["Sweat", "Sebum", "Keratin", "Plasma"], correctAnswer: 1, explanation: "Sebum is the natural oil that your body produces to keep your skin hydrated, but too much of it can cause breakouts." },
                { type: "info", content: "Almost every single teenager gets pimples at some point. It is not a sign that you are 'dirty'. It's just a sign that your body is changing." },
                { type: "info", content: "The Golden Rule: Keep your hands off your face. Your hands touch doorknobs, phones, and keyboards all day. When you touch your face, you transfer all that bacteria directly into your pores." },
                { type: "fillInTheBlank", question: "To prevent transferring bacteria to your face, a golden rule is to keep your ______ off your face.", correctAnswer: "hands" },
                { type: "info", content: "To pop or not to pop? NEVER pop a pimple. Popping forces the bacteria deeper into your skin, creating a bigger infection and increasing the chance of a permanent scar. Apply a spot treatment and leave it alone." },
                { type: "quiz", question: "Why is popping a pimple a bad idea?", options: ["It makes it heal faster", "It looks cool", "It pushes bacteria deeper and can cause scarring"], correctAnswer: 2, explanation: "Popping causes trauma to the skin and spreads the infection. Let it heal naturally!" },
                { type: "info", content: "Building a Routine: You don't need a crazy 10-step routine. You only need three things: 1. A gentle Cleanser. 2. A light Moisturizer. 3. Sunscreen (SPF)." },
                { type: "quiz", question: "Which of the following is essential for a basic teenage skincare routine?", options: ["Anti-aging serum", "Chemical peels", "A gentle Cleanser, Moisturizer, and SPF"], correctAnswer: 2, explanation: "Keep it simple! A basic Cleanse -> Moisturize -> Protect routine is the most effective way to care for young skin." },
                { type: "info", content: "Wash your face twice a day: once in the morning, and once before bed. Be gentle! Scrubbing too hard actually irritates your skin and makes breakouts worse." }
            ]
        },
        {
            id: 4,
            title: "The Importance of Sleep",
            description: "Why your growing brain needs restorative rest.",
            icon: "😴",
            color: "#FFD96A",
            modules: [
                { type: "info", content: "Sleep isn't just 'turning off' for the night. Your body is actually incredibly active while you sleep. It's doing a massive amount of growing, cellular repair, and memory processing." },
                { type: "quiz", question: "What does your body do while you are sleeping?", options: ["Absolutely nothing", "Cellular repair, growth, and memory processing", "Burns muscle"], correctAnswer: 1, explanation: "Sleep is the time when your biological 'construction crew' goes to work repairing and growing your body." },
                { type: "info", content: "Teenagers actually need MORE sleep than adults. Because of the rapid physical and mental growth you are experiencing, your brain requires between 8 to 10 hours of restorative rest." },
                { type: "quiz", question: "How many hours of sleep should a teenager aim for?", options: ["5 to 6 hours", "8 to 10 hours", "12 to 14 hours"], correctAnswer: 1, explanation: "8 to 10 hours provides the energy your growing body and brain require to function optimally." },
                { type: "info", content: "The Blue Light Effect: The screens on your phone, tablet, and TV emit 'blue light'. This light tricks your brain into thinking the sun is still up, which stops it from releasing melatonin (the sleep hormone)." },
                { type: "fillInTheBlank", question: "Phones emit blue light which stops your brain from releasing ______, the hormone that makes you sleepy.", correctAnswer: "melatonin" },
                { type: "info", content: "To get better sleep, practice good 'Sleep Hygiene'. Try to turn off all screens at least 30 to 60 minutes before you want to fall asleep. Read a book, listen to music, or stretch instead." },
                { type: "quiz", question: "What is a good 'Sleep Hygiene' habit?", options: ["Scrolling TikTok in bed", "Drinking a large coffee at 8 PM", "Turning off screens 30 minutes before bed"], correctAnswer: 2, explanation: "Removing blue light and stimulating content allows your brain to naturally wind down for rest." },
                { type: "info", content: "Consistency is Key: Try to go to bed and wake up at roughly the same time every day, even on weekends. This sets your body's internal clock (circadian rhythm), making it much easier to fall asleep." }
            ]
        },
        {
            id: 6,
            title: "Digital Well-being",
            description: "Navigating social media without losing yourself.",
            icon: "📱",
            color: "#49B6A5",
            modules: [
                { type: "info", content: "Social media apps are brilliant at one thing: holding your attention. They use infinite scrolling, notifications, and algorithms designed to keep you online for as long as possible." },
                { type: "info", content: "The Comparison Trap: It is incredibly easy to compare your real, everyday life to someone else's carefully curated highlight reel. Remember that people rarely post their bad days, breakouts, or failures." },
                { type: "fillInTheBlank", question: "Comparing your everyday life to someone else's perfect online posts is called the ________ trap.", correctAnswer: "comparison" },
                { type: "quiz", question: "Are most social media feeds an accurate representation of a person's real life?", options: ["Yes, people always post the truth", "No, they are usually a 'highlight reel' of only their best moments", "Yes, filters are illegal"], correctAnswer: 1, explanation: "Most people only share their best photos and happiest moments, which can make it seem like their life is perfect." },
                { type: "info", content: "Curating Your Feed: You are in control of what you see. If an account consistently makes you feel anxious, insecure, or bad about yourself, you have the power to change it." },
                { type: "quiz", question: "What should you do if an influencer's posts constantly make you feel bad about your body?", options: ["Unfollow or mute them", "Leave a mean comment", "Keep following them"], correctAnswer: 0, explanation: "Protect your peace! Unfollowing or muting accounts that negatively impact your mental health is a strong, healthy boundary." },
                { type: "info", content: "Cyberbullying: The internet can sometimes be a harsh place because screens make people feel anonymous. If you or a friend are experiencing cyberbullying, never engage. Screenshot it, block the person, and tell a trusted adult." },
                { type: "info", content: "The Digital Detox: Sometimes the healthiest thing you can do is simply put the phone in another room. A 'digital detox' is a conscious break from screens to reconnect with the physical world." },
                { type: "quiz", question: "What is a 'Digital Detox'?", options: ["Downloading ad-blockers", "A conscious break from social media and screens", "Deleting your phone's cache"], correctAnswer: 1, explanation: "Taking time away from the digital world helps reduce anxiety and improves sleep and focus." }
            ]
        }
    ];

    if (sex === 'Female') {
        courses.unshift({
            id: 5,
            title: "Female Puberty: Understanding Your Body",
            description: "Everything you need to know about periods, cramps, and changing hormones.",
            icon: "🩸",
            color: "#F28C8C",
            modules: [
                { type: "info", content: "During female puberty, your ovaries start producing more estrogen and progesterone. These hormones trigger changes to prepare your body for potential adulthood." },
                { type: "info", content: "Breast Development: This is often one of the first signs of puberty. It is completely normal for them to feel tender or sore as they grow. It is also very common for one to grow faster than the other!" },
                { type: "quiz", question: "Is it normal for breasts to be tender or slightly uneven while growing?", options: ["No, it's a sign of a problem", "Yes, it is completely normal", "Only if you sleep on your side"], correctAnswer: 1, explanation: "Tenderness and uneven growth are totally normal and very common parts of breast development." },
                { type: "info", content: "The Menstrual Cycle: Getting your first period (menarche) is a major milestone. It means your body is functioning exactly as it's supposed to." },
                { type: "fillInTheBlank", question: "Getting your first period is a major milestone called ______.", correctAnswer: "menarche" },
                { type: "info", content: "How it works: Every month, your uterus builds up a thick lining of blood and tissue. If you don't get pregnant, the lining is no longer needed, so it sheds and leaves your body through your vagina as your 'period'." },
                { type: "quiz", question: "How long does a typical period last?", options: ["1 day", "3 to 7 days", "14 days"], correctAnswer: 1, explanation: "While it varies from person to person, bleeding usually lasts between 3 and 7 days." },
                { type: "info", content: "Menstrual Products: There are many ways to manage your period, including pads, tampons, menstrual cups, and period underwear. It is completely up to what makes you feel most comfortable." },
                { type: "info", content: "Cramps: It's extremely common to experience lower belly pain (cramps) just before or during your period. This happens because your uterus is contracting to help shed the lining." },
                { type: "quiz", question: "Which of the following can help relieve period cramps?", options: ["Drinking ice water", "A warm heating pad, gentle exercise, or over-the-counter medication", "Holding your breath"], correctAnswer: 1, explanation: "Heat, light movement, and medication (like Ibuprofen) are the most effective ways to manage cramps." },
                { type: "info", content: "Tracking: Your cycle might be very irregular for the first few years. Use the Bloom Tracker to log when your period starts so you can begin to predict your own unique pattern!" }
            ]
        });
    } else if (sex === 'Male') {
        courses.unshift({
            id: 5,
            title: "Male Puberty: Understanding Your Body",
            description: "Everything you need to know about testosterone, voice drops, and targeted changes.",
            icon: "💪",
            color: "#6BA4E9",
            modules: [
                { type: "info", content: "During male puberty, your body starts producing much higher levels of testosterone. This is the primary hormone responsible for triggering your physical transformation into adulthood." },
                { type: "fillInTheBlank", question: "The primary hormone responsible for triggering physical changes in males during puberty is ______.", correctAnswer: "testosterone" },
                { type: "info", content: "Voice Changes: One of the most noticeable changes is your voice getting deeper. As your voice box (larynx) grows larger and your vocal cords thicken, your voice lowers in pitch." },
                { type: "quiz", question: "Why does your voice 'crack' or squeak during puberty?", options: ["Because you need to drink more water", "Because your larynx is growing and you are learning to control it", "Because of a lack of sleep"], correctAnswer: 1, explanation: "As your voice box grows rapidly, it takes time for your brain and muscles to learn how to control the new size." },
                { type: "info", content: "Physical Growth: You will likely experience a significant 'growth spurt' in height. Males tend to develop broader shoulders and increased muscle mass during this time." },
                { type: "info", content: "Facial and Body Hair: You will start noticing thicker, darker hair growing on your upper lip, chin, underarms, and pubic area, and eventually on your chest and legs." },
                { type: "quiz", question: "Does everyone get facial hair at the exact same age?", options: ["Yes, everyone gets it at 14", "No, genetics play a huge role in when and how much hair you grow"], correctAnswer: 1, explanation: "Some people can grow a beard at 16, while others might not see much facial hair until their 20s. Both are normal!" },
                { type: "info", content: "Wet Dreams: It's completely normal to wake up and find you have ejaculated during your sleep while having a dream (a 'nocturnal emission'). This is just your body testing out its new reproductive system." },
                { type: "quiz", question: "Are 'wet dreams' (nocturnal emissions) a normal part of male puberty?", options: ["Yes, they are a normal sign of a functioning reproductive system", "No, they rarely happen"], correctAnswer: 0, explanation: "They are completely normal and happen to almost all males during puberty." },
                { type: "info", content: "Hygiene is Key: With all these changes, your sweat glands become highly active. Showering daily, washing your face, and using deodorant are essential parts of your new daily routine." }
            ]
        });
    } else if (sex === 'Prefer not to say' || !sex) {
        courses.unshift({
            id: 5,
            title: "Puberty Overview: The Changes We All Experience",
            description: "A comprehensive overview of the biological changes that happen to everyone.",
            icon: "🧬",
            color: "#A48CE9",
            modules: [
                { type: "info", content: "Puberty is a natural process where the body transitions from childhood to adulthood. These changes are universally triggered by hormones—chemical messengers in your body." },
                { type: "quiz", question: "What acts as the 'chemical messengers' triggering puberty?", options: ["Sugar", "Hormones", "Vitamins"], correctAnswer: 1, explanation: "Hormones signal the body to start growing and maturing." },
                { type: "info", content: "Primary Hormones: While everyone has both, biological females generally produce more estrogen and progesterone, while biological males produce more testosterone. These dictate specific physical changes." },
                { type: "fillInTheBlank", question: "Biological males produce more of the hormone ______, while females produce more estrogen.", correctAnswer: "testosterone" },
                { type: "info", content: "Growth Spurts & Body Shape: Everyone experiences a rapid increase in height. Males typically develop broader shoulders and more muscle mass, while females typically develop wider hips and breasts." },
                { type: "info", content: "Vocal Changes: Everyone's voice changes as their larynx (voice box) grows, but the effect is usually much more pronounced in males, leading to a noticeable drop in pitch." },
                { type: "quiz", question: "Do both males and females experience voice changes during puberty?", options: ["Yes, everyone's larynx grows", "No, only males"], correctAnswer: 0, explanation: "Everyone's voice box grows, which is why adult female voices are deeper than young girls' voices. The change is just larger in males." },
                { type: "info", content: "Hair Growth: Underarm and pubic hair development is a universal sign of puberty. Males will also typically develop significant facial and chest hair due to higher testosterone levels." },
                { type: "info", content: "Reproductive Milestones: Female bodies begin the menstrual cycle (periods) to prepare for potential pregnancy, while male bodies begin producing sperm. Both are signs of a healthy, functioning reproductive system." },
                { type: "info", content: "Pacing: The most important thing to remember is that there is no 'normal' timeline. Some people hit puberty very early, and some very late. Being a 'late bloomer' is completely fine!" }
            ]
        });
    }

    const openCourse = (course) => {
        setActiveCourse(course);
        setCurrentStep(0);
        setSelectedAnswer(null);
        setShowFeedback(false);
        setIsCompleted(false);
        setShowConfetti(false);
    };

    const handleAnswerSelect = (input) => {
        if (showFeedback) return; // Prevent changing answer after checking
        setSelectedAnswer(input);
    };

    const checkAnswer = () => {
        if (selectedAnswer === null || selectedAnswer.toString().trim() === '') return;

        const module = activeCourse.modules[currentStep];
        if (module.type === 'fillInTheBlank') {
            if (selectedAnswer.toString().toLowerCase().trim() === module.correctAnswer.toLowerCase()) {
                setShowFeedback('correct');
            } else {
                setShowFeedback('incorrect');
            }
        } else {
            setShowFeedback(true);
        }
    };

    const handleNext = () => {
        if (currentStep < activeCourse.modules.length - 1) {
            setCurrentStep(currentStep + 1);
            setSelectedAnswer(null);
            setShowFeedback(false);
        } else {
            setIsCompleted(true);
            setShowConfetti(true);
        }
    };

    if (activeCourse) {
        if (isCompleted) {
            return (
                <div className="dashboard-container" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                    {showConfetti && <Confetti width={width} height={height} recycle={false} numberOfPieces={800} />}
                    <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🎉</div>
                    <h2 style={{ fontSize: '2.5rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Course Completed!</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2rem' }}>You earned +50 XP and expanded your knowledge.</p>
                    <button
                        onClick={() => setActiveCourse(null)}
                        style={{ background: activeCourse.color, color: '#1E2235', border: 'none', padding: '1rem 2rem', borderRadius: '2rem', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer' }}>
                        Return to Learning Center
                    </button>
                </div>
            )
        }

        const module = activeCourse.modules[currentStep];
        const progressPercent = ((currentStep + 1) / activeCourse.modules.length) * 100;

        return (
            <div className="dashboard-container" style={{ paddingBottom: '2rem', maxWidth: '600px', margin: '0 auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <button
                        onClick={() => setActiveCourse(null)}
                        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.5rem', padding: '0 0.5rem' }}>
                        ✕
                    </button>
                    <div className="progress-bar" style={{ flexGrow: 1, height: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                        <div className="progress" style={{ width: `${progressPercent}%`, background: activeCourse.color, transition: 'width 0.4s ease' }}></div>
                    </div>
                </div>

                {module.type === 'info' && (
                    <div style={{ animation: 'fadeIn 0.3s ease-in', display: 'flex', flexDirection: 'column', minHeight: '50vh' }}>
                        <div style={{ flexGrow: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                                <div style={{ fontSize: '4rem', background: `${activeCourse.color}20`, width: '100px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                                    {activeCourse.icon}
                                </div>
                            </div>
                            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--text-primary)', textAlign: 'center' }}>Did You Know?</h2>
                            <p style={{ fontSize: '1.25rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                                {module.content}
                            </p>
                        </div>
                        <button
                            onClick={handleNext}
                            style={{ background: activeCourse.color, color: '#1E2235', border: 'none', padding: '1.25rem', borderRadius: '1rem', fontSize: '1.25rem', fontWeight: 'bold', cursor: 'pointer', width: '100%', marginTop: '2rem' }}>
                            Continue
                        </button>
                    </div>
                )}

                {module.type === 'breathing' && (
                    <BreathingExercise module={module} onComplete={handleNext} color={activeCourse.color} />
                )}

                {module.type === 'fillInTheBlank' && (
                    <div style={{ animation: 'fadeIn 0.3s ease-in', display: 'flex', flexDirection: 'column', minHeight: '50vh' }}>
                        <div style={{ flexGrow: 1 }}>
                            <h2 style={{ fontSize: '1.75rem', marginBottom: '2rem', color: 'var(--text-primary)' }}>Fill in the Blank</h2>
                            <p style={{ fontSize: '1.25rem', lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                                {module.question}
                            </p>

                            <input
                                type="text"
                                value={selectedAnswer || ''}
                                onChange={(e) => handleAnswerSelect(e.target.value)}
                                disabled={showFeedback}
                                placeholder="Type your answer here..."
                                style={{
                                    width: '100%',
                                    padding: '1.25rem',
                                    borderRadius: '1rem',
                                    border: `2px solid ${showFeedback === 'correct' ? '#7ED9B4' : showFeedback === 'incorrect' ? '#F28C8C' : 'var(--border-color)'}`,
                                    background: 'var(--bg-card)',
                                    color: 'var(--text-primary)',
                                    fontSize: '1.25rem',
                                    outline: 'none',
                                    marginBottom: '1rem'
                                }}
                            />

                            {showFeedback && (
                                <div style={{
                                    marginTop: '1rem',
                                    padding: '1.5rem',
                                    borderRadius: '1rem',
                                    background: showFeedback === 'correct' ? '#7ED9B420' : '#F28C8C20',
                                    border: `1px solid ${showFeedback === 'correct' ? '#7ED9B4' : '#F28C8C'}`,
                                    animation: 'fadeIn 0.3s'
                                }}>
                                    <h3 style={{ marginBottom: '0.5rem', color: showFeedback === 'correct' ? '#7ED9B4' : '#F28C8C' }}>
                                        {showFeedback === 'correct' ? 'Spot on!' : `Not quite! The correct answer is: ${module.correctAnswer}`}
                                    </h3>
                                </div>
                            )}
                        </div>

                        {!showFeedback ? (
                            <button
                                onClick={checkAnswer}
                                disabled={!selectedAnswer}
                                style={{
                                    background: !selectedAnswer ? 'var(--bg-card)' : activeCourse.color,
                                    color: !selectedAnswer ? 'var(--text-secondary)' : '#1E2235',
                                    border: 'none',
                                    padding: '1.25rem',
                                    borderRadius: '1rem',
                                    fontSize: '1.25rem',
                                    fontWeight: 'bold',
                                    cursor: !selectedAnswer ? 'not-allowed' : 'pointer',
                                    width: '100%',
                                    marginTop: '2rem',
                                    transition: 'all 0.2s'
                                }}>
                                Check
                            </button>
                        ) : (
                            <button
                                onClick={handleNext}
                                style={{ background: activeCourse.color, color: '#1E2235', border: 'none', padding: '1.25rem', borderRadius: '1rem', fontSize: '1.25rem', fontWeight: 'bold', cursor: 'pointer', width: '100%', marginTop: '2rem' }}>
                                Continue
                            </button>
                        )}
                    </div>
                )}

                {module.type === 'quiz' && (
                    <div style={{ animation: 'fadeIn 0.3s ease-in', display: 'flex', flexDirection: 'column', minHeight: '50vh' }}>
                        <div style={{ flexGrow: 1 }}>
                            <h2 style={{ fontSize: '1.75rem', marginBottom: '2rem', color: 'var(--text-primary)' }}>{module.question}</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {module.options.map((option, idx) => {
                                    let btnStyle = {
                                        background: 'var(--bg-card)',
                                        border: '2px solid var(--border-color)',
                                        color: 'var(--text-primary)',
                                        padding: '1.25rem',
                                        borderRadius: '1rem',
                                        fontSize: '1.1rem',
                                        textAlign: 'left',
                                        cursor: showFeedback ? 'default' : 'pointer',
                                        transition: 'all 0.2s ease'
                                    };

                                    if (selectedAnswer === idx) {
                                        btnStyle.border = `2px solid ${activeCourse.color}`;
                                        btnStyle.background = `${activeCourse.color}10`;
                                    }

                                    if (showFeedback) {
                                        if (idx === module.correctAnswer) {
                                            btnStyle.border = '2px solid #7ED9B4'; // Mint green for correct
                                            btnStyle.background = '#7ED9B420';
                                            btnStyle.color = '#7ED9B4';
                                        } else if (selectedAnswer === idx && idx !== module.correctAnswer) {
                                            btnStyle.border = '2px solid #F28C8C'; // Red for wrong
                                            btnStyle.background = '#F28C8C20';
                                            btnStyle.color = '#F28C8C';
                                        }
                                    }

                                    return (
                                        <button
                                            key={idx}
                                            onClick={() => handleAnswerSelect(idx)}
                                            style={btnStyle}>
                                            {option}
                                        </button>
                                    );
                                })}
                            </div>

                            {showFeedback && (
                                <div style={{
                                    marginTop: '2rem',
                                    padding: '1.5rem',
                                    borderRadius: '1rem',
                                    background: selectedAnswer === module.correctAnswer ? '#7ED9B420' : '#F28C8C20',
                                    border: `1px solid ${selectedAnswer === module.correctAnswer ? '#7ED9B4' : '#F28C8C'}`,
                                    animation: 'fadeIn 0.3s'
                                }}>
                                    <h3 style={{ marginBottom: '0.5rem', color: selectedAnswer === module.correctAnswer ? '#7ED9B4' : '#F28C8C' }}>
                                        {selectedAnswer === module.correctAnswer ? 'Excellent!' : 'Not quite!'}
                                    </h3>
                                    <p style={{ color: 'var(--text-primary)' }}>{module.explanation}</p>
                                </div>
                            )}

                        </div>

                        {!showFeedback ? (
                            <button
                                onClick={checkAnswer}
                                disabled={selectedAnswer === null}
                                style={{
                                    background: selectedAnswer === null ? 'var(--bg-card)' : activeCourse.color,
                                    color: selectedAnswer === null ? 'var(--text-secondary)' : '#1E2235',
                                    border: 'none',
                                    padding: '1.25rem',
                                    borderRadius: '1rem',
                                    fontSize: '1.25rem',
                                    fontWeight: 'bold',
                                    cursor: selectedAnswer === null ? 'not-allowed' : 'pointer',
                                    width: '100%',
                                    marginTop: '2rem',
                                    transition: 'all 0.2s'
                                }}>
                                Check
                            </button>
                        ) : (
                            <button
                                onClick={handleNext}
                                style={{ background: activeCourse.color, color: '#1E2235', border: 'none', padding: '1.25rem', borderRadius: '1rem', fontSize: '1.25rem', fontWeight: 'bold', cursor: 'pointer', width: '100%', marginTop: '2rem' }}>
                                Continue
                            </button>
                        )}
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="dashboard-container" style={{ paddingBottom: '2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Learning Center 📚</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Short, interactive courses on growing up.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {courses.map((course) => (
                    <div key={course.id} onClick={() => openCourse(course)} style={{
                        background: 'var(--bg-card)',
                        borderRadius: '1rem',
                        padding: '1.5rem',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        cursor: 'pointer',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = `0 10px 15px -3px ${course.color}30`;
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1)';
                        }}
                    >
                        <div style={{
                            fontSize: '2.5rem',
                            width: '60px',
                            height: '60px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: `${course.color}20`,
                            borderRadius: '50%'
                        }}>
                            {course.icon}
                        </div>
                        <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>{course.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5', flexGrow: 1 }}>{course.description}</p>
                        <button style={{
                            background: course.color,
                            color: '#1E2235',
                            border: 'none',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            marginTop: 'auto',
                            transition: 'opacity 0.2s'
                        }}>
                            Start Course
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

// Sub-component for interactive breathing exercise
function BreathingExercise({ module, onComplete, color }) {
    const [phase, setPhase] = useState('Inhale'); // Inhale, Hold, Exhale
    const [timer, setTimer] = useState(4);
    const [cycles, setCycles] = useState(0);

    useEffect(() => {
        if (cycles >= 3) return; // End after 3 cycles

        const interval = setInterval(() => {
            setTimer((prev) => {
                if (prev <= 1) {
                    // Transition to next phase
                    if (phase === 'Inhale') { setPhase('Hold'); return 7; }
                    if (phase === 'Hold') { setPhase('Exhale'); return 8; }
                    if (phase === 'Exhale') { setPhase('Inhale'); setCycles(c => c + 1); return 4; }
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [phase, timer, cycles]);

    const isComplete = cycles >= 3;

    return (
        <div style={{ animation: 'fadeIn 0.3s ease-in', display: 'flex', flexDirection: 'column', minHeight: '50vh', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Take a Breath</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>{module.content}</p>

            <div style={{
                flexGrow: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                {!isComplete ? (
                    <>
                        <div style={{
                            width: '200px',
                            height: '200px',
                            borderRadius: '50%',
                            background: `${color}30`,
                            border: `4px solid ${color}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'column',
                            transition: 'all 1s ease-in-out',
                            transform: phase === 'Inhale' ? 'scale(1.2)' : phase === 'Exhale' ? 'scale(0.8)' : 'scale(1)'
                        }}>
                            <h3 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-primary)' }}>{phase}</h3>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: color }}>{timer}</div>
                        </div>
                        <p style={{ marginTop: '2rem', color: 'var(--text-secondary)' }}>Cycle {cycles + 1} of 3</p>
                    </>
                ) : (
                    <div style={{ animation: 'fadeIn 0.5s' }}>
                        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🍃</div>
                        <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Well done.</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Notice how your body feels.</p>
                    </div>
                )}
            </div>

            <button
                onClick={onComplete}
                disabled={!isComplete}
                style={{
                    background: !isComplete ? 'var(--bg-card)' : color,
                    color: !isComplete ? 'var(--text-secondary)' : '#1E2235',
                    border: 'none',
                    padding: '1.25rem',
                    borderRadius: '1rem',
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    cursor: !isComplete ? 'not-allowed' : 'pointer',
                    width: '100%',
                    marginTop: '2rem',
                    transition: 'all 0.2s'
                }}>
                {isComplete ? 'Continue' : 'Breathe to unlock...'}
            </button>
        </div>
    );
}

(() => {
    const widget = document.querySelector('[data-faq-chatbot]');
    if (!widget) return;

    const panel = widget.querySelector('#faqChatPanel');
    const toggle = widget.querySelector('.chatbot-toggle');
    const closeButton = widget.querySelector('.chatbot-close');
    const conversation = widget.querySelector('#chatbotMessages');
    const form = widget.querySelector('.chatbot-form');
    const input = widget.querySelector('#chatbotQuestion');
    if (!panel || !toggle || !closeButton || !conversation || !form || !input) return;

    const faqTopics = [
        {
            patterns: [
                /\bwho is hema\b/,
                /\bwho are you\b/,
                /\babout (?:hema|you|me)\b/,
                /\bbackground\b/,
                /\bintroduce\b/,
                /\bcampus ambassador\b/,
                /\bfollowers\b/,
                /\bfinal[- ]year student\b/
            ],
            answer: "I'm a final-year Computer Science Engineering student, Creative Developer, Graphic Designer and Technology Content Creator. I'm also a MyGov Campus Ambassador, with an Instagram audience of 5K+."
        },
        {
            patterns: [
                /\bwhat (?:kind of )?projects?\b/,
                /\bwhat do you build\b/,
                /\bwhat do you make\b/,
                /\bsolutions?\b/,
                /\bweb development\b/,
                /\bfull[- ]stack\b/,
                /\bai[- ]powered\b/,
                /\bllm applications?\b/,
                /\brag applications?\b/,
                /\bapi integrations?\b/,
                /\bautomation\b/
            ],
            answer: "I build web and full-stack applications, AI-powered solutions, API integrations and creative digital experiences. I also explore LLMs, RAG, automation and cloud technologies, from initial concept through implementation."
        },
        {
            patterns: [
                /\btechnolog(?:y|ies)\b/,
                /\btools?\b/,
                /\btech stack\b/,
                /\bskills?\b/,
                /\bprogramming languages?\b/,
                /\breact\b/,
                /\bpython\b/,
                /\bc\+\+\b/,
                /\baws\b/,
                /\blinux\b/,
                /\bnetworking\b/,
                /\brest apis?\b/,
                /\bgemini\b/,
                /\bvertex ai\b/,
                /\bbigquery\b/,
                /\bprompt engineering\b/,
                /\bai agents?\b/,
                /\bllms?\b/,
                /\brag\b/
            ],
            answer: "My toolkit includes React, HTML, CSS, C++, Python, AWS, Linux, Networking and REST APIs. I also explore Generative AI, LLMs, RAG and AI agents, with practical exposure to Gemini, Vertex AI, BigQuery and Prompt Engineering through the Google Cloud Gen AI Academy."
        },
        {
            patterns: [
                /\bprofessional experience\b/,
                /\bfreelance experience\b/,
                /\bwork experience\b/,
                /\bexperience\b/,
                /\bfreelanc(?:e|ing|er)\b/,
                /\binternational clients?\b/,
                /\b100 projects?\b/,
                /\bblackbucks\b/,
                /\binternship\b/,
                /\bhow many years\b/
            ],
            answer: "I have around 3 years of project development experience and over 2 years of freelancing with international clients. I've designed and developed 100+ projects, and completed a 12-week Cloud Computing and DevOps internship at Blackbucks Group."
        },
        {
            patterns: [
                /\bopen to\b/,
                /\bcollaborat(?:e|ion|ions)\b/,
                /\bopportunities\b/,
                /\bwork together\b/,
                /\bhire\b/,
                /\bconnect(?:ion)?\b/,
                /\bcontact\b/,
                /\breach out\b/,
                /\bemail\b/,
                /\blinked ?in\b/,
                /\binstagram\b/,
                /\bfreelance projects?\b/
            ],
            answer: "Absolutely! I'm open to freelance projects, collaborations and creative technology opportunities. You can reach me directly through email, LinkedIn or Instagram.",
            links: [
                { label: "Email", href: "mailto:satyanikhil24@gmail.com" },
                { label: "LinkedIn", href: "https://www.linkedin.com/in/hema-satya-nikhil-964313320" },
                { label: "Instagram @nikhilainavalli.tech", href: "https://www.instagram.com/nikhilainavalli.tech/" }
            ]
        }
    ];

    function findFaqAnswer(question) {
        const normalized = question.toLowerCase().replace(/[’']/g, '').trim();
        if (!normalized) return null;

        const ranked = faqTopics
            .map(topic => ({
                topic,
                score: topic.patterns.reduce((score, pattern) => score + Number(pattern.test(normalized)), 0)
            }))
            .filter(result => result.score > 0)
            .sort((first, second) => second.score - first.score);

        if (!ranked.length || (ranked[1] && ranked[0].score === ranked[1].score)) return null;
        return ranked[0].topic;
    }

    function appendMessage(text, sender, links) {
        const message = document.createElement('p');
        message.className = `chatbot-message chatbot-message--${sender}`;
        message.textContent = text;
        conversation.append(message);

        if (links && links.length) {
            const linkList = document.createElement('div');
            linkList.className = 'chatbot-answer-links';
            links.forEach(({ label, href }) => {
                const link = document.createElement('a');
                link.href = href;
                link.textContent = label;
                if (href.startsWith('https://')) {
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                }
                linkList.append(link);
            });
            conversation.append(linkList);
        }

        conversation.scrollTop = conversation.scrollHeight;
    }

    function submitQuestion(question) {
        const trimmedQuestion = question.trim();
        if (!trimmedQuestion) return;

        appendMessage(trimmedQuestion, 'user');
        const answer = findFaqAnswer(trimmedQuestion);
        if (answer) {
            appendMessage(answer.answer, 'assistant', answer.links);
        } else {
            appendMessage("I can only answer the five topics listed in the FAQs, and I don't send or save questions. For anything else, please contact Hema directly.", 'assistant', [
                { label: 'Email Hema', href: 'mailto:satyanikhil24@gmail.com' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hema-satya-nikhil-964313320' },
                { label: 'Instagram', href: 'https://www.instagram.com/nikhilainavalli.tech/' }
            ]);
        }
    }

    function setPanelOpen(isOpen) {
        panel.hidden = !isOpen;
        toggle.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) input.focus();
        else toggle.focus();
    }

    toggle.addEventListener('click', () => setPanelOpen(panel.hidden));
    closeButton.addEventListener('click', () => setPanelOpen(false));

    form.addEventListener('submit', event => {
        event.preventDefault();
        submitQuestion(input.value);
        input.value = '';
        input.focus();
    });

    conversation.addEventListener('click', event => {
        const suggestion = event.target.closest('button[data-question]');
        if (!suggestion) return;
        submitQuestion(suggestion.dataset.question);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !panel.hidden) setPanelOpen(false);
    });
})();

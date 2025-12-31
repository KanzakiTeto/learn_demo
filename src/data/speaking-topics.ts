export interface SpeakingTopic {
    id: string;
    part: 1 | 2 | 3;
    title: string;
    questions: string[];
    cueCard?: {
        topic: string;
        bullets: string[];
    };
}

export const speakingTopics: SpeakingTopic[] = [
    // PART 1
    {
        id: 'p1-work-study',
        part: 1,
        title: 'Work & Study',
        questions: [
            "Do you work or are you a student?",
            "Why did you choose this job/course?",
            "What do you like most about your job/studies?",
            "Is there anything you dislike about it?",
            "Do you plan to continue in this field in the future?"
        ]
    },
    {
        id: 'p1-hometown',
        part: 1,
        title: 'Hometown',
        questions: [
            "Where is your hometown?",
            "What is special about your hometown?",
            "Is it a good place for young people to live?",
            "How has your hometown changed in recent years?"
        ]
    },

    // PART 2
    {
        id: 'p2-book',
        part: 2,
        title: 'Describe a Book',
        questions: [],
        cueCard: {
            topic: "Describe a book you read that you found useful.",
            bullets: [
                "What the book is",
                "When you read it",
                "Why you read it",
                "Explain why you found it useful"
            ]
        }
    },
    {
        id: 'p2-person',
        part: 2,
        title: 'Describe a Person',
        questions: [],
        cueCard: {
            topic: "Describe a person who has influenced you.",
            bullets: [
                "Who this person is",
                "How you know them",
                "What they did to influence you",
                "Explain how you feel about them"
            ]
        }
    },

    // PART 3
    {
        id: 'p3-reading',
        part: 3,
        title: 'Reading Habits (Follow-up to Book)',
        questions: [
            "Do people in your country like reading?",
            "Do you think libraries are still important today?",
            "What kind of books do children like to read?",
            "How has the internet changed people's reading habits?"
        ]
    }
];

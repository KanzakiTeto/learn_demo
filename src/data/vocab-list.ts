export interface VocabWord {
    id: string;
    word: string;
    definition: string;
    example: string;
    type: string;
}

export interface VocabTopic {
    id: string;
    title: string;
    description: string;
    words: VocabWord[];
}

export const vocabTopics: VocabTopic[] = [
    {
        id: 'environment',
        title: 'Environment',
        description: 'Climate change, conservation, and nature.',
        words: [
            {
                id: 'v1',
                word: 'Biodiversity',
                type: 'noun',
                definition: 'The variety of plant and animal life in the world or in a particular habitat.',
                example: 'Climate change is threatening the biodiversity of the Amazon rainforest.'
            },
            {
                id: 'v2',
                word: 'Sustainable',
                type: 'adj',
                definition: 'Able to be maintained at a certain rate or level without depleting resources.',
                example: 'We need to switch to sustainable energy sources like solar and wind.'
            },
            {
                id: 'v3',
                word: 'Contamination',
                type: 'noun',
                definition: 'The action or state of making or being made impure by polluting or poisoning.',
                example: 'The contamination of the river has killed many fish.'
            }
        ]
    },
    {
        id: 'technology',
        title: 'Technology',
        description: 'Innovation, digital world, and future trends.',
        words: [
            {
                id: 't1',
                word: 'Artificial Intelligence',
                type: 'noun',
                definition: 'Computer systems able to perform tasks that normally require human intelligence.',
                example: 'Artificial intelligence is transforming the healthcare industry.'
            },
            {
                id: 't2',
                word: 'Obsolete',
                type: 'adj',
                definition: 'No longer produced or used; out of date.',
                example: 'DVD players have become almost obsolete in the age of streaming.'
            }
        ]
    },
    {
        id: 'education',
        title: 'Education',
        description: 'Learning, schools, and academic development.',
        words: [
            {
                id: 'e1',
                word: 'Curriculum',
                type: 'noun',
                definition: 'The subjects comprising a course of study in a school or college.',
                example: 'The school board decided to update the math curriculum.'
            },
            {
                id: 'e2',
                word: 'Pedagogy',
                type: 'noun',
                definition: 'The method and practice of teaching.',
                example: 'Modern pedagogy focuses more on student-centered learning.'
            }
        ]
    }
];

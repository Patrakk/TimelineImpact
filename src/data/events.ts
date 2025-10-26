type Event = {
    id: number;
    name: string;
    score: number;
    cycle: number;
}

export const events: Event[] = [
    {
        id: 1,
        name: "Bonus quotidien",
        score: 10,
        cycle: 2,
    },
    {
        id: 2,
        name: "Livraison",
        score: 15,
        cycle: 3,
    },
    {
        id: 3,
        name: "Prime productivité",
        score: 20,
        cycle: 5,
    },
    {
        id: 4,
        name: "Maintenance système",
        score: -5,
        cycle: 7,
    },
    {
        id: 5,
        name: "Inspection qualité",
        score: -8,
        cycle: 10,
    },
];
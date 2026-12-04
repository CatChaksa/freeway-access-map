let places = [
    {
        id: 1,
        name: "Музей медуз",
        address: "вул. Велика Васильківська, 12",
        accessibility: "none",
        accessibilityLabel: "🔴 Недоступно",
        hours: "10:00 — 18:00 (щодня)",
        image: "images/museum.jpg",
        description: "Вхід має велику кількість сходинок.",
        hasRamp: false,
        hasElevator: false,
        hasAccessibleToilet: false
    },
    {
        id: 2,
        name: "Парк Шевченка",
        address: "вул. Тараса Шевченка, 1",
        accessibility: "full",
        accessibilityLabel: "🟢 Повністю доступно",
        hours: "24/7",
        image: "images/park.jpg",
        description: "Рівні алеї, пандуси.",
        hasRamp: true,
        hasElevator: false,
        hasAccessibleToilet: true
    }
];

export const storage = {
    getAll: () => places,
    getById: (id) => places.find(p => p.id === id),
    create: (newPlace) => {
        const place = { ...newPlace, id: Date.now() };
        places.push(place);
        return place;
    },
    update: (id, updatedPlace) => {
        const index = places.findIndex(p => p.id === id);
        if (index === -1) return null;
        places[index] = { ...places[index], ...updatedPlace, id };
        return places[index];
    },
    delete: (id) => {
        const index = places.findIndex(p => p.id === id);
        if (index === -1) return false;
        places.splice(index, 1);
        return true;
    }
};
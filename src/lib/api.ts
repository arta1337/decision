
export type DecisionType = 'eat' | 'drink' | 'watch' | 'learn' | 'do';

export interface DecisionItem {
    id: string;
    type: DecisionType;
    title: string;
    description: string;
    imageUrl?: string;
    infoUrl?: string; // YouTube, Recipe source, MyAnimeList, etc.
    tags?: string[];
}

// Fallback activities since BoredAPI is down
const activities = [
    "Learn how to fold a paper crane",
    "Write a letter to your future self",
    "Go for a run",
    "Clean out your closet",
    "Learn to juggle",
    "Listen to a new podcast",
    "Go to a local park",
    "Organize your bookshelf",
    "Learn a new recipe",
    "Do a puzzle",
    "Start a blog",
    "Learn a magic trick",
    "Watch a classic movie",
    "Take a nap",
    "Write a poem",
    "Draw something",
    "Learn a few phrases in a new language",
    "Meditate for 10 minutes",
    "Call a friend you haven't spoken to in a while",
    "Plan a dream vacation"
];

async function fetchMeal(): Promise<DecisionItem> {
    try {
        const res = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
        const data = await res.json();
        const meal = data.meals[0];
        return {
            id: meal.idMeal,
            type: 'eat',
            title: meal.strMeal,
            description: `Category: ${meal.strCategory}. Area: ${meal.strArea}.`,
            imageUrl: meal.strMealThumb,
            infoUrl: meal.strYoutube || meal.strSource,
            tags: [meal.strCategory, meal.strArea].filter(Boolean)
        };
    } catch (error) {
        console.error("Error fetching meal:", error);
        throw new Error("Failed to find something to eat.");
    }
}

async function fetchCocktail(): Promise<DecisionItem> {
    try {
        const res = await fetch('https://www.thecocktaildb.com/api/json/v1/1/random.php');
        const data = await res.json();
        const drink = data.drinks[0];
        return {
            id: drink.idDrink,
            type: 'drink',
            title: drink.strDrink,
            description: `Glass: ${drink.strGlass}. ${drink.strInstructions}`,
            imageUrl: drink.strDrinkThumb,
            tags: [drink.strCategory, drink.strAlcoholic].filter(Boolean)
        };
    } catch (error) {
        console.error("Error fetching cocktail:", error);
        throw new Error("Failed to find a drink.");
    }
}

async function fetchAnime(): Promise<DecisionItem> {
    try {
        const res = await fetch('https://api.jikan.moe/v4/random/anime');
        const data = await res.json();
        const anime = data.data;
        return {
            id: String(anime.mal_id),
            type: 'watch',
            title: anime.title,
            description: anime.synopsis ? anime.synopsis.slice(0, 200) + '...' : 'No synopsis available.',
            imageUrl: anime.images.jpg.large_image_url,
            infoUrl: anime.url,
            tags: anime.genres.map((g: any) => g.name).slice(0, 3)
        };
    } catch (error) {
        console.error("Error fetching anime:", error);
        // Fallback if rate limited
        return {
            id: 'fallback-anime',
            type: 'watch',
            title: 'Spirited Away',
            description: 'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.',
            imageUrl: 'https://cdn.myanimelist.net/images/anime/6/79597l.jpg',
            infoUrl: 'https://myanimelist.net/anime/199/Sen_to_Chihiro_no_Kamikakushi'
        }
    }
}

async function fetchFact(): Promise<DecisionItem> {
    try {
        const res = await fetch('https://uselessfacts.jsph.pl/random.json?language=en');
        const data = await res.json();
        return {
            id: data.id,
            type: 'learn',
            title: 'Did you know?',
            description: data.text,
            imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1000&auto=format&fit=crop', // Generic "learning" image
            infoUrl: data.source_url
        };
    } catch (error) {
        console.error("Error fetching fact:", error);
        return {
            id: 'fallback-fact',
            type: 'learn',
            title: 'Random Fact',
            description: 'Honey never spoils. Archaeologists have found pots of honey in ancient Egyptian tombs that are over 3,000 years old and are still perfectly edible.',
            imageUrl: 'https://images.unsplash.com/photo-1587049352857-8a5e54d54d48?q=80&w=1000&auto=format&fit=crop'
        }
    }
}

function getRandomActivity(): DecisionItem {
    const activity = activities[Math.floor(Math.random() * activities.length)];
    return {
        id: String(Date.now()),
        type: 'do',
        title: 'Do Something New',
        description: activity,
        imageUrl: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=1000&auto=format&fit=crop' // Generic activity image
    }
}

export async function getDecision(type: DecisionType): Promise<DecisionItem> {
    switch (type) {
        case 'eat':
            return fetchMeal();
        case 'drink':
            return fetchCocktail();
        case 'watch':
            return fetchAnime();
        case 'learn':
            return fetchFact();
        case 'do':
            return Promise.resolve(getRandomActivity());
        default:
            throw new Error("Unknown decision type");
    }
}

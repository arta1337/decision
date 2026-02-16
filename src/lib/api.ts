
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

const movies = [
    { id: '1', title: 'The Shawshank Redemption', description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.', imageUrl: 'https://image.tmdb.org/t/p/original/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', infoUrl: 'https://www.imdb.com/title/tt0111161/' },
    { id: '2', title: 'The Godfather', description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.', imageUrl: 'https://image.tmdb.org/t/p/original/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', infoUrl: 'https://www.imdb.com/title/tt0068646/' },
    { id: '3', title: 'The Dark Knight', description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.', imageUrl: 'https://image.tmdb.org/t/p/original/qJ2tW6WMUDux911r6m7haRef0WH.jpg', infoUrl: 'https://www.imdb.com/title/tt0468569/' },
    { id: '4', title: 'Pulp Fiction', description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.', imageUrl: 'https://image.tmdb.org/t/p/original/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', infoUrl: 'https://www.imdb.com/title/tt0110912/' },
    { id: '5', title: 'Inception', description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.', imageUrl: 'https://image.tmdb.org/t/p/original/9gk7admal4zlEfbE5JLHOzxS0M0.jpg', infoUrl: 'https://www.imdb.com/title/tt1375666/' },
    { id: '6', title: 'Fight Club', description: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more.', imageUrl: 'https://image.tmdb.org/t/p/original/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg', infoUrl: 'https://www.imdb.com/title/tt0137523/' },
    { id: '7', title: 'Forrest Gump', description: 'The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate and other historical events unfold through the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.', imageUrl: 'https://image.tmdb.org/t/p/original/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg', infoUrl: 'https://www.imdb.com/title/tt0109830/' },
    { id: '8', title: 'The Matrix', description: 'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.', imageUrl: 'https://image.tmdb.org/t/p/original/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', infoUrl: 'https://www.imdb.com/title/tt0133093/' },
    { id: '9', title: 'Interstellar', description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', imageUrl: 'https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', infoUrl: 'https://www.imdb.com/title/tt0816692/' },
    { id: '10', title: 'Spirited Away', description: 'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.', imageUrl: 'https://image.tmdb.org/t/p/original/39wmItIWsg5sZMyRUKG525Da8lz.jpg', infoUrl: 'https://www.imdb.com/title/tt0245429/' },
    { id: '11', title: 'Everything Everywhere All At Once', description: 'A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save the existence by exploring other universes and connecting with the lives she could have led.', imageUrl: 'https://image.tmdb.org/t/p/original/rKvCys0f9IIprDEUcSX7DdnTyrM.jpg', infoUrl: 'https://www.imdb.com/title/tt6710474/' },
    { id: '12', title: 'Parasite', description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.', imageUrl: 'https://image.tmdb.org/t/p/original/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', infoUrl: 'https://www.imdb.com/title/tt6751668/' },
];

async function fetchMovie(): Promise<DecisionItem> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const movie = movies[Math.floor(Math.random() * movies.length)];
    return {
        id: movie.id,
        type: 'watch',
        title: movie.title,
        description: movie.description,
        imageUrl: movie.imageUrl,
        infoUrl: movie.infoUrl,
        tags: ['Movie', 'Classic']
    };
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
            return fetchMovie();
        case 'learn':
            return fetchFact();
        case 'do':
            return Promise.resolve(getRandomActivity());
        default:
            throw new Error("Unknown decision type");
    }
}

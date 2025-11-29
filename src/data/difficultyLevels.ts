interface DifficultyConfig {
    name: string;
    xpMultiplier: number;
    color: string;
}

export const difficultyLevels: Record<number, DifficultyConfig> = {
    1: { name: 'Trivial', xpMultiplier: 1.0, color: '#BDBDBD' },
    2: { name: 'Easy', xpMultiplier: 1.2, color: '#66BB6A' },
    3: { name: 'Medium', xpMultiplier: 1.5, color: '#FFEE58' },
    4: { name: 'Hard', xpMultiplier: 2.0, color: '#FFA726' },
    5: { name: 'Expert', xpMultiplier: 3.0, color: '#EF5350' },
};

export const getDifficultyConfig = (level: number): DifficultyConfig => {
    return difficultyLevels[level] || difficultyLevels[1];
};

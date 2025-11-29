import { HabitCategory } from '../types';

interface CategoryConfig {
    name: string;
    color: string;
    icon: string; // Or some other icon identifier
}

export const habitCategories: Record<HabitCategory, CategoryConfig> = {
    health: { name: 'Health & Wellness', color: '#4CAF50', icon: 'heart' },
    fitness: { name: 'Fitness & Exercise', color: '#FF9800', icon: 'fitness' },
    mind: { name: 'Mindfulness & Mental Health', color: '#2196F3', icon: 'brain' },
    skills: { name: 'Skills & Personal Growth', color: '#9C27B0', icon: 'school' },
    social: { name: 'Social & Relationships', color: '#E91E63', icon: 'account-group' },
    chores: { name: 'Home & Chores', color: '#795548', icon: 'home' },
};

export const getCategoryConfig = (category: HabitCategory): CategoryConfig => {
    return habitCategories[category] || { name: 'General', color: '#9E9E9E', icon: 'help' };
};

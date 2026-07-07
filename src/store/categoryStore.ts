import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Category {
  id: string;
  name: string;
  color: string;
  tags: string[];
}

interface CategoryState {
  categories: Category[];
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, data: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addTag: (categoryId: string, tag: string) => void;
  removeTag: (categoryId: string, tag: string) => void;
}

const defaultCategories: Category[] = [
  { id: 'cat_1', name: 'TOOLS', color: 'from-cyan-400 to-sky-400', tags: ['FREE', 'PAID'] },
  { id: 'cat_2', name: 'MOD APK', color: 'from-pink-400 to-rose-400', tags: ['FREE', 'PAID'] },
  { id: 'cat_3', name: 'CHEATS', color: 'from-yellow-400 to-amber-400', tags: ['FREE', 'PAID'] },
  { id: 'cat_4', name: 'COURSES', color: 'from-green-400 to-emerald-400', tags: ['FREE', 'PAID'] },
];

export const useCategoryStore = create<CategoryState>()(
  persist(
    (set) => ({
      categories: defaultCategories,
      addCategory: (category) => set((state) => ({
        categories: [...state.categories, { ...category, id: Date.now().toString() }]
      })),
      updateCategory: (id, data) => set((state) => ({
        categories: state.categories.map(c => c.id === id ? { ...c, ...data } : c)
      })),
      deleteCategory: (id) => set((state) => ({
        categories: state.categories.filter(c => c.id !== id)
      })),
      addTag: (categoryId, tag) => set((state) => ({
        categories: state.categories.map(c => c.id === categoryId && !c.tags.includes(tag) ? { ...c, tags: [...c.tags, tag] } : c)
      })),
      removeTag: (categoryId, tag) => set((state) => ({
        categories: state.categories.map(c => c.id === categoryId ? { ...c, tags: c.tags.filter(t => t !== tag) } : c)
      }))
    }),
    {
      name: 'ashborn-categories'
    }
  )
);

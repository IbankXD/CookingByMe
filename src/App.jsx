import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { RecipeProvider } from './context/RecipeContext';
import ProtectedRoute from './components/ProtectedRoute';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import AuthPage from './features/auth/AuthPage';
import HomePage from './features/recipes/HomePage';
import RecipesPage from './features/recipes/RecipesPage';
import AddRecipePage from './features/recipes/AddRecipePage';
import EditRecipePage from './features/recipes/EditRecipePage';
import RecipeDetailPage from './features/recipes/RecipeDetailPage';
import FavoritesPage from './features/favorites/FavoritesPage';
import CategoriesPage from './features/categories/CategoriesPage';
import FridgePage from './features/fridge/FridgePage';

// Layout with Navbar and Sidebar for protected routes
function MainLayout() {
    return (
        <div className="min-vh-100 d-flex flex-column">
            <Navbar />
            <div className="container-fluid flex-grow-1 px-2 px-md-3">
                <div className="row g-2 g-md-3">
                    <div className="col-md-4 col-lg-3 col-xl-2">
                        <Sidebar />
                    </div>
                    <div className="col-md-8 col-lg-9 col-xl-10">
                        <main className="content-area">
                            <Outlet />
                        </main>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <RecipeProvider>
                <BrowserRouter>
                    <Routes>
                        {/* Public Route */}
                        <Route path="/login" element={<AuthPage />} />

                        {/* Protected Routes */}
                        <Route 
                            element={
                                <ProtectedRoute>
                                    <MainLayout />
                                </ProtectedRoute>
                            }
                        >
                            <Route path="/" element={<HomePage />} />
                            <Route path="/recipes" element={<RecipesPage />} />
                            <Route path="/recipes/new" element={<AddRecipePage />} />
                            <Route path="/recipes/:id" element={<RecipeDetailPage />} />
                            <Route path="/recipes/:id/edit" element={<EditRecipePage />} />
                            <Route path="/favorites" element={<FavoritesPage />} />
                            <Route path="/fridge" element={<FridgePage />} />
                            <Route 
                                path="/categories" 
                                element={
                                    <ProtectedRoute allowedRoles={['admin']}>
                                        <CategoriesPage />
                                    </ProtectedRoute>
                                } 
                            />
                        </Route>

                        {/* Fallback */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </BrowserRouter>
            </RecipeProvider>
        </AuthProvider>
    );
}
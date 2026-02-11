import { Routes, Route } from 'react-router';
import HomePage from './pages/home/Home';
import ContactsPage from './pages/contacts/Contacts';
import ProfilePage from './pages/profile/ProfilePage';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import Header from "./components/header/header.tsx";

function App() {
    return (
        <div>
            <Header />
            <div className="container">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/contacts" element={<ContactsPage />} />

                    <Route
                        path="/profile"
                        element={
                            <PrivateRoute>
                                <ProfilePage />
                            </PrivateRoute>
                        }
                    />
                </Routes>
            </div>
        </div>
    );
}

export default App;
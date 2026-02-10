import HomePage from "./pages/home/Home.tsx"
import Header from "./components/header/header.tsx";
import {Routes, Route} from "react-router";
import ContactsPage from "./pages/contacts/Contacts.tsx";
import ProfilePage from "./pages/profile/ProfilePage.tsx";

function App() {

    return (
        <div className={""}>
            <Header/>
            <div className={"container"}>

            <Routes>
                <Route path={"/"} element={<HomePage/>}/>
                <Route path={"/contacts"} element={<ContactsPage/>}/>
                <Route path={"/profile"} element={<ProfilePage/>}/>

            </Routes>
            </div>
        </div>
    )
}

export default App

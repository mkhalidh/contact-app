import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { CiSearch, CiCirclePlus } from "react-icons/ci";
import { db } from "./config/Firebase";
import { collection, onSnapshot } from "firebase/firestore";
import ContactCard from "./components/ContactCard";
import AddAndUpdateContact from "./components/Model/AddAndUpdateContact";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Toaster } from "react-hot-toast";
import useDisclose from "./components/hooks/useDisclose";

const App = () => {
  const [contacts, setContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // For search filtering
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const contactsRef = collection(db, "contacts");

    const unsubscribe = onSnapshot(
      contactsRef,
      (snapshot) => {
        const contactList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setContacts(contactList);
        setIsLoading(false);
      },
      (error) => {
        console.error("Error fetching contacts:", error);
        setIsLoading(false);
      }
    );

    return () => unsubscribe(); // Cleanup listener on unmount
  }, []);

  const { isOpen, onOpen, onClose } = useDisclose();

  // Handle search input change
  const handleSearch = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  // Filter contacts based on search term
  const displayedContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchTerm)
  );

  return (
    <div className="px-4 max-w-[360px] mx-auto">
      <Toaster position="top-right" reverseOrder={false} />
      <Navbar />

      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="flex relative items-center flex-grow">
          <CiSearch className="text-white text-3xl absolute ml-1" />
          <input
            onChange={handleSearch}
            type="text"
            className="bg-transparent border border-white h-10 flex-grow rounded-md
            text-white pl-9 poppins-light outline-none"
            placeholder="Search Contact"
          />
        </div>
        <CiCirclePlus
          className="text-white text-5xl cursor-pointer"
          onClick={onOpen}
        />
      </div>

      {/* Show Skeletons When Loading */}
      {isLoading ? (
        <div>
          {[...Array(10)].map((_, index) => (
            <ContactCard key={index} isLoading={true} />
          ))}
        </div>
      ) : (
        <div>
          {displayedContacts.length > 0 ? (
            displayedContacts.map((contact) => (
              <ContactCard
                contact={contact}
                key={contact.id}
                isLoading={false}
              />
            ))
          ) : (
            <div className="text-white text-center mt-4 flex flex-col justify-center items-center gap-2">
              <img
                className="w-[30%]"
                src="/Hands Contact.png"
                alt="contact "
              />
              <p>No contacts found.</p>
            </div>
          )}
        </div>
      )}

      <AddAndUpdateContact isOpen={isOpen} onClose={onClose} />
    </div>
  );
};

export default App;

import React from "react";
import { IoTrashOutline } from "react-icons/io5";
import { FaUserEdit } from "react-icons/fa";
import { HiOutlineUserCircle } from "react-icons/hi";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../config/Firebase";
import useDisclose from "./hooks/useDisclose";
import AddAndUpdateContact from "./Model/AddAndUpdateContact";
import toast from "react-hot-toast";

const ContactCard = ({ contact, isLoading }) => {
  // Custom hooks
  const { isOpen, onOpen, onClose } = useDisclose();

  const deleteContact = async (id) => {
    if (!id) {
      toast.error("Invalid contact ID!");
      return;
    }

    try {
      const contactRef = doc(db, "contacts", id);
      await deleteDoc(contactRef);
      toast.success("Contact deleted successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete contact.");
    }
  };

  return (
    <div
      className="flex items-center mt-2 bg-yellow p-3 rounded-lg gap-2 justify-between"
      key={contact?.id}
    >
      {/* Profile Icon */}
      {isLoading ? (
        <Skeleton circle height={40} width={40} />
      ) : (
        <HiOutlineUserCircle className="text-4xl text-dark-yellow" />
      )}

      {/* Name and Email */}
      <div className="text-black poppins-light">
        {isLoading ? (
          <>
            <Skeleton width={120} height={20} />
            <Skeleton width={160} height={14} />
          </>
        ) : (
          <>
            <h1 className="poppins-medium">{contact?.name}</h1>
            <p className="text-xs -mt-1 inter tracking-wider">
              {contact?.email}
            </p>
          </>
        )}
      </div>

      {/* Icons for Edit & Delete */}
      <div className="flex text-2xl gap-2 ml-12">
        {isLoading ? (
          <>
            <Skeleton className="-translate-x-3" width={20} height={24} />
            <Skeleton className="-translate-x-2" width={20} height={24} />
          </>
        ) : (
          <>
            <FaUserEdit
              onClick={onOpen}
              className="text-orange cursor-pointer"
            />
            <IoTrashOutline
              className="cursor-pointer text-red-600"
              onClick={() => deleteContact(contact.id)}
            />
          </>
        )}
      </div>

      {/* Modal for Adding/Updating Contact */}
      <AddAndUpdateContact
        contact={contact}
        isUpdate={true}
        isOpen={isOpen}
        onClose={onClose}
      />
    </div>
  );
};

export default ContactCard;

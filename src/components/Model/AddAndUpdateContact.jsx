import React from "react";
import Modal from "./Modal";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { db } from "../../config/Firebase";
import toast from "react-hot-toast";
import * as Yup from "yup";


const contactValidation = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid Email").required("Email is required"),
});

const AddAndUpdateContact = ({ isOpen, onClose, isUpdate, contact }) => {
  const addContact = async (contact) => {
    try {
      const contactRef = collection(db, "contacts");
      await addDoc(contactRef, contact);
      onClose();
      toast.success("Contact Added Successfully!");   
    } catch (error) {
      console.error(error);
      toast.error("Failed to add contact.");
    }
  };

  const updateContact = async (updatedContact, id) => {
    try {
      if (!id) {
        toast.error("Invalid contact ID!");
        return;
      }
      const contactRef = doc(db, "contacts", id);
      await updateDoc(contactRef, updatedContact);
      onClose();
      toast.success("Contact Updated Successfully!");
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update contact.");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Formik
        validationSchema={contactValidation}
        enableReinitialize
        initialValues={{
          name: isUpdate ? contact?.name || "" : "",
          email: isUpdate ? contact?.email || "" : "",
        }}
        onSubmit={async (values, { resetForm }) => {
          if (isUpdate) {
            await updateContact(
              { name: values.name, email: values.email },
              contact.id
            );
          } else {
            await addContact({ name: values.name, email: values.email });
          }
          resetForm();
        }}
      >
        <Form className="flex flex-col gap-2">
          <div className="flex flex-col gap-1">
            <label htmlFor="name">Name:</label>

            <Field
              name="name"
              type="text"
              className="border border-1 rounded-sm h-10 p-2"
            />
            <div className="text-red-500 text-xs">
              <ErrorMessage name="name" />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email">Email:</label>
            <Field
              type="email"
              name="email"
              className="border border-1 rounded-sm h-10 p-2"
            />

            <div className="text-red-500 text-xs">
              <ErrorMessage name="email" />
            </div>
          </div>

          <button
            type="submit"
            className="self-end bg-orange p-2 text-sm rounded-lg"
          >
            {isUpdate ? "Update" : "Add"} Contact
          </button>
        </Form>
      </Formik>
    </Modal>
  );
};

export default AddAndUpdateContact;

import { create } from "zustand";
import { v4 as uuidv4} from "uuid";


// Set is zustand's internal function to update the store just like setState
const useMessagesStore = create((set) => ({
    // initial sate to store messages globally
    messages: [
        // An example message object
        {name: "John", email: "john@email.com", id: uuidv4()},
        {name: "paul", email: "paul@email.com", id: uuidv4()},
        {name: "peter", email: "peter@email.com", id: uuidv4()}
    ]

    // Function to add a new message to the store
    ,addNewMessage: (newMessage) => set((state) => ({
        messages: [...state.messages, {...newMessage,id:uuidv4()}]
    })),

    // Edit function to update a message in the store
    editMessage: (msgId, newDetails) =>
        set((state) => ({
            messages: state.messages.map((msg) =>
            msg.id === msgId ? { ...msg, ...newDetails } : msg
          ),
        })),

    // Delete function to remove a message from the store
    deleteMessage: (msgId) =>
        set((state) => ({
            messages: state.messages.filter((msg) => msg.id !== msgId)
        }))

}))

export default useMessagesStore;
/**
DB: 
id : objectId
title : varchar
content: text
UserId : objectId

C R U D

    type User {
        _id: ID
        name: String
        email: String
        password: String
    }
 */

import Note from "../models/Note.js";

const noteTypeDefs = `#graphql

    type Note {
        _id: ID
        title: String
        content: String
        userId: ID
    }

    input NoteInput {
        title: String
        content: String
    }

    type Query {
        getNotes: [Note]
    }

    type Mutation {
        addNote(payload: NoteInput): Note
    }

`;

const noteResolvers = {
    Mutation: {
        addNote: async (parent, args, contextValue, info) => {
            const {payload} = args

            // need add authentication to get the user id (and also user details) -> later just change to one use auth
            const userId = "6b12e75cfb064a0349292c9c"

            const newNote = await Note.addNote(payload, userId)
            return newNote
        }
    }
}

export {noteTypeDefs, noteResolvers}

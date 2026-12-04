import { DB } from '@mongoloquent/core';
import { ObjectId } from 'mongodb';

// const notes = await DB.collection("notes").get();

export default class Note {
    static getCollection() {
        const collection = DB.collection("notes")
        return collection
    }

    static async getNotes() {
        const collection = this.getCollection()

        const noteData = await collection.lookup({
            'from': 'users',
            'localField': '_id',
            'foreignField': 'userId',
            'as': 'notes'
        }).get()

        return noteData
    }

    static async getNotesById(noteId) {
        const collection = this.getCollection()

        const note_id = new ObjectId(noteId)

        const data = await collection.where("_id", note_id).first();
        return data
    }

    static async addNote(payload, userId) {
        const collection = this.getCollection()

        const { title, content } = payload
        if (!title) throw new Error("Title required")

        const user_id = new ObjectId(userId)

        const body = {
            title,
            content,
            userId: user_id
        }

        const newNote = await collection.insert(body)
        return {
            _id: newNote._id,
            ...body
        }
    }
}
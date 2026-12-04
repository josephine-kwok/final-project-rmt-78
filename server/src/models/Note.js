import { DB } from '@mongoloquent/core';
import { ObjectId } from 'mongodb';

// const notes = await DB.collection("notes").get();

export default class Note {
    static getCollection() {
        const collection = DB.collection("notes")
        return collection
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
"use client";
import React, { useState } from 'react'
import toast from "react-hot-toast";

function NoteClient({ initialNotes }) {
    const [notes, setNotes] = useState(initialNotes)
    const [title, setTitle] = useState("");
    const [content, setcontent] = useState("");
    const [loading, setLoading] = useState(false);

    const createNote = async (e) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) return;
        setLoading(true)
        try {
            const response = await fetch("/api/note",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ title, content })
                })
            const result = await response.json()
            console.log(result)
            if (result.Success) {
                // setNotes([result.note, ...notes])
                setNotes((prev) => [result.data, ...prev])
                console.log("Create note  notes: -> ", notes)
                setTitle("")
                setcontent("")
                toast.success("Note created successfully!")
            }
            setLoading(false)
        }
        catch (e) {
            console.log("Error:", e)

        }
    }
    const deleteNote = async (id) => {
        // console.log("Delete note with id: ", id)
        try {
            const response = await fetch(`/api/note/${id}`,
                {
                    method: "DELETE"
                }
            )
            const result = await response.json()
            // console.log("Delete note: -> ",result)
            if (result.Success) {
                setNotes((note) => note.filter((n) => n._id !== id))
                toast.success("Note Deleted successfully!")
            }
        } catch (e) {
            console.log("Error:", e)

        }
    }

        return (
            <div className='space-y-6'>
                <form onSubmit={createNote} className='bg-white p-6 rounded-lg shadow-md'>
                    <h2 className='text-xl text-gray-800 font-semibold mb-4'>
                        Create New Note
                    </h2>
                    <div className='space-y-4'>
                        <input
                            type="text"
                            placeholder='Note Title'
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 test-gray-800'
                            required
                        />
                        <textarea
                            placeholder='Node Content'
                            value={content}
                            onChange={(e) => setcontent(e.target.value)}
                            rows={4}
                            className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800'
                        />
                        <button
                            type='submit'
                            disabled={loading}
                            className='bg-blue-500  text-white px-6 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50'
                        >
                            {loading ? "Creating..." : "create Note"}
                        </button>

                    </div>
                </form>

                <div className='space-y-6'>
                    <h2 className='text-xl font-semibold'>
                        Your Notes ({notes.length})
                    </h2>
                    {
                        notes.length > 0 ? (
                            <div className='space-y-4'>
                                {notes?.filter(Boolean).map((note) => (
                                    <div
                                        key={note._id}
                                        className='bg-white p-6 rounded-lg shadow-md'
                                    >
                                        <div className='flex justify-between items-start mb-2'>
                                            <h3 className='text-lg font-semibold'>
                                                {note.title}
                                            </h3>

                                            <div className='space-x-2'>
                                                <button className='text-blue-500 hover:text-blue-700 text-sm'>
                                                    Edit
                                                </button>

                                                <button className='text-red-500 hover:text-red-700 text-sm'
                                                    onClick={() => { deleteNote(note._id) }}>
                                                    Delete
                                                </button>
                                            </div>
                                        </div>

                                        <p className='text-gray-700 mb-2'>
                                            {note.content}
                                        </p>

                                        <p className='text-sm text-gray-500'>
                                            Created:{" "}
                                            {/* {new Date(note.createdAt).toLocaleDateString()} */}
                                            {new Date(note.createdAt).toISOString().split("T")[0]}
                                        </p>

                                        {note.updatedAt !== note.createdAt && (
                                            <p className='text-sm text-gray-500'>
                                                Updated:{" "}
                                                {new Date(note.updatedAt).toDateString()}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p>No Notes Found</p>
                        )
                    }
                </div>

            </div>
        )
    }

    export default NoteClient
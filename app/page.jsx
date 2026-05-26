import Image from "next/image";
import dbConnect from "@/lib/db";
import NoteClient from "./component/NoteClient";
import Note  from "@/moduls/Note"

async function  getnotes()
{

  const db = await dbConnect();
  // console.log(db)
  const notes = await Note.find({}).sort({CreatedAt:-1}).lean();
  return notes.map((note)=>({
    ...note,
    _id:note._id.toString()
  }))

}

export default async function Home() {

  const notes = await getnotes() 

  return (

    <div className="container mx-auto p-4">
      <div className=" text-black text-3xl font-bold mb-6">
        Note App
      </div>
      <div>
        <NoteClient initialNotes={notes}/>
      </div>
    </div>
    
  );
}

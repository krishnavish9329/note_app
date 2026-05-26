import dbconnect from "@/lib/db";
import Note from "@/moduls/Note"
import { NextResponse } from "next/server";

export async function DELETE(params) {
    const id = params.id;
    const db = await dbconnect();
    console.log("Db note id: server -> ", db)
    const note  = Note.findByIdAndDelete({id});
    console.log("Delete note Server: -> ",note)
    if(!note)
    {
       return NextResponse.json({Success : false, error: error.message}, { status:400});
    }
    return NextResponse.json({Success : true, message:"Successfully note Remove"}, { status:200});
}
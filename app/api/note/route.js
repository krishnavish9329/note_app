import dbconnect from "@/lib/db";
import Note from "@/moduls/Note"
import { NextResponse } from "next/server";

export async function GET(){
    try {
        await dbconnect();
        const notes = await Note.find({});
        return NextResponse.json({Success : true, data : notes}, { status:200});
    }    catch (error) {
        return NextResponse.json({Success : false, error: error.message}, { status:400});
    }
}

export async function POST(req) {
    try {
        await dbconnect();
        const  body = await req.json();
        const note =await Note.create(body)       
        return NextResponse.json({Success : true, data : note}, { status:201});
    }
    catch (error) {
        return NextResponse.json({Success : false, error: error.message}, { status:400});
    }
}
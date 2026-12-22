import {NextResponse} from "next/server";
import {Resend} from "resend";
import {enquirySchema} from "@/lib/enquiry";
export const runtime="nodejs";
export async function POST(request:Request){
 try{
  const origin=request.headers.get("origin");
  const host=request.headers.get("host") || new URL(request.url).host;
  if(origin && new URL(origin).host!==host)return NextResponse.json({error:"Invalid request."},{status:403});
  const body=await request.text();
  if(body.length>18000)return NextResponse.json({error:"Your message is too long."},{status:413});
  let payload:unknown;try{payload=JSON.parse(body)}catch{return NextResponse.json({error:"Invalid enquiry."},{status:400})}
  const parsed=enquirySchema.safeParse(payload);
  if(!parsed.success)return NextResponse.json({error:parsed.error.issues[0].message},{status:400});
  const {RESEND_API_KEY,CONTACT_EMAIL,FROM_EMAIL}=process.env;
  if(!RESEND_API_KEY||!CONTACT_EMAIL||!FROM_EMAIL)return NextResponse.json({error:"Email delivery is not configured yet. Your enquiry has not been sent."},{status:503});
  const {name,email,subject,collection,message}=parsed.data;
  const result=await new Resend(RESEND_API_KEY).emails.send({from:FROM_EMAIL,to:CONTACT_EMAIL,replyTo:email,subject:"Ceramics enquiry: "+subject.replace(/[\r\n]/g," "),text:"Name: "+name+"\nEmail: "+email+"\nCollection: "+collection+"\n\n"+message});
  if(result.error||!result.data?.id)return NextResponse.json({error:"The enquiry could not be sent. Please try again."},{status:502});
  return NextResponse.json({success:true});
 }catch{return NextResponse.json({error:"Unable to send the enquiry. Please try again."},{status:500})}
}

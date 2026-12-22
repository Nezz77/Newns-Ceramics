import {z} from "zod";
export const enquirySchema=z.object({
 name:z.string().trim().min(2,"Please enter your full name.").max(100),
 email:z.string().trim().email("Please enter a valid email address.").max(254),
 subject:z.string().trim().min(3,"Please enter a subject.").max(160),
 collection:z.enum(["general","utilitarian-ware","houses"]),
 message:z.string().trim().min(10,"Please enter at least 10 characters.").max(3000),
 website:z.string().max(0,"Unable to submit enquiry.").optional()
});

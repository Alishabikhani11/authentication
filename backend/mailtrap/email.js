import { mailtrapClient,sender } from "./mailtrap.config.js"
import {PASSWORD_RESET_REQUEST_TEMPLATE, VERIFICATION_EMAIL_TEMPLATE} from './emailTemplates.js'

export const sendVerificationEmail=async (email,verificationToken)=>{
    const recipient=[{email}]

    try{
        const response=await mailtrapClient.send({
            from:sender,
            to:recipient,
            subject:"verify your email",
            html:VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}" ,verificationToken),
            category:"Email Verification"
        })
        console.log("Email sent sucessfully",response);
    }
    catch(e){
console.error(`Error sending verification email:${e}` );
throw new Error(`Error sending verification email: ${e}`)
    }
}

export const sendWelcomeEmail=async (email,name)=>{
    const recipient=[{email}];
    try{
        const response=await mailtrapClient.send({
            from:sender,
            to:recipient,
            template_uuid:"9b2642a7-3e9e-4eaf-9665-4ccc80e7650f",
            template_variables:{
                company_info_name:"Auth company",
                name:name,
            },
        });
        console.log("Welcome email sent successfully",response);
   
    }
    catch(e){
    console.error(`Error sending welcome email`,e);
    throw new Error(`Error sending welcome email: ${e}` )
    }
}

export const sendPasswordResetEmail=async(email,resetURL)=>{
const recipient=[{email}];
try{
    const response=await mailtrapClient.send({
        from:sender,
        to:recipient,
        subject:"Reset Password",
        html:PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}",resetURL),
        category:"Password Reset"
    })
}
catch(e){
    console.error(`Error sending password reset email`,e);
    throw new Error(`Error sending password reset email ${e}`);
}
}

export const sendResetSuccessEmail=async(email)=>{
    const recipient=[{email}];
    try{
        const response=await mailtrapClient.send({
            from:sender,
            to:recipient,
            subject:"pass reset succ",
            html:PASSWORD_RESET_REQUEST_TEMPLATE,
            category:"Password Reset"
        });
            console.log("pass reset email sent succ",response)
    }
    catch(e){
        console.log("error",e);
        res.status(400).json({success:false,message:e.message})
    }

}
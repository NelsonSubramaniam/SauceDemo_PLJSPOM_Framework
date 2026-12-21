import dotenv from 'dotenv'

const  environment = process.env.ENV || 'qa';

//ENV= staging

dotenv.config({
    path : `.env.${environment}`
})

export const config= {
    baseUrl : process.env.BASE_URL,
    userName : process.env.USER_NAME,
    passWord : process.env.PASS_WORD
}



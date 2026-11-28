import axios from "axios";

export function getApiErrorMessage(error:unknown):string{

if(axios.isAxiosError(error)){
    if(error.response){
        const data= error.response.data as {
            message?:string
        }
         return (data?.message||
            `Request failed with status ${error.response.status}`
         )
    }

    if(error.request){
        return "unable to connect to server.please try again."
    }

    return error.message

}

if(error instanceof Error){
    return error.message
}
return "An unexpected error occurs"

}
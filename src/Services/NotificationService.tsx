import { notifications } from "@mantine/notifications";
import { IconCheck, IconX } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";


const successNotification=(title:string,message:string)=>{

    //const navigate=useNavigate();
    notifications.show({
                title:"Login failed",
                message:message,
                withCloseButton:true,
                icon:<IconCheck style={{width:"90%",height:"90%"}}/>,
                color:"green",
                withBorder:true,
                className: "!border-red-500",
              })
        

}
const errorNotification=(title:string,message:string)=>{
    notifications.show({
                    title:"title",
                    message:message,
                    withCloseButton:true,
                    icon:<IconX style={{width:"90%",height:"90%"}}/>,
                    color:"red",
                    withBorder:true,
                    className: "!border-red-500",
                  })
            
}
export {successNotification,errorNotification};
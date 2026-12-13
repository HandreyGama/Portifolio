import { IconButton } from "@chakra-ui/react";
import { FaWhatsapp } from "react-icons/fa";


export default function FloatingButton(){
    const meuNumero = 82998000124;
    return (
        <IconButton onClick={() => window.open(`https://wa.me/${meuNumero}`)} position="fixed" rounded="4xl" borderWidth="1px" borderColor="gray.500" size="2xl" bottom="25px" right="25px" bg="gray.800">
            <FaWhatsapp size="28px" color="green"></FaWhatsapp>
        </IconButton>
    )
}
import { Accordion } from "@chakra-ui/react";
import { LuChevronDown } from "react-icons/lu";

export default function AboutColapsable(){
    return (
        <Accordion.Root color="white" collapsible>
            <Accordion.Item value="whoami">
                <Accordion.ItemTrigger>
                    Sobre mim
                    <Accordion.ItemIndicator>
                        <LuChevronDown />
                    </Accordion.ItemIndicator>
                </Accordion.ItemTrigger>
                <Accordion.ItemContent>
                    <Accordion.ItemBody>
                        Me chamo Handrey Gama. Trabalho criando soluções de software seguras,
                        funcionais e escaláveis. buscando à organização de projeto para garantir 
                        um workflow mais produtivo.
                    </Accordion.ItemBody>
                </Accordion.ItemContent>
            </Accordion.Item>
            <Accordion.Item value="whatwork">
                <Accordion.ItemTrigger>
                    Com oque eu trabalho
                    <Accordion.ItemIndicator>
                        <LuChevronDown />
                    </Accordion.ItemIndicator>
                </Accordion.ItemTrigger>
                <Accordion.ItemContent>
                    <Accordion.ItemBody>
                        Desenvolvo a lógica por trás das aplicações como , regras de negócio,
                        integração entre backend e frontend, sistemas de banco de dados, 
                        automações e integrações com APIs.
                    </Accordion.ItemBody>
                </Accordion.ItemContent>
            </Accordion.Item>
            <Accordion.Item value="workmethodology">
                <Accordion.ItemTrigger>
                    Metodologia de trabalho
                    <Accordion.ItemIndicator>
                        <LuChevronDown />
                    </Accordion.ItemIndicator>
                </Accordion.ItemTrigger>
                <Accordion.ItemContent>
                    <Accordion.ItemBody>
                        Meu trabalho tem como base metodologias ágeis,
                        A fim de tornar o desenvolvimento de sistemas mais eficiente,
                        proporcionando escalabilidade e segurança para os projetos.
                    </Accordion.ItemBody>
                </Accordion.ItemContent>
            </Accordion.Item>                        
        </Accordion.Root>        
    )
}
import { Badge, Button, Card, Flex,Text } from "@chakra-ui/react";

export default function ProjectCards(){
    return (
        <Card.Root gap={4} bg="gray.900" border="1px solid" borderRadius="xl" borderColor="white">
            <Card.Body margin={0} gap={3}>
                <Flex justify="space-between">
                    <Badge variant="outline" color="blue.300" colorPalette="blue"> PROJECT</Badge>
                </Flex>
                <Flex></Flex>
                <Text fontSize="xl" fontWeight="semibold" color="white">FixJa</Text>
            </Card.Body>
            <Card.Description paddingX={6}>
                <Text>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo error nostrum eaque
                </Text>
            </Card.Description>
            <Card.Footer>
                <Button bg="white" color="black">View Project</Button>
            </Card.Footer>
        </Card.Root>
    )
}
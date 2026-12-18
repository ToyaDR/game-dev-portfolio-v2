import { Box, Flex, Text } from "@chakra-ui/react"

function About() {
    return (
        <Flex alignItems='center' flexDir='column' gap={4}>
            <Text>
                About
            </Text>
            <Box height='120px' width='120px' bgColor='#00000090'>
                Placeholder
            </Box>
            <Text>
                Hi, I'm Toya! I'm a game designer and developer focusing on technical game system design and gameplay programming. 
                I hope to use my strong technical foundation and analytical problem solving skills to create immersive and fun gameplay experiences.
            </Text>
            <Text>
                Education
            </Text>
            <Text>
                B.S. in Computer Science, minor in Game Design from Carnegie Mellon University
            </Text>
            <Text>
                Certificate of Game Design from University of Washington's Professional and Continuing Education program
            </Text>
        </Flex>
    )
}

export default About
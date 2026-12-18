import { Box, Flex, GridItem, SimpleGrid } from "@chakra-ui/react"

function About() {
    return (
        <>
            <Box height='120px' width='120px' bgColor='#00000090'>
                Placeholder
            </Box>
            <Flex alignItems='start' flexDir='column'>
                <SimpleGrid columns={2}>
                    <GridItem textAlign='start' colSpan={{ base: 1, md: 1}}>
                        About
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam quis faucibus lorem. Quisque metus diam, tincidunt nec ultrices quis, ultrices in orci. Nullam sed vehicula nunc, vitae bibendum libero. Mauris quam elit, vestibulum nec blandit et, rhoncus nec quam. Phasellus eget ante vitae nunc consectetur venenatis et non quam. In hac habitasse platea dictumst. Fusce arcu massa, faucibus vitae commodo et, laoreet non turpis. Pellentesque hendrerit scelerisque gravida. Phasellus et fermentum neque, sed aliquet odio. Duis cursus vulputate purus mattis finibus.
                    </GridItem>
                    <GridItem colSpan={{ base: 1, md: 1}}>Tools</GridItem>
                </SimpleGrid>
            </Flex>
        </>
    )
}

export default About
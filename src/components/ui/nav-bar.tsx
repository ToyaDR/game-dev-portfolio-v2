import { Box, Button, Container, Flex, GridItem, SimpleGrid, type GridItemProps } from "@chakra-ui/react";

function NavElement(props: GridItemProps) {
    const { children } = props
    return (
        <GridItem margin="4" {...props}>
            <Button>
                {children}
            </Button>
        </GridItem>
    )
}

function NavBar() {
    return (
        <Flex
            flexDirection='row'
            width='100vw'
            position='absolute'
            justifyContent='space-between'
        >
            <Box margin='4'>
                Toya Rosuello
            </Box>
            <SimpleGrid columns={3}>
                <NavElement colSpan={{ base: 1, md: 1 }}>
                    About
                </NavElement>
                <NavElement colSpan={{ base: 1, md: 1 }}>
                    Projects
                </NavElement>
                <NavElement colSpan={{ base: 1, md: 1 }}>
                    Resume
                </NavElement>
            </SimpleGrid>
        </Flex>
    )
}

export default NavBar;
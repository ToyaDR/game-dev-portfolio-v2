import { Box, Flex, GridItem, Link, SimpleGrid, type GridItemProps, type LinkProps } from "@chakra-ui/react";

function NavElement(props: { margin?: number, linkProps?: LinkProps } & GridItemProps) {
    const { children, linkProps } = props
    return (
        <GridItem margin={4} {...props}>
            <Link {...linkProps} >
                {children}
            </Link>
        </GridItem>
    )
}

type NavBarProps = {
    height?: number
}

function NavBar(props: NavBarProps ) {
    const { height = '5vh' } = props
    return (
        <Flex
            flexDirection='row'
            width='100vw'
            position='fixed'
            justifyContent='space-between'
            bg='#00000090'
            height={height}
            zIndex={100}
        >
            <Box margin={4}>
                Toya Rosuello
            </Box>
            <SimpleGrid columns={3}>
                <NavElement linkProps={{ href: '#about' }} colSpan={{ base: 1, md: 1 }}>
                    About
                </NavElement>
                <NavElement linkProps={{ href: '#video-games' }} colSpan={{ base: 1, md: 1 }}>
                    Video Games
                </NavElement>
                <NavElement linkProps={{ href: '#ttrpgs' }} colSpan={{ base: 1, md: 1 }}>
                    TTRPGs
                </NavElement>
                <NavElement linkProps={{ href: '#resume' }} colSpan={{ base: 1, md: 1 }}>
                    Resume
                </NavElement>
            </SimpleGrid>
        </Flex>
    )
}

export default NavBar;
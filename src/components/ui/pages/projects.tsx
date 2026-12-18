import { Box, GridItem, SimpleGrid } from "@chakra-ui/react"

type Project = {
    title: String,
    link: String,
    img: String
}

const projects: Project[] = [
    {
        title: 'Stellar Slingshot',
        link: 'https://3beansoup.itch.io/space-arcade',
        img: "placeholder"
    },
    {
        title: 'The Gathering 5e Module',
        link: 'https://3beansoup.itch.io/space-arcade',
        img: "placeholder"
    },
    {
        title: 'Cannery Row',
        link: 'https://3beansoup.itch.io/space-arcade',
        img: "placeholder"
    },
]

type ProjectTilePropsType = {
    project: Project
}

function ProjectTile(props: ProjectTilePropsType) {
    const { project } = props;
    return (
        <Box height='360px' width='360px'>
            <SimpleGrid columns={1}>
                <GridItem>{project.title}</GridItem>
                <GridItem>{project.link}</GridItem>
            </SimpleGrid>
        </Box>
    )
}

function Projects() {
    return (
        <>
            Projects
            <SimpleGrid minChildWidth='md'>
            {
                projects.map(project => (
                    <ProjectTile project={project} />
                ))
            }
            </SimpleGrid>
        </>
    )
}

export default Projects
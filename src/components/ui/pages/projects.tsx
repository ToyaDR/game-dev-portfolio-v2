import { Box, GridItem, SimpleGrid, Text } from "@chakra-ui/react"

export type Project = {
    title: String,
    link: String,
    img: String
}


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

function Projects({ title, projects }: { title: String, projects: Project[]}) {
    return (
        <>
            <Text>
                {title}
            </Text>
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
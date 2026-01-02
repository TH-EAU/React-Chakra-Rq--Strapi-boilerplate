import { useCurrentUser } from '@/hooks/queries/auth.queries'
import { Box, HStack, Heading, Text } from '@chakra-ui/react'
import { Link, Outlet, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {

  const user = useCurrentUser()

  return (
    <>
      <HStack borderBottom="1px solid black" >
        <Box bg="brand.500" p={2} >
          <Link to='/'>
            <Heading as="h2" fontWeight={800} color="white" >BEATBANK</Heading>
          </Link>
        </Box>

        <Text className='pixelated' as="h1">
          {user.data?.username}
        </Text>
      </HStack>
      <Outlet />
    </>
  )
}

import { Heading } from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
    <Heading color="darkTone" fontWeight={800} fontSize={80} >DISCOVER BEATBANK</Heading>
  </>
}

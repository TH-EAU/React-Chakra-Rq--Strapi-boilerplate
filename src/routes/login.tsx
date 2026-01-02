import { useLogin } from '@/hooks/mutations/auth.mutations'
import { useCurrentUser } from '@/hooks/queries/auth.queries'
import type { LoginData } from '@/services/auth.service'
import { Button, Container, Field, Link as ChakraLink, Fieldset, Input, Stack } from '@chakra-ui/react'
import { createFileRoute, Link, Outlet, redirect, useNavigate } from '@tanstack/react-router'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const Route = createFileRoute('/login')({
  component: RouteComponent,
})

function RouteComponent() {

  const navigate = useNavigate()
  const user = useCurrentUser()
  const { mutate, isPending, isSuccess } = useLogin()
  const { register, handleSubmit } = useForm<LoginData>()
  const onSubmit: SubmitHandler<LoginData> = (data) => mutate(data)

  if (isSuccess || user) {
    navigate({ to: '/' })
  }


  return <>
    <Container>
      <form onSubmit={handleSubmit(onSubmit)} >
        <Fieldset.Root>
          <Stack>
            <Fieldset.Legend>Login</Fieldset.Legend>
            <Fieldset.HelperText>Enter your login and password</Fieldset.HelperText>
          </Stack>

          <Fieldset.Content>
            <Field.Root>
              <Field.Label>Username</Field.Label>
              <Input {...register("identifier", { required: true })} />
              {/* <Field.ErrorText>{error.identifier}</Field.ErrorText> */}
            </Field.Root>
            <Field.Root>
              <Field.Label>Password</Field.Label>
              <Input type='password' {...register("password", { required: true })} />
              {/* <Field.ErrorText>{error.password}</Field.ErrorText> */}
            </Field.Root>
          </Fieldset.Content>
        </Fieldset.Root>
        <Button type='submit'>{isPending ? "Loadin" : "Login"}</Button>
        <ChakraLink>
          <Link to='/forgotPassword' >Forgot password ?</Link>
        </ChakraLink>
      </form>

    </Container>
    <Outlet />
  </>
}

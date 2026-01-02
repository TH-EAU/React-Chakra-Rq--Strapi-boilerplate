import { useRegister } from '@/hooks/mutations/auth.mutations'
import type { RegisterData } from '@/services/auth.service'
import { Button, Container, Field, Fieldset, Input, Stack } from '@chakra-ui/react'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const Route = createFileRoute('/register')({
    component: RouteComponent,
})

function RouteComponent() {

    const { mutate, isPending } = useRegister()
    const { register, handleSubmit } = useForm<RegisterData>()
    const onSubmit: SubmitHandler<RegisterData> = (data) => mutate(data)

    return <>
        <Container>
            <form onSubmit={handleSubmit(onSubmit)} >
                <Fieldset.Root>
                    <Stack>
                        <Fieldset.Legend>Sign-in</Fieldset.Legend>
                    </Stack>

                    <Fieldset.Content>
                        <Field.Root>
                            <Field.Label>Username</Field.Label>
                            <Input {...register("username", { required: true })} />
                            {/* <Field.ErrorText>{error.identifier}</Field.ErrorText> */}
                        </Field.Root>
                        <Field.Root>
                            <Field.Label>Email</Field.Label>
                            <Input {...register("email", { required: true })} />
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
            </form>

        </Container>
        <Outlet />
    </>
}

import { useForgotPassword } from '@/hooks/mutations/auth.mutations'
import type { ForgotPasswordData } from '@/services/auth.service'
import { Button, Container, Field, Fieldset, Input, Stack } from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const Route = createFileRoute('/forgotPassword')({
    component: RouteComponent,
})

function RouteComponent() {

    const { mutate, isPending } = useForgotPassword()
    const { register, handleSubmit } = useForm<ForgotPasswordData>()
    const onSubmit: SubmitHandler<ForgotPasswordData> = (data) => mutate(data)

    return <>
        <Container>
            <form onSubmit={handleSubmit(onSubmit)} >
                <Fieldset.Root>
                    <Stack>
                        <Fieldset.Legend>Mot de passe oublié</Fieldset.Legend>
                    </Stack>

                    <Fieldset.Content>
                        <Field.Root>
                            <Field.Label>Email</Field.Label>
                            <Input {...register("email", { required: true })} />
                            {/* <Field.ErrorText>{error.identifier}</Field.ErrorText> */}
                        </Field.Root>
                    </Fieldset.Content>
                </Fieldset.Root>
                <Button type='submit'>{isPending ? "Loadin" : "Login"}</Button>
                {/* <Button variant="outline" >Forgot your password ?</Button> */}
            </form>

        </Container>

    </>
}

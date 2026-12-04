import { Avatar, AvatarFallback, AvatarImage, Card, Description, Label, Surface } from '@heroui/react'
import { createFileRoute } from '@tanstack/react-router'
import InputText from '../../../components/input/InputText'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import {useProfileService} from '../../../services/profile.service'
import SubmitButton from '../../../components/buttons/SubmitButton'
import { useEffect, useState } from 'react'
import { useAuth } from '../../../auth/AuthProvider'
import { useToast } from '../../../lib/useToast'
import ChangePasswordModal from './-components/ChangePasswordModal'

export const Route = createFileRoute('/_protected/profile/')({
  component: RouteComponent,
})

function RouteComponent() {
    const { user, changeUser } = useAuth()
    const toast = useToast()

    const [form, setForm] = useState({...user})


    const mutate_update_profile = useMutation({
        mutationFn: () => useProfileService.update(form),
        onSuccess: () => {
            // qc.invalidateQueries({
            //     queryKey: ['myprofile']
            // })
            changeUser()
            toast.success({message: 'Success', description: 'Update profile successfull.'})
        }
    })


    const handleUdpateProfile = (e) => {
        e.preventDefault()
        mutate_update_profile.mutate()
    }


    // useEffect(() => {
    //     if (data) {
    //         setForm({...data})
    //     }
    // }, [])

    // if (isLoading) {
    //     return <></>
    // }



  return (
    <div className="flex justify-center mt-16">
        <div className="max-w-lg w-full">
            <Card variant='secondary'>
                <Card.Header>
                    <Card.Title>{user?.full_name}</Card.Title>
                    <Card.Description>@{user?.username}</Card.Description>
                </Card.Header>
                <Card.Content>
                    <div className="flex items-center justify-center">
                        <Avatar size='lg'>
                            <AvatarFallback>AS</AvatarFallback>
                            <AvatarImage src='https://img.heroui.chat/image/avatar?w=400&h=400&u=4' />
                        </Avatar>
                    </div>

                    <div className="mt-6 space-y-6">
                        <form id='form001' action="" onSubmit={handleUdpateProfile} className='flex flex-col space-y-5'>
                            <InputText label={'Nama Depan'} value={form?.first_name} onChange={(e) => setForm({...form, first_name: e.target.value})} />
                            <InputText label={'Nama Belakang'} value={form?.last_name} onChange={(e) => setForm({...form, last_name: e.target.value})} />
                        </form>
                        <div className="flex justify-end gap-3">
                            {/* <SubmitButton type='button' variant="secondary" label='Change Password' /> */}
                            <ChangePasswordModal />
                            <SubmitButton type='submit' form="form001" label='Simpan' />
                        </div>

                    </div>

                </Card.Content>
            </Card>
        </div>
    </div>
  )
}

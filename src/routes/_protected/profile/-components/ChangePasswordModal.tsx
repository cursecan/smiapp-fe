import { Button, Surface, useOverlayState } from "@heroui/react"
import ModalComponent from "../../../../components/modals/ModalComponent"
import InputText from "../../../../components/input/InputText"
import SubmitButton from "../../../../components/buttons/SubmitButton"
import { useEffect, useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { useProfileService } from "../../../../services/profile.service"
import { useToast } from "../../../../lib/useToast"

const ChangePasswordModal = () => {
    const state = useOverlayState()
    const [form, setForm] = useState({
        old_password: '',
        new_password: '',
        confirm_password: ''
    })

    const toast = useToast()

    const mutationUpdate = useMutation({
        mutationFn: () => useProfileService.changepassword(form),
        onSuccess: () => {
            toast.success({message: 'Success', description: 'Password has been updated.'})
        },
        onError: (err) => {
            toast.danger({message: 'Failed', description: err.message})
        }
    })

    const handleUpdate = (e) => {
        e.preventDefault()
        mutationUpdate.mutate()
    }

    useEffect(() => {
        setForm({
            old_password: '',
            new_password: '',
            confirm_password: ''
        })
    }, [])
    
    return (
        <ModalComponent
            state={state}
            heading={'Change Password'}
            hideFooter
            buttonTrigger={<Button type="button" variant="secondary" onPress={state.setOpen}>Change Password</Button>}
        >
            <Surface className="py-2">
                <form action="" onSubmit={handleUpdate} className="space-y-4">
                    <InputText required type="password" label={'Old Password'} value={form.old_password} placeholder="***" onChange={(e) => setForm({...form, old_password: e.target.value})} />
                    <InputText required type="password" label={'New Password'} value={form.new_password} onChange={(e) => setForm({...form, new_password: e.target.value})} />
                    <InputText required type="password" label={'Confirm Password'} value={form.confirm_password} onChange={(e) => setForm({...form, confirm_password: e.target.value})} />
                    <div className="flex justify-end">
                        <SubmitButton type="submit" label="Save Password" />
                    </div>
                </form>
            </Surface>
        </ModalComponent>
    )
}

export default ChangePasswordModal
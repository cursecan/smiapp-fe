import { Description, FieldError, Input, Label, TextField } from "@heroui/react"


const InputText = ({label, value, desription=null, onChange=()=>{}, error, ...props}) => {
    return (
        <TextField isInvalid={!!error} isDisabled={props.isDisabled}>
            <Label>{label}</Label>
            <Input value={value} onChange={onChange} placeholder={props.placeholder} type={props.type || 'text'} {...props} />
            {
                desription && (
                    <Description>* {desription}</Description>
                )
            }
            {
                !!error && (
                    <FieldError>{error.message}</FieldError>
                )
            }
        </TextField>
      )
}

export default InputText
import { CloseButton, Description, Label, Table } from "@heroui/react"
import { formatSimpleDate2 } from "../../../../../utils/dateFormat"
import { formatRupiah } from "../../../../../utils/formatCurrency"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useTagihanCabonService } from "../../../../../services/oprasional/tagihanCasbonService"
import { useToast } from "../../../../../lib/useToast"
import UpdateTagihanModal from "./UpdateTagihanModal"
import UploadDokumen from "./UploadDokumen"

const ItemTagihan = ({item, canEdit=false, hasAuth=false}) => {
    const qc = useQueryClient()
    const toast = useToast()

    const dropMutatio = useMutation({
        mutationFn: (id) => useTagihanCabonService.drop(id),
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['tagihan-list']})
        },
        onError: (err) => {
            toast.danger({message: 'Failed', description: err.message})
        }
    })

    const dropAttachmentMutation = useMutation({
        mutationFn: (id) => useTagihanCabonService.drop_attachment(id),
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['tagihan-list']})
        },
        onError: (err) => {
            toast.danger({message: 'Failed', description: err.message})
        }
    })


    const onDropAttachmenHandle = (id) => {
        if (confirm('Menghapus attachment dokumen casbon?')) {
            dropAttachmentMutation.mutate(id)
        }
    }

    const onDropHandle = (id) => {
        if (confirm('Hapus item pekerjaan casbon?')) {
            dropMutatio.mutate(id)
        }
    }

    return (
        <Table.Row key={item.id}>
            <Table.Cell>
                <div className="flex flex-col">
                    <Label>{item.catatan || 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, officia.'}</Label>
                    <Description>NO INV. {item.nomor_tagihan}</Description>
                    <UploadDokumen 
                        value={item.file_path} 
                        queryKey={['tagihan-list']} 
                        patUrl={`/oprasional/tagihan/${item.id}/upload/`}
                        onDelete={() => onDropAttachmenHandle(item.id)}
                        canEdit={canEdit || hasAuth}
                    />
                </div>
            </Table.Cell>
            <Table.Cell>
                {formatSimpleDate2(item.tgl_tagihan)}
            </Table.Cell>
            <Table.Cell>
                {formatRupiah(item.nilai_tagihan)}
            </Table.Cell>
            <Table.Cell className={'truncate w-0'}>
                {
                    canEdit && (
                        <div className="flex items-center gap-2">
                            <UpdateTagihanModal canEdit={canEdit} item={item} />
                            <CloseButton isDisabled={!canEdit} onPress={() => onDropHandle(item.id)} />
                        </div>

                    )
                }
            </Table.Cell>
        </Table.Row>
    )
}

export default ItemTagihan
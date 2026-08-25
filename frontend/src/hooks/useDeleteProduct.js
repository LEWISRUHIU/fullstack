import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct as deleteProductApi } from "@/services/apiProducts";
import { toast } from "sonner";
export function useDeleteProduct(){
    const queryClient = useQueryClient()
    const {mutate: deleteProduct, isPending:isDeleting} = useMutation({
        mutationFn:({id})=> deleteProductApi(id),
        onSuccesss: ()=>{
            toast.success("Product deleted successfully")
            queryClient.invalidateQueries({
                queryKey:["products"]
            })

        },
        onError: () => {
            toast.error("Unable to delete product")
        }
    })
    return{deleteProduct,isDeleting}
}
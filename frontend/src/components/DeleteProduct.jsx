import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { useDeleteProduct } from "@/hooks/useDeleteProduct"
import { useProducts } from "@/hooks/useProducts"
import { Trash } from "lucide-react"

export function DeleteProduct({id}) {
const {deleteProduct,isDeleting} = useDeleteProduct()
const {product} = useProducts()

  function handleDeleteProduct(){
    // console.log("testing");
    
    try {
      deleteProduct({id})
    } catch (err) {
      console.error(err)
    }
  }
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive"><Trash /></Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure {product?.name}?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete {product?.name}
            from your database.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDeleteProduct} className={"bg-red-500"}>{isDeleting ? "Deleting...":"Delete"}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

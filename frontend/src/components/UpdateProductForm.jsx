import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useUpdateProduct } from "@/hooks/useUpdateProduct"
import { Pen } from "lucide-react"
import { useState } from "react"


function UpdateProductForm({product}) {
  const[name,setName]=useState(product.name)
  const[quantity,setQuantity]=useState(product.quantity)
  const[price,setPrice]=useState(product.price)
const{updateProduct,isUpdating}=useUpdateProduct()

 function handleSubmit(e){
   e.preventDefault()

  try {
    updateProduct({id:product._id,productData:{ name ,price ,quantity}})
  } catch (err) {
    console.error(err)
  }


  }
  return (
    <div>
         <Dialog>
        <DialogTrigger asChild>
          <Button  className={"bg-blue-500   cursor-pointer hover:bg-blue-600 "}><Pen/></Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm bg-blue-600 ">
      <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Update {product.name}</DialogTitle>
            <DialogDescription className={"text-white"}>
              Update {product.name} here.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name"  value={name} onChange={(e)=>setName(e.target.value)} />
            </Field>
            <Field>
              <Label htmlFor="quantity">Quantity</Label>
              <Input id="quantity" name="quantity"  value={quantity} onChange={(e)=>setQuantity(e.target.value)}/>
            </Field>
            <Field>
              <Label htmlFor="price">Price</Label>
              <Input id="price" name="price"  value={price} onChange={(e)=>setPrice(e.target.value)}/>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" disable={isUpdating} className={"hover:bg-green-800 bg-green-300 p-4 hover:shadow-[0_0_5px_green,0_0_5px_green] "} >Save changes</Button>
          </DialogFooter>
      </form>
        </DialogContent>
    </Dialog>
    </div>
  )
}

export default UpdateProductForm